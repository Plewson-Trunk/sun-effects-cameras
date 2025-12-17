import React, { useRef, useEffect, useState } from "react";
import "./ThermalVideoViewer.css";

// Define the URL for your Python WebRTC signaling server
const SERVER_URL = "http://localhost:8080";

/**
 * React component to establish a WebRTC connection with the Python server
 * and display the colored thermal video stream.
 */
const ThermalVideoViewer = () => {
  // 1. useRef to reference the video element in the DOM
  const videoRef = useRef(null);
  const [connectionStatus, setConnectionStatus] = useState("Initializing...");
  const [isStatusVisible, setIsStatusVisible] = useState(true);
  const pcRef = useRef(null); // Ref for the RTCPeerConnection object

  // 2. useEffect to handle the WebRTC connection lifecycle
  useEffect(() => {
    // Function to set up and manage the RTCPeerConnection
    async function startWebRTC(retryCount = 0) {
      setConnectionStatus("Connecting...");

      // Create a new RTCPeerConnection
      // Note: In a real app, you might pass configuration here (e.g., STUN/TURN servers)
      const pc = new RTCPeerConnection();
      pcRef.current = pc;

      // --- Event Handlers ---
      pc.addTransceiver("video", { direction: "recvonly" });
      // 1. Handle incoming tracks (The video stream from the server)
      pc.ontrack = function ({ track, streams }) {
        console.log("Received a track from the server.");
        if (track.kind === "video" && videoRef.current) {
          // Attach the media stream to the video element
          videoRef.current.srcObject = streams[0];
          setConnectionStatus("Stream Active");
        }
      };

      // 2. Handle state changes (good for debugging)
      pc.onconnectionstatechange = function (event) {
        console.log(`WebRTC Connection State: ${pc.connectionState}`);
        if (pc.connectionState === "connected") {
          setConnectionStatus(
            pc.connectionState.charAt(0).toUpperCase() +
              pc.connectionState.slice(1)
          );
          setTimeout(() => setIsStatusVisible(false), 5000);
        }
      };

      // 3. Handle ICE failures
      pc.oniceconnectionstatechange = function () {
        if (
          pc.iceConnectionState === "failed" ||
          pc.iceConnectionState === "closed"
        ) {
          console.error("ICE Connection failed or closed.");
          setConnectionStatus("Connection Failed (ICE)");
          // Attempt cleanup if necessary
        }
      };

      try {
        // --- Signaling Process (Offer/Answer) ---

        // 1. Create the Offer
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);

        // 2. Send Offer to the Python server's /offer endpoint
        const response = await fetch(`${SERVER_URL}/offer`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            sdp: pc.localDescription.sdp,
            type: pc.localDescription.type,
          }),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        // 3. Receive the Answer
        const params = await response.json();
        const answer = new RTCSessionDescription(params);

        // 4. Set the Answer as the remote description
        await pc.setRemoteDescription(answer);

        console.log("WebRTC signaling complete.");
      } catch (error) {
        console.error("Error setting up WebRTC:", error);
        if (retryCount < 5) {
          setConnectionStatus(
            `Server not ready. Retrying (${retryCount + 1}/5)...`
          );
          setTimeout(() => startWebRTC(retryCount + 1), 2000);
        } else {
          setConnectionStatus("Could not connect to Python Server.");
        }
      }
    }

    // Run the connection function
    startWebRTC();

    // 3. Cleanup function for the useEffect hook
    return () => {
      // Close the connection when the component unmounts
      if (pcRef.current) {
        console.log("Closing WebRTC connection.");
        pcRef.current.close();
      }
    };
  }, []); // Empty dependency array ensures this runs only once on mount

  // 4. Render the component (HTML structure with CSS styling)
  return (
    <div>
      <video
        id="thermal-video"
        ref={videoRef}
        autoPlay
        playsInline
        className="video"
      />
      {isStatusVisible && (
        <div className="status">
          Connection Status: <strong>{connectionStatus}</strong>
        </div>
      )}
    </div>
  );
};

export default ThermalVideoViewer;

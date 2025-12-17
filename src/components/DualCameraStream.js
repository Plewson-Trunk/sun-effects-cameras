import React, { useEffect, useRef, useState } from 'react';

const DualStreamCamera = () => {
  const [error, setError] = useState(null);
  
  // Refs for the video elements
  const normalVideoRef = useRef(null);
  const uvVideoRef = useRef(null);

  useEffect(() => {
    let stream = null;

    const startCamera = async () => {
      try {
        // Request camera access
        // Note: In Electron, you may need to handle permission handlers in the main process
        stream = await navigator.mediaDevices.getUserMedia({
          video: { 
            width: { ideal: 1280 }, 
            height: { ideal: 720 } 
          },
          audio: false,
        });
        const allDevices = await navigator.mediaDevices.enumerateDevices();
        const videoDevices = allDevices.filter(device => device.kind === 'videoinput');
        console.log( videoDevices);

        // Assign the stream to both video elements
        if (normalVideoRef.current) {
          normalVideoRef.current.srcObject = stream;
        }
        if (uvVideoRef.current) {
          uvVideoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing webcam:", err);
        setError("Could not access camera. Please check permissions.");
      }
    };

    startCamera();

    // Cleanup function to stop the stream when component unmounts
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div >
      {error && <div style={styles.error}>{error}</div>}
      
      {/* Container for the two video feeds */}
      <div style={styles.videoWrapper}>
        
        {/* 1. Normal RGB Stream */}
        <div style={styles.feedContainer}>
          <h3 style={styles.label}>Standard RGB</h3>
          <video 
            ref={normalVideoRef} 
            autoPlay 
            playsInline 
            muted 
            style={styles.video} 
          />
        </div>

        {/* 2. Simulated UV Filter Stream */}
        <div style={styles.feedContainer}>
          <h3 style={styles.label}>UV / Blacklight Filter</h3>
          <video 
            ref={uvVideoRef} 
            autoPlay 
            playsInline 
            muted 
            style={{ ...styles.video, ...styles.uvFilter }} 
          />
        </div>

      </div>
    </div>
  );
};

// Inline styles for simplicity
const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px',
    backgroundColor: '#1a1a1a',
    color: 'white',
    height: '100vh',
  },
  videoWrapper: {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
    width: '100%',
  },
  feedContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  label: {
    marginBottom: '10px',
    fontFamily: 'sans-serif',
  },
  error: {
    color: '#ff4d4d',
    marginBottom: '20px',
    fontWeight: 'bold',
  },
  video: {
    width: '480px',
    height: '360px',
    backgroundColor: '#000',
    borderRadius: '8px',
    objectFit: 'cover',
    boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
  },
  // The "UV" Magic: High contrast + Hue rotation to purple/blue + Brightness boost
  uvFilter: {
    filter: 'contrast(150%) brightness(110%) hue-rotate(240deg) saturate(180%)',
    // Optional: Add a glow effect for the "blacklight" feel
    boxShadow: '0 0 15px rgba(138, 43, 226, 0.6)', 
    borderColor: '#8a2be2',
    borderWidth: '2px',
    borderStyle: 'solid',
  }
};

export default DualStreamCamera;
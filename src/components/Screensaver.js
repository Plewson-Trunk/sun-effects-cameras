import React, { useState, useEffect, useRef, useCallback } from 'react';

import './Screensaver.css';
import { useAppContext } from '../context/app-data/useAppContext';
import { useThemeContext } from '../context/theme/useThemeContextProvider';
// import { ArtigioHelpers } from '../helpers/ArtigioHelpers';
import { useNavigate, useLocation } from 'react-router-dom';

function Screensaver() {
  const { advertData = [] } = useAppContext();
  // Add debug log to track mounting
  useEffect(() => {
    console.log('Screensaver mounted');
    return () => {
      console.log('Screensaver unmounted');
    };
  }, []);

  // get screensaver from context
  // const { screens } = useAppContext();
  // console.log(screens.screensaver.file);
  // const { content, time } = screens.screensaver;
  // console.log(content[0], time);
  const file = window.config.presentationJson.screensavers[0]?.subModules[1]?.files || '';
  console.log('from presentationJSON:', window.config.presentationJson.screensavers[0]?.subModules[1]?.files)
  const defaultScreensaver = file ? window.config.assetsPath + file : '';

  const { externalAdvert, externalAdvertTime } = window.config.hilightJson;
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRef = useRef(null);

  const navigation = useNavigate();
  const location = useLocation(); // Add location to check current path

  const { changeLangToDefault, toggleIsFontBigger, isFontBigger, setThreeStatesCurrentFontIndex } = useAppContext();
  const { setTheme } = useThemeContext();

  // 
  const handleNextMedia = useCallback(() => {
    if (advertData.length === 0){
      console.warn('Advert data is missing or empty');
      return;
    }
    setCurrentIndex((prevIndex) => (prevIndex + 1) % advertData.length);
  }, [advertData]);

  // DEBUG
  // useEffect(() => {
  //   console.log('Current media:', advertData[currentIndex]);
  //   console.log('Current index:', currentIndex);
  //   console.log('externalAdvert:', externalAdvert);
  // }, [advertData, currentIndex, externalAdvert]);

  const currentMedia = advertData[currentIndex] || null;
  // const currentMedia = advertData[currentIndex] || { type: 'video', url: defaultScreensaver };
  
  useEffect(() => {
    if ( !Array.isArray(advertData) || advertData.length === 0) {
      console.warn('Advert data is missing or empty');
      return;
    }

    if (currentMedia?.type === 'image') {
      // display img for a set duration
      const timer = setTimeout(() => {
        handleNextMedia();
      }, externalAdvertTime * 1000);

      return () => clearTimeout(timer);
    } else if (currentMedia?.type === 'video' && videoRef.current) {
      // play video and wait for it to finish
      videoRef.current.play();
    }
  }, [currentIndex, handleNextMedia, advertData, externalAdvertTime, currentMedia?.type]);

  const setAppToDefault = useCallback(() => {
    // Only navigate if the current path is not '/'
    if (location.pathname !== '/') {
      navigation('/');
    }

    setTheme('normal');
    changeLangToDefault('pl');
    setThreeStatesCurrentFontIndex(0);
  }, [changeLangToDefault, location.pathname, navigation, setTheme, setThreeStatesCurrentFontIndex]);

  useEffect(() => {
    setAppToDefault();
  }, [setAppToDefault]);

  const handleVideoEnded = () => {
    handleNextMedia();
  };

  // Ensure the default screensaver continues to play if advertData is empty or externalAdvert is false
  if (advertData.length === 0 || !externalAdvert || !currentMedia) {
    if (defaultScreensaver.endsWith('.mp4')) {
      return (
        <div className='Screensaver'>
        <video
          ref={videoRef}
          src={defaultScreensaver}
          style={{ width: '100%', height: '100%' }}
          autoPlay
          loop
          />
      </div>
      )
    } else if (defaultScreensaver.endsWith('.jpg') || defaultScreensaver.endsWith('.png')) 
      return (
        <div className='Screensaver'>
          <img src={defaultScreensaver} alt='Screensaver' style={{ width: '100%', height: '100%' }} />
        </div>
      )
    }
    
 


  return (
    <div className="Screensaver" id="Screensaver">
      {currentMedia?.type === 'image' ? (
        <img src={currentMedia?.url} alt="Screensaver" style={{ width: '100%', height: '100%' }} />
      ) : (
        <video
          ref={videoRef}
          src={currentMedia?.url}
          style={{ width: '100%', height: '100%' }}
          onEnded={handleVideoEnded}
          autoPlay
        />
      )}      
    </div>
  );
}

export default Screensaver;

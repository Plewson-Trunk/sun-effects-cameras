import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Home from '../views/Home';
import Section from '../views/Section';
import Presentation from '../views/Presentation';

import { AnimatePresence } from 'framer-motion';
import Nav from '../components/Nav';
import { useIdle } from '@uidotdev/usehooks';
import Screensaver from '../components/Screensaver';
import ThermalVideoViewer from '../components/ThermalVideoViewer';
import DualStreamCamera from '../components/DualCameraStream';

function AnimatedRoutes(props) {
  const location = useLocation();
  // const navigation = useNavigate();

  // const { changeLang, toggleIsFontBigger, isFontBigger } = useAppContext();
  // const { toggleTheme } = useContext(ThemeContext);
  const { externalAdvertTime } = window.config.hilightJson;
  
  const isScreensaver = useIdle(externalAdvertTime * 1000); 

  // const idleTime = artigioData.screens.home.idleTime * 1000;

  // const idle = useIdle(idleTime);

  // useEffect(() => {
  //   if (isScreensaver) {
  //     navigation('/');
  //     changeLang('pl');
  //     if (isFontBigger) toggleIsFontBigger();
  //   }
  // }, [isScreensaver, navigation]);

  // useEffect(() => {
  //   console.log('State changed:', location);
  // }, [location]);

  return (
    <>
      {/* {isScreensaver && <Screensaver />} */}
      {/* <AnimatePresence mode="wait"> */}
      <AnimatePresence>
        <Routes location={location} key={location.key}>
          <Route path="/" element={<Home />} />          
          <Route path="/section" element={<Section />} />
          <Route path="/presentation" element={<Presentation />} />          
        </Routes>
        {/* <Nav /> */}
      </AnimatePresence>
    </>
  );
}

export default React.memo(AnimatedRoutes);

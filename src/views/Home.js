import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import TopicGallery from '../components/TopicGallery';
import { useAppContext } from '../context/app-data/useAppContext';
import { ThemeContext } from '../context/theme/Theme';
import { motion } from 'motion/react';
import ThemalVideoViewer from '../components/ThermalVideoViewer';
import DualStreamCamera from '../components/DualCameraStream';


import './Home.css';

function Home() {
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);
  const { screens } = useAppContext();
  const home = screens.home;
  const goToSection = (topicID, accentColor) => {
    navigate('/section', { state: { topicID, accentColor } });
  };
  // for contrast theme accent colors are set to contrast color to minimize repetition

  const contrastColor = 'var(--contrast-color)';
  const accentColors = ['#BACECC', '#9ABE99', '#dc8271', '#c4b293', '#bab3a2'];

  const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  };

  return (
  <div>
    <ThemalVideoViewer />
    <DualStreamCamera />
    
  </div>
  );
}

export default Home;

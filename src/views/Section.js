import React, { useContext, useEffect, useRef, useState } from 'react';
import TopicList from '../components/TopicList';
import { useAppContext } from '../context/app-data/useAppContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { ThemeContext } from '../context/theme/Theme';
import { motion } from 'motion/react';

import './Section.css';

function Section() {
  const { screens, currentLang, isFontBigger } = useAppContext();
  const { theme, contrastColor } = useContext(ThemeContext);
  const [hasScrollBar, setHasScrollbar] = useState(null);
  const location = useLocation();
  const { topicID, accentColor } = location.state;
  const subtopics = screens.home.topics[topicID].subtopics;
  const navigate = useNavigate();

  const sectionListRef = useRef(null);
  

  // useEffect(() => {
  //   if (sectionListRef.current) {
  //     if (sectionListRef.current.scrollHeight > sectionListRef.current.clientHeight) {
  //       setHasScrollbar(true);
  //     } else if (sectionListRef.current.scrollHeight === sectionListRef.current.clientHeight) {
  //       setHasScrollbar(false);
  //     }
  //   }
  // }, [hasScrollBar, isFontBigger]);
  const goToPresentation = (subtopicID, accentColor) =>
    navigate('/presentation', { state: { topicID, subtopicID, accentColor } });
  const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  };
  return (
    <motion.div
      className="Section"
      style={{ color: theme === 'normal' ? accentColor : contrastColor }}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="Section-container">
        <div className="Section-title">
          <div
            className="Section-container__accent"
            style={{
              backgroundColor: theme === 'normal' ? accentColor : contrastColor,
              transition: 'background-color 300ms ease',
            }}
          />
          <div className="Section-topic header-font font-transition">
            {currentLang === 'pl' ? 'wybierz temat' : 'select topic'}
          </div>
        </div>
        <div className='Section-list' ref={sectionListRef}>
          <TopicList
            subtopics={subtopics}
            accentColor={accentColor}
            goToPresentation={goToPresentation}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default Section;

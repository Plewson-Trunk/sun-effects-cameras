import React, { useState, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import Gallery from '../components/Gallery';
import NavBtn from '../components/NavBtn';
import { GalleryIcon } from '../components/svgs/GalleryIcon';
import { useAppContext } from '../context/app-data/useAppContext';
import { ThemeContext } from '../context/theme/Theme';
import { motion } from 'motion/react';

import './Presentation.css';

function Presentation() {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const location = useLocation();
  const { topicID, subtopicID, accentColor } = location.state;
  const { screens } = useAppContext();
  const { theme, contrastColor } = useContext(ThemeContext);
  const subtopic = screens.home.topics[topicID].subtopics[subtopicID];

  const title = subtopic.title;
  const content = subtopic.periphrasis.description;
  const photos = subtopic.periphrasis.photos;

  const openGallery = () => {
    setIsGalleryOpen((prevState) => !prevState);
  };
  const GalleryIconStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '40px',
    height: '35px',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: theme === 'normal' ? '#fff' : contrastColor,
    borderLeftStyle: 'solid',
    borderLeftWidth: '9px',
    borderLeftColor: theme === 'normal' ? '#fff' : contrastColor,
    color: theme === 'normal' ? '#fff' : contrastColor,
    backgroundColor: '#000',
    position: 'relative',
    top: '50px',
    left: '90%',
    boxShadow: '2px 2px 3px 1px rgba(0, 0, 0, 1)',
  };
  const strokeColor = theme === 'normal' ? '#fff' : contrastColor;

  const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  };

  return (
    <motion.div
      className="Presentation"
      style={{ color: theme === 'normal' ? accentColor : contrastColor }}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="Presentation-container">
        <div className="Presentation__description">
          <div className="Presentation-container__title header-font font-transition">
            <div
              className="Presentation-container__accent"
              style={{
                backgroundColor: theme === 'normal' ? accentColor : contrastColor,
                transition: 'background-color 300ms ease',
              }}
            />
            <div>{title}</div>
          </div>
          <div className="Presentation-container__content content-font font-transition">
            <div
              dangerouslySetInnerHTML={{
                // add unbreakable space to single letters aiouwzAIUOWZ
                __html: content.replace(/(\s)([aiouwzAIUOWZ])(\s)/g, '\u00A0$2\u00A0'),
              }}
            />
          </div>
        </div>
        <div className="Presentation__gallery" onClick={() => openGallery()}>
          <div className="Presentation__img-container photocaption-font">
            <NavBtn style={GalleryIconStyle} svg={<GalleryIcon strokeColor={strokeColor} />} />
            <img src={photos[0].photo} alt="placeholder" />
            <span className="font-transition">{photos[0].photocaption}</span>
          </div>
        </div>
      </div>
      {isGalleryOpen && (
        <div className="Gallery-modal">
          <Gallery
            photos={photos}
            accentColor={accentColor}
            contrastColor={contrastColor}
            openGallery={() => openGallery()}
          />
        </div>
      )}
    </motion.div>
  );
}

export default Presentation;

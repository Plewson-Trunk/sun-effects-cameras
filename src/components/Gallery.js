import React, { useContext } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import Captions from 'yet-another-react-lightbox/plugins/captions';
import NavBtn from './NavBtn';
import { PrevArrow } from './svgs/PrevArrow';
import { NextArrow } from './svgs/NextArrow';
import { CloseIcon } from './svgs/CloseIcon';
import { ThemeContext } from '../context/theme/Theme';
import { motion } from 'motion/react';

import './Gallery.css';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/captions.css';

function Gallery({ photos, openGallery, accentColor, contrastColor }) {
  const { theme } = useContext(ThemeContext);

  

  const ButtonStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '80px',
    height: '70px',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: theme === 'normal' ? '#fff' : contrastColor,
    borderLeftStyle: 'solid',
    borderLeftWidth: '9px',
    borderLeftColor: theme === 'normal' ? '#fff' : contrastColor,
    backgroundColor: '#000',
  };
  const strokeColor = theme === 'normal' ? '#fff' : contrastColor;
  return (
    <div 
    className="Gallery"
    >
      <div className="Gallery-swiper_container">
        <Lightbox
          plugins={[Captions]}
          open={openGallery}
          close={() => openGallery()}
          slides={[
            ...photos.map((photo) => ({ src: photo.photo, description: photo.photocaption })),
          ]}
          render={{
            iconNext: () => (
              <NavBtn style={ButtonStyle} svg={<NextArrow strokeColor={strokeColor} />} />
            ),
            iconPrev: () => (
              <NavBtn style={ButtonStyle} svg={<PrevArrow strokeColor={strokeColor} />} />
            ),
            iconClose: () => (
              <NavBtn style={ButtonStyle} svg={<CloseIcon strokeColor={strokeColor} />} />
            ),
          }}
          styles={{
            captionsDescription: { color: strokeColor },
            slide: {
              display: 'flex',
              flexDirection: 'column',
              backgroundColor: 'rgb(0, 0, 0, 0.8)',
            },
            captionsDescriptionContainer: { position: 'relative', maxWidth: '1000px' },
          }}
        />
      </div>
    </div>
  );
}

export default Gallery;

import React, { useEffect, useRef, useContext } from 'react';
import { tns } from 'tiny-slider/src/tiny-slider';
import { ThemeContext } from '../context/theme/Theme';

import 'tiny-slider/dist/tiny-slider.css';
import './TopicGallery.css';

const TopicGallery = ({ goToSection, home, accentColors }) => {
  const sliderRef = useRef(null);
  const sliderInstance = useRef(null);
  const { theme } = useContext(ThemeContext);

  const contrastColor = 'var(--contrast-color)';

  useEffect(() => {
    // Prevent multiple initializations
    if (sliderRef.current && !sliderInstance.current) {
      sliderInstance.current = tns({
        container: '.slider',
        items: 2.5,
        nav: false,
        controls: false,
        mouseDrag: true,
        swipeAngle: false,
        loop: false,
      });
    }

    // Attach click events to each slide
    const slides = sliderRef.current.querySelectorAll('.tns-item');
    slides.forEach((slide, i) => {
      slide.addEventListener('click', () => goToSection(i, accentColors[i] ? accentColors[i] : accentColors[accentColors.length - 1]))
    })
    // Cleanup: Destroy the slider instance on component unmount
    return () => {
      if (sliderInstance.current) {
        sliderInstance.current.destroy();
        sliderInstance.current = null;
      }
    };
  }, []);



  return (
    <div className="TopicGallery">
      <div className="TopicGallery-container">
        <div ref={sliderRef} class="slider">
          {home.topics.map((topic, index) => {
          const currentAccentColor = accentColors[index] ? accentColors[index] : accentColors[accentColors.length - 1]
          return (
            
            <div
              className="TopicGallery-section "
              key={index}              
              style={{ color: theme === 'normal' ? currentAccentColor : contrastColor }}
            >
              <img src={topic.photo} alt={`slide ${index + 1}`} />
              <div
                className="TopicGallery-section__accent font-transition "
                style={
                  { backgroundColor: theme === 'normal' ? currentAccentColor : contrastColor,
                    transition: 'background-color ease 300ms '
                   }
                }
              />
              <div className="TopicGallery-section-caption section-font font-transition"> {topic.caption}</div>
            </div>
          )})}
        </div>
      </div>
    </div>
  );
};

export default TopicGallery;

// {home.topics.map((topic, index) => (
//   <div
//     className="TopicGallery-section"
//     key={index}
//     onClick={() => goToSection(index, accentColors[index], topic.subtopics )}
//     style={{ color: accentColors[index] }}
//   >
//     <div className="img-blend-overlay">
//       <img src={topic.photo} alt={`slide ${index + 1}`} />
//     </div>
//     <div
//       className="TopicGallery-section__accent"
//       style={{ backgroundColor: accentColors[index] }}
//     />
//     <div className="TopicGallery-section-caption"> {topic.caption}</div>
//   </div>
// ))}

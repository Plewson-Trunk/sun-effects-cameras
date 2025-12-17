import React, { useContext } from 'react';
import NavBtn from './NavBtn';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/app-data/useAppContext';
import { ThemeContext } from '../context/theme/Theme';
import { motion } from 'motion/react';
import { Home } from './svgs/Home';
import { Contrast } from './svgs/Contrast';
import { PrevArrow } from './svgs/PrevArrow';
import { ZoomIn } from './svgs/ZoomIn';

import './Nav.css';

function Nav({ setLang, setFont, setTheme }) {
  const navigation = useNavigate();
  const location = useLocation();
  const handleHome = () => navigation('/');
  const handleBack = () => navigation(-1);
  const { currentLang, langList, setCurrentLang, toggleFontThreeStates } = useAppContext();
  const { toggleTheme, theme } = useContext(ThemeContext);

  const themeColor = theme === 'normal' ? '#fff' : 'var(--contrast-color)';
  const ButtonStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '80px',
    height: '70px',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: themeColor,
    borderLeftStyle: 'solid',
    borderLeftWidth: '9px',
    borderLeftColor: themeColor,
    color: themeColor,
    backgroundColor: '#000',
  };

  const ButtonActiveStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '80px',
    height: '70px',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: themeColor,
    borderLeftStyle: 'solid',
    borderLeftWidth: '9px',
    borderLeftColor: themeColor,
    color: '#000',
    backgroundColor: themeColor,
  };
  
  // --contrast-color
  return (
    <motion.nav
      className="Nav"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.6, duration: 0.3 }}
    >
      <div className="left-menu">
        {location.pathname === '/' ? (
          ''
        ) : (
          <NavBtn style={ButtonStyle} svg={<Home strokeColor={themeColor} />} action={handleHome} />
        )}

        {location.pathname === '/' ? (
          ''
        ) : (
          <NavBtn style={ButtonStyle} svg={<PrevArrow strokeColor={themeColor} />} action={handleBack} />
        )}
      </div>
      <div className="right-menu">
        <NavBtn style={ButtonStyle} svg={<Contrast strokeColor={themeColor} />} action={toggleTheme} />
        <NavBtn style={ButtonStyle} svg={<ZoomIn strokeColor={themeColor} />} action={toggleFontThreeStates} />
        <div className="lang-menu">
          {langList.map((lang) => (
            <NavBtn
              style={currentLang === lang.tag ? ButtonActiveStyle : ButtonStyle}
              lang={lang.tag}
              action={() => setCurrentLang(lang.tag)}
              key={`lang ${lang.tag}`}
            />
          ))}
        </div>
      </div>
    </motion.nav>
  );
}

export default Nav;

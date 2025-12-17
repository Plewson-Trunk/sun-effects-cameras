import React from 'react';
import { motion } from 'motion/react';

import './NavBtn.css';

const animations = {
  tap: {  scale: 0.95 }, 
 };

function NavBtn({ svg, lang, style, action }) {
  return (
    <motion.div
      className="NavBtn"
      style={style}
      onClick={action}
      variants={animations}
      whileTap="tap"
    >
      <div className="NavBtn-border">{svg ? svg : lang.toUpperCase()}</div>
    </motion.div>
  );
}

export default NavBtn;

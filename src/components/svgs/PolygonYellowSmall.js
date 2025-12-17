import React from 'react';
import { motion } from 'framer-motion';

function PolygonYellowSmall({ className }) {
  const variants = {
    init: {
      y: -200,
    },
    enter: {
      y: 0,
      transition: { delay: 0.5, type: 'linear', duration: 0.3 },
    },
    exit: {
      y: -200,
    },
  };

  return (
    <motion.div className={className} variants={variants} initial="init" animate="enter" exit="exit">
      <svg
        width="201"
        height="183"
        viewBox="0 0 201 183"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M130.534 164.98C117.185 188.1 83.8146 188.1 70.4662 164.98L5.3931 52.27C-7.95524 29.15 8.73018 0.25001 35.4269 0.250012L165.573 0.250024C192.27 0.250026 208.955 29.15 195.607 52.27L130.534 164.98Z"
          fill="url(#paint0_linear_53_1973)"
        />
        <defs>
          <linearGradient
            id="paint0_linear_53_1973"
            x1="245"
            y1="72.5"
            x2="-35.3112"
            y2="23.1486"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FFCF3D" />
            <stop offset="1" stopColor="#EE5E22" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
}

export default PolygonYellowSmall;

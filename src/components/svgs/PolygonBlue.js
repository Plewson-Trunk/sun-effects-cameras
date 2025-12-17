import React from 'react';
import { motion } from 'framer-motion';

function PolygonBlue({ className }) {
  const variants = {
    init: {
      y: -400,
    },
    enter: {
      y: 0,
      transition: { delay: 0.3, type: 'linear', duration: 0.3 },
    },
    exit: {
      y: -400,
    },
  };
  return (
    <motion.div className={className} variants={variants} initial="init" animate="enter" exit="exit">
      <svg
        width="612"
        height="426"
        viewBox="0 0 612 426"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M305.752 20.6298L554.616 0L554.582 0.0154465L535.909 39.709L611.505 45.9756L372.039 391.135C355.813 414.515 330.628 425.601 305.753 425.162C280.877 425.601 255.692 414.515 239.465 391.135L0 45.9756L75.5957 39.709L56.9227 0.0154465L56.8892 0L305.752 20.6298Z"
          fill="url(#paint0_linear_53_2008)"
        />
        <defs>
          <linearGradient
            id="paint0_linear_53_2008"
            x1="3.3395e-06"
            y1="212.587"
            x2="574.659"
            y2="358.1"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#4AD9EA" />
            <stop offset="1" stopColor="#3365E2" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
}

export default PolygonBlue;

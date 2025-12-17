import React from 'react';
import { motion } from 'framer-motion';

function PolygonRightBottomCorner({ className }) {
  const variants = {
    init: {
      y: 400,
      x: 300,
    },
    enter: {
      y: 0,
      x: 0,
      transition: { delay: 0.3, type: 'linear', duration: 0.3 },
    },
    exit: {
      y: 400,
      x: 300,
    },
  };
  return (
    <motion.div className={className} variants={variants} initial="init" animate="enter" exit="exit">
      <svg
        width="183"
        height="352"
        viewBox="0 0 183 352"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M1.13134 69.9315C-6.11671 24.3158 38.7338 -12.0403 81.8622 4.49059L366.261 113.499C409.39 130.03 418.45 187.05 382.569 216.135L145.966 407.927C110.085 437.012 56.1747 416.348 48.9267 370.733L1.13134 69.9315Z"
          fill="url(#paint0_linear_83_1782)"
        />
        <defs>
          <linearGradient
            id="paint0_linear_83_1782"
            x1="-58.7038"
            y1="383.415"
            x2="450.75"
            y2="100.517"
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

export default PolygonRightBottomCorner;

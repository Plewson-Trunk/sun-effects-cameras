import React from 'react';

function MainButton({ fillCircle = '#fcc239', fillArrows = '#fff', width, height }) {
  return (
    <div>
      <svg
        width="134"
        height="134"
        viewBox="0 0 134 134"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: 'relative', width: width, height: height }}
      >
        <circle cx="67" cy="67" r="67" fill={fillCircle} />
        <path
          d="M53.8528 82.1698L50.566 78.6302L61.3068 67L50.566 55.3698L53.8528 51.8302L67.9391 67L53.8528 82.1698ZM69.3477 82.1698L66.0609 78.6302L76.8017 67L66.0609 55.3698L69.3477 51.8302L83.434 67L69.3477 82.1698Z"
          fill={fillArrows}
        />
      </svg>
    </div>
  );
}

export default MainButton;

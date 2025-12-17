import React from 'react';

import './CloseBtn.css';

function CloseBtn({ className }) {
  return (
    <div className="CloseBtn">
      <div className="CloseBtn-line">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5.33366 26.6667L26.667 5.33334M5.33366 5.33335L26.667 26.6667"
            stroke="white"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

export default CloseBtn;

import React, { useContext } from 'react';
import { ThemeContext } from '../context/theme/Theme';

function HomeButton({ className, handleHome }) {
  const { theme } = useContext(ThemeContext);
  return (
    <div className={className} onClick={handleHome}>
      <svg width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M10.1475 3.195L4.08375 7.92C3.07125 8.7075 2.25 10.3837 2.25 11.655V19.9912C2.25 22.6012 4.37625 24.7387 6.98625 24.7387H20.0138C22.6238 24.7387 24.75 22.6012 24.75 20.0025V11.8125C24.75 10.4512 23.8388 8.7075 22.725 7.93125L15.7725 3.06C14.1975 1.9575 11.6663 2.01375 10.1475 3.195Z"
          stroke={theme === 'normal' ? '#3D4754' : '#000'}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.5 20.2388V16.8638"
          stroke={theme === 'normal' ? '#3D4754' : '#000'}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default HomeButton;

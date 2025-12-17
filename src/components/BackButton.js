import React, { useContext } from 'react';
import { ThemeContext } from '../context/theme/Theme';

function BackButton({ className, handleBack }) {
  const { theme } = useContext(ThemeContext);
  return (
    <div className={className} onClick={handleBack}>
      <svg width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M10.125 24.75H16.875C22.5 24.75 24.75 22.5 24.75 16.875V10.125C24.75 4.5 22.5 2.25 16.875 2.25H10.125C4.5 2.25 2.25 4.5 2.25 10.125V16.875C2.25 22.5 4.5 24.75 10.125 24.75Z"
          stroke={theme === 'normal' ? '#3D4754' : '#000'}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.9175 17.4712L10.9575 13.5L14.9175 9.52875"
          stroke={theme === 'normal' ? '#3D4754' : '#000'}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default BackButton;

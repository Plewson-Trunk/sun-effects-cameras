import React, { useContext } from 'react';
import { ThemeContext } from '../context/theme/Theme';

function ThemeButton({ className, toggleTheme }) {
  const { theme } = useContext(ThemeContext);
  return (
    <div className={className} onClick={toggleTheme}>
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle
          cx="14"
          cy="14"
          r="13"
          stroke={theme === 'normal' ? '#3D4754' : '#000'}
          strokeWidth="1.5"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M6.32822 21.0218L21.0218 6.32823C19.1716 4.63388 16.7065 3.60001 14 3.60001C8.25624 3.60001 3.6 8.25624 3.6 14C3.6 16.7065 4.63387 19.1716 6.32822 21.0218Z"
          fill={theme === 'normal' ? '#3D4754' : '#000'}
        />
      </svg>
    </div>
  );
}

export default ThemeButton;

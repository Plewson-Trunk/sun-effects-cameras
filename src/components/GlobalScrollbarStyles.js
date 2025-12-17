import React, { useEffect, useContext } from 'react';
import { ThemeContext } from '../context/theme/Theme';



function GlobalScrollbarStyles() {

  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    // Create a <style> tag
    const style = document.createElement('style');
    const normal = `
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
            background: rgb(255, 255, 255, 0.2);
            border-radius: 10px;
            width: 1px;
            box-shadow: inset 0px 0px 0px 3px rgb(0, 0, 0); 
        }

         ::-webkit-scrollbar-thumb {
            width: 5px;
            height: 30px;
            background: #fff;
            border-radius: 3px;
        }`
        const contrast = `
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: rgb(255, 255, 255, 0.2);
          border-radius: 10px;
          width: 1px;
          box-shadow: inset 0px 0px 0px 3px rgb(0, 0, 0); 
        }

         ::-webkit-scrollbar-thumb {
          width: 5px;
          height: 30px;
          background: var(--contrast-color);
          border-radius: 3px;
        }`
    style.textContent = theme === 'normal' ? normal : contrast;

    // Append the style tag to the document head
    document.head.appendChild(style);

    // Cleanup: Remove the style tag on component unmount
    return () => {
      document.head.removeChild(style);
    };
  }, [theme]);

  return null; // This component does not render anything
}

export default GlobalScrollbarStyles;

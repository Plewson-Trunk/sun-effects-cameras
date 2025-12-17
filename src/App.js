import React, { useState, useEffect } from 'react';
import { useAppContext } from './context/app-data/useAppContext';
import AnimatedRoutes from './helpers/AnimatedRoutes';
import GlobalScrollbarStyles from './components/GlobalScrollbarStyles';

import './App.css';

function App() {
  const [fontComponent, setFontComponent] = useState(0);
  const { threeStatesCurrentFont } = useAppContext();

  useEffect(() => {
    const setComponentValue = () => {
      document.documentElement.style.setProperty('--font-component', `${fontComponent}px`);
    };
    switch (threeStatesCurrentFont) {
      case 'normal':
        setFontComponent(0);
        setComponentValue();
        break;
      case 'big':
        setFontComponent(5);
        setComponentValue();
        break;
      case 'large':
        setFontComponent(15);
        setComponentValue();
        break;
      default:
        setFontComponent(0);
    }
  }, [threeStatesCurrentFont, fontComponent]);

  return (
    <div className="App">
      {/* <GlobalScrollbarStyles /> */}
      <AnimatedRoutes />
    </div>
  );
}

export default App;

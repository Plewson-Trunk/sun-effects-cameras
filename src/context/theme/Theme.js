import React, { createContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

// get initial theme from localStorage and set default
const getTheme = () => {
  const theme = localStorage.getItem('theme');
  if (!theme) {
    // Default theme is taken as normal
    localStorage.setItem('theme', 'normal');
    return 'normal';
  } else {
    return theme;
  }
};

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(getTheme);
  function toggleTheme() {
    if (theme === 'normal') {
      setTheme('contrast');
    } else {
      setTheme('normal');
    }
  }

  // refresh theme in localStorage on theme change
  useEffect(() => {
    const refreshTheme = () => {
      localStorage.setItem('theme', theme);
    };
    refreshTheme();
    console.log(theme);
  }, [theme]);

  const contrastColor = 'var(--contrast-color)';

  return (
    <ThemeContext.Provider
      value = {{
        theme: theme,
        setTheme: setTheme,
        toggleTheme: toggleTheme,
        contrastColor: contrastColor,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export { ThemeContext, ThemeProvider, getTheme };

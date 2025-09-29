// ThemeContext.js
import { UiProvider, CssBaseline, Themes } from '@helpdice/theme';
import React, { createContext, useState, useEffect, useContext } from 'react';
import { IconProvider } from '@helpdice/icons';

const ThemeContext = createContext();

export const useThemeContext = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  // Load theme from localStorage, or use 'light' by default
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('app-theme') || 'light';
  });

  const myTheme1 = Themes.createFromDark({
    type: 'coolTheme',
    palette: {
      success: '',
      secondary: ''
    }
  });

  // Update localStorage whenever theme changes
  useEffect(() => {
    localStorage.setItem('app-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'coolTheme' : 'light'));
  };

  const value = {
    theme,
    toggleTheme
  };

  return (
    <ThemeContext.Provider value={value}>
      <UiProvider themes={[myTheme1]} themeType={value.theme}>
        <IconProvider size="20px" color="#898383ff">
          <CssBaseline />
          {children}
        </IconProvider>
      </UiProvider>
    </ThemeContext.Provider>
  );
};

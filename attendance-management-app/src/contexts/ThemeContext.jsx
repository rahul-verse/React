import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check if user has a saved preference
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    // Save preference to localStorage
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    
    // Update document class for Tailwind dark mode
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const theme = {
    isDarkMode,
    toggleTheme,
    // Color classes for easy component usage
    colors: {
      bg: isDarkMode ? 'bg-gray-900' : 'bg-gray-50',
      cardBg: isDarkMode ? 'bg-gray-800' : 'bg-white',
      text: isDarkMode ? 'text-gray-100' : 'text-gray-900',
      textSecondary: isDarkMode ? 'text-gray-300' : 'text-gray-600',
      border: isDarkMode ? 'border-gray-400' : 'border-gray-200',
      navBg: isDarkMode ? 'bg-gray-800' : 'bg-white',
      shadow: isDarkMode ? 'shadow-2xl shadow-black/10' : 'shadow-lg',
      hover: isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50',
      accent: 'bg-gradient-to-r from-purple-500 to-blue-500',
      accentHover: 'hover:from-purple-600 hover:to-blue-600'
    }
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContext;

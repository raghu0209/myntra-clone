import React, { useContext } from 'react';
import { ThemeContext } from '../../contexts/ThemeContext';
import { FaMoon, FaSun } from 'react-icons/fa';

const ThemeToggle = () => {
  const { theme, setTheme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  const toggle = () => setTheme(isDark ? 'light' : 'dark');

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className={`fixed right-5 bottom-5 z-50 flex items-center justify-center w-12 h-12 rounded-full shadow-lg transition-colors duration-200 bg-white dark:bg-gray-800 text-gray-800 dark:text-yellow-300`}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? <FaSun /> : <FaMoon />}
    </button>
  );
};

export default ThemeToggle;

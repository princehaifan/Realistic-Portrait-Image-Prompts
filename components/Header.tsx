import React from 'react';
import { Theme } from '../types';

interface HeaderProps {
  theme: Theme;
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  return (
    <header className="py-6 px-4 text-center border-b border-slate-300/80 dark:border-slate-700/50 relative">
      <div className="absolute top-1/2 right-4 md:right-6 -translate-y-1/2">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-slate-200/70 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:bg-slate-300/80 dark:hover:bg-slate-700/80 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
          aria-label="Toggle theme"
        >
          {theme === Theme.Dark ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>
      </div>
      <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-500">
        Realistic Portrait Image Prompts
      </h1>
      <p className="mt-2 text-md text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
        Generate highly detailed prompts for AI image models, tailored to your vision of gender, age, and appearance.
      </p>
    </header>
  );
};

export default Header;

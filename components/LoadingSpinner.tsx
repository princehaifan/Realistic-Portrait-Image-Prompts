import React from 'react';

interface LoadingSpinnerProps {
  message?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ message }) => {
  return (
    <div className="flex flex-col justify-center items-center my-10 gap-4">
      <div className="relative">
        <div className="w-12 h-12 border-4 border-indigo-500 border-solid rounded-full animate-spin border-t-transparent"></div>
        <div className="absolute top-0 left-0 w-12 h-12 border-4 border-slate-300 dark:border-slate-600 border-dashed rounded-full"></div>
      </div>
      {message && <p className="text-slate-500 dark:text-slate-400 text-center animate-pulse">{message}</p>}
    </div>
  );
};

export default LoadingSpinner;

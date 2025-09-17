import React from 'react';

interface GeneratedImageProps {
  imageUrl: string;
  onRegenerate: () => void;
  onSave: () => void;
  isLoading: boolean;
}

const GeneratedImage: React.FC<GeneratedImageProps> = ({ imageUrl, onRegenerate, onSave, isLoading }) => {
  return (
    <div className="max-w-3xl mx-auto bg-white/60 dark:bg-slate-800/60 backdrop-blur-2xl rounded-2xl shadow-lg border border-white/50 dark:border-slate-700/50">
      <div className="p-4 md:p-6 border-b border-slate-300 dark:border-slate-700 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">Generated Image</h2>
      </div>
      <div className="p-4 md:p-6">
        <div className="aspect-square bg-slate-200 dark:bg-slate-900 rounded-lg overflow-hidden mb-4 border border-slate-300 dark:border-slate-700">
            <img src={imageUrl} alt="AI generated portrait" className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={onRegenerate}
            disabled={isLoading}
            className="w-full flex-1 bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-white font-bold py-3 px-4 rounded-lg hover:bg-slate-400/80 dark:hover:bg-slate-600 focus:outline-none focus:ring-4 focus:ring-slate-500/50 transition-all duration-300 ease-in-out disabled:bg-slate-300 dark:disabled:bg-slate-600 disabled:cursor-not-allowed disabled:text-slate-500 dark:disabled:text-slate-400 flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5M4 4l1.5 1.5A9 9 0 0121.5 12M20 20l-1.5-1.5A9 9 0 012.5 12" />
            </svg>
            Regenerate
          </button>
          <button
            onClick={onSave}
            disabled={isLoading}
            className="w-full flex-1 bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 transition-all duration-300 ease-in-out disabled:bg-slate-300 dark:disabled:bg-slate-600 disabled:cursor-not-allowed disabled:text-slate-500 dark:disabled:text-slate-400 flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Save Image
          </button>
        </div>
      </div>
    </div>
  );
};

export default GeneratedImage;

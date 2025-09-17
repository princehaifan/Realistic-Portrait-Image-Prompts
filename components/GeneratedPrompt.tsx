import React, { useState, useCallback } from 'react';

interface GeneratedPromptProps {
  prompt: string;
}

const GeneratedPrompt: React.FC<GeneratedPromptProps> = ({ prompt }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(prompt).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [prompt]);

  return (
    <div className="max-w-3xl mx-auto mt-8 bg-white/60 dark:bg-slate-800/60 backdrop-blur-2xl rounded-2xl shadow-lg border border-white/50 dark:border-slate-700/50">
      <div className="p-4 md:p-6 border-b border-slate-300 dark:border-slate-700 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">Generated Prompt</h2>
        <button
          onClick={handleCopy}
          className="px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 flex items-center gap-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-800 focus:ring-indigo-500"
        >
          {copied ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
             </svg>
          )}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <div className="p-4 md:p-6">
        <p className="text-slate-600 dark:text-slate-300 font-mono text-sm md:text-base leading-relaxed">{prompt}</p>
      </div>
    </div>
  );
};

export default GeneratedPrompt;

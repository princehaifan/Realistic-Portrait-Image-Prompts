import React from 'react';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

const TextArea: React.FC<TextAreaProps> = ({ label, name, ...props }) => {
  return (
    <div>
      <label htmlFor={name} className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        {...props}
        className="bg-white/50 dark:bg-slate-900/70 border border-slate-400 dark:border-slate-600 text-slate-900 dark:text-slate-200 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5 transition-colors duration-200 placeholder-slate-500 dark:placeholder-slate-400"
      />
    </div>
  );
};

export default TextArea;

import React from 'react';

interface SelectInputProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: string[];
}

const SelectInput: React.FC<SelectInputProps> = ({ label, name, options, ...props }) => {
  return (
    <div>
      <label htmlFor={name} className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>
      <select
        id={name}
        name={name}
        {...props}
        className="bg-white/50 dark:bg-slate-900/70 border border-slate-400 dark:border-slate-600 text-slate-900 dark:text-slate-200 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5 transition-colors duration-200"
      >
        {options.map(option => (
          <option key={option} value={option} className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200">{option}</option>
        ))}
      </select>
    </div>
  );
};

export default SelectInput;

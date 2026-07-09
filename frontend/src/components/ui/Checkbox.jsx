import React from 'react';

export default function Checkbox({
  label,
  id,
  checked,
  onChange,
  className = '',
  ...props
}) {
  return (
    <div className={`flex items-center select-none ${className}`}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 text-brand-500 border-slate-200 rounded focus:ring-brand-500 cursor-pointer"
        {...props}
      />
      {label && (
        <label htmlFor={id} className="ml-2.5 text-xs text-slate-500 cursor-pointer">
          {label}
        </label>
      )}
    </div>
  );
}

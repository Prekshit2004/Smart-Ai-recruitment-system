import React from 'react';

export default function Input({
  label,
  id,
  type = 'text',
  placeholder,
  value,
  onChange,
  required = false,
  error = '',
  icon: Icon,
  className = '',
  ...props
}) {
  return (
    <div className={`space-y-1.5 w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="text-xs font-semibold text-slate-650 block select-none">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
            <Icon className="h-4.5 w-4.5" />
          </div>
        )}
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={`w-full px-4 py-2.5 border rounded-input text-xs focus-ring bg-slate-50/50 focus:bg-white focus:border-brand-400 transition-all ${
            Icon ? 'pl-10' : ''
          } ${
            error 
              ? 'border-red-300 focus-visible:ring-red-400 focus:border-red-400' 
              : 'border-slate-200'
          }`}
          {...props}
        />
      </div>
      {error && (
        <p className="text-[10px] font-semibold text-red-500 mt-1 animate-pulse-slow">
          {error}
        </p>
      )}
    </div>
  );
}

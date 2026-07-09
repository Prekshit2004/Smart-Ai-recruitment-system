import React from 'react';

export default function Button({
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  disabled = false,
  icon: Icon,
  className = '',
  onClick,
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-input transition-all duration-200 focus-ring select-none';
  
  const variants = {
    primary: 'bg-brand-500 hover:bg-brand-600 text-white shadow-active border border-transparent disabled:bg-brand-300',
    secondary: 'bg-brand-50 text-brand-650 hover:bg-brand-100 border border-transparent disabled:bg-slate-50 disabled:text-slate-400',
    outline: 'border border-slate-200 hover:bg-slate-50 text-slate-700 bg-white disabled:bg-slate-50 disabled:text-slate-400',
    text: 'text-brand-500 hover:text-brand-650 hover:underline p-0 border-transparent bg-transparent disabled:text-slate-400',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4.5 py-2.5 text-xs',
    lg: 'px-6 py-3 text-sm',
  };

  const widthStyle = fullWidth ? 'w-full' : '';
  const loadingStyle = isLoading ? 'opacity-80 cursor-wait' : '';
  const disabledStyle = disabled || isLoading ? 'pointer-events-none opacity-60' : 'cursor-pointer';

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthStyle} ${loadingStyle} ${disabledStyle} ${className}`}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin -ml-1 mr-2.5 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {!isLoading && Icon && <Icon className="mr-2 h-4 w-4 shrink-0" />}
      <span>{children}</span>
    </button>
  );
}

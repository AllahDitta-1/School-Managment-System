import React from 'react';

/**
 * Pro Badge Component
 * 
 * @param {string} variant - 'primary', 'success', 'warning', 'danger', 'neutral', 'info'
 * @param {string} size - 'sm', 'md', 'lg'
 * @param {LucideIcon} icon - Optional icon component
 * @param {string} className - Extra classes
 */
const Badge = ({ 
  children, 
  variant = 'neutral', 
  size = 'md', 
  icon: Icon, 
  className = '', 
  ...props 
}) => {

  // --- STYLE CONFIGURATIONS ---
  
  const baseStyles = "inline-flex items-center justify-center font-bold border transition-colors whitespace-nowrap";

  const variants = {
    primary: "bg-indigo-50 text-indigo-700 border-indigo-100",
    success: "bg-emerald-50 text-emerald-700 border-emerald-100",
    warning: "bg-amber-50 text-amber-700 border-amber-100",
    danger:  "bg-rose-50 text-rose-700 border-rose-100",
    info:    "bg-sky-50 text-sky-700 border-sky-100",
    neutral: "bg-slate-100 text-slate-600 border-slate-200",
    dark:    "bg-slate-800 text-slate-200 border-slate-700",
  };

  const sizes = {
    sm: "text-[10px] px-2 py-0.5 rounded-md gap-1",
    md: "text-xs px-2.5 py-1 rounded-lg gap-1.5",
    lg: "text-sm px-3 py-1.5 rounded-xl gap-2",
  };

  return (
    <span 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {/* Optional Dot Indicator for 'success' or 'danger' if no icon is provided */}
      {!Icon && (variant === 'success' || variant === 'danger') && (
        <span className={`w-1.5 h-1.5 rounded-full ${variant === 'success' ? 'bg-emerald-500' : 'bg-rose-500'} animate-pulse`}></span>
      )}

      {/* Render Icon if passed */}
      {Icon && <Icon size={size === 'sm' ? 10 : 14} strokeWidth={2.5} />}
      
      {children}
    </span>
  );
};

export default Badge;
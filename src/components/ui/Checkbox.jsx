import React from "react";
import { Check } from "lucide-react";

const Checkbox = ({
  label,
  checked,
  onChange,
  disabled = false,
  className = "",
  id,
  ...props
}) => {
  // Generate a random ID if none provided (for label association)
  const inputId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`flex items-start gap-3 ${className}`}>
      <div className="relative flex items-center h-5">
        <input
          id={inputId}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="peer sr-only" // Hide default checkbox
          {...props}
        />
        
        {/* Custom Box */}
        <div
          className={`
            w-5 h-5 rounded-md border-2 transition-all duration-200 ease-out flex items-center justify-center
            focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2
            
            ${checked 
              ? "bg-indigo-600 border-indigo-600 shadow-sm shadow-indigo-200" 
              : "bg-white border-slate-300 hover:border-indigo-400 hover:bg-slate-50"
            }
            
            ${disabled 
              ? "opacity-50 cursor-not-allowed bg-slate-100 border-slate-200" 
              : "cursor-pointer"
            }
          `}
          onClick={() => !disabled && onChange({ target: { checked: !checked } })}
        >
          {/* Checkmark Icon (Animated) */}
          <Check
            size={14}
            strokeWidth={3}
            className={`
              text-white transition-all duration-200 transform
              ${checked ? "scale-100 opacity-100" : "scale-50 opacity-0"}
            `}
          />
        </div>
      </div>

      {/* Label Text */}
      {label && (
        <label
          htmlFor={inputId}
          className={`
            text-sm font-medium select-none cursor-pointer leading-5 pt-0.5
            ${disabled ? "text-slate-400 cursor-not-allowed" : "text-slate-700 hover:text-slate-900"}
          `}
        >
          {label}
        </label>
      )}
    </div>
  );
};

export default Checkbox;
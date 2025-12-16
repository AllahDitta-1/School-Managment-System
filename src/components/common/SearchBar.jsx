import React from 'react';
import { Search, X, Loader2 } from 'lucide-react';

/**
 * Pro Search Bar Component
 * 
 * @param {string} value - The current value of the input
 * @param {function} onChange - Function(e) to handle changes
 * @param {string} placeholder - Placeholder text
 * @param {boolean} isLoading - Shows a spinner instead of the search icon
 * @param {function} onClear - Optional function to clear search explicitly
 * @param {string} className - Additional CSS classes for the container
 */
const SearchBar = ({ 
  value, 
  onChange, 
  placeholder = "Search...", 
  isLoading = false, 
  onClear,
  className = ""
}) => {

  const handleClear = () => {
    // Create a fake event to reset value if parent expects an event
    const event = { target: { value: '' } };
    onChange(event);
    if (onClear) onClear();
  };

  return (
    <div className={`relative group w-full ${className}`}>
      
      {/* --- LEFT ICON (Search or Loading) --- */}
      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
        {isLoading ? (
          <Loader2 className="h-5 w-5 text-indigo-500 animate-spin" />
        ) : (
          <Search className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors duration-300" />
        )}
      </div>

      {/* --- INPUT FIELD --- */}
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="
          block w-full pl-11 pr-10 py-3 
          bg-white border border-slate-200 rounded-xl 
          text-sm font-semibold text-slate-700 placeholder:text-slate-400
          shadow-sm transition-all duration-200
          focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 
          hover:border-slate-300
        "
      />

      {/* --- RIGHT ACTION (Clear Button) --- */}
      {value && !isLoading && (
        <button
          onClick={handleClear}
          className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer text-slate-400 hover:text-slate-600 transition-colors"
          type="button"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
import React from 'react';
import { Search, Filter, X, ChevronDown } from 'lucide-react';

/**
 * Reusable Filter & Search Bar
 * 
 * @param {string} searchTerm - Current value of search input
 * @param {function} onSearchChange - Function(e) to handle input change
 * @param {string} placeholder - Placeholder text for search
 * @param {array} filterOptions - Array of filter objects: 
 *    [{ key: 'status', label: 'Status', options: [{value: 'active', label: 'Active'}] }]
 * @param {object} activeFilters - Current state of filters: { status: 'active' }
 * @param {function} onFilterChange - Function(key, value) when a dropdown changes
 * @param {function} onReset - Function to clear all filters
 */
const FilterBar = ({ 
  searchTerm, 
  onSearchChange, 
  placeholder = "Search...", 
  filterOptions = [], 
  activeFilters = {}, 
  onFilterChange, 
  onReset 
}) => {

  const hasActiveFilters = Object.values(activeFilters).some(val => val !== '') || searchTerm;

  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
      
      {/* --- SEARCH INPUT --- */}
      <div className="relative w-full md:w-96 group">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
          <Search size={18} />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={onSearchChange}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 font-medium placeholder:text-slate-400 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all"
        />
      </div>

      {/* --- FILTERS SECTION --- */}
      <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
        
        {filterOptions.map((filter) => (
          <div key={filter.key} className="relative group">
            {/* Custom Select Wrapper */}
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
              <Filter size={16} />
            </div>
            
            <select
              value={activeFilters[filter.key] || ''}
              onChange={(e) => onFilterChange(filter.key, e.target.value)}
              className="appearance-none pl-9 pr-8 py-2.5 bg-white border border-slate-200 text-slate-600 text-sm font-semibold rounded-lg hover:border-indigo-300 hover:text-indigo-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 cursor-pointer transition-all outline-none min-w-[140px]"
            >
              <option value="">{filter.label}</option>
              {filter.options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            
            {/* Custom Chevron Icon */}
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
              <ChevronDown size={14} strokeWidth={2.5} />
            </div>
          </div>
        ))}

        {/* --- RESET BUTTON --- */}
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
          >
            <X size={16} />
            <span className="hidden sm:inline">Reset</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default FilterBar;
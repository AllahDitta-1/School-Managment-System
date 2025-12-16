import React from 'react';
import { 
  Calendar, Filter, ChevronDown, Download, Users 
} from 'lucide-react';

const AttendanceFilterBar = ({ 
  date, setDate, 
  classId, setClassId,
  onExport 
}) => {
  return (
    <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-3 sticky top-4 z-20 backdrop-blur-xl bg-white/90">
      
      {/* Date Picker */}
      <div className="relative group w-full md:w-auto">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
          <Calendar size={18} />
        </div>
        <input 
          type="date" 
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border-none rounded-xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all cursor-pointer"
        />
      </div>

      {/* Class Selector */}
      <div className="relative w-full md:w-auto">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
          <Users size={18} />
        </div>
        <select 
          value={classId}
          onChange={(e) => setClassId(e.target.value)}
          className="w-full appearance-none pl-10 pr-10 py-2.5 bg-slate-50 border-none rounded-xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all cursor-pointer"
        >
          <option value="all">All Classes</option>
          <option value="10-A">Class 10 - Section A</option>
          <option value="10-B">Class 10 - Section B</option>
          <option value="9-A">Class 9 - Section A</option>
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
      </div>

      {/* Actions */}
      <div className="flex gap-2 w-full md:w-auto">
        <button 
          onClick={onExport}
          className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-indigo-600 hover:border-indigo-200 transition-all shadow-sm"
        >
          <Download size={16} /> Export Report
        </button>
        
        <button className="flex-none p-2.5 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-colors">
          <Filter size={18} />
        </button>
      </div>

    </div>
  );
};

export default AttendanceFilterBar;
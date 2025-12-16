import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, ChevronRight, User } from 'lucide-react';

const ClassSectionList = ({ sections = [] }) => {
  const navigate = useNavigate();

  // Handle empty state
  if (!sections || sections.length === 0) {
    return (
      <div className="p-6 text-center text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-200">
        No sections found.
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
        <h3 className="font-bold text-slate-800">Class Sections</h3>
        <span className="text-xs font-semibold bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full">
          {sections.length} Active
        </span>
      </div>

      <div className="divide-y divide-slate-100">
        {sections.map((section) => (
          <div 
            key={section.id} 
            onClick={() => navigate(`/classes/${section.id}`)}
            className="group flex items-center justify-between p-4 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {/* Left Info */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-lg border border-indigo-100">
                {section.name.charAt(0)}
              </div>
              
              <div>
                <h4 className="text-sm font-bold text-slate-700 group-hover:text-indigo-600 transition-colors">
                  {section.name} - {section.section}
                </h4>
                <div className="flex items-center gap-3 mt-1">
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <User size={12} /> {section.teacher || 'No Teacher'}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <Users size={12} /> {section.students || 0} Students
                  </span>
                </div>
              </div>
            </div>

            {/* Right Action */}
            <ChevronRight size={18} className="text-slate-300 group-hover:text-indigo-500 transition-colors" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClassSectionList;
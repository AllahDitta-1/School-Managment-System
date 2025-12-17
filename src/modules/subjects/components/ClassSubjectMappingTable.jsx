import React from 'react';
import { BookOpen, User, Edit2, Trash2, MoreHorizontal } from 'lucide-react';

const ClassSubjectMappingTable = ({ mappings, onEdit, onDelete }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col">
      
      {/* --- MOBILE VIEW: Cards (Visible on small screens) --- */}
      <div className="block md:hidden p-4 space-y-3">
        {mappings.length === 0 ? (
          <div className="text-center py-8 text-slate-400 text-sm italic bg-slate-50 rounded-xl border border-dashed border-slate-200">
            No subjects assigned yet.
          </div>
        ) : (
          mappings.map((mapping) => (
            <div key={mapping.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm relative">
              
              {/* Header: Subject & Actions */}
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">
                    <BookOpen size={18} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-0.5">Subject</span>
                    <span className="font-bold text-slate-800 text-sm">{mapping.subjectName}</span>
                  </div>
                </div>

                {/* Actions (Always visible on mobile) */}
                <div className="flex gap-1">
                  <button 
                    onClick={() => onEdit(mapping)}
                    className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button 
                    onClick={() => onDelete(mapping.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {/* Footer: Teacher Info */}
              <div className="pt-3 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Teacher</span>
                {mapping.teacherName ? (
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500 border border-slate-200">
                      {mapping.teacherName.charAt(0)}
                    </div>
                    <span className="text-sm font-bold text-slate-700">{mapping.teacherName}</span>
                  </div>
                ) : (
                  <span className="inline-block text-xs font-bold text-rose-500 bg-rose-50 px-2 py-1 rounded border border-rose-100">
                    Unassigned
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* --- DESKTOP VIEW: Table (Hidden on small screens) --- */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
              <th className="px-6 py-4 w-1/3">Subject</th>
              <th className="px-6 py-4 w-1/3">Assigned Teacher</th>
              <th className="px-6 py-4 w-1/3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {mappings.map((mapping) => (
              <tr key={mapping.id} className="hover:bg-slate-50/50 transition-colors group">
                
                {/* Subject */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                      <BookOpen size={18} />
                    </div>
                    <span className="font-bold text-slate-800">{mapping.subjectName}</span>
                  </div>
                </td>

                {/* Teacher */}
                <td className="px-6 py-4">
                  {mapping.teacherName ? (
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
                        {mapping.teacherName.charAt(0)}
                      </div>
                      <span className="text-sm font-medium text-slate-700">{mapping.teacherName}</span>
                    </div>
                  ) : (
                    <span className="text-xs font-bold text-rose-500 bg-rose-50 px-2 py-1 rounded">Unassigned</span>
                  )}
                </td>

                {/* Actions */}
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => onEdit(mapping)}
                      className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                      title="Edit Mapping"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => onDelete(mapping.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                      title="Delete Mapping"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>

              </tr>
            ))}
            
            {mappings.length === 0 && (
              <tr>
                <td colSpan={3} className="py-12 text-center text-slate-400 text-sm italic">
                  No subjects assigned yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClassSubjectMappingTable;
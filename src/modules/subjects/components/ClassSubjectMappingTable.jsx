import React from 'react';
import { BookOpen, User, Edit2, Trash2 } from 'lucide-react';

const ClassSubjectMappingTable = ({ mappings, onEdit, onDelete }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
            <th className="px-6 py-4">Subject</th>
            <th className="px-6 py-4">Assigned Teacher</th>
            <th className="px-6 py-4 text-right">Actions</th>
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
                  >
                    <Edit2 size={16} />
                  </button>
                  <button 
                    onClick={() => onDelete(mapping.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>

            </tr>
          ))}
          
          {mappings.length === 0 && (
            <tr>
              <td colSpan={3} className="py-8 text-center text-slate-400 text-sm italic">
                No subjects assigned yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ClassSubjectMappingTable;
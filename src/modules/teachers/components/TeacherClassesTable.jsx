import React from 'react';
import { 
  Users, MapPin, Clock, ArrowRight, 
  MoreHorizontal, BookOpen 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const TeacherClassesTable = ({ classes }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
      
      {/* Table Header */}
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
        <h3 className="font-bold text-slate-800 flex items-center gap-2">
          <BookOpen size={18} className="text-indigo-600" /> Assigned Classes
        </h3>
        <span className="text-xs font-bold bg-white border border-slate-200 px-3 py-1 rounded-full text-slate-500">
          Total: {classes.length}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
              <th className="px-6 py-4">Class & Section</th>
              <th className="px-6 py-4">Subject</th>
              <th className="px-6 py-4">Schedule</th>
              <th className="px-6 py-4">Students</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {classes.map((cls) => (
              <tr key={cls.id} className="group hover:bg-slate-50/50 transition-colors">
                
                {/* Class Name */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm border border-indigo-100">
                      {cls.name}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Section {cls.section}</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <MapPin size={10} /> Room {cls.room}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Subject */}
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                    {cls.subject}
                  </span>
                </td>

                {/* Schedule */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-600 bg-amber-50 border border-amber-100 px-3 py-1.5 rounded-lg w-fit">
                    <Clock size={12} className="text-amber-600" />
                    {cls.schedule}
                  </div>
                </td>

                {/* Students Count */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-slate-400" />
                    <span className="text-sm font-bold text-slate-700">{cls.studentsCount}</span>
                  </div>
                </td>

                {/* Actions */}
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link 
                      to={`/classes/${cls.id}`} 
                      className="p-2 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-all shadow-sm"
                    >
                      <ArrowRight size={16} />
                    </Link>
                    <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
                      <MoreHorizontal size={16} />
                    </button>
                  </div>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {classes.length === 0 && (
        <div className="p-12 text-center">
          <p className="text-slate-400 text-sm">No classes assigned yet.</p>
        </div>
      )}

    </div>
  );
};

export default TeacherClassesTable;
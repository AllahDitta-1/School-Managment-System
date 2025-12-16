import React from "react";
import { Check, X, Clock, AlertCircle } from "lucide-react";

const TeacherAttendanceList = ({ teachers, markAttendance }) => {
  
  // Helper for button styling
  const getBtnStyle = (currentStatus, targetStatus, activeColor) => {
    const isActive = currentStatus === targetStatus;
    return `
      flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all
      ${isActive 
        ? `${activeColor} text-white border-transparent shadow-md` 
        : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
      }
    `;
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50/50 text-slate-500 font-semibold border-b border-slate-200">
            <tr>
              <th className="px-6 py-4">Teacher Name</th>
              <th className="px-6 py-4">Subject</th>
              <th className="px-6 py-4 text-center">Mark Attendance</th>
              <th className="px-6 py-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {teachers.map((teacher) => (
              <tr key={teacher.id} className="hover:bg-slate-50/50 transition-colors">
                
                {/* Name & Avatar */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs border border-indigo-200">
                      {teacher.avatar || teacher.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{teacher.name}</p>
                      <p className="text-xs text-slate-500">{teacher.email}</p>
                    </div>
                  </div>
                </td>
                
                {/* Subject */}
                <td className="px-6 py-4">
                   <span className="inline-flex items-center px-2 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-medium border border-slate-200">
                     {teacher.subject}
                   </span>
                </td>

                {/* Marking Buttons */}
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-2">
                    <button 
                      onClick={() => markAttendance(teacher.id, 'Present')}
                      className={getBtnStyle(teacher.status, 'Present', 'bg-emerald-500')}
                      title="Mark Present"
                    >
                      <Check size={14} /> P
                    </button>
                    
                    <button 
                      onClick={() => markAttendance(teacher.id, 'Late')}
                      className={getBtnStyle(teacher.status, 'Late', 'bg-amber-500')}
                      title="Mark Late"
                    >
                      <Clock size={14} /> L
                    </button>

                    <button 
                      onClick={() => markAttendance(teacher.id, 'Leave')}
                      className={getBtnStyle(teacher.status, 'Leave', 'bg-blue-500')}
                      title="On Leave"
                    >
                      <AlertCircle size={14} /> LE
                    </button>

                    <button 
                      onClick={() => markAttendance(teacher.id, 'Absent')}
                      className={getBtnStyle(teacher.status, 'Absent', 'bg-red-500')}
                      title="Mark Absent"
                    >
                      <X size={14} /> A
                    </button>
                  </div>
                </td>

                {/* Status Badge */}
                <td className="px-6 py-4 text-right">
                  <span className={`
                    inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border
                    ${teacher.status === 'Present' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : ''}
                    ${teacher.status === 'Absent' ? 'bg-red-50 text-red-700 border-red-100' : ''}
                    ${teacher.status === 'Late' ? 'bg-amber-50 text-amber-700 border-amber-100' : ''}
                    ${teacher.status === 'Leave' ? 'bg-blue-50 text-blue-700 border-blue-100' : ''}
                  `}>
                    {teacher.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeacherAttendanceList;
import React from "react";
import { Calendar, CheckCircle2, XCircle, Clock, AlertTriangle, Save } from "lucide-react";
import { useTeachers } from "../../../store/TeacherContext";
import TeacherAttendanceList from "../components/TeacherAttendanceList";

const TeacherAttendancePage = () => {
  const { teachers, markAttendance, markAll, getStats, selectedDate, setSelectedDate } = useTeachers();
  const stats = getStats();

  const handleSave = () => {
    alert(`Attendance saved for ${selectedDate}!`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 p-6">
      
      {/* HEADER & CONTROLS */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Teacher Attendance</h1>
          <p className="text-slate-500 mt-1">Mark daily attendance for staff members.</p>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Date Picker */}
          <div className="relative">
            <Calendar className="absolute left-3 top-2.5 text-slate-400" size={18} />
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm font-medium bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-bold shadow-md shadow-indigo-200"
          >
            <Save size={18} /> Save Record
          </button>
        </div>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <AttendanceStat label="Present" count={stats.present} total={stats.total} color="text-emerald-600" bg="bg-emerald-50" icon={CheckCircle2} />
        <AttendanceStat label="Late" count={stats.late} total={stats.total} color="text-amber-600" bg="bg-amber-50" icon={Clock} />
        <AttendanceStat label="On Leave" count={stats.leave} total={stats.total} color="text-blue-600" bg="bg-blue-50" icon={AlertTriangle} />
        <AttendanceStat label="Absent" count={stats.absent} total={stats.total} color="text-red-600" bg="bg-red-50" icon={XCircle} />
      </div>

      {/* BULK ACTIONS */}
      <div className="flex justify-end gap-2">
         <button onClick={() => markAll('Present')} className="text-xs font-bold text-emerald-600 hover:bg-emerald-50 px-3 py-1.5 rounded-md border border-emerald-100 transition-colors">
            Mark All Present
         </button>
         <button onClick={() => markAll('Absent')} className="text-xs font-bold text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-md border border-red-100 transition-colors">
            Mark All Absent
         </button>
      </div>

      {/* TABLE */}
      <TeacherAttendanceList teachers={teachers} markAttendance={markAttendance} />
      
    </div>
  );
};

// Sub-component for Stats
const AttendanceStat = ({ label, count, total, color, bg, icon: Icon }) => (
  <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</p>
      <div className="flex items-baseline gap-1 mt-1">
        <span className={`text-2xl font-bold ${color}`}>{count}</span>
        <span className="text-xs text-slate-400">/ {total}</span>
      </div>
    </div>
    <div className={`p-3 rounded-lg ${bg} ${color}`}>
      <Icon size={20} strokeWidth={2.5} />
    </div>
  </div>
);

export default TeacherAttendancePage;
import React, { useMemo, useState } from 'react';
import { 
  Calendar, CheckCircle2, ChevronDown, ChevronUp, 
  Trophy, Flame 
} from 'lucide-react';
import { useAuth } from '../../../../store/AuthContext';
import { useAttendance } from '../../../../store/AttendanceContext';

const StudentPortalAttendancePage = () => {
  const { user } = useAuth();
  const { getStudentRecords } = useAttendance(); // <--- CONNECTS TO TEACHER DATA
  
  const [expandedMonth, setExpandedMonth] = useState(null);
  const studentId = user?.id || "2024001";

  // --- TRANSFORM DATA FROM CONTEXT ---
  const attendanceHistory = useMemo(() => {
    const rawRecords = getStudentRecords(studentId);
    
    // Group by Month
    const grouped = {};
    rawRecords.forEach(record => {
      const date = new Date(record.date);
      const monthKey = date.toLocaleString('default', { month: 'long', year: 'numeric' });
      const dayNum = date.getDate();
      const shortStatus = record.status.charAt(0); 

      if (!grouped[monthKey]) {
        grouped[monthKey] = { month: monthKey, present: 0, absent: 0, late: 0, totalDays: 0, days: [] };
      }
      grouped[monthKey].days.push({ date: dayNum, status: shortStatus });
      if (shortStatus === 'P') grouped[monthKey].present++;
      if (shortStatus === 'A') grouped[monthKey].absent++;
      if (shortStatus === 'L') grouped[monthKey].late++;
      grouped[monthKey].totalDays++;
    });

    return Object.values(grouped);
  }, [getStudentRecords, studentId]);

  // Stats
  const overall = useMemo(() => {
    let p = 0, a = 0, l = 0, total = 0;
    attendanceHistory.forEach(m => { p += m.present; a += m.absent; l += m.late; total += m.totalDays; });
    const percentage = total > 0 ? Math.round(((p + l) / total) * 100) : 0;
    return { percentage, streak: 5 }; 
  }, [attendanceHistory]);

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12 animate-in fade-in duration-700">
      
      {/* Header */}
      <div className="flex justify-between items-end border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Attendance Record</h1>
          <p className="text-slate-500 mt-1">Real-time updates from admin.</p>
        </div>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden flex items-center justify-between shadow-2xl shadow-slate-200">
          <div className="relative z-10">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Overall Attendance</p>
            <h2 className="text-6xl font-black tracking-tighter">{overall.percentage}%</h2>
            <div className="flex items-center gap-3 mt-4">
               <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${overall.percentage >= 75 ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' : 'bg-rose-500/20 text-rose-300 border-rose-500/30'}`}>
                 <CheckCircle2 size={12} /> {overall.percentage >= 75 ? 'Good Standing' : 'Low Attendance'}
               </span>
            </div>
          </div>
          <div className="relative w-32 h-32 flex items-center justify-center">
             <Trophy size={28} className="text-yellow-400" />
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden flex flex-col justify-center items-center text-center">
           <div className="relative z-10">
             <Flame size={32} className="text-white mb-2" />
             <h3 className="text-4xl font-bold">{overall.streak}</h3>
             <p className="text-orange-100 text-sm font-medium uppercase tracking-wider mt-1">Day Streak</p>
           </div>
        </div>
      </div>

      {/* Monthly Breakdown */}
      <div className="space-y-4">
        {attendanceHistory.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-slate-200 text-slate-400">
            No attendance records found yet.
          </div>
        ) : (
          attendanceHistory.map((month) => {
            const isExpanded = expandedMonth === month.month;
            return (
              <div key={month.month} className={`bg-white border transition-all duration-300 overflow-hidden ${isExpanded ? 'rounded-3xl border-indigo-200 shadow-md ring-1 ring-indigo-50' : 'rounded-xl border-slate-200 hover:border-slate-300'}`}>
                <div 
                  onClick={() => setExpandedMonth(isExpanded ? null : month.month)}
                  className={`p-5 flex items-center justify-between cursor-pointer ${isExpanded ? 'bg-slate-50/50' : 'bg-white'}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2.5 rounded-xl ${isExpanded ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-500'}`}>
                      <Calendar size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{month.month}</h3>
                      <p className="text-xs text-slate-500 font-medium">
                        {month.present} Present • <span className="text-rose-500">{month.absent} Absent</span>
                      </p>
                    </div>
                  </div>
                  {isExpanded ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
                </div>

                {isExpanded && (
                  <div className="p-6 pt-2 animate-in slide-in-from-top-2">
                    <div className="grid grid-cols-7 sm:grid-cols-10 md:grid-cols-[repeat(auto-fit,minmax(40px,1fr))] gap-2">
                      {month.days.map((day, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-1 group cursor-default">
                          <div className={`
                            w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold transition-all duration-300
                            ${day.status === 'P' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 
                              day.status === 'A' ? 'bg-rose-100 text-rose-700 border border-rose-200' : 
                              'bg-amber-100 text-amber-700 border border-amber-200'}
                          `}>
                            {day.date}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

    </div>
  );
};

export default StudentPortalAttendancePage;
import React, { useState, useMemo } from "react";
import {
  Search,
  Check,
  X,
  Clock,
  AlertCircle,
  User,
  MoreVertical,
  Filter,
  Save,
  CheckCircle2
} from "lucide-react";

const DailyAttendanceTable = ({ 
  students = [], 
  attendanceData = {}, 
  onMarkAttendance, 
  date = new Date(),
  isLoading = false 
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); // all, present, absent

  // --- Calculations ---
  const stats = useMemo(() => {
    let present = 0, absent = 0, late = 0, excused = 0;
    
    students.forEach(student => {
      const status = attendanceData[student.id]?.status || "pending";
      if (status === "Present") present++;
      if (status === "Absent") absent++;
      if (status === "Late") late++;
      if (status === "Excused") excused++;
    });

    const total = students.length;
    const marked = present + absent + late + excused;
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0;

    return { present, absent, late, excused, total, marked, percentage };
  }, [students, attendanceData]);

  // --- Filtering ---
  const filteredStudents = students.filter((student) => {
    const matchesSearch = 
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      student.rollNo.toString().includes(searchQuery);
    
    const status = attendanceData[student.id]?.status || "pending";
    const matchesFilter = 
      filterStatus === "all" ? true :
      filterStatus === "pending" ? !attendanceData[student.id] :
      status.toLowerCase() === filterStatus;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* --- 1. Stats Overview Cards --- */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard 
          label="Present" 
          count={stats.present} 
          total={stats.total} 
          color="text-emerald-600" 
          bg="bg-emerald-50" 
          icon={CheckCircle2} 
        />
        <StatCard 
          label="Absent" 
          count={stats.absent} 
          total={stats.total} 
          color="text-rose-600" 
          bg="bg-rose-50" 
          icon={X} 
        />
        <StatCard 
          label="Late" 
          count={stats.late} 
          total={stats.total} 
          color="text-amber-600" 
          bg="bg-amber-50" 
          icon={Clock} 
        />
        <div className="bg-slate-900 text-white p-4 rounded-xl shadow-lg flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Attendance Rate</span>
            <div className="text-3xl font-bold mt-1">{stats.percentage}%</div>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 relative z-10">
            <div 
              className="bg-emerald-400 h-1.5 rounded-full transition-all duration-500" 
              style={{ width: `${stats.percentage}%` }}
            ></div>
          </div>
          {/* Decorative Blur */}
          <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-indigo-500 rounded-full blur-[40px] opacity-30"></div>
        </div>
      </div>

      {/* --- 2. Toolbar (Search & Filter) --- */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative w-full sm:w-80 group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
            <Search size={18} />
          </div>
          <input
            type="text"
            placeholder="Search student by name or roll no..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border-none rounded-lg bg-slate-50 text-sm font-medium focus:ring-2 focus:ring-indigo-100 focus:bg-white transition-all"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {['all', 'present', 'absent', 'late', 'pending'].map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`
                px-4 py-1.5 rounded-lg text-xs font-bold capitalize whitespace-nowrap transition-all
                ${filterStatus === status 
                  ? 'bg-slate-800 text-white shadow-md shadow-slate-200' 
                  : 'text-slate-500 hover:bg-slate-100'
                }
              `}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* --- 3. The Table --- */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 w-16">#</th>
                <th className="px-6 py-4">Student Name</th>
                <th className="px-6 py-4 text-center">Mark Status</th>
                <th className="px-6 py-4 w-64">Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student, index) => {
                  const currentStatus = attendanceData[student.id]?.status || null;
                  return (
                    <tr key={student.id} className="group hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-slate-400 font-mono text-xs">
                        {String(student.rollNo).padStart(2, '0')}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors ${
                            currentStatus === 'Present' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' :
                            currentStatus === 'Absent' ? 'bg-rose-50 border-rose-200 text-rose-700' :
                            'bg-slate-100 border-white text-slate-500'
                          }`}>
                             {student.avatar ? (
                               <img src={student.avatar} alt="" className="w-full h-full rounded-full object-cover" />
                             ) : (
                               student.name.charAt(0)
                             )}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">{student.name}</p>
                            <p className="text-xs text-slate-500">ID: {student.studentId || student.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center">
                          <div className="bg-slate-100 p-1 rounded-lg inline-flex shadow-inner">
                            <StatusButton 
                              type="Present" 
                              icon={Check} 
                              active={currentStatus === 'Present'} 
                              onClick={() => onMarkAttendance(student.id, 'Present')}
                              activeColor="bg-white text-emerald-600 shadow-sm ring-1 ring-emerald-200"
                            />
                            <StatusButton 
                              type="Absent" 
                              icon={X} 
                              active={currentStatus === 'Absent'} 
                              onClick={() => onMarkAttendance(student.id, 'Absent')}
                              activeColor="bg-white text-rose-600 shadow-sm ring-1 ring-rose-200"
                            />
                            <StatusButton 
                              type="Late" 
                              icon={Clock} 
                              active={currentStatus === 'Late'} 
                              onClick={() => onMarkAttendance(student.id, 'Late')}
                              activeColor="bg-white text-amber-600 shadow-sm ring-1 ring-amber-200"
                            />
                            <StatusButton 
                              type="Excused" 
                              icon={AlertCircle} 
                              active={currentStatus === 'Excused'} 
                              onClick={() => onMarkAttendance(student.id, 'Excused')}
                              activeColor="bg-white text-blue-600 shadow-sm ring-1 ring-blue-200"
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <input
                          type="text"
                          placeholder="Add remark..."
                          className="w-full bg-transparent border-b border-transparent hover:border-slate-300 focus:border-indigo-500 focus:outline-none text-xs py-1 transition-colors text-slate-600 placeholder:text-slate-300"
                        />
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-slate-400">
                    <div className="flex flex-col items-center gap-2">
                      <Filter size={32} className="opacity-20" />
                      <p>No students found matching your search.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Footer Actions */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-between items-center">
          <span className="text-xs font-medium text-slate-500">
            Showing {filteredStudents.length} students
          </span>
          <button className="flex items-center gap-2 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-lg shadow-indigo-200 transition-all transform active:scale-95">
            <Save size={18} />
            Save Attendance
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Sub-Components ---

const StatCard = ({ label, count, total, color, bg, icon: Icon }) => (
  <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</p>
      <div className="flex items-baseline gap-1 mt-1">
        <span className={`text-2xl font-bold ${color.replace('text-', 'text-slate-900')}`}>{count}</span>
        <span className="text-xs text-slate-400 font-medium">/ {total}</span>
      </div>
    </div>
    <div className={`p-2 rounded-lg ${bg} ${color}`}>
      <Icon size={20} strokeWidth={2.5} />
    </div>
  </div>
);

const StatusButton = ({ type, icon: Icon, active, onClick, activeColor }) => (
  <button
    onClick={onClick}
    title={type}
    className={`
      w-9 h-9 flex items-center justify-center rounded-md transition-all duration-200
      ${active ? activeColor : 'text-slate-400 hover:text-slate-600 hover:bg-slate-200/50'}
    `}
  >
    <Icon size={18} strokeWidth={2.5} />
  </button>
);

export default DailyAttendanceTable;
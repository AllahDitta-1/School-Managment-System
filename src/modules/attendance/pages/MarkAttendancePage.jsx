import React, { useState } from 'react';
import { Calendar, Save, CheckCircle2, Users, CheckSquare } from 'lucide-react';
import { useStudents } from '../../../store/StudentContext';
import { useAttendance } from '../../../store/AttendanceContext';

const MarkAttendancePage = () => {
  const { students } = useStudents(); 
  const { markAttendance } = useAttendance();

  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [statusMap, setStatusMap] = useState({}); // Stores { id: 'Present' }

  // 1. Mark All Present Button
  const markAllPresent = () => {
    const newMap = {};
    students.forEach(s => newMap[s.id] = 'Present');
    setStatusMap(newMap);
  };

  // 2. Save to Context
  const handleSubmit = () => {
    setLoading(true);
    const records = students.map(student => ({
      id: Math.random(),
      date: date,
      studentId: student.id,
      name: student.name, // Saving name for Admin view
      class: `${student.class}-${student.section}`,
      status: statusMap[student.id] || 'Present' // Default P
    }));

    setTimeout(() => {
      markAttendance(records);
      setLoading(false);
      alert("Attendance Saved Successfully!");
    }, 1000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20 animate-in fade-in">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Mark Attendance</h1>
          <p className="text-slate-500">Class 10 - Section A</p>
        </div>
        <input 
          type="date" value={date} onChange={(e) => setDate(e.target.value)}
          className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-slate-700 font-bold"
        />
      </div>

      {/* List */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
          <h3 className="font-bold text-slate-700 flex gap-2"><Users size={18}/> Student List</h3>
          <button onClick={markAllPresent} className="text-xs font-bold text-indigo-600 flex gap-1 bg-white border border-indigo-100 px-3 py-1.5 rounded hover:bg-indigo-50">
            <CheckSquare size={14}/> Mark All Present
          </button>
        </div>
        
        <div className="divide-y divide-slate-100">
          {students.map(student => (
            <div key={student.id} className="p-4 flex items-center justify-between hover:bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                  {student.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-slate-900">{student.name}</p>
                  <p className="text-xs text-slate-500">Roll: {student.rollNumber}</p>
                </div>
              </div>
              <div className="flex gap-2">
                {['Present', 'Absent', 'Late'].map(status => (
                  <button
                    key={status}
                    onClick={() => setStatusMap(prev => ({ ...prev, [student.id]: status }))}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                      (statusMap[student.id] || 'Present') === status
                        ? status === 'Present' ? 'bg-emerald-500 text-white border-emerald-500' 
                        : status === 'Absent' ? 'bg-rose-500 text-white border-rose-500' 
                        : 'bg-amber-500 text-white border-amber-500'
                        : 'bg-white text-slate-400 border-slate-200'
                    }`}
                  >
                    {status.charAt(0)}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Save */}
      <div className="fixed bottom-8 right-8">
        <button onClick={handleSubmit} disabled={loading} className="bg-slate-900 text-white px-6 py-3 rounded-full font-bold shadow-xl hover:scale-105 transition-all flex items-center gap-2">
          {loading ? 'Saving...' : <><Save size={20}/> Submit Attendance</>}
        </button>
      </div>
    </div>
  );
};

export default MarkAttendancePage;
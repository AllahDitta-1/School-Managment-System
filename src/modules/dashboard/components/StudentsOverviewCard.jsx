import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, UserPlus, Users, MoreHorizontal } from "lucide-react";
import { useStudents } from "../../../store/StudentContext";

const StudentsOverviewCard = () => {
  const { students } = useStudents();

  // --- 1. Analytics Calculations ---
  const stats = useMemo(() => {
    if (!students || students.length === 0) return null;

    const total = students.length;
    const boys = students.filter(s => s.gender === "Male").length;
    const girls = students.filter(s => s.gender === "Female").length;
    
    // Percentages for the bar chart
    const boysPct = Math.round((boys / total) * 100);
    const girlsPct = Math.round((girls / total) * 100);

    // Get 4 most recent students (assuming the list adds new ones at the end)
    // We reverse a copy of the array to get the newest first
    const recent = [...students].reverse().slice(0, 4);

    return { total, boys, girls, boysPct, girlsPct, recent };
  }, [students]);

  // --- 2. Empty State ---
  if (!stats) {
    return (
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-full flex flex-col items-center justify-center text-center">
        <div className="p-4 bg-slate-50 rounded-full mb-3 text-slate-300">
          <Users size={32} />
        </div>
        <p className="text-slate-500 font-medium">No student data available.</p>
        <Link to="/dashboard/students/create" className="text-indigo-600 text-sm font-bold mt-2 hover:underline">
          Add your first student
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm h-full flex flex-col hover:shadow-lg transition-shadow duration-300">
      
      {/* --- Header --- */}
      <div className="p-6 border-b border-slate-50 flex justify-between items-center">
        <div>
          <h3 className="font-bold text-lg text-slate-900">Student Insights</h3>
          <p className="text-xs text-slate-500 font-medium">Demographics & Recent Joins</p>
        </div>
        <Link 
          to="/dashboard/students" 
          className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
        >
          <ArrowRight size={20} />
        </Link>
      </div>

      <div className="p-6 flex-1 flex flex-col gap-8">
        
        {/* --- Section 1: Demographics Bar --- */}
        <div>
          <div className="flex justify-between text-sm font-bold mb-3">
            <span className="flex items-center gap-2 text-indigo-900">
              <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
              Boys ({stats.boys})
            </span>
            <span className="flex items-center gap-2 text-rose-900">
              Girls ({stats.girls})
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
            </span>
          </div>
          
          {/* Multi-Colored Progress Bar */}
          <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden flex">
            <div 
              className="h-full bg-indigo-600 hover:bg-indigo-500 transition-all duration-1000" 
              style={{ width: `${stats.boysPct}%` }}
              title={`Boys: ${stats.boysPct}%`}
            ></div>
            <div 
              className="h-full bg-rose-500 hover:bg-rose-400 transition-all duration-1000" 
              style={{ width: `${stats.girlsPct}%` }}
              title={`Girls: ${stats.girlsPct}%`}
            ></div>
          </div>
          
          <div className="flex justify-between text-xs font-medium text-slate-400 mt-2">
            <span>{stats.boysPct}% of total</span>
            <span>{stats.girlsPct}% of total</span>
          </div>
        </div>

        {/* --- Section 2: Recent Admissions --- */}
        <div className="flex-1">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <UserPlus size={14} /> Recently Admitted
          </h4>
          
          <div className="space-y-4">
            {stats.recent.map((student) => (
              <div key={student.id} className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  {/* Avatar Circle */}
                  <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-sm font-bold text-slate-600 group-hover:border-indigo-200 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                    {student.name.charAt(0)}
                  </div>
                  
                  <div>
                    <p className="text-sm font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                      {student.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      Class {student.classId || "N/A"} • Roll #{student.rollNo}
                    </p>
                  </div>
                </div>
                
                <Link to={`/dashboard/students/${student.id}`} className="text-slate-300 hover:text-indigo-600">
                  <MoreHorizontal size={18} />
                </Link>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default StudentsOverviewCard;
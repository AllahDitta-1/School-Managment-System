import React from 'react';
import { BookOpen, Clock, TrendingUp } from 'lucide-react';

// 👇 CORRECTED PATH (3 levels up)
import DashboardNoticeList from '../../../teachers/notices/components/DashboardNoticeList';

const StudentDashboard = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      
      {/* 1. Welcome Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Welcome back, John! 👋</h1>
          <p className="text-indigo-100">You have 2 classes and 1 exam scheduled for today.</p>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-10 translate-y-10">
          <BookOpen size={200} />
        </div>
      </div>

      {/* 2. Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (Stats) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <StatCard icon={Clock} label="Attendance" value="92%" color="bg-emerald-50 text-emerald-600" />
            <StatCard icon={BookOpen} label="Homework" value="3 Pending" color="bg-amber-50 text-amber-600" />
            <StatCard icon={TrendingUp} label="Avg Grade" value="A-" color="bg-blue-50 text-blue-600" />
          </div>
          
          {/* Placeholder for Timetable */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-64 flex items-center justify-center text-slate-400">
            Timetable / Schedule Widget Area
          </div>
        </div>

        {/* Right Column (Notices Widget) */}
        <div className="lg:col-span-1">
          {/* 👇 THIS WIDGET SHOWS THE NOTICES */}
          <DashboardNoticeList role="student" />
        </div>

      </div>
    </div>
  );
};

// Simple Helper for Stats
const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center hover:border-indigo-200 transition-colors">
    <div className={`p-3 rounded-full mb-3 ${color}`}>
      <Icon size={20} />
    </div>
    <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</p>
  </div>
);

export default StudentDashboard;
import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Users, DollarSign, BookOpen, ArrowRight } from 'lucide-react';
import StatsCards from './StatsCards'; // Reusing the component we made earlier!

const AdminDashboardView = () => {
  return (
    <>
      {/* 1. Reusable Stats Component */}
      <StatsCards />

      {/* 2. Admin Sections (Chart & Quick Actions) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Financial Overview Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-900">Financial Overview</h2>
            <select className="text-xs font-bold border-none bg-slate-50 rounded-lg text-slate-600 py-1.5 px-3">
              <option>This Year</option>
            </select>
          </div>
          {/* Visual Bar Chart */}
          <div className="h-64 flex items-end justify-between gap-2 px-2">
            {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95].map((h, i) => (
              <div key={i} className="w-full bg-indigo-50 rounded-t-lg relative group">
                <div 
                  className="absolute bottom-0 w-full bg-indigo-500 rounded-t-lg transition-all duration-500 group-hover:bg-indigo-600"
                  style={{ height: `${h}%` }}
                >
                    {/* Tooltip */}
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        ${h}k
                    </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span>
          </div>
        </div>

        {/* Right Column: Quick Actions */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <ActionLink to="/dashboard/students/create" icon={Users} color="blue" label="Add New Student" />
            <ActionLink to="/dashboard/fees/invoices" icon={DollarSign} color="emerald" label="Generate Invoice" />
            <ActionLink to="/dashboard/subjects/assign" icon={BookOpen} color="purple" label="Assign Subjects" />
          </div>
        </div>
      </div>
    </>
  );
};

// Helper Sub-component for Cleaner Code
const ActionLink = ({ to, icon: Icon, color, label }) => {
    const colors = {
        blue: "text-blue-600 bg-blue-50 group-hover:bg-blue-100",
        emerald: "text-emerald-600 bg-emerald-50 group-hover:bg-emerald-100",
        purple: "text-purple-600 bg-purple-50 group-hover:bg-purple-100"
    };

    return (
        <Link to={to} className="flex items-center p-3 rounded-xl border border-transparent hover:border-slate-100 hover:bg-slate-50 transition-all group">
          <div className={`p-2.5 rounded-lg shadow-sm mr-3 transition-colors ${colors[color]}`}>
            <Icon size={18} strokeWidth={2.5} />
          </div>
          <span className="font-bold text-slate-700 text-sm">{label}</span>
          <div className="ml-auto w-8 h-8 flex items-center justify-center rounded-full bg-white text-slate-300 shadow-sm opacity-0 group-hover:opacity-100 transition-all">
             <ArrowRight size={14} />
          </div>
        </Link>
    );
}

export default AdminDashboardView;
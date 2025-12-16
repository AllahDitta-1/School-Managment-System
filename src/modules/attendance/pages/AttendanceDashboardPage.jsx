import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  CheckCircle2,
  XCircle,
  Clock,
  CalendarDays,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useAttendance } from "../../../store/AttendanceContext";
import { useAuth } from "../../../store/AuthContext"; 

// 👇 IMPORT BADGE
import Badge from "../../../components/ui/Badge";

const AttendanceDashboardPage = () => {
  const { user } = useAuth();
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const { getStatsByDate } = useAttendance();
  const stats = getStatsByDate(selectedDate);

  const changeDate = (days) => {
    const result = new Date(selectedDate);
    result.setDate(result.getDate() + days);
    setSelectedDate(result.toISOString().split("T")[0]);
  };

  return (
    <div className="space-y-8 animate-in fade-in">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Attendance Overview
          </h1>
          <p className="text-slate-500 mt-1">Review daily attendance logs.</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Date Picker */}
          <div className="bg-white border border-slate-200 p-1 rounded-xl flex items-center shadow-sm">
            <button
              onClick={() => changeDate(-1)}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center gap-2 px-4 border-l border-r border-slate-100">
              <Calendar size={16} className="text-indigo-600" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="bg-transparent font-bold text-slate-700 text-sm focus:outline-none cursor-pointer"
              />
            </div>
            <button
              onClick={() => changeDate(1)}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Teacher Action */}
          {user?.role === "teacher" && (
            <Link to="/attendance/mark">
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-indigo-200 transition-all flex items-center gap-2 text-sm">
                <CalendarDays size={18} />
                Take Attendance
              </button>
            </Link>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          title="Total Marked"
          value={stats.total}
          icon={Users}
          color="bg-blue-500"
        />
        <StatCard
          title="Present"
          value={stats.present}
          icon={CheckCircle2}
          color="bg-emerald-500"
        />
        <StatCard
          title="Absent"
          value={stats.absent}
          icon={XCircle}
          color="bg-rose-500"
        />
        <StatCard
          title="Late"
          value={stats.late}
          icon={Clock}
          color="bg-amber-500"
        />
      </div>

      {/* Log Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h3 className="font-bold text-slate-800">Log for {selectedDate}</h3>
          <span className="text-xs font-bold bg-white border border-slate-200 px-3 py-1 rounded-full text-slate-500">
            {stats.logs.length} Records
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-white text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Class</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stats.logs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-12 text-center text-slate-400">
                    No data found for this date.
                    {user?.role === "teacher" &&
                      " Click 'Take Attendance' to add data."}
                  </td>
                </tr>
              ) : (
                stats.logs.map((log) => (
                  <tr
                    key={log.id}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium text-slate-900">
                      {log.name}
                    </td>
                    <td className="px-6 py-4 text-slate-500">{log.class}</td>
                    
                    {/* 👇 UPDATED: USING BADGE COMPONENT */}
                    <td className="px-6 py-4">
                      <Badge 
                        variant={
                          log.status === 'Present' ? 'success' : 
                          log.status === 'Absent' ? 'danger' : 'warning'
                        }
                      >
                        {log.status}
                      </Badge>
                    </td>

                    <td className="px-6 py-4 text-slate-400 text-xs">
                      {log.date}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
    <div>
      <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">
        {title}
      </p>
      <h3 className="text-3xl font-bold text-slate-900 mt-1">{value}</h3>
    </div>
    <div className={`p-3 rounded-xl text-white ${color}`}>
      <Icon size={24} />
    </div>
  </div>
);

export default AttendanceDashboardPage;
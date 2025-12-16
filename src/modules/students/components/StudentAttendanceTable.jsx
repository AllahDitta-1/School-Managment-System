import React, { useState, useMemo } from "react";
import {
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  ChevronDown,
  Filter,
} from "lucide-react";

// --- MOCK DATA GENERATOR (Replace with PHP API later) ---
const generateMockAttendance = (month) => {
  const days = 30;
  const data = [];
  const statuses = [
    "Present",
    "Present",
    "Present",
    "Absent",
    "Late",
    "Present",
    "Holiday",
  ];

  for (let i = 1; i <= days; i++) {
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    data.push({
      date: `2024-${month}-${String(i).padStart(2, "0")}`,
      status: randomStatus,
      checkIn:
        randomStatus === "Present"
          ? "08:00 AM"
          : randomStatus === "Late"
          ? "08:45 AM"
          : "-",
      checkOut:
        randomStatus === "Present" || randomStatus === "Late"
          ? "03:00 PM"
          : "-",
      remarks:
        randomStatus === "Absent"
          ? "Sick Leave"
          : randomStatus === "Late"
          ? "Bus delay"
          : "",
    });
  }
  return data;
};

const StudentAttendanceTab = () => {
  const [selectedMonth, setSelectedMonth] = useState("10"); // Default October
  const attendanceData = useMemo(
    () => generateMockAttendance(selectedMonth),
    [selectedMonth]
  );

  // Calculate Stats
  const stats = useMemo(() => {
    const total = attendanceData.length;
    const present = attendanceData.filter((r) => r.status === "Present").length;
    const absent = attendanceData.filter((r) => r.status === "Absent").length;
    const late = attendanceData.filter((r) => r.status === "Late").length;
    const percentage = Math.round(((present + late) / total) * 100);

    return { present, absent, late, percentage };
  }, [attendanceData]);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* --- 1. STATS OVERVIEW --- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Percentage Card */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Attendance Rate
            </p>
            <h3 className="text-3xl font-bold text-slate-800 mt-1">
              {stats.percentage}%
            </h3>
          </div>
          <div className="relative z-10 p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <TrendingCircular percentage={stats.percentage} />
          </div>
          {/* Decorative Background Blob */}
          <div className="absolute right-0 top-0 w-24 h-24 bg-indigo-50 rounded-full blur-2xl -mr-6 -mt-6"></div>
        </div>

        <StatCard
          label="Total Present"
          value={stats.present}
          icon={CheckCircle2}
          color="text-emerald-600"
          bg="bg-emerald-50"
        />
        <StatCard
          label="Total Absent"
          value={stats.absent}
          icon={XCircle}
          color="text-rose-600"
          bg="bg-rose-50"
        />
        <StatCard
          label="Late Arrivals"
          value={stats.late}
          icon={Clock}
          color="text-amber-600"
          bg="bg-amber-50"
        />
      </div>

      {/* --- 2. FILTERS & TABLE HEADER --- */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-800">Monthly Record</h3>
            <p className="text-sm text-slate-500">
              Detailed logs of check-in and check-out times.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Month Selector */}
            <div className="relative">
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="appearance-none pl-10 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <option value="08">August 2024</option>
                <option value="09">September 2024</option>
                <option value="10">October 2024</option>
                <option value="11">November 2024</option>
              </select>
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            </div>

            <button className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50">
              <Filter size={18} />
            </button>
          </div>
        </div>

        {/* --- 3. THE TABLE --- */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50/50 text-slate-500 font-bold border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Check In</th>
                <th className="px-6 py-4">Check Out</th>
                <th className="px-6 py-4">Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {attendanceData.map((record, index) => (
                <tr
                  key={index}
                  className="hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-900">
                      {new Date(record.date).toLocaleDateString("en-US", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </div>
                    <div className="text-xs text-slate-400">
                      {new Date(record.date).toLocaleDateString("en-US", {
                        weekday: "long",
                      })}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={record.status} />
                  </td>
                  <td className="px-6 py-4 font-mono text-slate-600">
                    {record.checkIn}
                  </td>
                  <td className="px-6 py-4 font-mono text-slate-600">
                    {record.checkOut}
                  </td>
                  <td className="px-6 py-4">
                    {record.remarks ? (
                      <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded">
                        {record.remarks}
                      </span>
                    ) : (
                      <span className="text-slate-300">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/30 text-center">
          <button className="text-xs font-bold text-indigo-600 hover:text-indigo-700 hover:underline">
            Download Monthly Report (PDF)
          </button>
        </div>
      </div>
    </div>
  );
};

// --- SUB-COMPONENTS ---

const StatCard = ({ label, value, icon: Icon, color, bg }) => (
  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
        {label}
      </p>
      <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
    </div>
    <div className={`p-3 rounded-lg ${bg} ${color}`}>
      <Icon size={24} />
    </div>
  </div>
);

const StatusBadge = ({ status }) => {
  const styles = {
    Present: "bg-emerald-50 text-emerald-700 border-emerald-100",
    Absent: "bg-rose-50 text-rose-700 border-rose-100",
    Late: "bg-amber-50 text-amber-700 border-amber-100",
    Holiday: "bg-slate-100 text-slate-600 border-slate-200",
  };

  const icons = {
    Present: <CheckCircle2 size={12} strokeWidth={3} />,
    Absent: <XCircle size={12} strokeWidth={3} />,
    Late: <Clock size={12} strokeWidth={3} />,
    Holiday: <Calendar size={12} strokeWidth={3} />,
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${
        styles[status] || styles.Holiday
      }`}
    >
      {icons[status]} {status}
    </span>
  );
};

// Simple Circular Progress SVG
const TrendingCircular = ({ percentage }) => {
  const radius = 10;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <svg width="24" height="24" viewBox="0 0 24 24" className="-rotate-90">
      <circle
        cx="12"
        cy="12"
        r={radius}
        stroke="currentColor"
        strokeWidth="3"
        fill="none"
        className="text-indigo-100"
      />
      <circle
        cx="12"
        cy="12"
        r={radius}
        stroke="currentColor"
        strokeWidth="3"
        fill="none"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        className="text-indigo-600"
      />
    </svg>
  );
};

export default StudentAttendanceTab;

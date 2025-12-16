import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import StudentProfileHeader from "../../../students/components/StudentProfileHeader";

// Import the PRO Components we built earlier
import StudentAttendanceTab from "../../../students/components/StudentAttendanceTable";
import StudentResultsTab from "../../../students/components/StudentResultsTable";
import StudentFeesTab from "../../../students/components/StudentFeesSummary";

// Context
import { useStudents } from "../../../../store/StudentContext";

const ParentChildDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getStudent } = useStudents();

  const [activeTab, setActiveTab] = useState("overview");
  const [student, setStudent] = useState(null);

  useEffect(() => {
    if (getStudent) {
      const data = getStudent(id);
      if (data) setStudent(data);
    }
  }, [id, getStudent]);

  if (!student)
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "attendance", label: "Attendance" },
    { id: "results", label: "Results" },
    { id: "fees", label: "Fee History" },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16 animate-in fade-in duration-500">
      {/* 1. TOP NAV */}
      <button
        onClick={() => navigate("/portal/parent")}
        className="flex items-center text-slate-500 hover:text-indigo-600 font-medium transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to Dashboard
      </button>

      {/* 2. PROFILE HEADER */}
      <StudentProfileHeader student={student} />

      {/* 3. MODERN TAB NAVIGATION */}
      <div className="flex overflow-x-auto pb-2 gap-2 border-b border-slate-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              px-6 py-3 rounded-t-xl text-sm font-bold transition-all whitespace-nowrap
              ${
                activeTab === tab.id
                  ? "bg-white text-indigo-600 border-b-2 border-indigo-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 4. CONTENT AREA */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 min-h-[500px]">
        {/* --- OVERVIEW TAB (Dashboard Style) --- */}
        {activeTab === "overview" && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100 flex items-center gap-4">
                <div className="p-3 bg-white text-indigo-600 rounded-xl shadow-sm">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-indigo-800 uppercase tracking-wider">
                    Attendance
                  </p>
                  <h3 className="text-2xl font-black text-indigo-900">92%</h3>
                </div>
              </div>
              <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center gap-4">
                <div className="p-3 bg-white text-emerald-600 rounded-xl shadow-sm">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                    Performance
                  </p>
                  <h3 className="text-2xl font-black text-emerald-900">
                    A+ Grade
                  </h3>
                </div>
              </div>
              <div className="p-6 bg-rose-50 rounded-2xl border border-rose-100 flex items-center gap-4">
                <div className="p-3 bg-white text-rose-600 rounded-xl shadow-sm">
                  <AlertCircle size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-rose-800 uppercase tracking-wider">
                    Remarks
                  </p>
                  <h3 className="text-xl font-bold text-rose-900">Good</h3>
                </div>
              </div>
            </div>

            {/* Detailed Info Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Personal Info */}
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-indigo-600" />{" "}
                  Personal Details
                </h3>
                <div className="space-y-4">
                  <InfoRow label="Full Name" value={student.name} />
                  <InfoRow label="Date of Birth" value={student.dob} />
                  <InfoRow label="Gender" value={student.gender} />
                  <InfoRow label="Blood Group" value={student.bloodGroup} />
                  <InfoRow label="Address" value={student.address} />
                </div>
              </div>

              {/* Academic Info */}
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-indigo-600" />{" "}
                  Academic Info
                </h3>
                <div className="space-y-4">
                  <InfoRow
                    label="Class"
                    value={`${student.class} - ${student.section}`}
                  />
                  <InfoRow
                    label="Roll Number"
                    value={`#${student.rollNumber}`}
                  />
                  <InfoRow label="Admission ID" value={student.id} />
                  <InfoRow label="Guardian" value={student.parentName} />
                  <InfoRow label="Emergency Contact" value={student.phone} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- OTHER TABS (Reusing Pro Components) --- */}
        {activeTab === "attendance" && (
          <div className="animate-in fade-in">
            <StudentAttendanceTab studentId={id} />
          </div>
        )}

        {activeTab === "results" && (
          <div className="animate-in fade-in">
            <StudentResultsTab studentId={id} />
          </div>
        )}

        {activeTab === "fees" && (
          <div className="animate-in fade-in">
            <StudentFeesTab studentId={id} />
          </div>
        )}
      </div>
    </div>
  );
};

// Helper for Info Rows
const InfoRow = ({ label, value }) => (
  <div className="flex justify-between items-center py-3 border-b border-slate-50 last:border-0 hover:bg-slate-50 px-2 rounded-lg transition-colors">
    <span className="text-sm font-medium text-slate-500">{label}</span>
    <span className="text-sm font-bold text-slate-800 text-right">{value}</span>
  </div>
);

export default ParentChildDetailsPage;

import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  ArrowLeft, Edit, User, Phone, MapPin, Mail, 
  Shield, Calendar, Droplet, Activity 
} from "lucide-react";

// Components
import Badge from "../../../components/ui/Badge";
import Tabs from "../../../components/ui/Tabs";
import StudentProfileHeader from "../components/StudentProfileHeader";
import StudentAttendanceTab from "../components/StudentAttendanceTable";
import StudentResultsTab from "../components/StudentResultsTable";
import StudentFeesTab from "../components/StudentFeesSummary";

const StudentDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [student, setStudent] = useState(null);

  // Simulate Fetching Data
  useEffect(() => {
    setStudent({
      id: id,
      name: "John Doe",
      rollNumber: "101",
      class: "10th",
      section: "A",
      parentName: "Mike Doe",
      phone: "123-456-7890",
      email: "john@school.com",
      address: "123 Main St, New York, USA",
      dob: "2008-05-15",
      gender: "Male",
      bloodGroup: "O+",
      status: "Active",
    });
  }, [id]);

  if (!student)
    return (
      <div className="flex h-96 items-center justify-center text-slate-400">
        Loading student profile...
      </div>
    );

  const tabOptions = [
    { id: "overview", label: "Overview" },
    { id: "attendance", label: "Attendance" },
    { id: "results", label: "Exam Results" },
    { id: "fees", label: "Fees History" },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-in fade-in duration-500 pb-12">
      
      {/* --- TOP ACTIONS --- */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate("/students")}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-200 hover:border-indigo-200"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Students
        </button>

        <button
          onClick={() => navigate(`/students/${id}/edit`)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl font-bold shadow-lg shadow-indigo-200 transition-all transform active:scale-95"
        >
          <Edit className="w-4 h-4" /> Edit Profile
        </button>
      </div>

      {/* --- HEADER PROFILE CARD --- */}
      <StudentProfileHeader student={student} />

      {/* --- TABS NAVIGATION --- */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="border-b border-slate-100 bg-slate-50/50 px-6 pt-4">
          <Tabs
            tabs={tabOptions}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </div>

        {/* --- TAB CONTENT AREA --- */}
        <div className="p-8 min-h-[400px]">
          
          {/* 1. OVERVIEW TAB */}
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 animate-in fade-in slide-in-from-bottom-2 duration-300">
              
              {/* Personal Details Card */}
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3">
                  <User className="text-indigo-500" size={20} /> Personal Information
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <DetailItem icon={Calendar} label="Date of Birth" value={student.dob} />
                  <DetailItem icon={User} label="Gender" value={student.gender} />
                  
                  {/* Blood Group */}
                  <div className="space-y-1.5">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Droplet size={12} /> Blood Group
                    </p>
                    <Badge variant="danger">{student.bloodGroup}</Badge>
                  </div>

                  {/* Status */}
                  <div className="space-y-1.5">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Activity size={12} /> Status
                    </p>
                    <Badge variant={student.status === 'Active' ? 'success' : 'neutral'}>
                      {student.status}
                    </Badge>
                  </div>
                </div>

                <div className="pt-4">
                   <DetailItem icon={Mail} label="Email Address" value={student.email} fullWidth />
                </div>
              </div>

              {/* Guardian / Contact Card */}
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3">
                  <Shield size={20} className="text-emerald-500" /> Emergency Contact
                </h3>
                
                <div className="space-y-6">
                  <DetailItem icon={User} label="Guardian Name" value={student.parentName} fullWidth />
                  <DetailItem icon={Phone} label="Phone Number" value={student.phone} fullWidth />
                  <DetailItem icon={MapPin} label="Home Address" value={student.address} fullWidth />
                </div>
              </div>

            </div>
          )}

          {/* 2. ATTENDANCE TAB */}
          {activeTab === "attendance" && <StudentAttendanceTab />}

          {/* 3. RESULTS TAB */}
          {activeTab === "results" && <StudentResultsTab />}

          {/* 4. FEES TAB */}
          {activeTab === "fees" && <StudentFeesTab />}
        </div>
      </div>
    </div>
  );
};

// --- HELPER COMPONENT ---
const DetailItem = ({ icon: Icon, label, value, fullWidth = false }) => (
  <div className={`space-y-1.5 ${fullWidth ? 'w-full' : ''}`}>
    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
      <Icon size={12} /> {label}
    </p>
    <p className="font-semibold text-slate-700 text-sm bg-slate-50 p-2.5 rounded-lg border border-slate-100">
      {value || "N/A"}
    </p>
  </div>
);

export default StudentDetailsPage;
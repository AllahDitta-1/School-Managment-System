import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Mail, Phone, MapPin, BookOpen, Calendar, 
  GraduationCap, Clock, Award 
} from 'lucide-react';
import Badge from '../../../components/ui/Badge';

const TeacherDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock Data
  const teacher = {
    id,
    name: "Sarah Jenkins",
    subject: "Mathematics",
    email: "sarah.j@school.com",
    phone: "+1 234 567 890",
    address: "45 Education Lane, NY",
    qualification: "M.Sc Mathematics",
    status: "Active",
    joinDate: "Aug 2020",
    classes: ["10-A", "9-B", "8-C"]
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500">
      
      {/* Header Actions */}
      <div className="flex items-center gap-4 mb-4">
        <button 
          onClick={() => navigate('/teachers')}
          className="p-2 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-slate-800 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-slate-900">Teacher Profile</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Profile Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-3xl font-bold mb-4 border-4 border-indigo-50">
              {teacher.name.charAt(0)}
            </div>
            <h2 className="text-xl font-bold text-slate-900">{teacher.name}</h2>
            <p className="text-sm text-slate-500 font-medium mb-4">{teacher.subject} Department</p>
            <Badge variant="success">{teacher.status}</Badge>

            <div className="w-full border-t border-slate-100 mt-6 pt-6 space-y-4 text-left">
              <InfoRow icon={Mail} value={teacher.email} />
              <InfoRow icon={Phone} value={teacher.phone} />
              <InfoRow icon={MapPin} value={teacher.address} />
            </div>
          </div>
        </div>

        {/* Right Column: Details */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Stats / Info */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <StatCard icon={GraduationCap} label="Qualification" value={teacher.qualification} />
            <StatCard icon={Calendar} label="Joined" value={teacher.joinDate} />
            <StatCard icon={BookOpen} label="Classes Assigned" value={teacher.classes.length} />
          </div>

          {/* Assigned Classes List */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Clock size={20} className="text-indigo-500" /> Class Schedule
            </h3>
            <div className="space-y-3">
              {teacher.classes.map((cls) => (
                <div key={cls} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center font-bold text-slate-700 shadow-sm">
                      {cls}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">Mathematics</p>
                      <p className="text-xs text-slate-500">09:00 AM - 10:00 AM</p>
                    </div>
                  </div>
                  <Badge variant="neutral">Daily</Badge>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

// Helper Components
const InfoRow = ({ icon: Icon, value }) => (
  <div className="flex items-center gap-3 text-sm text-slate-600">
    <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
      <Icon size={16} />
    </div>
    <span className="truncate">{value}</span>
  </div>
);

const StatCard = ({ icon: Icon, label, value }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
    <div className="flex items-start justify-between mb-2">
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</p>
      <Icon size={18} className="text-indigo-500" />
    </div>
    <p className="text-lg font-bold text-slate-900 truncate">{value}</p>
  </div>
);

export default TeacherDetailsPage;
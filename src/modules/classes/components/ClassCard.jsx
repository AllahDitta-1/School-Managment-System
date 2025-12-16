import React from "react";
import {
  Users,
  BookOpen,
  MoreVertical,
  UserCheck,
  Edit,
  Trash2,
  Calendar,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Badge from '../../../components/ui/Badge';
const ClassCard = ({ classData, onDelete }) => {
  const navigate = useNavigate();

  // Mock colors for different grades to make UI lively
  const getGradient = (grade) => {
    const gradients = [
      "from-blue-500 to-indigo-600",
      "from-emerald-500 to-teal-600",
      "from-orange-500 to-red-600",
      "from-purple-500 to-pink-600",
    ];
    // Pick color based on ID or Grade length logic
    const index = (grade.length + (classData.id || 0)) % gradients.length;
    return gradients[index];
  };

  return (
    <div className="group relative bg-white rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      {/* --- HEADER (Colored Banner) --- */}
      <div
        className={`h-24 bg-gradient-to-r ${getGradient(
          classData.name
        )} p-6 relative`}
      >
        {/* Decorative Circles */}
        <div className="absolute top-0 right-0 -mr-6 -mt-6 w-24 h-24 rounded-full bg-white/20 blur-xl"></div>
        <div className="absolute bottom-0 left-0 -ml-4 -mb-4 w-16 h-16 rounded-full bg-black/10 blur-lg"></div>

        <div className="relative z-10 flex justify-between items-start">
          <div>
            <h3 className="text-2xl font-bold text-white tracking-tight">
              {classData.name}
            </h3>
            <Badge variant="neutral" size="sm" className="uppercase">
              Section {classData.section}
            </Badge>
          </div>

          {/* Action Menu (Hover to see) */}
          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white transition backdrop-blur-md">
              <MoreVertical size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* --- BODY CONTENT --- */}
      <div className="p-6 pt-8 relative">
        {/* Floating Teacher Avatar */}
        <div className="absolute -top-8 right-6">
          <div className="w-14 h-14 rounded-full border-4 border-white shadow-md bg-slate-100 overflow-hidden">
            {classData.teacherAvatar ? (
              <img
                src={classData.teacherAvatar}
                alt="Teacher"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-indigo-50 text-indigo-600 font-bold text-lg">
                {classData.teacherName ? classData.teacherName.charAt(0) : "T"}
              </div>
            )}
          </div>
        </div>

        {/* Info Grid */}
        <div className="space-y-4">
          {/* Teacher Name */}
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
              Class Teacher
            </p>
            <div className="flex items-center gap-2 text-slate-700 font-semibold">
              <UserCheck size={18} className="text-indigo-500" />
              {classData.teacherName || "Not Assigned"}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
                <Users size={14} /> Students
              </div>
              <p className="text-xl font-bold text-slate-800">
                {classData.studentCount || 0}
              </p>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
                <BookOpen size={14} /> Subjects
              </div>
              <p className="text-xl font-bold text-slate-800">
                {classData.subjectCount || 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* --- FOOTER ACTIONS --- */}
      <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3 border-t border-slate-50 mt-2">
        <button
          onClick={() => navigate(`/classes/${classData.id}`)}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-indigo-50 text-indigo-700 font-semibold text-sm hover:bg-indigo-100 transition"
        >
          View Details
        </button>

        <div className="flex gap-2">
          <button
            className="p-2.5 rounded-lg border border-slate-200 text-slate-500 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50 transition"
            title="Edit Class"
          >
            <Edit size={18} />
          </button>
          <button
            onClick={() => onDelete(classData.id)}
            className="p-2.5 rounded-lg border border-slate-200 text-slate-500 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition"
            title="Delete Class"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClassCard;

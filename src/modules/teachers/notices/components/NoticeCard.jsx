import React from "react";
import { Calendar, Megaphone, AlertCircle, Pin, Info } from "lucide-react";
import Badge from "../../../../components/ui/Badge";
const NoticeCard = ({ notice, onClick }) => {
  // Helper to get colors based on priority/type
  const getPriorityStyle = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-50 text-red-600 border-red-100";
      case "Normal":
        return "bg-blue-50 text-blue-600 border-blue-100";
      default:
        return "bg-slate-50 text-slate-600 border-slate-100";
    }
  };

  const getIcon = (category) => {
    switch (category) {
      case "Alert":
        return <AlertCircle size={18} />;
      case "Event":
        return <Calendar size={18} />;
      default:
        return <Megaphone size={18} />;
    }
  };

  return (
    <div
      onClick={onClick}
      className="group relative bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer overflow-hidden"
    >
      {/* Pinned Indicator */}
      {notice.pinned && (
        <div className="absolute top-0 right-0 bg-indigo-600 text-white p-1.5 rounded-bl-xl shadow-sm z-10">
          <Pin size={12} fill="currentColor" />
        </div>
      )}

      {/* Left Border Decoration */}
      <div
        className={`absolute left-0 top-0 bottom-0 w-1 ${
          notice.priority === "High" ? "bg-red-500" : "bg-indigo-500"
        }`}
      ></div>

      <div className="flex gap-4">
        {/* Icon Box */}
        <div
          className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center border ${getPriorityStyle(
            notice.priority
          )}`}
        >
          {getIcon(notice.category)}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-1">
            <div className="flex gap-2 mb-2">
              <Badge
                variant={notice.priority === "High" ? "danger" : "neutral"}
                size="sm"
              >
                {notice.priority}
              </Badge>
              <Badge variant="info" size="sm">
                {notice.category}
              </Badge>
            </div>
            <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
              <Calendar size={12} /> {notice.date}
            </span>
          </div>

          <h3 className="text-lg font-bold text-slate-800 mb-1 group-hover:text-indigo-600 transition-colors line-clamp-1">
            {notice.title}
          </h3>

          <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
            {notice.description || notice.content}
          </p>
        </div>
      </div>
    </div>
  );
};

export default NoticeCard;

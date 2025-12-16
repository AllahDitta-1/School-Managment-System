import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Megaphone, ArrowRight, Calendar, Loader2 } from 'lucide-react';
// import httpClient from '../../../../../api/httpClient'; // Uncomment when ready

const DashboardNoticeList = ({ role }) => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- PHP BACKEND INTEGRATION ---
  useEffect(() => {
    const fetchRecentNotices = async () => {
      try {
        setLoading(true);
        
        /* 
           =================================================================
           PHP API: FETCH RECENT NOTICES
           =================================================================
           1. Create API: /api/notices/get_recent.php
           2. Logic: SELECT * FROM notices WHERE audience IN ('All', ?) ORDER BY date DESC LIMIT 3
           
           CODE:
           const response = await httpClient.get(`/notices/get_recent.php?role=${role}`);
           setNotices(response.data);
        */

        // --- MOCK DATA (REMOVE THIS WHEN PHP IS READY) ---
        setTimeout(() => {
          setNotices([
            { id: 1, title: "School Closed Tomorrow", date: "Oct 25", type: "urgent" },
            { id: 2, title: "Exam Schedule Released", date: "Oct 22", type: "academic" },
            { id: 3, title: "Sports Week Registration", date: "Oct 20", type: "event" },
          ]);
          setLoading(false);
        }, 800);
        // ------------------------------------------------

      } catch (error) {
        console.error("Failed to fetch notices:", error);
        setLoading(false);
      }
    };

    fetchRecentNotices();
  }, [role]);

  // Logic for "View All" link
  let viewAllLink = "/notices"; 
  if (role === 'student') viewAllLink = "/portal/student/notices";
  if (role === 'parent') viewAllLink = "/portal/parent/notices";

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <h3 className="font-bold text-slate-800 flex items-center gap-2">
          <Megaphone size={18} className="text-indigo-600" /> Recent Notices
        </h3>
        <Link to={viewAllLink} className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1">
          View All <ArrowRight size={12} />
        </Link>
      </div>

      <div className="divide-y divide-slate-100 flex-1">
        {loading ? (
          <div className="p-6 text-center text-slate-400 flex justify-center">
            <Loader2 className="animate-spin" size={20} />
          </div>
        ) : notices.length === 0 ? (
          <div className="p-6 text-center text-slate-400 text-sm">No new notices.</div>
        ) : (
          notices.map((notice) => (
            <div key={notice.id} className="p-4 hover:bg-slate-50 transition-colors group cursor-pointer">
              <div className="flex justify-between items-start mb-1">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${notice.type === 'urgent' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>{notice.type}</span>
                <span className="text-xs text-slate-400 flex items-center gap-1"><Calendar size={10} /> {notice.date}</span>
              </div>
              <h4 className="text-sm font-bold text-slate-700 leading-snug group-hover:text-indigo-700 transition-colors">{notice.title}</h4>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DashboardNoticeList;
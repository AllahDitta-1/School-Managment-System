import React, { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Bell,
  Filter,
  X,
  Type,
  AlignLeft,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Calendar,
  Users,
} from "lucide-react";
import NoticeCard from "../components/NoticeCard";
import { useAuth } from "../../../../store/AuthContext";

// Optional: import axios from 'axios';

// --- MOCK DATA (Remove this when PHP is connected) ---
const MOCK_NOTICES = [
  {
    id: 1,
    title: "School Closed Due to Heavy Rain",
    description:
      "The school will remain closed tomorrow due to heavy rainfall warning.",
    date: "2024-10-25",
    priority: "High",
    category: "Alert",
    pinned: true,
    audience: "All",
  },
  {
    id: 2,
    title: "Annual Sports Week Registration",
    description:
      "Registration for the annual sports week is now open for students.",
    date: "2024-10-24",
    priority: "Normal",
    category: "Event",
    pinned: false,
    audience: "Students",
  },
  {
    id: 3,
    title: "Staff Meeting on Friday",
    description:
      "Mandatory staff meeting in the main hall at 2 PM regarding curriculum.",
    date: "2024-10-20",
    priority: "Normal",
    category: "Academic",
    pinned: false,
    audience: "Teachers",
  },
  {
    id: 4,
    title: "Parent-Teacher Meeting Schedule",
    description:
      "PTM will be held next Saturday. Please check your allotted slots.",
    date: "2024-10-18",
    priority: "High",
    category: "Event",
    pinned: false,
    audience: "Parents",
  },
];

const NoticesListPage = () => {
  const { user } = useAuth();
  const [notices, setNotices] = useState([]); // Start empty when using PHP
  const [loading, setLoading] = useState(true); // Track loading state
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // --- 1. PHP INTEGRATION: FETCH NOTICES ---
  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => {
      setNotices(MOCK_NOTICES);
      setLoading(false);
    }, 500);

    /* 
       =================================================================
       PHP CODE TO USE LATER:
       =================================================================
       const fetchNotices = async () => {
         try {
           // 1. Create API: /api/notices/get_all.php
           // 2. Logic: SELECT * FROM notices ORDER BY date DESC
           const response = await fetch('http://localhost/school-backend/api/notices/get_all.php');
           const data = await response.json();
           setNotices(data);
         } catch (error) {
           console.error("Error fetching notices:", error);
         } finally {
           setLoading(false);
         }
       };
       fetchNotices();
    */
  }, []);

  // const canCreate = user?.role === "admin" || user?.role === "teacher";
  const canCreate = user?.role === "admin";
  // --- HANDLER: ADD NOTICE (Updates Local State) ---
  const handleAddNotice = (newNotice) => {
    const notice = {
      id: Date.now(),
      ...newNotice,
      date: new Date().toISOString().split("T")[0],
      pinned: false,
    };
    setNotices([notice, ...notices]);
  };

  // --- FILTERING LOGIC ---
  const filteredNotices = notices.filter((notice) => {
    const matchesSearch = notice.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesTab =
      filter === "All" ||
      (filter === "High" && notice.priority === "High") ||
      (filter === "Event" && notice.category === "Event");

    const userRole = user?.role || "student";
    let hasPermission = false;

    if (userRole === "admin") {
      hasPermission = true;
    } else {
      if (notice.audience === "All") hasPermission = true;
      else if (notice.audience.toLowerCase().includes(userRole))
        hasPermission = true;
    }

    return matchesSearch && matchesTab && hasPermission;
  });

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12 animate-in fade-in duration-500 font-sans">
      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Notice Board
          </h1>
          <p className="text-slate-500 mt-1">
            Viewing as:{" "}
            <span className="font-bold capitalize text-indigo-600">
              {user?.role || "Guest"}
            </span>
          </p>
        </div>

        {canCreate && (
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-slate-200 transition-all flex items-center gap-2 transform active:scale-95"
          >
            <Plus size={20} /> Create New Notice
          </button>
        )}
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-2 pl-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between sticky top-4 z-20 backdrop-blur-xl bg-white/80">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-indigo-500 transition-colors" />
          <input
            type="text"
            placeholder="Search notices..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-transparent border-none text-sm font-bold text-slate-700 focus:ring-0 placeholder:font-medium placeholder:text-slate-400"
          />
        </div>

        <div className="flex gap-2 p-1 overflow-x-auto w-full md:w-auto">
          {["All", "High", "Event"].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`
                px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap
                ${
                  filter === tab
                    ? "bg-slate-100 text-slate-900 shadow-sm"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                }
              `}
            >
              {tab === "High" ? "Important" : tab}
            </button>
          ))}
        </div>
      </div>

      {/* Notice Grid */}
      <div className="grid gap-4">
        {loading ? (
          <div className="py-20 text-center text-slate-400">
            Loading notices...
          </div>
        ) : filteredNotices.length > 0 ? (
          filteredNotices.map((notice) => (
            <NoticeCard key={notice.id} notice={notice} onClick={() => {}} />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-white border border-slate-200 border-dashed rounded-3xl">
            <div className="p-4 bg-slate-50 rounded-full mb-4">
              <Bell size={32} className="text-slate-300" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              No notices found
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              There are no announcements for you right now.
            </p>
          </div>
        )}
      </div>

      {/* Drawer Component */}
      {canCreate && (
        <CreateNoticeDrawer
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          onSubmit={handleAddNotice}
        />
      )}
    </div>
  );
};

// ==========================================
// 🌟 PRO COMPONENT: CREATE NOTICE DRAWER
// ==========================================
const CreateNoticeDrawer = ({ isOpen, onClose, onSubmit }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Academic",
    priority: "Normal",
    audience: "All",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    /* 
       =================================================================
       PHP INTEGRATION: CREATE NOTICE
       =================================================================
       try {
         // 1. Create API: /api/notices/create.php
         // 2. Send POST request
         const response = await fetch('http://localhost/school-backend/api/notices/create.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
         });
         
         if(response.ok) {
            // If success, update UI
            onSubmit(formData);
            onClose();
         }
       } catch (error) { alert("Failed to post notice"); }
    */

    // --- MOCK SUBMISSION (Remove when PHP is ready) ---
    setTimeout(() => {
      onSubmit(formData);
      setFormData({
        title: "",
        description: "",
        category: "Academic",
        priority: "Normal",
        audience: "All",
      });
      setLoading(false);
      onClose();
    }, 800);
    // --------------------------------------------------
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in"
        onClick={onClose}
      />
      <div className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300 font-sans">
        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-white">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              New Announcement
            </h2>
            <p className="text-sm text-slate-500 font-medium">
              Broadcast information to the school.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto p-6 space-y-6"
        >
          <div className="space-y-4">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
              <Type size={14} /> Notice Title
            </label>
            <input
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. School Closed Tomorrow"
              className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:font-normal placeholder:text-slate-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Users size={14} /> Target Audience
              </label>
              <div className="relative">
                <select
                  name="audience"
                  value={formData.audience}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none appearance-none cursor-pointer"
                >
                  <option>All</option>
                  <option>Students</option>
                  <option>Teachers</option>
                  <option>Parents</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <AlertCircle size={14} /> Priority
              </label>
              <div className="relative">
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none appearance-none cursor-pointer"
                >
                  <option>Normal</option>
                  <option>High</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
              <AlignLeft size={14} /> Description
            </label>
            <textarea
              name="description"
              required
              rows={6}
              value={formData.description}
              onChange={handleChange}
              placeholder="Write the full details here..."
              className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 font-medium text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:font-normal placeholder:text-slate-400 resize-none"
            ></textarea>
          </div>
        </form>

        <div className="p-6 border-t border-slate-100 bg-white sticky bottom-0 z-10 flex gap-3">
          <button
            onClick={onClose}
            type="button"
            className="flex-1 py-3.5 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex-1 py-3.5 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 shadow-xl shadow-slate-200 transition-all flex items-center justify-center gap-2 transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <CheckCircle2 size={18} />
            )}{" "}
            Publish Notice
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoticesListPage;

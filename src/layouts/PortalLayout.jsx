import React, { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Calendar,
  BookOpen,
  Wallet,
  Trophy,
  Menu,
  LogOut,
  ChevronLeft,
  Users,
  MessageSquare,
  Bell,
} from "lucide-react";
import { useAuth } from "../store/AuthContext";
import { useStudents } from "../store/StudentContext";
const PortalLayout = () => {
  const { user, logout } = useAuth();
  const { students } = useStudents();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();

  // --- 1. STUDENT LINKS ---
  const studentLinks = [
    { name: "Dashboard", path: "/portal/student", icon: LayoutDashboard },
    { name: "Timetable", path: "/portal/student/timetable", icon: Calendar },
    { name: "Homework", path: "/portal/student/homework", icon: BookOpen },
    { name: "My Fees", path: "/portal/student/fees", icon: Wallet },
    { name: "Exam Results", path: "/portal/student/results", icon: Trophy },
    { name: "Attendance", path: "/portal/student/attendance", icon: Calendar },
    { name: "Messages", path: "/portal/student/messages", icon: MessageSquare },
    {
      name: "Notifications",
      path: "/portal/student/notifications",
      icon: Bell,
    },
  ];

  // --- 2. PARENT LINKS ---
  const parentLinks = [
    { name: "Dashboard", path: "/portal/parent", icon: LayoutDashboard },
    { name: "My Children", path: "/portal/parent/children", icon: Users },
    { name: "Messages", path: "/portal/parent/messages", icon: MessageSquare },
    { name: "Notifications", path: "/portal/parent/notifications", icon: Bell },
  ];

  // Select menu based on role
  const navigation = user?.role === "parent" ? parentLinks : studentLinks;
  const appTitle = user?.role === "parent" ? "PARENT PORTAL" : "STUDENT PORTAL";

  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
      {/* SIDEBAR */}
      <aside
        className={`bg-slate-900 text-white transition-all duration-300 flex flex-col ${
          isSidebarOpen ? "w-64" : "w-20"
        } relative z-30 shadow-xl`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-center border-b border-slate-800/50 bg-slate-900/50 backdrop-blur-md">
          {isSidebarOpen ? (
            <span className="text-lg font-bold tracking-widest text-white">
              {appTitle}
            </span>
          ) : (
            <span className="text-xl font-bold text-indigo-500">P</span>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`
                flex items-center px-3 py-3 rounded-xl transition-all duration-200 group
                ${
                  isActive(item.path)
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/20 translate-x-1"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white hover:translate-x-1"
                }
              `}
            >
              <item.icon
                className={`h-5 w-5 transition-transform ${
                  isActive(item.path) ? "scale-110" : "group-hover:scale-110"
                } ${isSidebarOpen ? "mr-3" : "mx-auto"}`}
              />
              {isSidebarOpen && (
                <span className="font-medium text-sm">{item.name}</span>
              )}
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={logout}
            className={`
              flex items-center w-full px-3 py-2.5 rounded-xl transition-all duration-200
              text-slate-400 hover:bg-red-600 hover:text-white group
              ${!isSidebarOpen && "justify-center"}
            `}
          >
            <LogOut className={`h-5 w-5 ${isSidebarOpen ? "mr-3" : ""}`} />
            {isSidebarOpen && (
              <span className="font-medium text-sm">Sign Out</span>
            )}
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-20">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-600"
          >
            <Menu size={24} />
          </button>
          <div className="ml-auto flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-bold text-slate-900">
                {user?.name}
              </div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                {user?.role}
              </div>
            </div>
            <div className="h-9 w-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold border border-indigo-200">
              {user?.name?.charAt(0)}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default PortalLayout;

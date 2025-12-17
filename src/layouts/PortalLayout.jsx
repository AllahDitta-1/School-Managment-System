import React, { useState, useEffect } from "react";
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
  X, // New Import
} from "lucide-react";
import { useAuth } from "../store/AuthContext";
import { useStudents } from "../store/StudentContext";

const PortalLayout = () => {
  const { user, logout } = useAuth();
  const { students } = useStudents();
  
  // State
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // Desktop Toggle
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // Mobile Toggle
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // --- 1. STUDENT LINKS ---
  const studentLinks = [
    { name: "Dashboard", path: "/portal/student", icon: LayoutDashboard },
    { name: "Timetable", path: "/portal/student/timetable", icon: Calendar },
    { name: "Homework", path: "/portal/student/homework", icon: BookOpen },
    { name: "My Fees", path: "/portal/student/fees", icon: Wallet },
    { name: "Exam Results", path: "/portal/student/results", icon: Trophy },
    { name: "Attendance", path: "/portal/student/attendance", icon: Calendar },
    { name: "Messages", path: "/portal/student/messages", icon: MessageSquare },
    { name: "Notifications", path: "/portal/student/notifications", icon: Bell },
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

  // --- Shared Sidebar Content Component ---
  const SidebarContent = ({ showFullText }) => (
    <>
      <div className="h-16 flex items-center justify-center border-b border-slate-800/50 bg-slate-900/50 backdrop-blur-md shrink-0">
        {showFullText ? (
          <span className="text-lg font-bold tracking-widest text-white animate-in fade-in duration-300">
            {appTitle}
          </span>
        ) : (
          <span className="text-xl font-bold text-indigo-500">P</span>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1 custom-scrollbar">
        {navigation.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`
              flex items-center px-3 py-3 rounded-xl transition-all duration-200 group mb-1
              ${
                isActive(item.path)
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/20 translate-x-1"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white hover:translate-x-1"
              }
            `}
          >
            <item.icon
              className={`h-5 w-5 shrink-0 transition-transform ${
                isActive(item.path) ? "scale-110" : "group-hover:scale-110"
              } ${showFullText ? "mr-3" : "mx-auto"}`}
            />
            {showFullText && (
              <span className="font-medium text-sm tracking-wide">{item.name}</span>
            )}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800 shrink-0">
        <button
          onClick={logout}
          className={`
            flex items-center w-full px-3 py-2.5 rounded-xl transition-all duration-200
            text-slate-400 hover:bg-red-600 hover:text-white group
            ${!showFullText && "justify-center"}
          `}
        >
          <LogOut className={`h-5 w-5 shrink-0 transition-transform group-hover:-translate-x-1 ${showFullText ? "mr-3" : ""}`} />
          {showFullText && <span className="font-medium text-sm">Sign Out</span>}
        </button>
        {/* Desktop Collapse Button */}
        <button 
           onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
           className="hidden md:flex w-full items-center justify-center py-2 mt-2 text-slate-600 hover:text-slate-400 transition-colors"
        >
           <ChevronLeft size={16} className={`transition-transform duration-300 ${!isSidebarOpen && "rotate-180"}`} />
        </button>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
      
      {/* --- MOBILE SIDEBAR (OFF-CANVAS) --- */}
      {/* Backdrop */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden animate-in fade-in duration-200"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      
      {/* Mobile Drawer */}
      <aside 
         className={`fixed top-0 left-0 h-full w-72 bg-slate-900 text-white z-50 transform transition-transform duration-300 ease-in-out md:hidden flex flex-col shadow-2xl ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="absolute top-4 right-4">
           <button onClick={() => setIsMobileMenuOpen(false)} className="p-1 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors">
             <X size={20} />
           </button>
        </div>
        <SidebarContent showFullText={true} />
      </aside>

      {/* --- DESKTOP SIDEBAR (STATIC) --- */}
      <aside
        className={`bg-slate-900 text-white transition-all duration-300 hidden md:flex flex-col ${
          isSidebarOpen ? "w-64" : "w-20"
        } relative z-30 shadow-xl border-r border-slate-800`}
      >
        <SidebarContent showFullText={isSidebarOpen} />
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative w-full">
        
        {/* Header */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/60 flex items-center justify-between px-4 md:px-6 sticky top-0 z-20 w-full">
          <div className="flex items-center gap-3">
             <button
               onClick={() => setIsMobileMenuOpen(true)}
               className="md:hidden p-2 -ml-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors"
             >
               <Menu size={24} />
             </button>
             <h2 className="text-lg font-bold text-slate-800 capitalize md:hidden">
                {location.pathname.split("/").pop() || "Portal"}
             </h2>
          </div>

          <div className="ml-auto flex items-center gap-3 md:gap-4">
            <div className="text-right hidden sm:block leading-tight">
              <div className="text-sm font-bold text-slate-900 truncate max-w-[150px]">
                {user?.name}
              </div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                {user?.role}
              </div>
            </div>
            <div className="h-9 w-9 md:h-10 md:w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold border border-indigo-200 shadow-sm shrink-0">
              {user?.name?.charAt(0)}
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 p-4 md:p-8 w-full scroll-smooth">
          <div className="max-w-7xl mx-auto min-h-full">
             <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default PortalLayout;
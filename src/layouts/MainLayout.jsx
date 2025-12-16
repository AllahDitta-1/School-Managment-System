import React, { useState, useEffect } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Calendar,
  CreditCard,
  Settings,
  LogOut,
  Menu,
  Book,
  Clock,
  FileText,
  ChevronLeft,
  MessageSquare,
  Bell, 
  Megaphone,
  ChevronDown, 
  ChevronRight, 
  Circle,
  ClipboardCheck 
} from "lucide-react";
import { useAuth } from "../store/AuthContext";

const MainLayout = () => {
  const { user, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [expandedMenus, setExpandedMenus] = useState({});
  const location = useLocation();

  // --- 1. ADMIN MENU ---
  const adminLinks = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    
    { 
      name: "Students", 
      icon: Users,
      children: [
        { name: "All Students", path: "/students", exact: true }, 
        { name: "Attendance", path: "/attendance" },
      ]
    },
    { 
      name: "Teachers", 
      icon: GraduationCap,
      children: [
        { name: "All Teachers", path: "/teachers", exact: true }, 
        { name: "Attendance", path: "/teachers/attendance" },
      ]
    },
    {
      name: "Academics",
      icon: BookOpen,
      children: [
        { name: "Classes", path: "/classes" },
        { name: "Subjects", path: "/subjects/assign" },
        { name: "Timetable", path: "/timetable" },
      ]
    },
    { 
      name: "Finance", 
      icon: CreditCard,
      children: [
        { name: "Fees Overview", path: "/fees", exact: true },
        { name: "Invoices", path: "/fees/invoices" },
      ]
    },

    // 👇 UPDATED EXAMS SECTION (Nested Dropdown)
    { 
      name: "Exams", 
      icon: FileText,
      children: [
        { name: "All Exams", path: "/exams", exact: true },
        { name: "Exam Results", path: "/exams/marks" }, // Points to Marks Entry
        { name: "Schedule", path: "/exams/schedule" },
        { name: "Generate Paper", path: "/exams/generate" },
      ]
    },

    {
      name: "Communication",
      icon: MessageSquare,
      children: [
        { name: "Messages", path: "/messages" },
        { name: "Notifications", path: "/notifications" },
        { name: "Notice Board", path: "/notices" },
      ]
    },
    { 
      name: "System", 
      icon: Settings,
      children: [
        { name: "User Management", path: "/admin/users" },
        { name: "Global Settings", path: "/admin", exact: true },
      ]
    },
  ];

  // --- 2. TEACHER MENU ---
  const teacherLinks = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "My Classes", path: "/my-classes", icon: BookOpen },
    { name: "Timetable", path: "/timetable", icon: Clock },
    { name: "Attendance", path: "/attendance", icon: Calendar },
    { name: "Homework", path: "/homework", icon: BookOpen },
    { name: "Exams", path: "/exams", icon: FileText },
    { name: "Messages", path: "/messages", icon: MessageSquare },
    { name: "Notifications", path: "/notifications", icon: Bell },
  ];

  // --- 3. PARENT MENU ---
  const parentLinks = [
    { name: "Dashboard", path: "/parent/dashboard", icon: LayoutDashboard },
    { name: "My Children", path: "/parent/children", icon: Users },
    { name: "Fees & Invoices", path: "/parent/fees", icon: CreditCard },
    { name: "Timetable", path: "/parent/timetable", icon: Clock },
    { name: "Report Cards", path: "/parent/results", icon: FileText },
    {
      name: "Communication",
      icon: MessageSquare,
      children: [
        { name: "Messages", path: "/messages" },
        { name: "Notice Board", path: "/notices" },
        { name: "Notifications", path: "/notifications" },
      ]
    },
  ];

  // --- 4. NAVIGATION SELECTION LOGIC ---
  let navigation = adminLinks; 
  let appTitle = "PRINCIPAL DESK";

  if (user?.role === "teacher") {
    navigation = teacherLinks;
    appTitle = "TEACHER PORTAL";
  } else if (user?.role === "parent") {
    navigation = parentLinks;
    appTitle = "PARENT PORTAL";
  }

  // --- HIGHLIGHT LOGIC ---
  const isActive = (path, exact = false) => {
    if (location.pathname === path) return true;
    if (exact) return false;
    return location.pathname.startsWith(path + "/");
  };

  const isGroupActive = (children) => {
    return children.some(child => isActive(child.path, child.exact));
  };

  useEffect(() => {
    if (!isSidebarOpen) return;
    const newExpanded = { ...expandedMenus };
    navigation.forEach(item => {
      if (item.children) {
        if (isGroupActive(item.children)) newExpanded[item.name] = true;
      }
    });
    setExpandedMenus(newExpanded);
  // eslint-disable-next-line
  }, [location.pathname]);

  const toggleMenu = (name) => {
    if (!isSidebarOpen) setIsSidebarOpen(true);
    setExpandedMenus(prev => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      
      {/* SIDEBAR */}
      <aside className={`bg-slate-900 text-white transition-all duration-300 ease-in-out flex flex-col ${isSidebarOpen ? "w-64" : "w-20"} relative z-30 shadow-xl border-r border-slate-800`}>
        <div className="h-16 flex items-center justify-center border-b border-slate-800/50 bg-slate-900/50 backdrop-blur-sm shrink-0">
          {isSidebarOpen ? (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-lg">S</div>
              <span className="text-lg font-bold tracking-wide text-white">{appTitle}</span>
            </div>
          ) : (
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-xl">S</div>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1 custom-scrollbar">
          {navigation.map((item) => {
            if (item.children) {
              const isExpanded = expandedMenus[item.name];
              const activeGroup = isGroupActive(item.children);
              
              return (
                <div key={item.name} className="mb-1">
                  <button onClick={() => toggleMenu(item.name)} className={`w-full flex items-center justify-between px-3 py-3 rounded-xl transition-all duration-200 group ${activeGroup ? "text-indigo-400 bg-slate-800/50" : "text-slate-400 hover:bg-slate-800 hover:text-white"}`} title={!isSidebarOpen ? item.name : ""}>
                    <div className="flex items-center">
                      <item.icon className={`h-5 w-5 transition-transform duration-200 ${isSidebarOpen ? "mr-3" : "mx-auto"} ${activeGroup ? "text-indigo-400" : ""}`} />
                      {isSidebarOpen && <span className="font-medium text-sm tracking-wide">{item.name}</span>}
                    </div>
                    {isSidebarOpen && (isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />)}
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isExpanded && isSidebarOpen ? "max-h-96 opacity-100 mt-1" : "max-h-0 opacity-0"}`}>
                    {item.children.map(child => (
                      <Link key={child.name} to={child.path} className={`flex items-center pl-11 pr-3 py-2.5 rounded-lg text-sm transition-colors mb-0.5 ${isActive(child.path, child.exact) ? "text-white bg-indigo-600 font-medium" : "text-slate-500 hover:text-slate-200 hover:bg-slate-800/50"}`}>
                        <Circle size={6} className={`mr-3 ${isActive(child.path, child.exact) ? "fill-white" : "fill-transparent"}`} />
                        {child.name}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }
            return (
              <Link key={item.name} to={item.path} className={`flex items-center px-3 py-3 rounded-xl transition-all duration-200 group mb-1 ${isActive(item.path, item.exact) ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/20 translate-x-1" : "text-slate-400 hover:bg-slate-800 hover:text-white hover:translate-x-1"}`} title={!isSidebarOpen ? item.name : ""}>
                <item.icon className={`h-5 w-5 transition-transform duration-200 ${isActive(item.path, item.exact) ? "scale-110" : "group-hover:scale-110"} ${isSidebarOpen ? "mr-3" : "mx-auto"}`} />
                {isSidebarOpen && <span className="font-medium text-sm tracking-wide">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-900 shrink-0 space-y-2">
          <button onClick={logout} className={`flex items-center w-full px-3 py-2.5 rounded-xl transition-all duration-200 text-slate-400 hover:bg-red-600 hover:text-white group ${!isSidebarOpen && "justify-center"}`}>
            <LogOut className={`h-5 w-5 transition-transform group-hover:-translate-x-1 ${isSidebarOpen ? "mr-3" : ""}`} />
            {isSidebarOpen && <span className="font-medium text-sm">Sign Out</span>}
          </button>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="hidden md:flex w-full items-center justify-center py-2 text-slate-600 hover:text-slate-400 transition-colors">
            <ChevronLeft size={16} className={`transition-transform duration-300 ${!isSidebarOpen && "rotate-180"}`} />
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/60 flex items-center justify-between px-6 z-20 sticky top-0">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="md:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors"><Menu size={24} /></button>
          <h2 className="text-lg font-bold text-slate-800 hidden md:block capitalize">{location.pathname.split("/")[1] || "Dashboard"}</h2>
          <div className="flex items-center gap-4 pl-4 border-l border-slate-200 ml-auto md:ml-0">
            <div className="text-right hidden sm:block leading-tight">
              <div className="text-sm font-bold text-slate-900">{user?.name}</div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{user?.role}</div>
            </div>
            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 p-[2px] shadow-md">
              <div className="h-full w-full rounded-full bg-white flex items-center justify-center text-indigo-700 font-bold text-lg">{user?.name?.charAt(0)}</div>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 p-4 md:p-8 scroll-smooth"><Outlet /></main>
      </div>
    </div>
  );
};

export default MainLayout;
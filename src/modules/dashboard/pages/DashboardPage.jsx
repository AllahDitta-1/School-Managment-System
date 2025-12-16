import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, GraduationCap, DollarSign, Calendar, 
  BookOpen, Clock, ArrowRight, Bell, TrendingUp 
} from 'lucide-react';

// Import Contexts
import { useAuth } from '../../../store/AuthContext';
import { useStudents } from '../../../store/StudentContext';
import { useTeachers } from '../../../store/TeacherContext';
import { useFees } from '../../../store/FeeContext';
import { useClasses } from '../../../store/ClassContext';
import { useAttendance } from '../../../store/AttendanceContext';
import { useTimetable } from '../../../store/TimetableContext';
import { useSubjects } from '../../../store/SubjectContext';

const DashboardPage = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      {/* Top Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome back ! 👋
          </h1>
          <p className="text-gray-500 mt-1">
            Here is what’s happening in your school today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 shadow-sm">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </span>
        </div>
      </div>

      {/* Conditional Rendering based on Role */}
      {user?.role === 'admin' ? <AdminDashboard /> : <TeacherDashboard />}
    </div>
  );
};

// ==========================================
// 1. ADMIN DASHBOARD (PRO DESIGN RESTORED)
// ==========================================
const AdminDashboard = () => {
  const { students } = useStudents();
  const { teachers } = useTeachers();
  const { getStats } = useFees();
  const { classes } = useClasses();
  const { totalCollected } = getStats();

  const stats = [
    { 
      title: 'Total Students', 
      value: students.length, 
      icon: Users, 
      color: 'bg-blue-500', 
      bg: 'bg-blue-50', 
      text: 'text-blue-600',
      link: '/students'
    },
    { 
      title: 'Total Teachers', 
      value: teachers.length, 
      icon: GraduationCap, 
      color: 'bg-purple-500', 
      bg: 'bg-purple-50', 
      text: 'text-purple-600',
      link: '/teachers'
    },
    { 
      title: 'Fees Collected', 
      value: `$${totalCollected.toLocaleString()}`, 
      icon: DollarSign, 
      color: 'bg-emerald-500', 
      bg: 'bg-emerald-50', 
      text: 'text-emerald-600',
      link: '/fees'
    },
    { 
      title: 'Active Classes', 
      value: classes.length, 
      icon: BookOpen, 
      color: 'bg-orange-500', 
      bg: 'bg-orange-50', 
      text: 'text-orange-600',
      link: '/classes'
    },
  ];

  return (
    <>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Link key={index} to={stat.link} className="group bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <h3 className="text-3xl font-bold text-gray-800 mt-2">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-lg ${stat.bg} ${stat.text} group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-gray-400">
              <span className="flex items-center text-green-500 font-medium mr-2">
                <TrendingUp size={14} className="mr-1" /> +4.5%
              </span>
              from last month
            </div>
          </Link>
        ))}
      </div>

      {/* Admin Sections (Chart & Quick Actions) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Financial Overview Chart Placeholder */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-800">Financial Overview</h2>
            <select className="text-sm border-gray-200 rounded-md text-gray-500 bg-gray-50 p-1">
              <option>This Year</option>
            </select>
          </div>
          {/* Visual Bar Chart */}
          <div className="h-64 flex items-end justify-between gap-2 px-4">
            {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95].map((h, i) => (
              <div key={i} className="w-full bg-indigo-50 rounded-t-md relative group">
                <div 
                  className="absolute bottom-0 w-full bg-indigo-500 rounded-t-md transition-all duration-500 group-hover:bg-indigo-600"
                  style={{ height: `${h}%` }}
                ></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-xs text-gray-400 uppercase">
            <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span>
          </div>
        </div>

        {/* Right Column: Quick Actions */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link to="/students/add" className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors group">
              <div className="p-2 bg-white rounded-md shadow-sm text-gray-500 group-hover:text-blue-600 mr-3">
                <Users size={18} />
              </div>
              <span className="font-medium">Add New Student</span>
              <ArrowRight size={16} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            <Link to="/fees/create" className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-green-50 hover:text-green-600 transition-colors group">
              <div className="p-2 bg-white rounded-md shadow-sm text-gray-500 group-hover:text-green-600 mr-3">
                <DollarSign size={18} />
              </div>
              <span className="font-medium">Generate Invoice</span>
              <ArrowRight size={16} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            <Link to="/subjects/assign" className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-purple-50 hover:text-purple-600 transition-colors group">
              <div className="p-2 bg-white rounded-md shadow-sm text-gray-500 group-hover:text-purple-600 mr-3">
                <BookOpen size={18} />
              </div>
              <span className="font-medium">Assign Subjects</span>
              <ArrowRight size={16} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

// ==========================================
// 2. TEACHER DASHBOARD (FIXED LOGIC)
// ==========================================
const TeacherDashboard = () => {
  const { user } = useAuth(); // Logged in Teacher
  const { classes } = useClasses();
  const { schedule } = useTimetable();
  const { subjects } = useSubjects();

  // 🔴 FILTER: Only show slots where teacherId matches user.id
  const mySchedule = schedule
    .filter(s => parseInt(s.teacherId) === parseInt(user.id) && s.day === 'Monday')
    .sort((a, b) => a.period - b.period);

  // Helper functions
  const getSubjectName = (id) => subjects.find(s => s.id === id)?.name || 'Unknown';
  const getClassName = (id) => {
    const c = classes.find(c => c.id === id);
    return c ? `${c.name} - ${c.section}` : 'Unknown';
  };
  const getRoom = (id) => classes.find(c => c.id === id)?.room || 'N/A';

  const teacherStats = [
    { title: 'My Classes', value: 'View List', icon: BookOpen, bg: 'bg-indigo-50', text: 'text-indigo-600', link: '/my-classes' },
    { title: 'Attendance', value: 'Mark Now', icon: Calendar, bg: 'bg-green-50', text: 'text-green-600', link: '/attendance/mark' },
    { title: 'Homework', value: 'Assign', icon: Bell, bg: 'bg-orange-50', text: 'text-orange-600', link: '/homework/add' },
  ];

  return (
    <>
      {/* Teacher specific stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {teacherStats.map((stat, index) => (
          <Link key={index} to={stat.link} className="group bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <h3 className="text-2xl font-bold text-gray-800 mt-2">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-lg ${stat.bg} ${stat.text} group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Teacher Schedule (Filtered) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-800">My Schedule (Monday)</h2>
            <Link to="/timetable" className="text-sm text-indigo-600 font-medium hover:underline">Full Timetable</Link>
          </div>
          
          <div className="space-y-4">
            {mySchedule.length === 0 ? (
              <div className="text-center py-8 border border-dashed border-gray-200 rounded-lg">
                <Clock className="mx-auto h-10 w-10 text-gray-300 mb-2" />
                <p className="text-gray-500 text-sm">No classes scheduled for you on Monday.</p>
              </div>
            ) : (
              mySchedule.map((slot) => (
                <div key={slot.id} className="flex items-center p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="p-3 bg-blue-100 text-blue-600 rounded-lg mr-4 font-bold text-center w-16">
                    {slot.period}<br/><span className="text-xs font-normal">Period</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800">{getSubjectName(slot.subjectId)}</h4>
                    <p className="text-sm text-gray-500">{getClassName(slot.classId)}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                      Room {getRoom(slot.classId)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Teacher Actions */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link to="/attendance/mark" className="block w-full p-4 bg-indigo-600 text-white rounded-lg text-center font-medium hover:bg-indigo-700 transition shadow-sm">
              <div className="flex justify-center items-center gap-2">
                 <Calendar size={18} /> Take Attendance
              </div>
            </Link>
            <Link to="/homework/add" className="block w-full p-4 bg-white border border-gray-200 text-gray-700 rounded-lg text-center font-medium hover:bg-gray-50 transition">
              <div className="flex justify-center items-center gap-2">
                 <BookOpen size={18} /> Assign Homework
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardPage;
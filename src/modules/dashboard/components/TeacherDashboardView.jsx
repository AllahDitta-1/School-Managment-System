import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, Bell, Clock } from 'lucide-react';
import { useAuth } from '../../../store/AuthContext';
import { useClasses } from '../../../store/ClassContext';
import { useTimetable } from '../../../store/TimetableContext';
import { useSubjects } from '../../../store/SubjectContext';

const TeacherDashboardView = () => {
  const { user } = useAuth();
  const { classes } = useClasses();
  const { schedule } = useTimetable();
  const { subjects } = useSubjects();

  // Filter Schedule Logic
  const mySchedule = schedule
    .filter(s => parseInt(s.teacherId) === parseInt(user.id) && s.day === 'Monday')
    .sort((a, b) => a.period - b.period);

  const getSubjectName = (id) => subjects.find(s => s.id === id)?.name || 'Unknown';
  const getClassName = (id) => {
    const c = classes.find(c => c.id === id);
    return c ? `${c.name} - ${c.section}` : 'Unknown';
  };
  const getRoom = (id) => classes.find(c => c.id === id)?.room || 'N/A';

  const teacherStats = [
    { title: 'My Classes', value: 'View List', icon: BookOpen, color: 'text-indigo-600', bg: 'bg-indigo-50', link: '/dashboard/my-classes' },
    { title: 'Attendance', value: 'Mark Now', icon: Calendar, color: 'text-emerald-600', bg: 'bg-emerald-50', link: '/dashboard/attendance/mark' },
    { title: 'Homework', value: 'Assign', icon: Bell, color: 'text-orange-600', bg: 'bg-orange-50', link: '/dashboard/homework/add' },
  ];

  return (
    <>
      {/* Teacher Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {teacherStats.map((stat, index) => (
          <Link key={index} to={stat.link} className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.title}</p>
                <h3 className="text-xl font-bold text-slate-800 mt-1 group-hover:text-indigo-600 transition-colors">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} strokeWidth={2.5} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Teacher Schedule */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-900">Today's Schedule</h2>
            <Link to="/dashboard/timetable" className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100 transition-colors">
                Full Timetable
            </Link>
          </div>
          
          <div className="space-y-3">
            {mySchedule.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-slate-100 rounded-xl">
                <Clock className="mx-auto h-10 w-10 text-slate-200 mb-3" />
                <p className="text-slate-400 text-sm font-medium">No classes scheduled for today.</p>
              </div>
            ) : (
              mySchedule.map((slot) => (
                <div key={slot.id} className="flex items-center p-4 bg-slate-50 rounded-xl border border-transparent hover:border-slate-200 hover:bg-white transition-all group">
                  <div className="p-3 bg-white border border-slate-200 text-slate-600 rounded-lg mr-4 font-bold text-center w-16 shadow-sm">
                    {slot.period}<br/><span className="text-[10px] font-normal uppercase text-slate-400">Period</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{getSubjectName(slot.subjectId)}</h4>
                    <p className="text-xs font-medium text-slate-500">{getClassName(slot.classId)}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-md">
                      Room {getRoom(slot.classId)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link to="/dashboard/attendance/mark" className="block w-full p-4 bg-indigo-600 text-white rounded-xl text-center font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">
              <div className="flex justify-center items-center gap-2">
                 <Calendar size={18} strokeWidth={2.5} /> Take Attendance
              </div>
            </Link>
            <Link to="/dashboard/homework/add" className="block w-full p-4 bg-white border-2 border-slate-100 text-slate-700 rounded-xl text-center font-bold hover:border-slate-300 hover:bg-slate-50 transition">
              <div className="flex justify-center items-center gap-2">
                 <BookOpen size={18} strokeWidth={2.5} /> Assign Homework
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default TeacherDashboardView;
import React from 'react';
import { useAuth } from '../../../../store/AuthContext';
import { useStudents } from '../../../../store/StudentContext';
import { useClasses } from '../../../../store/ClassContext';
import { useTimetable } from '../../../../store/TimetableContext';
import { useSubjects } from '../../../../store/SubjectContext';

const StudentPortalTimetablePage = () => {
  const { user } = useAuth();
  const { students } = useStudents();
  const { classes } = useClasses();
  const { schedule } = useTimetable();
  const { subjects } = useSubjects();

  // 1. Identify Student
  const studentProfile = students.find(s => s.email === user?.email) || students[0];

  // 2. Find their Class ID
  // Note: In dummy data, class is stored as string "10", "A". 
  // We need to find the matching Class ID from ClassContext.
  const myClass = classes.find(c => 
    c.name.includes(studentProfile.class) && c.section === studentProfile.section
  );

  if (!myClass) return <div className="p-6">Class configuration not found. Contact Admin.</div>;

  const mySchedule = schedule.filter(s => s.classId === myClass.id);
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const periods = [1, 2, 3, 4, 'Break', 5, 6, 7, 8];

  const getSlotContent = (day, period) => {
    const slot = mySchedule.find(s => s.day === day && s.period === period);
    if (!slot) return null;
    const subj = subjects.find(s => s.id === slot.subjectId);
    
    return (
      <div className="bg-indigo-50 p-2 rounded border border-indigo-100 text-center h-full flex flex-col justify-center">
        <div className="font-bold text-indigo-900 text-sm">{subj?.name}</div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">My Timetable ({myClass.name} - {myClass.section})</h1>
      
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 border-collapse">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-center text-xs font-bold text-gray-500 uppercase border">Day</th>
              {periods.map((p, i) => (
                <th key={i} className={`px-4 py-3 text-center text-xs font-bold text-gray-500 uppercase border ${p === 'Break' ? 'bg-orange-50' : ''}`}>
                  {p === 'Break' ? 'BREAK' : `P-${p}`}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {days.map(day => (
              <tr key={day}>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-bold text-gray-900 border bg-gray-50">
                  {day}
                </td>
                {periods.map((p, i) => (
                  <td key={i} className={`p-1 border h-16 w-32 align-top ${p === 'Break' ? 'bg-orange-50' : ''}`}>
                    {p !== 'Break' && getSlotContent(day, p)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentPortalTimetablePage;
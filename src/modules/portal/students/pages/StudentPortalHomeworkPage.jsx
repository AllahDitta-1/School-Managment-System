import React from 'react';
import { Book, Calendar, AlertCircle } from 'lucide-react';
import { useAuth } from '../../../../store/AuthContext';
import { useStudents } from '../../../../store/StudentContext';
import { useClasses } from '../../../../store/ClassContext';
import { useHomework } from '../../../../store/HomeworkContext';
import { useSubjects } from '../../../../store/SubjectContext';

const StudentPortalHomeworkPage = () => {
  const { user } = useAuth();
  const { students } = useStudents();
  const { classes } = useClasses();
  const { homeworkList } = useHomework();
  const { subjects } = useSubjects();

  const studentProfile = students.find(s => s.email === user?.email) || students[0];
  const myClass = classes.find(c => 
    c.name.includes(studentProfile.class) && c.section === studentProfile.section
  );

  if (!myClass) return <div className="p-6">Loading Class Info...</div>;

  const myHomework = homeworkList.filter(h => h.classId === myClass.id);
  const getSubjectName = (id) => subjects.find(s => s.id === id)?.name || 'Subject';

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">My Homework</h1>
      {myHomework.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-lg border border-gray-200">
          <Book className="w-12 h-12 text-green-500 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No Homework Assigned</h3>
          <p className="text-gray-500">You are all caught up!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {myHomework.map((hw) => (
            <div key={hw.id} className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 flex flex-col md:flex-row gap-4">
              <div className="flex-shrink-0">
                <div className="h-12 w-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
                  <Book className="w-6 h-6" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">{hw.title}</h4>
                    <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide">
                      {getSubjectName(hw.subjectId)}
                    </span>
                  </div>
                  <div className="flex items-center text-sm text-red-600 bg-red-50 px-3 py-1 rounded-full">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    Due: {hw.dueDate}
                  </div>
                </div>
                <p className="mt-2 text-gray-600 text-sm">{hw.description}</p>
                <div className="mt-3 text-xs text-gray-400">Assigned by {hw.assignedBy}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentPortalHomeworkPage;
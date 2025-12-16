import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, Users, Clock, AlertTriangle } from "lucide-react";
import { useAuth } from "../../../store/AuthContext";
import { useClasses } from "../../../store/ClassContext";
import { useSubjects } from "../../../store/SubjectContext";
import { useTimetable } from "../../../store/TimetableContext";

const TeacherClassesPage = () => {
  const { user } = useAuth();
  const { classes } = useClasses();
  const { subjects } = useSubjects();
  const { allocations } = useTimetable();

  // ----------------------------------------------------------
  // 🔍 DEBUGGING CHECK
  // ----------------------------------------------------------
  if (!user || !user.id) {
    return (
      <div className="p-8 bg-red-50 text-red-700 border border-red-200 rounded">
        <h3 className="font-bold">⚠️ Login Error</h3>
        <p>The system does not know your Teacher ID.</p>
        <p>
          Please Logout and Login again using:{" "}
          <strong>robert@school.com</strong>
        </p>
      </div>
    );
  }

  // ----------------------------------------------------------
  // 🔐 THE FILTER LOGIC
  // We verify that the types match (parseInt ensures both are numbers)
  // ----------------------------------------------------------
  const myAllocations = allocations.filter(
    (a) => parseInt(a.teacherId) === parseInt(user.id)
  );

  const myClassesData = myAllocations.map((alloc) => {
    const classDetails = classes.find((c) => c.id === alloc.classId);
    const subjectDetails = subjects.find((s) => s.id === alloc.subjectId);
    return {
      id: alloc.id,
      classId: alloc.classId,
      className: classDetails ? classDetails.name : "Unknown Class",
      section: classDetails ? classDetails.section : "?",
      studentCount: classDetails ? classDetails.students : 0,
      room: classDetails ? classDetails.room : "N/A",
      subjectName: subjectDetails ? subjectDetails.name : "Unknown Subject",
      subjectCode: subjectDetails ? subjectDetails.code : "",
    };
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            My Assigned Classes
          </h1>
          <p className="text-gray-500">Welcome, {user.name}</p>
        </div>
        {/* Debug Badge to confirm ID */}
        <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded">
          Teacher ID: {user.id}
        </span>
      </div>

      {myClassesData.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-lg border border-dashed border-gray-300">
          <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            No Classes Assigned
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            The Admin has not assigned any subjects to your ID ({user.id}).
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myClassesData.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all"
            >
              <div className="bg-indigo-600 p-4 text-white">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold">{item.className}</h3>
                    <span className="inline-block bg-indigo-500 text-xs px-2 py-1 rounded mt-1 border border-indigo-400">
                      Section {item.section}
                    </span>
                  </div>
                  <div className="text-right opacity-90">
                    <span className="text-xs block">Room</span>
                    <span className="font-mono font-bold">{item.room}</span>
                  </div>
                </div>
              </div>

              <div className="p-5">
                <div className="mb-4">
                  <p className="text-xs text-gray-500 uppercase font-bold mb-1">
                    Teaching Subject
                  </p>
                  <div className="flex items-center text-indigo-700 font-bold text-lg">
                    <BookOpen className="w-5 h-5 mr-2" />
                    {item.subjectName}{" "}
                    <span className="text-xs text-gray-400 ml-2 font-normal">
                      ({item.subjectCode})
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2 text-gray-400" />
                    {item.studentCount} Students
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-gray-400" />
                    Active
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Link
                    to={`/classes/${item.classId}`}
                    className="text-center py-2 bg-gray-50 text-xs font-medium text-gray-600 rounded hover:bg-indigo-50 hover:text-indigo-600 transition"
                  >
                    View Students
                  </Link>
                  <Link
                    to="/attendance/mark"
                    className="text-center py-2 bg-gray-50 text-xs font-medium text-gray-600 rounded hover:bg-indigo-50 hover:text-indigo-600 transition"
                  >
                    Mark Attendance
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TeacherClassesPage;

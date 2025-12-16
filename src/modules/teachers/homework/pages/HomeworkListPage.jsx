import React from "react";
import { Link } from "react-router-dom";
import { Plus, BookOpen, Calendar, Trash2 } from "lucide-react";
import Button from "../../../../components/ui/Button";
import { useHomework } from "../../../../store/HomeworkContext";
import { useClasses } from "../../../../store/ClassContext";
import { useSubjects } from "../../../../store/SubjectContext";

const HomeworkListPage = () => {
  const { homeworkList, deleteHomework } = useHomework();
  const { classes } = useClasses();
  const { subjects } = useSubjects();

  const getClassName = (id) => {
    const c = classes.find((x) => x.id === parseInt(id));
    return c ? `${c.name} - ${c.section}` : "Unknown";
  };

  const getSubjectName = (id) =>
    subjects.find((x) => x.id === parseInt(id))?.name || "Unknown";

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">
          Homework Assignments
        </h1>
        <Link to="/homework/add">
          <Button variant="primary">
            <Plus className="w-4 h-4 mr-2" /> Assign Homework
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {homeworkList.map((hw) => (
          <div
            key={hw.id}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="inline-block px-2 py-1 rounded text-xs font-bold bg-indigo-100 text-indigo-700 mb-2">
                  {getSubjectName(hw.subjectId)}
                </span>
                <h3 className="text-lg font-bold text-gray-900">{hw.title}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  {getClassName(hw.classId)}
                </p>
              </div>
              <button
                onClick={() => deleteHomework(hw.id)}
                className="text-gray-400 hover:text-red-600"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>

            <p className="text-gray-600 text-sm mt-4 line-clamp-2">
              {hw.description}
            </p>

            <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                Due: {hw.dueDate}
              </div>
              <div className="text-xs">By: {hw.assignedBy}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeworkListPage;

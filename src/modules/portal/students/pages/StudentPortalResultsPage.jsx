import React from "react";
import { Award, FileText } from "lucide-react";

const exams = [
  {
    id: 1,
    name: "Mid Term 2024",
    date: "2024-02-10",
    percentage: 88,
    grade: "A-",
    position: "3rd",
  },
  {
    id: 2,
    name: "First Monthly Test",
    date: "2024-01-15",
    percentage: 82,
    grade: "B+",
    position: "5th",
  },
];

const subjectResults = [
  { subject: "Mathematics", marks: 92, grade: "A", exam: "Mid Term 2024" },
  { subject: "Science", marks: 86, grade: "B+", exam: "Mid Term 2024" },
  { subject: "English", marks: 90, grade: "A", exam: "Mid Term 2024" },
  { subject: "Urdu", marks: 85, grade: "B+", exam: "Mid Term 2024" },
];

const latestExam = exams[0];

const StudentPortalResultsPage = () => {
  const overallGPA = "3.7"; // placeholder

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            My Results & Performance
          </h1>
          <p className="text-sm text-gray-500">
            View your exam results and subject-wise performance.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-emerald-50 text-emerald-700 rounded-lg px-4 py-2 text-xs text-right">
            <p className="font-semibold text-[11px] uppercase tracking-wide">
              Overall GPA
            </p>
            <p className="text-xl font-bold">{overallGPA}</p>
          </div>
        </div>
      </div>

      {/* Top summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard
          title="Latest Exam"
          icon={FileText}
          content={
            <>
              <p className="text-sm font-semibold text-gray-800">
                {latestExam.name}
              </p>
              <p className="text-xs text-gray-500">
                {new Date(latestExam.date).toLocaleDateString()}
              </p>
            </>
          }
        />
        <SummaryCard
          title="Overall Percentage"
          icon={Award}
          content={
            <p className="text-2xl font-bold text-gray-800">
              {latestExam.percentage}%
            </p>
          }
        />
        <SummaryCard
          title="Grade & Position"
          icon={Award}
          content={
            <>
              <p className="text-2xl font-bold text-gray-800">
                {latestExam.grade}
              </p>
              <p className="text-xs text-gray-500">
                Class Position: {latestExam.position}
              </p>
            </>
          }
        />
      </div>

      {/* Detailed results */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Subject-wise table */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                Subject-wise Marks
              </h2>
              <p className="text-xs text-gray-500">{latestExam.name}</p>
            </div>
          </div>
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-4 py-2 text-left font-semibold">
                  Subject
                </th>
                <th className="px-4 py-2 text-left font-semibold">Marks</th>
                <th className="px-4 py-2 text-left font-semibold">Grade</th>
              </tr>
            </thead>
            <tbody>
              {subjectResults.map((r, idx) => (
                <tr
                  key={idx}
                  className="border-b last:border-b-0 hover:bg-gray-50/60"
                >
                  <td className="px-4 py-2 text-gray-800">{r.subject}</td>
                  <td className="px-4 py-2 text-gray-800">{r.marks} / 100</td>
                  <td className="px-4 py-2">
                    <span className="inline-flex px-2 py-0.5 rounded-full text-xs bg-indigo-50 text-indigo-700 font-semibold">
                      {r.grade}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Exam history */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h2 className="text-lg font-bold text-gray-800 mb-3">
            Exam History
          </h2>
          <ul className="space-y-3 text-sm">
            {exams.map((e) => (
              <li
                key={e.id}
                className="flex items-center justify-between border border-gray-100 rounded-lg px-3 py-2"
              >
                <div>
                  <p className="font-semibold text-gray-800">{e.name}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(e.date).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right text-xs">
                  <p className="font-semibold text-gray-800">
                    {e.percentage}%
                  </p>
                  <p className="text-gray-500">{e.grade}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-[11px] text-gray-400">
            Later, load this from a PHP endpoint like{" "}
            <code className="bg-gray-100 px-1 py-0.5 rounded">
              /api/student/results.php
            </code>
            .
          </p>
        </div>
      </div>
    </div>
  );
};

const SummaryCard = ({ title, icon: Icon, content }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-start gap-3">
    <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
      <Icon className="w-5 h-5" />
    </div>
    <div>
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
        {title}
      </p>
      <div className="mt-1">{content}</div>
    </div>
  </div>
);

export default StudentPortalResultsPage;
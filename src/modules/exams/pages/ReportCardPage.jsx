import React from 'react';
import ReportCardView from '../components/ReportCardView';

const ReportCardPage = () => {
  // 1. Mock Student Data
  const studentData = {
    name: "John Doe",
    parentName: "Mike Doe",
    roll: "101",
    class: "10-A"
  };

  // 2. Mock Result Data
  const resultData = {
    subjects: [
      { name: "Mathematics", total: 100, obtained: 95, grade: "A+" },
      { name: "Physics", total: 100, obtained: 82, grade: "A" },
      { name: "Chemistry", total: 100, obtained: 78, grade: "B" },
      { name: "English", total: 100, obtained: 88, grade: "A" },
      { name: "Computer Science", total: 100, obtained: 45, grade: "F" }, 
    ]
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      {/* Render the component */}
      <ReportCardView student={studentData} results={resultData} />
    </div>
  );
};

export default ReportCardPage;
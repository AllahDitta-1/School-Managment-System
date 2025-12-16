import React, { createContext, useContext, useState } from 'react';

const ResultContext = createContext();

export const ResultProvider = ({ children }) => {
  // Structure: { id, examId, classId, subjectId, studentId, marks, total }
  const [results, setResults] = useState([
    // Dummy Data: John Doe's Math Mid-Term Result
    { id: 1, examId: 1, classId: 1, subjectId: 1, studentId: 1, marks: 85, total: 100 },
    // Jane Smith's Math Mid-Term Result
    { id: 2, examId: 1, classId: 1, subjectId: 1, studentId: 2, marks: 92, total: 100 },
  ]);

  const addResults = (newResults) => {
    // Remove old results for same student/exam/subject to avoid duplicates
    const filtered = results.filter(r => 
      !newResults.some(nr => 
        nr.examId === r.examId && 
        nr.studentId === r.studentId && 
        nr.subjectId === r.subjectId
      )
    );
    setResults([...filtered, ...newResults]);
  };

  const getStudentResults = (studentId) => {
    return results.filter(r => r.studentId === parseInt(studentId));
  };

  return (
    <ResultContext.Provider value={{ results, addResults, getStudentResults }}>
      {children}
    </ResultContext.Provider>
  );
};

export const useResults = () => useContext(ResultContext);
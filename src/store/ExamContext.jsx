import React, { createContext, useContext, useState, useEffect } from 'react';
import { examsApi } from '../api/examsApi'; // <--- Import API

const ExamContext = createContext();

export const ExamProvider = ({ children }) => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Load Data on Startup
  useEffect(() => {
    const loadExams = async () => {
      try {
        const data = await examsApi.getAll();
        setExams(data);
      } catch (error) {
        console.error("Failed to load exams", error);
      } finally {
        setLoading(false);
      }
    };
    loadExams();
  }, []);

  // 2. Add Exam
  const addExam = async (examData) => {
    try {
      const newExam = await examsApi.create(examData);
      setExams(prev => [newExam, ...prev]);
    } catch (error) {
      alert("Error creating exam");
    }
  };

  // 3. Delete Exam
  const deleteExam = async (id) => {
    try {
      await examsApi.delete(id);
      setExams(prev => prev.filter(e => e.id !== id));
    } catch (error) {
      alert("Error deleting exam");
    }
  };

  return (
    <ExamContext.Provider value={{ exams, addExam, deleteExam, loading }}>
      {children}
    </ExamContext.Provider>
  );
};

export const useExams = () => useContext(ExamContext);
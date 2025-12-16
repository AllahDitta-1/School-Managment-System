import React, { createContext, useContext, useState, useEffect } from 'react';
import { studentsApi } from '../api/studentsApi'; 

const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Load Data
  useEffect(() => {
    const loadStudents = async () => {
      try {
        const data = await studentsApi.getAll();
        setStudents(data);
      } catch (error) {
        console.error("Failed to load students", error);
      } finally {
        setLoading(false);
      }
    };
    loadStudents();
  }, []);

  // 2. Add Student
  const addStudent = async (studentData) => {
    try {
      const newStudent = await studentsApi.create(studentData);
      setStudents(prev => [newStudent, ...prev]);
    } catch (error) {
      console.error("Error adding student", error);
    }
  };

  // 3. Update Student
  const updateStudent = async (id, updatedData) => {
    try {
      await studentsApi.update(id, updatedData);
      setStudents(prev => prev.map(s => String(s.id) === String(id) ? { ...s, ...updatedData } : s));
    } catch (error) {
      console.error("Error updating student", error);
    }
  };

  // 4. Delete Single Student
  const deleteStudent = async (id) => {
    try {
      await studentsApi.delete(id);
      setStudents(prev => prev.filter(s => String(s.id) !== String(id)));
    } catch (error) {
      console.error("Error deleting student", error);
    }
  };

  // 5. Bulk Delete Students (NEW FIX)
  const deleteStudentsBulk = async (ids) => {
    try {
      // In real API: await studentsApi.deleteBulk(ids);
      // For now, update UI state:
      setStudents(prev => prev.filter(s => !ids.includes(s.id)));
    } catch (error) {
      console.error("Error bulk deleting", error);
    }
  };

  // 6. Get Single Helper
  const getStudent = (id) => {
    return students.find(s => String(s.id) === String(id));
  };

  return (
    <StudentContext.Provider value={{ 
      students, loading, addStudent, updateStudent, deleteStudent, deleteStudentsBulk, getStudent 
    }}>
      {children}
    </StudentContext.Provider>
  );
};

export const useStudents = () => useContext(StudentContext);
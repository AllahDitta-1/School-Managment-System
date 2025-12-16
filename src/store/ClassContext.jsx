import React, { createContext, useContext, useState, useEffect } from 'react';
import { classesApi } from '../api/classesApi'; // <--- Import the API

const ClassContext = createContext();

export const ClassProvider = ({ children }) => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Load Data on Startup
  useEffect(() => {
    const loadClasses = async () => {
      try {
        const data = await classesApi.getAll();
        setClasses(data);
      } catch (error) {
        console.error("Failed to load classes", error);
      } finally {
        setLoading(false);
      }
    };
    loadClasses();
  }, []);

  // 2. Add Class
  const addClass = async (classData) => {
    try {
      const newClass = await classesApi.create(classData);
      setClasses(prev => [newClass, ...prev]);
      return true; // Success
    } catch (error) {
      alert("Error creating class");
      return false;
    }
  };

  // 3. Delete Class
  const deleteClass = async (id) => {
    try {
      await classesApi.delete(id);
      setClasses(prev => prev.filter(c => c.id !== id));
    } catch (error) {
      alert("Error deleting class");
    }
  };

  // 4. Get Single Class Helper
  const getClassById = (id) => {
    return classes.find(c => String(c.id) === String(id));
  };

  return (
    <ClassContext.Provider value={{ classes, addClass, deleteClass, getClassById, loading }}>
      {children}
    </ClassContext.Provider>
  );
};

export const useClasses = () => useContext(ClassContext);
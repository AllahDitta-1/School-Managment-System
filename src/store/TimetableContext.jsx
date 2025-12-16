import React, { createContext, useContext, useState } from 'react';

const TimetableContext = createContext();

export const TimetableProvider = ({ children }) => {
  // 1. Allocations: Who teaches what?
  const [allocations, setAllocations] = useState([
    // Dummy Data with unique IDs
    { id: 101, classId: 1, subjectId: 1, teacherId: 1 }, // Robert - Class 10-A
    { id: 102, classId: 3, subjectId: 2, teacherId: 2 }, // Sarah - Class 9-A
  ]);

  const [schedule, setSchedule] = useState([]);

  const assignSubjectToClass = (allocation) => {
    // 1. Check for duplicates (Same Class + Same Subject)
    const exists = allocations.find(a => 
      parseInt(a.classId) === parseInt(allocation.classId) && 
      parseInt(a.subjectId) === parseInt(allocation.subjectId)
    );
    
    if (exists) { 
      alert("This subject is already assigned to this class!"); 
      return; 
    }

    // 2. Add New Assignment with UNIQUE ID (Date.now())
    const newAllocation = { 
      ...allocation, 
      id: Date.now(), // 👈 THIS FIXES YOUR PROBLEM
      classId: parseInt(allocation.classId),
      subjectId: parseInt(allocation.subjectId),
      teacherId: parseInt(allocation.teacherId)
    };

    setAllocations(prev => [...prev, newAllocation]);
  };

  const removeAllocation = (id) => {
    setAllocations(prev => prev.filter(a => a.id !== id));
  };

  const getClassAllocations = (classId) => {
    return allocations.filter(a => a.classId === parseInt(classId));
  };

  return (
    <TimetableContext.Provider value={{ 
      allocations, 
      assignSubjectToClass, 
      removeAllocation, 
      getClassAllocations, 
      schedule, 
      setSchedule 
    }}>
      {children}
    </TimetableContext.Provider>
  );
};

export const useTimetable = () => useContext(TimetableContext);
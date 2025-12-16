import React, { createContext, useContext, useState } from 'react';

const TeacherContext = createContext();

export const TeacherProvider = ({ children }) => {
  // 1. Initial Data (Modified to include 'status' for attendance)
  const [teachers, setTeachers] = useState([
    { 
      id: 1, 
      name: 'Mr. Robert Brown', 
      email: 'robert@school.com', 
      phone: '555-0101', 
      subject: 'Mathematics', 
      qualification: 'M.Sc. Math',
      joinDate: '2020-08-15', 
      salary: '45000',
      status: 'Present', // Default status
      avatar: 'RB'       // Initials for UI
    },
    { 
      id: 2, 
      name: 'Ms. Sarah Connor', 
      email: 'sarah@school.com', 
      phone: '555-0102', 
      subject: 'English', 
      qualification: 'M.A. English',
      joinDate: '2019-05-20', 
      salary: '42000',
      status: 'Present',
      avatar: 'SC'
    }
  ]);

  // 2. State for Date Picker
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // --- EXISTING CRUD FUNCTIONS ---

  const addTeacher = (teacher) => {
    // Generate initials for avatar (e.g., "John Doe" -> "JD")
    const initials = teacher.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    
    setTeachers([
      ...teachers, 
      { 
        ...teacher, 
        id: teachers.length + 1,
        status: 'Present', // Default to Present for attendance
        avatar: initials
      }
    ]);
  };

  const deleteTeacher = (id) => {
    setTeachers(teachers.filter(t => t.id !== id));
  };

  const getTeacher = (id) => teachers.find(t => t.id === parseInt(id));

  // --- NEW ATTENDANCE FUNCTIONS ---

  // Mark single teacher (Present, Absent, Late, Leave)
  const markAttendance = (id, status) => {
    setTeachers((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t))
    );
  };

  // Bulk mark all
  const markAll = (status) => {
    setTeachers((prev) => prev.map((t) => ({ ...t, status })));
  };

  // Calculate counts for the dashboard cards
  const getStats = () => {
    const total = teachers.length;
    const present = teachers.filter(t => t.status === 'Present').length;
    const absent = teachers.filter(t => t.status === 'Absent').length;
    const late = teachers.filter(t => t.status === 'Late').length;
    const leave = teachers.filter(t => t.status === 'Leave').length;
    return { total, present, absent, late, leave };
  };

  return (
    <TeacherContext.Provider value={{ 
      teachers, 
      addTeacher, 
      deleteTeacher, 
      getTeacher,
      // Exporting Attendance Logic
      markAttendance,
      markAll,
      getStats,
      selectedDate,
      setSelectedDate
    }}>
      {children}
    </TeacherContext.Provider>
  );
};

export const useTeachers = () => useContext(TeacherContext);
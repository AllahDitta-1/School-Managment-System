import React, { createContext, useContext, useState } from "react";

const AttendanceContext = createContext();

export const AttendanceProvider = ({ children }) => {
  // --- SHARED DATA ---
  const [records, setRecords] = useState([
    {
      id: 1,
      date: "2024-10-25",
      studentId: "2024001",
      name: "John Doe",
      class: "10-A",
      status: "Present",
    },
    {
      id: 2,
      date: "2024-10-25",
      studentId: "2024002",
      name: "Jane Smith",
      class: "10-A",
      status: "Absent",
    },
  ]);

  // 1. TEACHER: Saves attendance
  const markAttendance = (newRecords) => {
    // Remove old records for the same student/date (prevent duplicates)
    const filteredPrev = records.filter(
      (prev) =>
        !newRecords.some(
          (newR) => newR.date === prev.date && newR.studentId === prev.studentId
        )
    );
    setRecords([...newRecords, ...filteredPrev]);
  };

  // 2. ADMIN: View Stats by Date
  const getStatsByDate = (date) => {
    const targetRecords = records.filter((r) => r.date === date);
    return {
      total: targetRecords.length,
      present: targetRecords.filter((r) => r.status === "Present").length,
      absent: targetRecords.filter((r) => r.status === "Absent").length,
      late: targetRecords.filter((r) => r.status === "Late").length,
      logs: targetRecords,
    };
  };

  // 3. STUDENT: View My History
  const getStudentRecords = (studentId) => {
    return records.filter((r) => String(r.studentId) === String(studentId));
  };

  return (
    <AttendanceContext.Provider
      value={{
        records,
        markAttendance,
        getStatsByDate,
        getStudentRecords,
      }}
    >
      {children}
    </AttendanceContext.Provider>
  );
};

export const useAttendance = () => useContext(AttendanceContext);

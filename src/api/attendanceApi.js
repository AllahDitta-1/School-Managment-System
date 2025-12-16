// src/api/attendanceApi.js

//  SET THIS TO TRUE LATER FOR PHP
const USE_REAL_BACKEND = false; 
const BASE_URL = 'http://localhost/school-backend/api/attendance';

// --- MOCK DATA ---
const MOCK_DATA = [
  { month: 'October 2024', present: 22, absent: 1, late: 2, totalDays: 25, 
    days: Array.from({ length: 25 }, (_, i) => ({ date: i+1, status: Math.random() > 0.1 ? 'P' : Math.random() > 0.5 ? 'A' : 'L' })) 
  },
  { month: 'September 2024', present: 20, absent: 2, late: 1, totalDays: 23, 
    days: Array.from({ length: 23 }, (_, i) => ({ date: i+1, status: 'P' })) 
  },
];

export const attendanceApi = {
  fetchHistory: async (studentId) => {
    if (USE_REAL_BACKEND) {
      try {
        const response = await fetch(`${BASE_URL}/get_student_history.php?student_id=${studentId}`);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
      } catch (error) {
        console.error("PHP API Error:", error);
        return [];
      }
    } else {
      // Simulate Delay
      return new Promise(resolve => setTimeout(() => resolve(MOCK_DATA), 800));
    }
  }
};
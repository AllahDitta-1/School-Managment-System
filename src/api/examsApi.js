// src/api/examsApi.js

//  SET TO TRUE WHEN PHP IS READY
const USE_REAL_BACKEND = false; 
const BASE_URL = 'http://localhost/school-backend/api/exams';

// --- MOCK DATA ---
const MOCK_EXAMS = [
  { id: 1, title: 'Mid-Term Mathematics', subject: 'Math', class: '10-A', date: '2024-10-15', marks: 100, type: 'Exam', status: 'Scheduled' },
  { id: 2, title: 'Physics Unit Test 1', subject: 'Physics', class: '9-B', date: '2024-10-20', marks: 50, type: 'Test', status: 'Completed' },
];

export const examsApi = {
  
  // 1. GET ALL EXAMS
  getAll: async () => {
    if (USE_REAL_BACKEND) {
      try {
        const response = await fetch(`${BASE_URL}/read.php`);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
      } catch (error) {
        console.error("API Error:", error);
        return [];
      }
    } else {
      // Simulate network delay
      return new Promise(resolve => setTimeout(() => resolve(MOCK_EXAMS), 600));
    }
  },

  // 2. CREATE EXAM
  create: async (examData) => {
    if (USE_REAL_BACKEND) {
      try {
        const response = await fetch(`${BASE_URL}/create.php`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(examData)
        });
        return await response.json();
      } catch (error) {
        throw error;
      }
    } else {
      return new Promise(resolve => {
        setTimeout(() => {
          const newExam = { ...examData, id: Date.now(), status: 'Scheduled' };
          resolve(newExam);
        }, 1000);
      });
    }
  },

  // 3. DELETE EXAM
  delete: async (id) => {
    if (USE_REAL_BACKEND) {
      try {
        const response = await fetch(`${BASE_URL}/delete.php`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id })
        });
        return await response.json();
      } catch (error) {
        throw error;
      }
    } else {
      return new Promise(resolve => {
        setTimeout(() => resolve(true), 800);
      });
    }
  }
};
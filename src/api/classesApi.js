//  SET TO TRUE WHEN PHP IS READY
const USE_REAL_BACKEND = false; 
const BASE_URL = 'http://localhost/school-backend/api/classes';

// --- MOCK DATA ---
const MOCK_CLASSES = [
  { id: 1, name: 'Class 10', section: 'A', teacher: 'Mr. Robert Brown', room: '101', students: 32 },
  { id: 2, name: 'Class 10', section: 'B', teacher: 'Ms. Sarah Connor', room: '102', students: 28 },
  { id: 3, name: 'Class 9', section: 'A', teacher: 'Dr. Emmet Brown', room: '201', students: 30 },
  { id: 4, name: 'Class 9', section: 'B', teacher: 'Pending Assignment', room: '202', students: 0 },
];

export const classesApi = {
  
  // 1. GET ALL CLASSES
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
      return new Promise(resolve => setTimeout(() => resolve(MOCK_CLASSES), 600));
    }
  },

  // 2. GET SINGLE CLASS
  getById: async (id) => {
    if (USE_REAL_BACKEND) {
      try {
        const response = await fetch(`${BASE_URL}/read_single.php?id=${id}`);
        return await response.json();
      } catch (error) {
        console.error("API Error:", error);
        return null;
      }
    } else {
      return new Promise(resolve => {
        const cls = MOCK_CLASSES.find(c => c.id == id); // Loose equality for string/int IDs
        setTimeout(() => resolve(cls), 500);
      });
    }
  },

  // 3. CREATE CLASS
  create: async (classData) => {
    if (USE_REAL_BACKEND) {
      try {
        const response = await fetch(`${BASE_URL}/create.php`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(classData)
        });
        return await response.json();
      } catch (error) {
        throw error;
      }
    } else {
      return new Promise(resolve => {
        setTimeout(() => {
          const newClass = { ...classData, id: Date.now(), students: 0 };
          resolve(newClass);
        }, 1000);
      });
    }
  },

  // 4. UPDATE CLASS
  update: async (id, classData) => {
    if (USE_REAL_BACKEND) {
      try {
        const response = await fetch(`${BASE_URL}/update.php`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id, ...classData })
        });
        return await response.json();
      } catch (error) {
        throw error;
      }
    } else {
      return new Promise(resolve => {
        setTimeout(() => {
          resolve({ id, ...classData });
        }, 1000);
      });
    }
  },

  // 5. DELETE CLASS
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
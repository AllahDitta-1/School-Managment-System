//  SET TO TRUE WHEN PHP IS READY
const USE_REAL_BACKEND = false; 
import { httpClient } from './httpClient';

// --- MOCK DATA ---
const MOCK_STUDENTS = [
  { id: 1, name: 'John Doe', rollNumber: '101', class: '10', section: 'A', parentName: 'Mike Doe', phone: '123-456-7890', email: 'john@school.com', admissionDate: '2024-01-15', status: 'Active' },
  { id: 2, name: 'Jane Smith', rollNumber: '102', class: '10', section: 'B', parentName: 'Sarah Smith', phone: '987-654-3210', email: 'jane@school.com', admissionDate: '2024-02-20', status: 'Active' },
  { id: 3, name: 'Sam Wilson', rollNumber: '901', class: '9', section: 'A', parentName: 'Tom Wilson', phone: '555-555-5555', email: 'sam@school.com', admissionDate: '2023-11-05', status: 'Inactive' },
];

export const studentsApi = {
  
  // 1. GET ALL
  getAll: async () => {
    if (USE_REAL_BACKEND) {
      return await httpClient.get('/students/read.php');
    } else {
      return new Promise(resolve => setTimeout(() => resolve(MOCK_STUDENTS), 600));
    }
  },

  // 2. GET SINGLE
  getById: async (id) => {
    if (USE_REAL_BACKEND) {
      return await httpClient.get(`/students/read_single.php?id=${id}`);
    } else {
      return new Promise(resolve => {
        const student = MOCK_STUDENTS.find(s => String(s.id) === String(id));
        setTimeout(() => resolve(student), 500);
      });
    }
  },

  // 3. CREATE
  create: async (studentData) => {
    if (USE_REAL_BACKEND) {
      return await httpClient.post('/students/create.php', studentData);
    } else {
      return new Promise(resolve => {
        setTimeout(() => {
          const newStudent = { ...studentData, id: Date.now(), status: 'Active' };
          resolve(newStudent);
        }, 1000);
      });
    }
  },

  // 4. UPDATE
  update: async (id, updatedData) => {
    if (USE_REAL_BACKEND) {
      return await httpClient.post('/students/update.php', { id, ...updatedData });
    } else {
      return new Promise(resolve => {
        setTimeout(() => resolve({ id, ...updatedData }), 1000);
      });
    }
  },

  // 5. DELETE
  delete: async (id) => {
    if (USE_REAL_BACKEND) {
      return await httpClient.post('/students/delete.php', { id });
    } else {
      return new Promise(resolve => setTimeout(() => resolve(true), 800));
    }
  }
};
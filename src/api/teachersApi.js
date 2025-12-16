//  SET TO TRUE WHEN PHP IS READY
const USE_REAL_BACKEND = false; 
import { httpClient } from './httpClient';

// --- MOCK DATA ---
const MOCK_TEACHERS = [
  { id: 1, name: 'Mr. Robert Brown', email: 'robert@school.com', phone: '555-0101', subject: 'Mathematics', qualification: 'M.Sc. Math', joinDate: '2020-08-15', salary: '45000' },
  { id: 2, name: 'Ms. Sarah Connor', email: 'sarah@school.com', phone: '555-0102', subject: 'English', qualification: 'M.A. English', joinDate: '2019-05-20', salary: '42000' },
  { id: 3, name: 'Dr. Emmet Brown', email: 'doc@school.com', phone: '555-0103', subject: 'Physics', qualification: 'Ph.D. Physics', joinDate: '2015-01-10', salary: '60000' }
];

export const teachersApi = {
  
  // 1. GET ALL
  getAll: async () => {
    if (USE_REAL_BACKEND) {
      return await httpClient.get('/teachers/read.php');
    } else {
      return new Promise(resolve => setTimeout(() => resolve(MOCK_TEACHERS), 600));
    }
  },

  // 2. GET SINGLE
  getById: async (id) => {
    if (USE_REAL_BACKEND) {
      return await httpClient.get(`/teachers/read_single.php?id=${id}`);
    } else {
      return new Promise(resolve => {
        const teacher = MOCK_TEACHERS.find(t => String(t.id) === String(id));
        setTimeout(() => resolve(teacher), 500);
      });
    }
  },

  // 3. CREATE
  create: async (data) => {
    if (USE_REAL_BACKEND) {
      return await httpClient.post('/teachers/create.php', data);
    } else {
      return new Promise(resolve => {
        setTimeout(() => resolve({ ...data, id: Date.now() }), 1000);
      });
    }
  },

  // 4. UPDATE
  update: async (id, data) => {
    if (USE_REAL_BACKEND) {
      return await httpClient.post('/teachers/update.php', { id, ...data });
    } else {
      return new Promise(resolve => setTimeout(() => resolve({ id, ...data }), 1000));
    }
  },

  // 5. DELETE
  delete: async (id) => {
    if (USE_REAL_BACKEND) {
      return await httpClient.post('/teachers/delete.php', { id });
    } else {
      return new Promise(resolve => setTimeout(() => resolve(true), 800));
    }
  }
};
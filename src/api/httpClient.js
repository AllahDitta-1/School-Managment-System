import axios from 'axios';

export const httpClient = axios.create({
  // Since you are using PHP, point this to your PHP folder in htdocs
  // Example: 'http://localhost/school-ms-backend/api'
  baseURL: 'http://localhost/school-backend/api', 
  headers: {
    'Content-Type': 'application/json',
  },
});

// Optional: Interceptor to send token if user is logged in
httpClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});


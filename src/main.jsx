import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

// Import All Providers
import { AuthProvider } from './store/AuthContext';
import { StudentProvider } from './store/StudentContext';
import { TeacherProvider } from './store/TeacherContext';
import { ClassProvider } from './store/ClassContext';
import { AttendanceProvider } from './store/AttendanceContext';
import { FeeProvider } from './store/FeeContext';
// import { SubjectProvider } from './store/SubjectContext'; // Uncomment if you have this

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider> 
        <StudentProvider>
          <TeacherProvider>
            <ClassProvider>
              <AttendanceProvider>
                <FeeProvider>
                  <App />
                </FeeProvider>
              </AttendanceProvider>
            </ClassProvider>
          </TeacherProvider>
        </StudentProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
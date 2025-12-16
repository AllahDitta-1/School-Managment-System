import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Security Guard
import ProtectedRoute from "./ProtectedRoute";

// Layouts
import MainLayout from "../layouts/MainLayout";
import PortalLayout from "../layouts/PortalLayout";
import AuthLayout from "../layouts/AuthLayout";

// --- COMMUNICATION PAGES ---
import MessagesPage from "../modules/communication/pages/MessagesPage";
import NotificationsPage from "../modules/communication/pages/NotificationsPage";
import NoticesPage from "../modules/teachers/notices/pages/NoticesListPage";

// --- AUTH PAGES ---
import LoginPage from "../modules/auth/pages/LoginPage";
import ForgotPasswordPage from "../modules/auth/pages/ForgotPasswordPage";
import ResetPasswordPage from "../modules/auth/pages/ResetPasswordPage";

// Admin / Teacher Pages
import DashboardPage from "../modules/dashboard/pages/DashboardPage";
import StudentsListPage from "../modules/students/pages/StudentsListPage";
import StudentCreatePage from "../modules/students/pages/StudentCreatePage";
import StudentDetailsPage from "../modules/students/pages/StudentDetailsPage";
import StudentEditPage from "../modules/students/pages/StudentEditPage";
import TeachersListPage from "../modules/teachers/pages/TeachersListPage";
import TeacherCreatePage from "../modules/teachers/pages/TeacherCreatePage";
import TeacherDetailsPage from "../modules/teachers/pages/TeacherDetailsPage"; 
import TeacherEditPage from "../modules/teachers/pages/TeacherEditPage"; 
import ClassesListPage from "../modules/classes/pages/ClassesListPage";
import ClassCreatePage from "../modules/classes/pages/ClassCreatePage";
import ClassDetailsPage from "../modules/classes/pages/ClassDetailsPage";
import ClassEditPage from "../modules/classes/pages/ClassEditPage";
import TeacherAttendancePage from "../modules/teachers/pages/TeacherAttendancePage";
import AttendanceDashboardPage from "../modules/attendance/pages/AttendanceDashboardPage";
import MarkAttendancePage from "../modules/attendance/pages/MarkAttendancePage";
import FeeDashboardPage from "../modules/fees/pages/FeeDashboardPage";
import FeeStructureFormPage from "../modules/fees/pages/FeeStructureFormPage";
import FeeInvoicesListPage from "../modules/fees/pages/FeeInvoicesListPage";
import ExamsListPage from "../modules/exams/pages/ExamsListPage";
import ExamCreatePage from "../modules/exams/pages/ExamCreatePage";
import SubjectsListPage from "../modules/subjects/pages/SubjectsListPage";
import ClassSubjectMappingPage from "../modules/subjects/pages/ClassSubjectMappingPage";
import ClassTimetablePage from "../modules/timetable/pages/ClassTimetablePage";
import MarksEntryPage from "../modules/exams/pages/MarksEntryPage";
import TeacherClassesPage from "../modules/teachers/pages/TeacherClassesPage";
import HomeworkListPage from "../modules/teachers/homework/pages/HomeworkListPage";
import HomeworkCreatePage from "../modules/teachers/homework/pages/HomeworkCreatePage";
import SettingsPage from "../modules/admin/pages/SettingsPage";
import ExamSchedulePage from "../modules/exams/pages/ExamSchedulePage";
import ExamGeneratorPage from "../modules/exams/pages/ExamGeneratorPage";
import UsersListPage from "../modules/admin/pages/UsersListPage";
import UserFormPage from "../modules/admin/pages/UserFormPage";

// 👇 ADDED THIS IMPORT FOR EXAM RESULTS
import ExamResultsPage from "../modules/exams/pages/ExamResultsPage";

// Student Portal Pages
import StudentPortalDashboardPage from "../modules/portal/students/pages/StudentDashboard";
import StudentPortalTimetablePage from "../modules/portal/students/pages/StudentPortalTimetablePage";
import StudentPortalHomeworkPage from "../modules/portal/students/pages/StudentPortalHomeworkPage";
import StudentPortalAttendancePage from "../modules/portal/students/pages/StudentPortalAttendancePage";
import StudentPortalResultsPage from "../modules/portal/students/pages/StudentPortalResultsPage";
import StudentPortalFeesPage from "../modules/portal/students/pages/StudentPortalFeesPage";

// Parent Portal Pages
import ParentPortalDashboardPage from "../modules/portal/parents/pages/ParentDashboard";
import ParentChildDetailsPage from "../modules/portal/parents/pages/ParentChildDetailsPage";
import ParentChildrenListPage from "../modules/portal/parents/pages/ParentChildrenListPage";

const AppRoutes = () => {
  return (
    <Routes>
      {/* 1. PUBLIC ROUTES */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
      </Route>

      {/* 2. MAIN LAYOUT (Admin & Teacher) */}
      <Route element={<ProtectedRoute allowedRoles={["admin", "teacher"]} />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />

          {/* Communication Module */}
          <Route path="/messages" element={<MessagesPage />} />
          <Route path="/messages/:id" element={<MessagesPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/notices" element={<NoticesPage />} />

          {/* Student Management */}
          <Route path="/students" element={<StudentsListPage />} />
          <Route path="/students/add" element={<StudentCreatePage />} />
          <Route path="/students/:id" element={<StudentDetailsPage />} />
          <Route path="/students/:id/edit" element={<StudentEditPage />} />

          {/* Teacher Management */}
          <Route path="/teachers" element={<TeachersListPage />} />
          <Route path="/teachers/add" element={<TeacherCreatePage />} />
          <Route path="/teachers/:id" element={<TeacherDetailsPage />} />
          <Route path="/teachers/:id/edit" element={<TeacherEditPage />} />
          <Route path="/my-classes" element={<TeacherClassesPage />} />

          {/* Class Management */}
          <Route path="/classes" element={<ClassesListPage />} />
          <Route path="/classes/add" element={<ClassCreatePage />} />
          <Route path="/classes/:id" element={<ClassDetailsPage />} />
          <Route path="/classes/:id/edit" element={<ClassEditPage />} />

          {/* Attendance */}
          <Route path="/attendance" element={<AttendanceDashboardPage />} />
          <Route path="/attendance/mark" element={<MarkAttendancePage />} />
          <Route path="teachers/attendance" element={<TeacherAttendancePage />} />

          {/* Fees */}
          <Route path="/fees" element={<FeeDashboardPage />} />
          <Route path="/fees/invoices" element={<FeeInvoicesListPage />} />
          <Route path="/fees/create" element={<FeeStructureFormPage />} />

          {/* Exams */}
          <Route path="/exams" element={<ExamsListPage />} />
          {/* 👇 ADDED THIS ROUTE FOR NESTED RESULTS */}
          <Route path="/exams/:examId/results" element={<ExamResultsPage />} />
          <Route path="/exams/marks" element={<MarksEntryPage />} />
          <Route path="/exams/add" element={<ExamCreatePage />} />
          <Route path="/exams/schedule" element={<ExamSchedulePage />} />
          <Route path="/exams/generate" element={<ExamGeneratorPage />} />

          {/* Subjects & Timetable */}
          <Route path="/subjects" element={<SubjectsListPage />} />
          <Route path="/subjects/assign" element={<ClassSubjectMappingPage />} />
          <Route path="/timetable" element={<ClassTimetablePage />} />

          {/* Homework */}
          <Route path="/homework" element={<HomeworkListPage />} />
          <Route path="/homework/add" element={<HomeworkCreatePage />} />

          {/* Admin Specific */}
          <Route path="/admin" element={<SettingsPage />} />
          <Route path="/admin/users" element={<UsersListPage />} />
          <Route path="/admin/users/add" element={<UserFormPage />} />
          <Route path="/admin/users/:id/edit" element={<UserFormPage />} />
        </Route>
      </Route>

      {/* 3. STUDENT PORTAL */}
      <Route element={<ProtectedRoute allowedRoles={["student"]} />}>
        <Route element={<PortalLayout />}>
          <Route path="/portal/student" element={<StudentPortalDashboardPage />} />
          <Route path="/portal/student/attendance" element={<StudentPortalAttendancePage />} />
          <Route path="/portal/student/timetable" element={<StudentPortalTimetablePage />} />
          <Route path="/portal/student/homework" element={<StudentPortalHomeworkPage />} />
          <Route path="/portal/student/fees" element={<StudentPortalFeesPage />} />
          <Route path="/portal/student/results" element={<StudentPortalResultsPage />} />

          <Route path="/portal/student/messages" element={<MessagesPage />} />
          <Route path="/portal/student/messages/:id" element={<MessagesPage />} />
          <Route path="/portal/student/notifications" element={<NotificationsPage />} />
          <Route path="/portal/student/notices" element={<NoticesPage />} />
        </Route>
      </Route>

      {/* 4. PARENT PORTAL */}
      <Route element={<ProtectedRoute allowedRoles={["parent"]} />}>
        <Route element={<PortalLayout />}>
          <Route path="/portal/parent" element={<ParentPortalDashboardPage />} />
          <Route path="/portal/parent/children" element={<ParentChildrenListPage />} />
          <Route path="/portal/parent/child/:id" element={<ParentChildDetailsPage />} />
          <Route path="/portal/parent/child/:id/timetable" element={<StudentPortalTimetablePage />} />
          <Route path="/portal/parent/child/:id/results" element={<StudentPortalResultsPage />} />
          <Route path="/portal/parent/child/:id/fees" element={<StudentPortalFeesPage />} />

          <Route path="/portal/parent/messages" element={<MessagesPage />} />
          <Route path="/portal/parent/messages/:id" element={<MessagesPage />} />
          <Route path="/portal/parent/notifications" element={<NotificationsPage />} />
          <Route path="/portal/parent/notices" element={<NoticesPage />} />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRoutes;
# 🎓 School Management System (EduERP)

A modern, responsive, and comprehensive School Management System built using **React.js** and **Tailwind CSS**. This application streamlines school administration with role-based access control for Admins, Teachers, Students, and Parents.

## 🚀 Key Features

### 🏛️ Admin Dashboard
*   **User Management:** detailed profiles for Students, Teachers, and Parents.
*   **Role-Based Access:** Secure routing and sidebar navigation based on user roles (Admin, Teacher, Parent, Student).
*   **Global Search & Filtering:** Advanced filtering for student lists, fee records, and exam results.

### 💰 Finance & Fees
*   **Invoice Generation:** Create custom fee structures (Tuition, Transport, Funds).
*   **Printable Invoices:** Professional print layouts for fee receipts.
*   **Bulk Actions:** Bulk print and export fee data to CSV.
*   **Tracking:** Visual stats for collected vs. pending fees.

### 📝 Exams & Results
*   **Exam Management:** Schedule exams and generate papers.
*   **Result Entry:** Easy-to-use interface for teachers to input marks.
*   **Smart Report Cards:** Auto-calculates grades, percentages, and pass/fail status.
*   **Bulk Printing:** Generate and print report cards for an entire class in one click with page-break support.

### 📅 Attendance & Academics
*   **Teacher Attendance:** Admin interface to mark staff attendance (Present, Late, Leave).
*   **Timetable:** Visual class schedules.
*   **Academic Structure:** Management of Classes, Sections, and Subjects.

### 👨‍👩‍👧‍👦 Portals
*   **Parent Portal:** View children's attendance, fees, and download report cards.
*   **Student Portal:** Access homework, timetables, and exam results.

### 🔔 Communication
*   **Notifications:** Real-time alerts for school events and holidays.
*   **Messaging:** Internal communication system.

## 🛠️ Tech Stack

*   **Frontend:** React.js
*   **Styling:** Tailwind CSS
*   **Icons:** Lucide React
*   **Routing:** React Router DOM
*   **State Management:** React Context API (Auth, Fee, Teacher Contexts)
*   **Build Tool:** Vite

## 📸 Screenshots

*(Add screenshots of your Dashboard, Invoice Page, and Report Card here)*

## 📂 Project Structure

```bash
src/
├── components/         # Reusable UI components (Buttons, Modals, Tables)
├── layouts/            # MainLayout (Sidebar), AuthLayout, PortalLayout
├── modules/            # Feature-based folders
│   ├── admin/          # Settings & User management
│   ├── attendance/     # Student & Teacher attendance
│   ├── exams/          # Exam scheduling & Results
│   ├── fees/           # Invoicing & Payments
│   ├── students/       # Student CRUD
│   ├── teachers/       # Teacher CRUD
│   └── portal/         # Student & Parent specific views
├── routes/             # AppRoutes & ProtectedRoute
├── store/              # Global Context Providers
└── utils/              # Helper functions

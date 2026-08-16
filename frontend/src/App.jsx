import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import TeacherRoute from './components/TeacherRoute';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import PortalLayout from './layouts/PortalLayout';
import AdminLayout from './layouts/AdminLayout';
import TeacherLayout from './layouts/TeacherLayout';

// Public Pages
import HomePage from './pages/public/HomePage';
import AboutPage from './pages/public/AboutPage';
import ProgramsPage from './pages/public/ProgramsPage';
import ProgramDetailPage from './pages/public/ProgramDetailPage';
import AdmissionPage from './pages/public/AdmissionPage';
import NewsPage from './pages/public/NewsPage';
import ContactPage from './pages/public/ContactPage';
import LoginPage from './pages/public/LoginPage';
import TeachersPage from './pages/public/TeachersPage';

// Student Portal Pages
import DashboardPage from './pages/portal/DashboardPage';
import SchedulePage from './pages/portal/SchedulePage';
import SubjectsPage from './pages/portal/SubjectsPage';
import AnnouncementsPage from './pages/portal/AnnouncementsPage';
import ProfilePage from './pages/portal/ProfilePage';

// Teacher Panel Pages
import TeacherDashboardPage from './pages/portal/TeacherDashboardPage';
import TeacherAttendancePage from './pages/portal/TeacherAttendancePage';
import TeacherAttendanceHistoryPage from './pages/portal/TeacherAttendanceHistoryPage';
import TeacherSchedulePage from './pages/portal/TeacherSchedulePage';
import TeacherProfilePage from './pages/portal/TeacherProfilePage';

// Admin Pages
import AdminDashboardPage from './pages/portal/AdminDashboardPage';
import AdminApplicationsPage from './pages/portal/AdminApplicationsPage';
import AdminStudentsPage from './pages/portal/AdminStudentsPage';
import AdminAnnouncementsPage from './pages/portal/AdminAnnouncementsPage';
import AdminProgramsPage from './pages/portal/AdminProgramsPage';
import AdminSubjectsPage from './pages/portal/AdminSubjectsPage';
import AdminSchedulePage from './pages/portal/AdminSchedulePage';
import AdminTeachersPage from './pages/portal/AdminTeachersPage';
import AdminGroupsPage from './pages/portal/AdminGroupsPage';
import AdminTeacherAssignmentsPage from './pages/portal/AdminTeacherAssignmentsPage';
import AdminLessonsPage from './pages/portal/AdminLessonsPage';
import AdminAttendanceReportsPage from './pages/portal/AdminAttendanceReportsPage';
import AdminLeadersPage from './pages/portal/AdminLeadersPage';
import NotificationsPage from './pages/portal/NotificationsPage';
import AdminNotificationsPage from './pages/admin/AdminNotificationsPage';
import AdminInquiriesPage from './pages/admin/AdminInquiriesPage';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/programs" element={<ProgramsPage />} />
            <Route path="/programs/:id" element={<ProgramDetailPage />} />
            <Route path="/admission" element={<AdmissionPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/teachers" element={<TeachersPage />} />
          </Route>

          {/* Login (no layout) */}
          <Route path="/login" element={<LoginPage />} />

          {/* Protected Student Portal Routes */}
          <Route
            path="/portal"
            element={
              <ProtectedRoute>
                <PortalLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/portal/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="schedule" element={<SchedulePage />} />
            <Route path="subjects" element={<SubjectsPage />} />
            <Route path="announcements" element={<AnnouncementsPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          {/* Protected Teacher Panel Routes */}
          <Route
            path="/teacher"
            element={
              <TeacherRoute>
                <TeacherLayout />
              </TeacherRoute>
            }
          >
            <Route index element={<Navigate to="/teacher/dashboard" replace />} />
            <Route path="dashboard" element={<TeacherDashboardPage />} />
            <Route path="attendance" element={<TeacherAttendancePage />} />
            <Route path="attendance/history" element={<TeacherAttendanceHistoryPage />} />
            <Route path="schedule" element={<TeacherSchedulePage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="profile" element={<TeacherProfilePage />} />
          </Route>

          {/* Admin Routes — completely separate layout */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route index element={<AdminDashboardPage />} />
            <Route path="applications" element={<AdminApplicationsPage />} />
            <Route path="inquiries" element={<AdminInquiriesPage />} />
            <Route path="students" element={<AdminStudentsPage />} />
            <Route path="announcements" element={<AdminAnnouncementsPage />} />
            <Route path="programs" element={<AdminProgramsPage />} />
            <Route path="subjects" element={<AdminSubjectsPage />} />
            <Route path="schedule" element={<AdminSchedulePage />} />
            <Route path="leaders" element={<AdminLeadersPage />} />
            <Route path="teachers" element={<AdminTeachersPage />} />
            <Route path="groups" element={<AdminGroupsPage />} />
            <Route path="teacher-assignments" element={<AdminTeacherAssignmentsPage />} />
            <Route path="lessons" element={<AdminLessonsPage />} />
            <Route path="attendance-reports" element={<AdminAttendanceReportsPage />} />
            <Route path="notifications" element={<AdminNotificationsPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

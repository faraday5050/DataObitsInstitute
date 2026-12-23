import PublicInfoPage from "./pages/public/PublicInfoPage";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./pages/public/LandingPage";
import Auth from "./pages/auth/Auth";
import WhatsAppFloat from "./components/WhatsAppFloat";
import AdminSessionWorkspace from "./pages/admin/AdminSessionWorkspace";
import AppLayout from "./layouts/AppLayout";
import LessonLayout from "./layouts/LessonLayout";
import AdminManagement from "./pages/admin/AdminManagement";
import Dashboard from "./pages/student/Dashboard";
import CourseCatalog from "./pages/student/CourseCatalog";
import CourseView from "./pages/student/CourseView";
import CapstoneHub from "./pages/student/CapstoneHub";
import CapstoneCourseView from "./pages/student/CapstoneCourseView";
import Capstone from "./pages/student/Capstone";
import LessonView from "./pages/student/LessonView";
import Progress from "./pages/student/Progress";
import Certificates from "./pages/student/Certificates";
import Messages from "./pages/Messages";
import AdminStudentCourseProgress from "./pages/admin/AdminStudentCourseProgress";
import Settings from "./pages/Settings";
import AdminDashboard from "./pages/admin/AdminDashboard";
import PaymentHistory from "./pages/student/PaymentHistory";
import AdminResources from "./pages/admin/AdminResources";
import ResourceLibrary from "./pages/student/ResourceLibrary";
import AdminCourses from "./pages/admin/AdminCourses";
import AdminCurriculum from "./pages/admin/AdminCurriculum";
import AdminLessonEditor from "./pages/admin/AdminLessonEditor";
import AdminStudents from "./pages/admin/AdminStudents";
import AdminSessions from "./pages/admin/AdminSessions";
import AdminStudentProfile from "./pages/admin/AdminStudentProfile";
import AdminProjects from "./pages/admin/AdminProjects";
import Notifications from "./pages/student/Notifications";
import AdminMessages from "./pages/admin/AdminMessages";
import AdminCapstones from "./pages/admin/AdminCapstones";
import AdminSubmissions from "./pages/admin/AdminSubmissions";
import Classroom from "./pages/student/Classroom";
import AssessmentView from "./pages/student/AssessmentView";
import Assessments from "./pages/student/Assessments";
import AdminAssessmentEditor from "./pages/admin/AdminAssessmentEditor";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import VerifyEmail from "./pages/auth/VerifyEmail";
import LearningSessions from "./pages/student/LearningSessions";
import PublicInfoPage from "./pages/public/PublicInfoPage";
import AboutPage from "./pages/public/AboutPage";
import LandingPage from "./pages/public/LandingPage";
import PublicInfoPage from "./pages/public/PublicInfoPage";
import AboutPage from "./pages/public/AboutPage";
import HowItWorksPage from "./pages/public/HowItWorksPage";
import ProgrammesPage from "./pages/public/ProgrammesPage";
import DataAnalyticsProgrammesPage from "./pages/public/DataAnalyticsProgrammesPage";
import KnowledgeHubPage from "./pages/public/KnowledgeHubPage";
import ArticlePage from "./pages/public/ArticlePage";
import LandingPage from "./pages/public/LandingPage";

const ComingSoon = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center h-[60vh]">
    <h2 className="text-2xl font-bold text-brand-navy mb-2">{title}</h2>
    <p className="text-brand-muted">This feature is currently under construction.</p>
  </div>
);

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const token = localStorage.getItem('access_token');
  if (!token) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const AdminRoute = ({ children, requiredPerm }: { children: React.ReactNode, requiredPerm?: string }) => {
  const token = localStorage.getItem('access_token');
  if (!token) return <Navigate to="/login" replace />;

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const role = (payload.role || "").toLowerCase();
    const isAdmin = ['owner', 'instructor', 'superuser'].includes(role) || payload.is_staff;
    
    if (!isAdmin) return <Navigate to="/app/dashboard" replace />;

    // Owner bypasses all checks
    if (role === 'owner') return <>{children}</>;

    // If a permission is required, check it
    if (requiredPerm) {
      const userPerms = payload.permissions || [];
      if (!userPerms.includes(requiredPerm)) {
        return <Navigate to="/app/faraday-secure-domain" replace />;
      }
    }
  } catch (err) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ================= PUBLIC ROUTES ================= */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/programmes" element={<ProgrammesPage />} />
        <Route path="/programmes/data-analytics" element={<DataAnalyticsProgrammesPage />} />
        <Route path="/knowledge-hub" element={<KnowledgeHubPage />} />
        <Route path="/knowledge-hub/:slug" element={<ArticlePage />} />
        <Route path="/privacy" element={<PublicInfoPage />} />
        <Route path="/terms" element={<PublicInfoPage />} />
        <Route path="/contact" element={<PublicInfoPage />} />
        <Route path="/faq" element={<PublicInfoPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/verify-email/:token" element={<VerifyEmail />} />

        {/* ================= PROTECTED APP ROUTES ================= */}
        <Route path="/app" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/app/dashboard" replace />} />
          
          {/* Student Routes */}
          <Route path="payments" element={<PaymentHistory />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="progress" element={<Progress />} />
          <Route path="certificates" element={<Certificates />} />
          <Route path="learning-sessions" element={<LearningSessions />} />
          <Route path="courses" element={<CourseCatalog />} />
          <Route path="courses/:slug" element={<CourseView />} />
          <Route path="classroom" element={<Classroom />} />
          <Route path="library" element={<ResourceLibrary />} />
          <Route path="notifications" element={<Notifications />} />
          
          {/* Assessment Routes */}
          <Route path="assessments" element={<Assessments />} />
          <Route path="assessments/:assessmentId" element={<AssessmentView />} />
          
          {/* Capstone Routes */}
          <Route path="capstones" element={<CapstoneHub />} />
          <Route path="capstone-hub/:courseId" element={<CapstoneCourseView />} />
          <Route path="capstone/:projectId" element={<Capstone />} />
          
          {/* General Routes */}
          <Route path="messages" element={<Messages />} />
          <Route path="settings" element={<Settings />} />
          
          {/* Admin Routes - Wrapped with specific permissions */}
          <Route path="faraday-secure-domain" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="faraday-secure-domain/administrators" element={<AdminRoute requiredPerm="manage.admins"><AdminManagement /></AdminRoute>} />
          
          <Route path="faraday-secure-domain/submissions" element={<AdminRoute requiredPerm="submissions.grade"><AdminSubmissions /></AdminRoute>} />
          <Route path="faraday-secure-domain/capstones" element={<AdminRoute requiredPerm="submissions.grade"><AdminCapstones /></AdminRoute>} />
          
          <Route path="faraday-secure-domain/courses" element={<AdminRoute requiredPerm="courses.manage"><AdminCourses /></AdminRoute>} />
          <Route path="faraday-secure-domain/projects" element={<AdminRoute requiredPerm="courses.manage"><AdminProjects /></AdminRoute>} />
          <Route path="faraday-secure-domain/resources" element={<AdminRoute requiredPerm="courses.manage"><AdminResources /></AdminRoute>} />
          <Route path="faraday-secure-domain/curriculum/:slug" element={<AdminRoute requiredPerm="courses.manage"><AdminCurriculum /></AdminRoute>} />
          <Route path="faraday-secure-domain/modules/:id/lessons/new" element={<AdminRoute requiredPerm="courses.manage"><AdminLessonEditor /></AdminRoute>} />
          <Route path="faraday-secure-domain/lessons/:lessonId/edit" element={<AdminRoute requiredPerm="courses.manage"><AdminLessonEditor /></AdminRoute>} />
          <Route path="faraday-secure-domain/modules/:moduleId/assessment" element={<AdminRoute requiredPerm="courses.manage"><AdminAssessmentEditor /></AdminRoute>} />
          
          <Route path="faraday-secure-domain/students" element={<AdminRoute requiredPerm="students.view"><AdminStudents /></AdminRoute>} />
          <Route path="faraday-secure-domain/students/:id" element={<AdminRoute requiredPerm="students.view"><AdminStudentProfile /></AdminRoute>} />
          <Route path="faraday-secure-domain/students/:studentId/course/:courseId" element={<AdminRoute requiredPerm="students.view"><AdminStudentCourseProgress /></AdminRoute>} />
          
          <Route path="faraday-secure-domain/sessions" element={<AdminRoute requiredPerm="sessions.manage"><AdminSessions /></AdminRoute>} />
          <Route path="faraday-secure-domain/sessions/:id/workspace" element={<AdminRoute requiredPerm="sessions.manage"><AdminSessionWorkspace /></AdminRoute>} />
          
          <Route path="faraday-secure-domain/messages" element={<AdminRoute requiredPerm="messages.manage"><AdminMessages /></AdminRoute>} />
        </Route>

        {/* ================= LESSON WORKSPACE ROUTE ================= */}
        <Route path="/app/lessons/:lessonId" element={<ProtectedRoute><LessonLayout /></ProtectedRoute>}>
          <Route index element={<LessonView />} />
        </Route>
        
      </Routes>
      <WhatsAppFloat />
    </BrowserRouter>
  );
}

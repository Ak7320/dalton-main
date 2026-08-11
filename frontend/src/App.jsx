import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { AuthProvider } from "@/context/AuthContext.jsx";
import { ProtectedRoute } from "@/components/ProtectedRoute.jsx";
import { Loader } from "@/ui/Loader.jsx";
import { PageTransition } from "@/components/PageTransition.jsx";

// Eager load layouts to prevent layout thrashing
import { PublicLayout } from "@/layouts/PublicLayout.jsx";
import { DashboardLayout } from "@/layouts/DashboardLayout.jsx";
import { ExamLayout } from "@/layouts/ExamLayout.jsx";
import { PracticeLayout } from "@/layouts/PracticeLayout.jsx";
import { AdminLayout } from "@/layouts/AdminLayout.jsx";

// Lazy Load Pages for Code Splitting and Performance Optimization
const LandingPage = lazy(() => import("@/pages/landing/LandingPage.jsx").then(m => ({ default: m.LandingPage })));
const LoginPage = lazy(() => import("@/pages/auth/LoginPage.jsx").then(m => ({ default: m.LoginPage })));
const SignupPage = lazy(() => import("@/pages/auth/SignupPage.jsx").then(m => ({ default: m.SignupPage })));
const ForgotPasswordPage = lazy(() => import("@/pages/auth/ForgotPasswordPage.jsx").then(m => ({ default: m.ForgotPasswordPage })));
const ResetPasswordPage = lazy(() => import("@/pages/auth/ResetPasswordPage.jsx").then(m => ({ default: m.ResetPasswordPage })));
const VerifyEmailPage = lazy(() => import("@/pages/auth/VerifyEmailPage.jsx").then(m => ({ default: m.VerifyEmailPage })));

const DashboardPage = lazy(() => import("@/pages/dashboard/DashboardPage.jsx").then(m => ({ default: m.DashboardPage })));
const AnalyticsPage = lazy(() => import("@/pages/analytics/AnalyticsPage.jsx").then(m => ({ default: m.AnalyticsPage })));
const StudyPlanPage = lazy(() => import("@/pages/dashboard/StudyPlanPage.jsx").then(m => ({ default: m.StudyPlanPage })));
const SettingsPage = lazy(() => import("@/pages/dashboard/SettingsPage.jsx").then(m => ({ default: m.SettingsPage })));
const CoursesPage = lazy(() => import("@/pages/dashboard/CoursesPage.jsx").then(m => ({ default: m.CoursesPage })));

const PracticeDashboard = lazy(() => import("@/pages/practice/PracticeDashboard.jsx").then(m => ({ default: m.PracticeDashboard })));
const AdaptivePractice = lazy(() => import("@/pages/practice/AdaptivePractice.jsx").then(m => ({ default: m.AdaptivePractice })));
const PracticeResults = lazy(() => import("@/pages/practice/PracticeResults.jsx").then(m => ({ default: m.PracticeResults })));
const QuestionBank = lazy(() => import("@/pages/practice/QuestionBank.jsx").then(m => ({ default: m.QuestionBank })));
const FrqPractice = lazy(() => import("@/pages/practice/FrqPractice.jsx").then(m => ({ default: m.FrqPractice })));
const McqPractice = lazy(() => import("@/pages/practice/McqPractice.jsx").then(m => ({ default: m.McqPractice })));

const ExamDashboard = lazy(() => import("@/pages/exam/ExamDashboard.jsx").then(m => ({ default: m.ExamDashboard })));
const ExamInstructions = lazy(() => import("@/pages/exam/ExamInstructions.jsx").then(m => ({ default: m.ExamInstructions })));
const ExamEngine = lazy(() => import("@/pages/exam/ExamEngine.jsx").then(m => ({ default: m.ExamEngine })));
const SATExamOrchestrator = lazy(() => import("@/pages/exam/SATExamOrchestrator.jsx").then(m => ({ default: m.SATExamOrchestrator })));
const ACTExamOrchestrator = lazy(() => import("@/pages/exam/ACTExamOrchestrator.jsx").then(m => ({ default: m.ACTExamOrchestrator })));
const APExamOrchestrator = lazy(() => import("@/pages/exam/APExamOrchestrator.jsx").then(m => ({ default: m.APExamOrchestrator })));
const ExamMathEngine = lazy(() => import("@/pages/exam/ExamMathEngine.jsx").then(m => ({ default: m.ExamMathEngine })));
const ExamModuleProgress = lazy(() => import("@/pages/exam/ExamModuleProgress.jsx").then(m => ({ default: m.ExamModuleProgress })));
const ExamBreak = lazy(() => import("@/pages/exam/ExamBreak.jsx").then(m => ({ default: m.ExamBreak })));
const ExamSubmission = lazy(() => import("@/pages/exam/ExamSubmission.jsx").then(m => ({ default: m.ExamSubmission })));
const ExamResults = lazy(() => import("@/pages/exam/ExamResults.jsx").then(m => ({ default: m.ExamResults })));
const ExamMCQ = lazy(() => import("@/pages/exam/ExamMCQ.jsx").then(m => ({ default: m.ExamMCQ })));
const ExamFRQ = lazy(() => import("@/pages/exam/ExamFRQ.jsx").then(m => ({ default: m.ExamFRQ })));
const ReviewMistakesPage = lazy(() => import("@/pages/analytics/ReviewMistakesPage.jsx").then(m => ({ default: m.ReviewMistakesPage })));

const AdminDashboardPage = lazy(() => import("@/pages/admin/AdminDashboardPage.jsx").then(m => ({ default: m.AdminDashboardPage })));
const AdminUploadPage = lazy(() => import("@/pages/admin/AdminUploadPage.jsx").then(m => ({ default: m.AdminUploadPage })));

// Wrap standard routes in page transitions seamlessly
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <PageTransition>
      <Suspense fallback={<Loader fullScreen text="Loading Module..." />}>
        <Routes location={location} key={location.pathname}>
          
          <Route element={<ProtectedRoute requireAuth={false} />}>
            <Route element={<PublicLayout />}>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/reset-password" element={<ResetPasswordPage />} />
                <Route path="/verify-email" element={<VerifyEmailPage />} />
            </Route>
          </Route>


          <Route element={<ProtectedRoute requireAuth={true} />}>
            <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/study-plan" element={<StudyPlanPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/courses" element={<CoursesPage />} />
                
                <Route path="/practice/questions" element={<QuestionBank />} />
                <Route path="/practice/frq" element={<FrqPractice />} />
                <Route path="/practice/mcq" element={<McqPractice />} />
                
                <Route path="/analytics/performance" element={<AnalyticsPage />} />
                <Route path="/analytics/mistakes" element={<ReviewMistakesPage />} />
                
                <Route path="/exam/dashboard" element={<ExamDashboard />} />
                <Route path="/exams/:subject" element={<ExamDashboard />} />
                <Route path="/exam/results/:id" element={<ExamResults />} />
            </Route>

            <Route element={<PracticeLayout />}>
                <Route path="/practice/adaptive" element={<AdaptivePractice />} />
                <Route path="/practice/results" element={<PracticeResults />} />
            </Route>

            <Route element={<ExamLayout />}>
                <Route path="/exam/instructions/:id" element={<ExamInstructions />} />
                <Route path="/exam/break/:id" element={<ExamBreak />} />
                <Route path="/exam/submit" element={<ExamSubmission />} />
                <Route path="/exam/engine/:id" element={<SATExamOrchestrator />} />
                <Route path="/act/engine/:id" element={<ACTExamOrchestrator />} />
                <Route path="/ap/engine/:id" element={<APExamOrchestrator />} />
                <Route path="/exam/math/:id" element={<ExamMathEngine />} />
                <Route path="/exam/review/:id" element={<ExamModuleProgress />} />
                <Route path="/exam/mcq/:id" element={<ExamMCQ />} />
                <Route path="/exam/frq/:id" element={<ExamFRQ />} />
            </Route>

            <Route element={<AdminLayout />}>
                <Route path="/admin" element={<AdminDashboardPage />} />
                <Route path="/admin/upload" element={<AdminUploadPage />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </PageTransition>
  )
}

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <AnimatedRoutes />
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;

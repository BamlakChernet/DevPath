import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ErrorBoundary, PageLoader } from '@/components/common';
import AppLayout from './layouts/AppLayout';
import PublicLayout from './layouts/PublicLayout';

import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import CourseDetailPage from './pages/CourseDetailPage';
import CareersPage from './pages/CareersPage';
import CareerDetailPage from './pages/CareerDetailPage';
import SkillsPage from './pages/SkillsPage';
import DashboardPage from './pages/DashboardPage';
import DSAPage from './pages/DSAPage';
import DSATopicPage from './pages/DSATopicPage';
import OnboardingPage from './pages/OnboardingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import NotFoundPage from './pages/NotFoundPage';

// Lazy-load heavy ReactFlow graph page so initial bundle stays fast
const RoadmapPage = lazy(() => import('./pages/RoadmapPage'));

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        {/* Public / marketing layout */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        {/* Main app layout */}
        <Route element={<AppLayout />}>
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:slug" element={<CourseDetailPage />} />
          <Route
            path="/roadmap"
            element={
              <Suspense fallback={<PageLoader message="Loading curriculum roadmap…" />}>
                <RoadmapPage />
              </Suspense>
            }
          />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/careers/:slug" element={<CareerDetailPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/dsa" element={<DSAPage />} />
          <Route path="/dsa/:slug" element={<DSATopicPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </ErrorBoundary>
  );
}

import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { AdminProvider } from './admin/AdminContext';
import AdminLayout from './admin/AdminLayout';
import AdminAboutPage from './admin/pages/AdminAboutPage';
import AdminConditionsPage from './admin/pages/AdminConditionsPage';
import AdminProgramsPage from './admin/pages/AdminProgramsPage';
import AdminTherapiesPage from './admin/pages/AdminTherapiesPage';
import DashboardPage from './admin/pages/DashboardPage';
import SettingsPage from './admin/pages/SettingsPage';
import Layout from './components/Layout';
import { PageTransition } from './components/MotionPrimitives';
import { LanguageProvider } from './context/LanguageContext';
import { SiteDataProvider } from './context/SiteDataContext';
import AboutPage from './pages/AboutPage';
import ConditionsPage from './pages/ConditionsPage';
import ContactPage from './pages/ContactPage';
import HomePage from './pages/HomePage';
import ProgramsPage from './pages/ProgramsPage';
import TherapiesPage from './pages/TherapiesPage';

function AppRoutes() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <Routes location={location}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="therapies" element={<AdminTherapiesPage />} />
          <Route path="conditions" element={<AdminConditionsPage />} />
          <Route path="programs" element={<AdminProgramsPage />} />
          <Route path="about" element={<AdminAboutPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    );
  }

  return (
    <Layout>
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <HomePage />
              </PageTransition>
            }
          />
          <Route
            path="/therapies"
            element={
              <PageTransition>
                <TherapiesPage />
              </PageTransition>
            }
          />
          <Route
            path="/conditions"
            element={
              <PageTransition>
                <ConditionsPage />
              </PageTransition>
            }
          />
          <Route
            path="/programs"
            element={
              <PageTransition>
                <ProgramsPage />
              </PageTransition>
            }
          />
          <Route
            path="/about"
            element={
              <PageTransition>
                <AboutPage />
              </PageTransition>
            }
          />
          <Route
            path="/contact"
            element={
              <PageTransition>
                <ContactPage />
              </PageTransition>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </Layout>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <SiteDataProvider>
          <AdminProvider>
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </AdminProvider>
        </SiteDataProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}

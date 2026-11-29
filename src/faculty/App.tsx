import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { AppLayout } from './components/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { AttendancePage } from './pages/AttendancePage';
import { GradingPage } from './pages/GradingPage';
import { MaterialsPage } from './pages/MaterialsPage';
import { ChatPage } from './pages/ChatPage';
import { ForumPage } from './pages/ForumPage';
import { AdvisingPage } from './pages/AdvisingPage';
import { ProfilePage } from './pages/ProfilePage';
import { AssignmentsPage } from './pages/AssignmentsPage';
import { OfficeHoursPage } from './pages/OfficeHoursPage';
import { AnalyticsPage } from './pages/AnalyticsPage';

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/faculty/attendance" element={<AttendancePage />} />
            <Route path="/faculty/grading" element={<GradingPage />} />
            <Route path="/faculty/assignments" element={<AssignmentsPage />} />
            <Route path="/faculty/materials" element={<MaterialsPage />} />
            <Route path="/faculty/chat" element={<ChatPage />} />
            <Route path="/faculty/forum" element={<ForumPage />} />
            <Route path="/faculty/office-hours" element={<OfficeHoursPage />} />
            <Route path="/faculty/analytics" element={<AnalyticsPage />} />
            <Route path="/faculty/advising" element={<AdvisingPage />} />
            <Route path="/faculty/profile" element={<ProfilePage />} />
            <Route path="*" element={<Navigate to="/faculty" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
};

export default App;


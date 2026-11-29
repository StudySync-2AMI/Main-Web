import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { AppLayout } from './components/layout/AppLayout';
import { OverviewPage } from './pages/OverviewPage';
import { ChatPage } from './pages/ChatPage';
import { TeammateMatcherPage } from './pages/TeammateMatcherPage';
import { TimetablePage } from './pages/TimetablePage';
import { MaterialsPage } from './pages/MaterialsPage';
import { CalendarPage } from './pages/CalendarPage';
import { ForumPage } from './pages/ForumPage';
import { CourseReviewsPage } from './pages/CourseReviewsPage';
import { LostAndFoundPage } from './pages/LostAndFoundPage';
import { ProfilePage } from './pages/ProfilePage';
import { AiCoPilotPage } from './pages/AiCoPilotPage';
import { AssignmentsPage } from './pages/AssignmentsPage';
import { OfficeHoursPage } from './pages/OfficeHoursPage';
import { CareerTrackPage } from './pages/CareerTrackPage';

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/student/campus/chat" element={<ChatPage />} />
            <Route path="/student/campus/direct-messages" element={<Navigate to="/student/campus/chat" replace />} />
            <Route path="/student/campus/copilot" element={<AiCoPilotPage />} />
            <Route path="/ai-focus" element={<Navigate to="/student/campus/copilot" replace />} />
            <Route path="/ai-tutor" element={<Navigate to="/student/campus/copilot" replace />} />
            <Route path="/focus" element={<Navigate to="/student/campus/copilot" replace />} />
            <Route path="/student/campus/teammates" element={<TeammateMatcherPage />} />
            <Route path="/student/campus/assignments" element={<AssignmentsPage />} />
            <Route path="/student/campus/office-hours" element={<OfficeHoursPage />} />
            <Route path="/student/campus/career" element={<CareerTrackPage />} />
            <Route path="/student/campus/timetable" element={<TimetablePage />} />
            <Route path="/student/campus/materials" element={<MaterialsPage />} />
            <Route path="/student/campus/calendar" element={<CalendarPage />} />
            <Route path="/student/campus/forum" element={<ForumPage />} />
            <Route path="/student/campus/reviews" element={<CourseReviewsPage />} />
            <Route path="/student/campus/lost-found" element={<LostAndFoundPage />} />
            <Route path="/student/campus/profile" element={<ProfilePage />} />
            <Route path="*" element={<Navigate to="/student/campus" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
};

export default App;

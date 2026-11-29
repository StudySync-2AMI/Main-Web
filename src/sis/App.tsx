import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { AppLayout } from './components/layout/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { RegistrationPage } from './pages/RegistrationPage';
import { PaymentsPage } from './pages/PaymentsPage';
import { TranscriptPage } from './pages/TranscriptPage';
import { GraduationAuditPage } from './pages/GraduationAuditPage';
import { ProfilePage } from './pages/ProfilePage';
import { AiAdvisorPage } from './pages/AiAdvisorPage';
import { AttendancePage } from './pages/AttendancePage';
import { YearWorkGradesPage } from './pages/YearWorkGradesPage';
import { ExamSchedulePage } from './pages/ExamSchedulePage';
import { DepartmentAllocationPage } from './pages/DepartmentAllocationPage';
import { RequestsAndDocsPage } from './pages/RequestsAndDocsPage';

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/student/sis/ai-advisor" element={<AiAdvisorPage />} />
            <Route path="/student/sis/registration" element={<RegistrationPage />} />
            <Route path="/student/sis/attendance" element={<AttendancePage />} />
            <Route path="/student/sis/year-work" element={<YearWorkGradesPage />} />
            <Route path="/student/sis/exam-schedule" element={<ExamSchedulePage />} />
            <Route path="/student/sis/payments" element={<PaymentsPage />} />
            <Route path="/student/sis/transcript" element={<TranscriptPage />} />
            <Route path="/student/sis/departments" element={<DepartmentAllocationPage />} />
            <Route path="/student/sis/graduation" element={<GraduationAuditPage />} />
            <Route path="/student/sis/requests" element={<RequestsAndDocsPage />} />
            <Route path="/student/sis/profile" element={<ProfilePage />} />
            <Route path="*" element={<Navigate to="/student/sis" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
};

export default App;

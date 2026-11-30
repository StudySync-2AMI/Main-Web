import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { RoleProvider } from './shared/RoleContext';
import { SharedLanguageProvider } from './shared/LanguageContext';
import { RolePickerPage } from './pages/RolePickerPage';

// Campus Hub
import { LanguageProvider as CampusLanguageProvider } from './campus/context/LanguageContext';
import { AppLayout as CampusLayout } from './campus/components/layout/AppLayout';
import { OverviewPage as CampusOverview } from './campus/pages/OverviewPage';
import { ChatPage as CampusChat } from './campus/pages/ChatPage';
import { AiCoPilotPage } from './campus/pages/AiCoPilotPage';
import { AssignmentsPage as CampusAssignments } from './campus/pages/AssignmentsPage';
import { OfficeHoursPage as CampusOfficeHours } from './campus/pages/OfficeHoursPage';
import { CareerTrackPage } from './campus/pages/CareerTrackPage';
import { TeammateMatcherPage } from './campus/pages/TeammateMatcherPage';
import { TimetablePage } from './campus/pages/TimetablePage';
import { MaterialsPage as CampusMaterials } from './campus/pages/MaterialsPage';
import { CourseReviewsPage } from './campus/pages/CourseReviewsPage';
import { LostAndFoundPage } from './campus/pages/LostAndFoundPage';
import { ProfilePage as CampusProfile } from './campus/pages/ProfilePage';

// SIS Portal
import { LanguageProvider as SisLanguageProvider } from './sis/context/LanguageContext';
import { AppLayout as SisLayout } from './sis/components/layout/AppLayout';
import { DashboardPage as SisDashboard } from './sis/pages/DashboardPage';
import { AiAdvisorPage } from './sis/pages/AiAdvisorPage';
import { RegistrationPage } from './sis/pages/RegistrationPage';
import { AttendancePage as SisAttendance } from './sis/pages/AttendancePage';
import { YearWorkGradesPage } from './sis/pages/YearWorkGradesPage';
import { ExamSchedulePage } from './sis/pages/ExamSchedulePage';
import { PaymentsPage } from './sis/pages/PaymentsPage';
import { TranscriptPage } from './sis/pages/TranscriptPage';
import { DepartmentAllocationPage } from './sis/pages/DepartmentAllocationPage';
import { GraduationAuditPage } from './sis/pages/GraduationAuditPage';
import { RequestsAndDocsPage } from './sis/pages/RequestsAndDocsPage';
import { OfficialInquiriesPage } from './sis/pages/OfficialInquiriesPage';
import { ProfilePage as SisProfile } from './sis/pages/ProfilePage';

// Faculty (Professor & TA)
import { LanguageProvider as FacultyLanguageProvider } from './faculty/context/LanguageContext';
import { AppLayout as FacultyLayout } from './faculty/components/AppLayout';
import { DashboardPage as FacultyDashboard } from './faculty/pages/DashboardPage';
import { AttendancePage as FacultyAttendance } from './faculty/pages/AttendancePage';
import { GradingPage } from './faculty/pages/GradingPage';
import { AssignmentsPage as FacultyAssignments } from './faculty/pages/AssignmentsPage';
import { MaterialsPage as FacultyMaterials } from './faculty/pages/MaterialsPage';
import { ChatPage as FacultyChat } from './faculty/pages/ChatPage';
import { ForumPage as FacultyForum } from './faculty/pages/ForumPage';
import { OfficeHoursPage as FacultyOfficeHours } from './faculty/pages/OfficeHoursPage';
import { AnalyticsPage } from './faculty/pages/AnalyticsPage';
import { AdvisingPage } from './faculty/pages/AdvisingPage';
import { ProfilePage as FacultyProfile } from './faculty/pages/ProfilePage';

export const App: React.FC = () => {
  return (
    <RoleProvider>
      <SharedLanguageProvider>
        <BrowserRouter>
          <Routes>
            {/* Temporary Role Selection Landing */}
            <Route path="/" element={<RolePickerPage />} />

            {/* Student: Campus Hub */}
            <Route
              path="/student/campus"
              element={
                <CampusLanguageProvider>
                  <CampusLayout />
                </CampusLanguageProvider>
              }
            >
              <Route index element={<CampusOverview />} />
              <Route path="chat" element={<CampusChat />} />
              <Route path="copilot" element={<AiCoPilotPage />} />
              <Route path="assignments" element={<CampusAssignments />} />
              <Route path="office-hours" element={<CampusOfficeHours />} />
              <Route path="career" element={<CareerTrackPage />} />
              <Route path="teammates" element={<TeammateMatcherPage />} />
              <Route path="timetable" element={<TimetablePage />} />
              <Route path="materials" element={<CampusMaterials />} />
              <Route path="calendar" element={<Navigate to="/student/campus/timetable" replace />} />
              <Route path="forum" element={<Navigate to="/student/sis/inquiries" replace />} />
              <Route path="reviews" element={<CourseReviewsPage />} />
              <Route path="lost-found" element={<LostAndFoundPage />} />
              <Route path="profile" element={<CampusProfile />} />
            </Route>

            {/* Student: SIS Portal (Ibn El-Haytham) */}
            <Route
              path="/student/sis"
              element={
                <SisLanguageProvider>
                  <SisLayout />
                </SisLanguageProvider>
              }
            >
              <Route index element={<SisDashboard />} />
              <Route path="ai-advisor" element={<AiAdvisorPage />} />
              <Route path="registration" element={<RegistrationPage />} />
              <Route path="attendance" element={<SisAttendance />} />
              <Route path="year-work" element={<YearWorkGradesPage />} />
              <Route path="exam-schedule" element={<ExamSchedulePage />} />
              <Route path="payments" element={<PaymentsPage />} />
              <Route path="transcript" element={<TranscriptPage />} />
              <Route path="departments" element={<DepartmentAllocationPage />} />
              <Route path="graduation" element={<GraduationAuditPage />} />
              <Route path="requests" element={<RequestsAndDocsPage />} />
              <Route path="inquiries" element={<OfficialInquiriesPage />} />
              <Route path="profile" element={<SisProfile />} />
            </Route>

            {/* Faculty: Professor & TA */}
            <Route
              path="/faculty"
              element={
                <FacultyLanguageProvider>
                  <FacultyLayout />
                </FacultyLanguageProvider>
              }
            >
              <Route index element={<FacultyDashboard />} />
              <Route path="attendance" element={<FacultyAttendance />} />
              <Route path="grading" element={<GradingPage />} />
              <Route path="assignments" element={<FacultyAssignments />} />
              <Route path="materials" element={<FacultyMaterials />} />
              <Route path="chat" element={<FacultyChat />} />
              <Route path="forum" element={<FacultyForum />} />
              <Route path="office-hours" element={<FacultyOfficeHours />} />
              <Route path="analytics" element={<AnalyticsPage />} />
              <Route path="advising" element={<AdvisingPage />} />
              <Route path="profile" element={<FacultyProfile />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </SharedLanguageProvider>
    </RoleProvider>
  );
};

export default App;


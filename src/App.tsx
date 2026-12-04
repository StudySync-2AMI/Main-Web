import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { RoleProvider } from './shared/RoleContext';
import { SharedLanguageProvider } from './shared/LanguageContext';
import { PageLoader } from './shared/ui/PageLoader';
import { RoleGuard } from './shared/ui/RoleGuard';
import { lazyNamed } from './app/routes/lazyNamed';

// Layouts (kept eager for instant shell render)
import { AppLayout as CampusLayout } from './campus/components/layout/AppLayout';
import { AppLayout as SisLayout } from './sis/components/layout/AppLayout';
import { AppLayout as FacultyLayout } from './faculty/components/AppLayout';

// Auth / Role Picker
const RolePickerPage = lazyNamed(() => import('./pages/RolePickerPage'), 'RolePickerPage');

// Student: Campus Hub (lazy)
const CampusOverview = lazyNamed(() => import('./campus/pages/OverviewPage'), 'OverviewPage');
const CampusChat = lazyNamed(() => import('./campus/pages/ChatPage'), 'ChatPage');
const AiCoPilotPage = lazyNamed(() => import('./campus/pages/AiCoPilotPage'), 'AiCoPilotPage');
const CampusAssignments = lazyNamed(() => import('./campus/pages/AssignmentsPage'), 'AssignmentsPage');
const CampusOfficeHours = lazyNamed(() => import('./campus/pages/OfficeHoursPage'), 'OfficeHoursPage');
const CampusRooms = lazyNamed(() => import('./campus/pages/RoomsPage'), 'RoomsPage');
const CareerTrackPage = lazyNamed(() => import('./campus/pages/CareerTrackPage'), 'CareerTrackPage');
const TeammateMatcherPage = lazyNamed(() => import('./campus/pages/TeammateMatcherPage'), 'TeammateMatcherPage');
const TimetablePage = lazyNamed(() => import('./campus/pages/TimetablePage'), 'TimetablePage');
const CampusMaterials = lazyNamed(() => import('./campus/pages/MaterialsPage'), 'MaterialsPage');
const CourseReviewsPage = lazyNamed(() => import('./campus/pages/CourseReviewsPage'), 'CourseReviewsPage');
const LostAndFoundPage = lazyNamed(() => import('./campus/pages/LostAndFoundPage'), 'LostAndFoundPage');
const CampusProfile = lazyNamed(() => import('./campus/pages/ProfilePage'), 'ProfilePage');

// Student: SIS Portal (lazy)
const SisDashboard = lazyNamed(() => import('./sis/pages/DashboardPage'), 'DashboardPage');
const AiAdvisorPage = lazyNamed(() => import('./sis/pages/AiAdvisorPage'), 'AiAdvisorPage');
const RegistrationPage = lazyNamed(() => import('./sis/pages/RegistrationPage'), 'RegistrationPage');
const SisAttendance = lazyNamed(() => import('./sis/pages/AttendancePage'), 'AttendancePage');
const YearWorkGradesPage = lazyNamed(() => import('./sis/pages/YearWorkGradesPage'), 'YearWorkGradesPage');
const ExamSchedulePage = lazyNamed(() => import('./sis/pages/ExamSchedulePage'), 'ExamSchedulePage');
const PaymentsPage = lazyNamed(() => import('./sis/pages/PaymentsPage'), 'PaymentsPage');
const TranscriptPage = lazyNamed(() => import('./sis/pages/TranscriptPage'), 'TranscriptPage');
const DepartmentAllocationPage = lazyNamed(() => import('./sis/pages/DepartmentAllocationPage'), 'DepartmentAllocationPage');
const GraduationAuditPage = lazyNamed(() => import('./sis/pages/GraduationAuditPage'), 'GraduationAuditPage');
const RequestsAndDocsPage = lazyNamed(() => import('./sis/pages/RequestsAndDocsPage'), 'RequestsAndDocsPage');
const OfficialInquiriesPage = lazyNamed(() => import('./sis/pages/OfficialInquiriesPage'), 'OfficialInquiriesPage');
const SisProfile = lazyNamed(() => import('./sis/pages/ProfilePage'), 'ProfilePage');

// Faculty: Professor & TA (lazy)
const FacultyDashboard = lazyNamed(() => import('./faculty/pages/DashboardPage'), 'DashboardPage');
const FacultyCourseWorkspace = lazyNamed(() => import('./faculty/pages/CourseWorkspacePage'), 'CourseWorkspacePage');
const FacultyChat = lazyNamed(() => import('./faculty/pages/ChatPage'), 'ChatPage');
const FacultyForum = lazyNamed(() => import('./faculty/pages/ForumPage'), 'ForumPage');
const FacultyOfficeHours = lazyNamed(() => import('./faculty/pages/OfficeHoursPage'), 'OfficeHoursPage');
const FacultyRooms = lazyNamed(() => import('./faculty/pages/RoomsPage'), 'RoomsPage');
const FacultyGp = lazyNamed(() => import('./faculty/pages/GpSupervisionPage'), 'GpSupervisionPage');
const AdvisingPage = lazyNamed(() => import('./faculty/pages/AdvisingPage'), 'AdvisingPage');
const FacultyProfile = lazyNamed(() => import('./faculty/pages/ProfilePage'), 'ProfilePage');

// IT Admin (lazy)
const ItAdminPage = lazyNamed(() => import('./admin/ItAdminPage'), 'ItAdminPage');

export const App: React.FC = () => {
  return (
    <RoleProvider>
      <SharedLanguageProvider>
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<RolePickerPage />} />

              {/* Student: Campus Hub */}
              <Route
                path="/student/campus"
                element={
                  <RoleGuard allowedRoles={['student', 'it_admin']}>
                    <CampusLayout />
                  </RoleGuard>
                }
              >
                <Route index element={<CampusOverview />} />
                <Route path="chat" element={<CampusChat />} />
                <Route path="copilot" element={<AiCoPilotPage />} />
                <Route path="assignments" element={<CampusAssignments />} />
                <Route path="office-hours" element={<CampusOfficeHours />} />
                <Route path="rooms" element={<CampusRooms />} />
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

              {/* Student: SIS Portal */}
              <Route
                path="/student/sis"
                element={
                  <RoleGuard allowedRoles={['student', 'it_admin']}>
                    <SisLayout />
                  </RoleGuard>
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
                  <RoleGuard allowedRoles={['professor', 'ta', 'it_admin']}>
                    <FacultyLayout />
                  </RoleGuard>
                }
              >
                <Route index element={<FacultyDashboard />} />
                <Route path="courses" element={<FacultyCourseWorkspace />} />
                <Route path="attendance" element={<Navigate to="/faculty/courses?tab=attendance" replace />} />
                <Route path="grading" element={<Navigate to="/faculty/courses?tab=grading" replace />} />
                <Route path="assignments" element={<Navigate to="/faculty/courses?tab=assignments" replace />} />
                <Route path="chat" element={<FacultyChat />} />
                <Route path="forum" element={<FacultyForum />} />
                <Route path="office-hours" element={<FacultyOfficeHours />} />
                <Route path="rooms" element={<FacultyRooms />} />
                <Route path="gp" element={<FacultyGp />} />
                <Route path="analytics" element={<Navigate to="/faculty/courses?tab=analytics" replace />} />
                <Route
                  path="advising"
                  element={
                    <RoleGuard allowedRoles={['professor', 'it_admin']} fallbackTo="/faculty">
                      <AdvisingPage />
                    </RoleGuard>
                  }
                />
                <Route path="profile" element={<FacultyProfile />} />
              </Route>

              {/* IT Admin Control Center */}
              <Route
                path="/admin"
                element={
                  <RoleGuard allowedRoles={['it_admin']}>
                    <ItAdminPage />
                  </RoleGuard>
                }
              />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </SharedLanguageProvider>
    </RoleProvider>
  );
};

export default App;

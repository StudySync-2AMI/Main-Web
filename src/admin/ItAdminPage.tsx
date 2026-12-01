import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSharedLanguage } from '../shared/LanguageContext';
import { useRole } from '../shared/RoleContext';
import { Toast } from '../shared/ui/Toast';
import { allUsersList, initialChannels, sampleCourses } from '../campus/data/mockData';
import {
  mockCourseReviews,
  mockLostAndFound,
  mockProjectListings,
  mockWeeklyTimetable,
} from '../campus/data/campusExtendedData';
import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_ASSIGNMENTS_ADMIN,
  INITIAL_GRADES,
  INITIAL_INQUIRIES,
  INITIAL_PAYMENTS,
  INITIAL_ROOMS,
  INITIAL_TEAMS_ADMIN,
} from './data';
import { AdminCourseRow, AdminTab, AdminUserRow, AuditEntry } from './types';
import { UsersTab } from './tabs/UsersTab';
import { AcademicsTab } from './tabs/AcademicsTab';
import { SisTab } from './tabs/SisTab';
import { AssignmentsTab } from './tabs/AssignmentsTab';
import { CampusTab } from './tabs/CampusTab';
import { SystemFlags, SystemTab } from './tabs/SystemTab';
import {
  Shield,
  Users,
  BookOpen,
  Layers,
  Settings,
  ArrowLeft,
  Globe,
  GraduationCap,
  FolderKanban,
  ExternalLink,
} from 'lucide-react';

export const ItAdminPage: React.FC = () => {
  const navigate = useNavigate();
  const { setRole } = useRole();
  const { t, language, setLanguage } = useSharedLanguage();
  const isAr = language === 'ar';

  const [activeTab, setActiveTab] = useState<AdminTab>('users');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [users, setUsers] = useState<AdminUserRow[]>(() => [
    ...allUsersList.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: (u.role === 'doctor' ? 'professor' : u.role === 'admin' ? 'it_admin' : u.role) as AdminUserRow['role'],
      department: u.department || u.faculty,
      status: 'active' as const,
    })),
    {
      id: 'usr-it-01',
      name: 'Eng. Karim Fathy (IT)',
      email: 'it.admin@univ.edu.eg',
      role: 'it_admin',
      department: 'IT & Infrastructure',
      status: 'active',
    },
  ]);

  const [courses, setCourses] = useState<AdminCourseRow[]>(() =>
    sampleCourses.map((c) => ({
      code: c.code,
      title: c.title,
      department: c.department,
      doctor: c.doctor,
      ta: 'Eng. Sarah Nabil',
      semester: c.semester,
      capacity: 150,
    }))
  );
  const [timetable, setTimetable] = useState(mockWeeklyTimetable);
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [grades, setGrades] = useState(INITIAL_GRADES);
  const [payments, setPayments] = useState(INITIAL_PAYMENTS);
  const [inquiries, setInquiries] = useState(INITIAL_INQUIRIES);
  const [adminAssignments, setAdminAssignments] = useState(INITIAL_ASSIGNMENTS_ADMIN);
  const [adminTeams, setAdminTeams] = useState(INITIAL_TEAMS_ADMIN);
  const [channels, setChannels] = useState(initialChannels);
  const [finderPosts, setFinderPosts] = useState(mockProjectListings);
  const [lostItems, setLostItems] = useState(mockLostAndFound);
  const [reviews, setReviews] = useState(mockCourseReviews);
  const [announcements, setAnnouncements] = useState(INITIAL_ANNOUNCEMENTS);
  const [sysFlags, setSysFlags] = useState<SystemFlags>({
    registrationOpen: true,
    teamAutoLock: true,
    aiCopilotEnabled: true,
    allowGradeEdits: true,
    maintenanceMode: false,
  });
  const [auditLog, setAuditLog] = useState<AuditEntry[]>([
    { id: 'al-1', time: 'Today, 10:15 AM', actor: 'IT Admin', action: 'Synced 1,240 student accounts with SIS Portal' },
    { id: 'al-2', time: 'Today, 09:40 AM', actor: 'IT Admin', action: 'Set Lab 102 (AI Cluster) to Maintenance' },
  ]);

  const notify = (msg: string, logAction?: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
    if (logAction) {
      setAuditLog((prev) => [
        { id: 'al-' + Date.now(), time: 'Just now', actor: 'IT Admin', action: logAction },
        ...prev,
      ]);
    }
  };

  const impersonatePortal = (targetRole: 'student' | 'professor', path: string) => {
    setRole(targetRole);
    navigate(path);
  };

  return (
    <div dir={isAr ? 'rtl' : 'ltr'} className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Toast message={toastMsg} />

      <header className="bg-white border-b border-slate-200 px-4 sm:px-6 h-16 flex items-center justify-between gap-3 sticky top-0 z-30">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="h-9 px-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
            <span>{t('ui.admin_ItAdminPage.switch_role')}</span>
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
              <Shield className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-extrabold text-slate-900 leading-tight truncate">
                {t('ui.admin_ItAdminPage.it_admin_super_console')}
              </h1>
              <p className="text-[11px] text-slate-500 truncate">
                {t('ui.admin_ItAdminPage.full_override_access_across_user')}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden lg:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => impersonatePortal('student', '/student/campus')}
              className="h-8 px-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-slate-700 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Campus Hub</span>
              <ExternalLink className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => impersonatePortal('student', '/student/sis')}
              className="h-8 px-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-slate-700 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>SIS</span>
              <ExternalLink className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => impersonatePortal('professor', '/faculty')}
              className="h-8 px-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-slate-700 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Faculty</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setLanguage(isAr ? 'en' : 'ar')}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-slate-500" />
            <span>{t('ui.admin_ItAdminPage.switch_language')}</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-5 flex-1">
        <div className="flex items-center gap-1.5 overflow-x-auto bg-white border border-slate-200 p-1.5 rounded-2xl shadow-2xs">
          {(
            [
              { id: 'users', label: t('ui.admin_ItAdminPage.users_roles'), icon: Users },
              { id: 'academics', label: t('ui.admin_ItAdminPage.courses_timetable_rooms'), icon: BookOpen },
              { id: 'sis', label: t('ui.admin_ItAdminPage.sis_grades_fees_petitions'), icon: GraduationCap },
              { id: 'assignments', label: t('ui.admin_ItAdminPage.assignments_teams'), icon: FolderKanban },
              { id: 'campus', label: t('ui.admin_ItAdminPage.chat_posts_content'), icon: Layers },
              { id: 'system', label: t('ui.admin_ItAdminPage.system_audit_log'), icon: Settings },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`h-9 px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {activeTab === 'users' && <UsersTab users={users} setUsers={setUsers} isAr={isAr} notify={notify} />}
        {activeTab === 'academics' && (
          <AcademicsTab
            courses={courses}
            setCourses={setCourses}
            rooms={rooms}
            setRooms={setRooms}
            timetable={timetable}
            setTimetable={setTimetable}
            notify={notify}
          />
        )}
        {activeTab === 'sis' && (
          <SisTab
            grades={grades}
            setGrades={setGrades}
            payments={payments}
            setPayments={setPayments}
            inquiries={inquiries}
            setInquiries={setInquiries}
            notify={notify}
          />
        )}
        {activeTab === 'assignments' && (
          <AssignmentsTab
            assignments={adminAssignments}
            setAssignments={setAdminAssignments}
            teams={adminTeams}
            setTeams={setAdminTeams}
            notify={notify}
          />
        )}
        {activeTab === 'campus' && (
          <CampusTab
            channels={channels}
            setChannels={setChannels}
            finderPosts={finderPosts}
            setFinderPosts={setFinderPosts}
            lostItems={lostItems}
            setLostItems={setLostItems}
            reviews={reviews}
            setReviews={setReviews}
            announcements={announcements}
            setAnnouncements={setAnnouncements}
            notify={notify}
          />
        )}
        {activeTab === 'system' && (
          <SystemTab sysFlags={sysFlags} setSysFlags={setSysFlags} auditLog={auditLog} notify={notify} />
        )}
      </main>
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import {
  Upload,
  CheckCircle2,
  Clock,
  Link2,
  FolderKanban,
  FileCheck2,
  Search,
  AlertCircle,
  FileText,
  Download,
  X,
  Users,
  User,
  Paperclip,
  RotateCcw,
  ChevronRight,
  Calendar,
  Award,
  Check,
  Sparkles,
  AlignLeft,
  UserCheck,
} from 'lucide-react';
import { useTranslation } from '../../shared/LanguageContext';
import { CourseTeam } from '../../shared/types/core';
import { TeamGateBox } from '../components/assignments/TeamGateBox';
import { GpMilestonesTab } from '../components/assignments/GpMilestonesTab';
import { AssignmentDrawer } from '../components/assignments/AssignmentDrawer';
import { Toast } from '../../shared/ui/Toast';
import { SubmissionMode } from '../../shared/types/core';
import { AssignmentItem, GpMilestone, INITIAL_ASSIGNMENTS, INITIAL_GP_MILESTONES, INITIAL_TEAMS } from '../components/assignments/assignmentsData';


interface StudentAssignmentsPageProps {
  embeddedCourseCode?: string;
}

export const AssignmentsPage: React.FC<StudentAssignmentsPageProps> = ({
  embeddedCourseCode,
}) => {
  const { t, language } = useTranslation('campus');
  const isAr = language === 'ar';

  const [tab, setTab] = useState<'assignments' | 'gp'>('assignments');
  const [assignments, setAssignments] = useState<AssignmentItem[]>(INITIAL_ASSIGNMENTS);
  const [gpMilestones, setGpMilestones] = useState<GpMilestone[]>(INITIAL_GP_MILESTONES);
  const [teams, setTeams] = useState<CourseTeam[]>(INITIAL_TEAMS);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'submitted' | 'graded'>('all');

  // Detail & Submission Drawer
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [submissionMode, setSubmissionMode] = useState<SubmissionMode>('file');
  const [linkInput, setLinkInput] = useState('');
  const [selectedFileName, setSelectedFileName] = useState('');
  const [writtenText, setWrittenText] = useState('');
  const [studentNote, setStudentNote] = useState('');
  const [isEditingSubmission, setIsEditingSubmission] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // GP Deliverable quick submit
  const [gpDeliverableInput, setGpDeliverableInput] = useState('');

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const getTeamForCourse = (courseCode: string) =>
    teams.find((t) => t.courseCode === courseCode);

  const copyInviteLink = (inviteCode: string) => {
    const link = `https://studysync.app/join/${inviteCode}`;
    navigator.clipboard?.writeText(link);
    showToast(
      t('ui.campus_pages_AssignmentsPage.invite_link_copied', { v0: inviteCode })
    );
  };

  const handleCreateTeam = (courseCode: string) => {
    const code = `${courseCode}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;
    const created: CourseTeam = {
      id: `team-${Date.now()}`,
      courseCode,
      name: `${courseCode} Team`,
      inviteCode: code,
      members: ['Kareem Tarek (You)'],
      isLocked: false,
    };
    setTeams((prev) => [...prev, created]);
    setAssignments((prev) =>
      prev.map((a) =>
        a.courseCode === courseCode && a.isTeam
          ? { ...a, teamLabel: `${created.name} (1 member)` }
          : a
      )
    );
    const link = `https://studysync.app/join/${code}`;
    navigator.clipboard?.writeText(link);
    showToast(
      t('ui.campus_pages_AssignmentsPage.team_created_invite_link_copied', { v0: code })
    );
  };

  const handleJoinTeam = (courseCode: string, rawCode: string) => {
    const raw = rawCode.trim();
    if (!raw) return;
    const code = (raw.split('/').pop() || raw).toUpperCase();
    const joined: CourseTeam = {
      id: `team-${Date.now()}`,
      courseCode,
      name: `${courseCode} Team`,
      inviteCode: code,
      members: ['Nourhan Adel', 'Kareem Tarek (You)'],
      isLocked: false,
    };
    setTeams((prev) => [...prev, joined]);
    setAssignments((prev) =>
      prev.map((a) =>
        a.courseCode === courseCode && a.isTeam
          ? { ...a, teamLabel: `${joined.name} (2 members)` }
          : a
      )
    );
    showToast(t('ui.campus_pages_AssignmentsPage.joined_team', { v0: code }));
  };

  const courses = useMemo(
    () => Array.from(new Set(assignments.map((a) => a.courseCode))),
    [assignments]
  );

  const activeCourseFilter = embeddedCourseCode || courseFilter;

  const stats = useMemo(() => {
    const scoped =
      activeCourseFilter === 'ALL'
        ? assignments
        : assignments.filter((a) => a.courseCode === activeCourseFilter);
    const todo = scoped.filter(
      (a) => a.status === 'pending' || a.status === 'overdue'
    ).length;
    const overdue = scoped.filter((a) => a.status === 'overdue').length;
    const submitted = scoped.filter((a) => a.status === 'submitted').length;
    const graded = scoped.filter((a) => a.status === 'graded' && a.score !== undefined);
    const avgPct =
      graded.length > 0
        ? Math.round(
            (graded.reduce((acc, a) => acc + (a.score || 0) / a.maxPoints, 0) / graded.length) *
              100
          )
        : 0;
    return { todo, overdue, submitted, avgPct };
  }, [assignments, activeCourseFilter]);

  const filteredAssignments = useMemo(() => {
    return assignments.filter((a) => {
      if (activeCourseFilter !== 'ALL' && a.courseCode !== activeCourseFilter) return false;
      if (statusFilter === 'todo' && a.status !== 'pending' && a.status !== 'overdue') return false;
      if (statusFilter === 'submitted' && a.status !== 'submitted') return false;
      if (statusFilter === 'graded' && a.status !== 'graded') return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay =
          `${a.courseCode} ${a.courseName} ${a.title} ${a.titleAr} ${a.taName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [assignments, activeCourseFilter, statusFilter, searchQuery]);

  const selectedAssignment = useMemo(
    () => assignments.find((a) => a.id === selectedId) || null,
    [assignments, selectedId]
  );

  const openDrawer = (item: AssignmentItem) => {
    setSelectedId(item.id);
    const defaultMode = item.submissionMode || item.allowedModes[0] || 'file';
    setSubmissionMode(defaultMode);
    setLinkInput(item.submissionMode === 'link' && item.submissionRef ? item.submissionRef : '');
    setSelectedFileName(
      item.submissionMode === 'file' && item.submissionRef ? item.submissionRef : ''
    );
    setWrittenText(item.writtenText || '');
    setStudentNote(item.studentNote || '');
    setIsEditingSubmission(item.status === 'pending' || item.status === 'overdue');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeKb = file.size / 1024;
    const formattedSize =
      sizeKb >= 1024
        ? `${(sizeKb / 1024).toFixed(1)} MB`
        : `${Math.max(1, Math.round(sizeKb))} KB`;
    setSelectedFileName(`${file.name} (${formattedSize})`);
  };

  const canSubmitCurrentMode = () => {
    if (submissionMode === 'file') return Boolean(selectedFileName.trim());
    if (submissionMode === 'link') return Boolean(linkInput.trim());
    if (submissionMode === 'text') return writtenText.trim().length >= 10;
    return true;
  };

  const handleConfirmSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssignment || !canSubmitCurrentMode()) return;

    let artifact = '';
    if (submissionMode === 'file') artifact = selectedFileName.trim();
    else if (submissionMode === 'link') artifact = linkInput.trim();
    else if (submissionMode === 'text')
      artifact = t('ui.campus_pages_AssignmentsPage.written_response_artifact', {
        count: writtenText.trim().split(/\s+/).length,
      });
    else artifact = t('ui.campus_pages_AssignmentsPage.ready_for_in_person_check_off');

    const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === selectedAssignment.id
          ? {
              ...a,
              status: 'submitted',
              submissionRef: artifact,
              submissionMode,
              writtenText: submissionMode === 'text' ? writtenText.trim() : undefined,
              studentNote: studentNote.trim() || undefined,
              submittedAt: `Today, ${nowLabel}`,
              dueTag: t('ui.campus_pages_AssignmentsPage.due_tag_submitted'),
              dueTagAr: t('ui.campus_pages_AssignmentsPage.due_tag_submitted'),
            }
          : a
      )
    );

    setIsEditingSubmission(false);
    showToast(
      t('ui.campus_pages_AssignmentsPage.submitted_work_successfully', { v0: selectedAssignment.courseCode })
    );
  };

  const handleGpDeliverableSubmit = (e: React.FormEvent, milestoneId: string) => {
    e.preventDefault();
    if (!gpDeliverableInput.trim()) return;
    setGpMilestones((prev) =>
      prev.map((m) =>
        m.id === milestoneId
          ? {
              ...m,
              deliverable: gpDeliverableInput.trim(),
              note: t('ui.campus_pages_AssignmentsPage.gp_deliverable_uploaded_note'),
              noteAr: t('ui.campus_pages_AssignmentsPage.gp_deliverable_uploaded_note'),
            }
          : m
      )
    );
    setGpDeliverableInput('');
    showToast(t('ui.campus_pages_AssignmentsPage.milestone_deliverable_updated'));
  };

  const getStatusBadge = (item: AssignmentItem) => {
    if (item.status === 'graded') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>
            {item.score} / {item.maxPoints}
          </span>
        </span>
      );
    }
    if (item.status === 'submitted') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold">
          <FileCheck2 className="w-3.5 h-3.5" />
          <span>{t('ui.campus_pages_AssignmentsPage.submitted')}</span>
        </span>
      );
    }
    if (item.status === 'overdue') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>{isAr ? item.dueTagAr : item.dueTag}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold">
        <Clock className="w-3.5 h-3.5" />
        <span>{isAr ? item.dueTagAr : item.dueTag}</span>
      </span>
    );
  };

  const modeMeta: Record<
    SubmissionMode,
    { label: string; icon: React.ComponentType<{ className?: string }> }
  > = {
    file: { label: t('ui.campus_pages_AssignmentsPage.mode_file'), icon: Upload },
    link: { label: t('ui.campus_pages_AssignmentsPage.mode_link'), icon: Link2 },
    text: { label: t('ui.campus_pages_AssignmentsPage.mode_text'), icon: AlignLeft },
    in_person: { label: t('ui.campus_pages_AssignmentsPage.mode_in_person'), icon: UserCheck },
  };

  const approvedGpCount = gpMilestones.filter((m) => m.status === 'approved').length;
  const gpProgressPct = Math.round((approvedGpCount / gpMilestones.length) * 100);

  return (
    <div className={embeddedCourseCode ? 'p-4 sm:p-5 bg-[#f8fafc]' : 'flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-[#f8fafc]'}>
      <div className="max-w-6xl mx-auto space-y-4">
        <Toast message={toastMsg} />

        {/* Header & View Switcher */}
        <div className={`flex flex-col sm:flex-row sm:items-center gap-4 ${embeddedCourseCode ? 'justify-end' : 'justify-between'}`}>
          {!embeddedCourseCode && (
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                {t('ui.campus_pages_AssignmentsPage.assignments_practicals_gp_tracke')}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {t('ui.campus_pages_AssignmentsPage.submit_papers_presentations_lab_')}
              </p>
            </div>
          )}

          <div className="inline-flex p-1 bg-slate-200/75 rounded-xl text-xs font-semibold border border-slate-200 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setTab('assignments')}
              className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
                tab === 'assignments'
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('ui.campus_pages_AssignmentsPage.coursework_labs')}
            </button>
            <button
              type="button"
              onClick={() => setTab('gp')}
              className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
                tab === 'gp'
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('ui.campus_pages_AssignmentsPage.gp_milestones')}
            </button>
          </div>
        </div>

        {tab === 'assignments' ? (
          <>
            {/* Compact KPI Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {t('ui.campus_pages_AssignmentsPage.to_do')}
                  </p>
                  <p className="text-xl font-extrabold text-slate-900 mt-0.5">{stats.todo}</p>
                </div>
                <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200/70 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-amber-600" />
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {t('ui.campus_pages_AssignmentsPage.overdue')}
                  </p>
                  <p
                    className={`text-xl font-extrabold mt-0.5 ${
                      stats.overdue > 0 ? 'text-rose-600' : 'text-slate-900'
                    }`}
                  >
                    {stats.overdue}
                  </p>
                </div>
                <div className="w-9 h-9 rounded-lg bg-rose-50 border border-rose-200/70 flex items-center justify-center">
                  <AlertCircle className="w-4 h-4 text-rose-600" />
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {t('ui.campus_pages_AssignmentsPage.awaiting_grade')}
                  </p>
                  <p className="text-xl font-extrabold text-slate-900 mt-0.5">{stats.submitted}</p>
                </div>
                <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-200/70 flex items-center justify-center">
                  <FileCheck2 className="w-4 h-4 text-blue-600" />
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {t('ui.campus_pages_AssignmentsPage.graded_avg')}
                  </p>
                  <p className="text-xl font-extrabold text-emerald-700 mt-0.5">{stats.avgPct}%</p>
                </div>
                <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200/70 flex items-center justify-center">
                  <Award className="w-4 h-4 text-emerald-600" />
                </div>
              </div>
            </div>

            {/* Filter & Search Toolbar */}
            <div className="bg-white border border-slate-200 rounded-2xl p-3.5 space-y-3 shadow-2xs">
              <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      t('ui.campus_pages_AssignmentsPage.search_by_title_course_code_or_t')
                    }
                    className="w-full h-9 pl-9 pr-3 rtl:pr-9 rtl:pl-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-500"
                  />
                </div>

                <div className="flex items-center gap-1.5 flex-wrap text-xs">
                  {(
                    [
                      { id: 'all', label: t('ui.campus_pages_AssignmentsPage.all') },
                      { id: 'todo', label: t('ui.campus_pages_AssignmentsPage.to_do') },
                      { id: 'submitted', label: t('ui.campus_pages_AssignmentsPage.submitted') },
                      { id: 'graded', label: t('ui.campus_pages_AssignmentsPage.graded') },
                    ] as const
                  ).map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setStatusFilter(st.id)}
                      className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                        statusFilter === st.id
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              {!embeddedCourseCode && (
              <div className="flex items-center gap-1.5 flex-wrap pt-1 border-t border-slate-100">
                <span className="text-[11px] font-semibold text-slate-400 mr-1 rtl:ml-1">
                  {t('ui.campus_pages_AssignmentsPage.course')}
                </span>
                <button
                  type="button"
                  onClick={() => setCourseFilter('ALL')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer border ${
                    courseFilter === 'ALL'
                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {t('ui.campus_pages_AssignmentsPage.all_courses')}
                </button>
                {courses.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCourseFilter(code)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-bold cursor-pointer border ${
                      courseFilter === code
                        ? 'bg-blue-50 text-blue-700 border-blue-200'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
              )}
            </div>

            {/* Assignments List */}
            {filteredAssignments.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-2">
                <p className="text-sm font-bold text-slate-800">
                  {t('ui.campus_pages_AssignmentsPage.no_matching_assignments')}
                </p>
                <p className="text-xs text-slate-500">
                  {t('ui.campus_pages_AssignmentsPage.try_clearing_your_search_or_swit')}
                </p>
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden shadow-2xs">
                {filteredAssignments.map((item) => {
                  const isActionable = item.status === 'pending' || item.status === 'overdue';
                  return (
                    <div
                      key={item.id}
                      onClick={() => openDrawer(item)}
                      className="p-4 sm:p-5 hover:bg-slate-50/80 transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                    >
                      <div className="min-w-0 space-y-1.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[11px] font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200/80 px-2 py-0.5 rounded-md">
                            {item.courseCode}
                          </span>
                          <span className="text-[11px] font-semibold uppercase tracking-wide bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                            {item.type}
                          </span>
                          {item.isTeam ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-violet-50 text-violet-700 border border-violet-200/80 px-2 py-0.5 rounded-md">
                              <Users className="w-3 h-3" />
                              {item.teamLabel}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                              <User className="w-3 h-3" />
                              {t('ui.campus_pages_AssignmentsPage.individual')}
                            </span>
                          )}
                        </div>

                        <h3 className="text-sm sm:text-[15px] font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                          {isAr ? item.titleAr : item.title}
                        </h3>

                        <div className="flex items-center gap-3 flex-wrap text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            {item.dueDate}
                          </span>
                          <span>•</span>
                          <span>{item.maxPoints} pts</span>
                          <span>•</span>
                          <span>{item.taName}</span>
                          {item.submissionRef && (
                            <>
                              <span className="hidden sm:inline">•</span>
                              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                                <Paperclip className="w-3 h-3 text-slate-400" />
                                <span className="truncate max-w-[180px]">{item.submissionRef}</span>
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
                        {getStatusBadge(item)}

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openDrawer(item);
                          }}
                          className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                            isActionable
                              ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-2xs'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                          }`}
                        >
                          {isActionable ? (
                            <>
                              <Upload className="w-3.5 h-3.5" />
                              <span>{t('ui.campus_pages_AssignmentsPage.submit')}</span>
                            </>
                          ) : (
                            <>
                              <span>{t('ui.campus_pages_AssignmentsPage.inspect')}</span>
                              <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <GpMilestonesTab
            gpMilestones={gpMilestones}
            gpProgressPct={gpProgressPct}
            gpDeliverableInput={gpDeliverableInput}
            setGpDeliverableInput={setGpDeliverableInput}
            onSubmitDeliverable={handleGpDeliverableSubmit}
            isAr={isAr}
          />
        )}
      </div>

      <AssignmentDrawer
        selectedAssignment={selectedAssignment}
        onClose={() => setSelectedId(null)}
        isAr={isAr}
        activeTeam={selectedAssignment ? getTeamForCourse(selectedAssignment.courseCode) : undefined}
        onCreateTeam={handleCreateTeam}
        onJoinTeam={handleJoinTeam}
        onCopyInvite={copyInviteLink}
        onNotify={showToast}
        submissionMode={submissionMode}
        setSubmissionMode={setSubmissionMode}
        modeMeta={modeMeta}
        linkInput={linkInput}
        setLinkInput={setLinkInput}
        selectedFileName={selectedFileName}
        onFileChange={handleFileChange}
        writtenText={writtenText}
        setWrittenText={setWrittenText}
        studentNote={studentNote}
        setStudentNote={setStudentNote}
        isEditingSubmission={isEditingSubmission}
        setIsEditingSubmission={setIsEditingSubmission}
        canSubmitCurrentMode={canSubmitCurrentMode}
        onConfirmSubmit={handleConfirmSubmit}
      />
    </div>
  );
};

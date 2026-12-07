import React, { useMemo, useState } from 'react';
import {
  Plus,
  AlertTriangle,
  CheckCircle2,
  FileText,
  X,
  Clock,
  Paperclip,
  AlignLeft,
  Link2,
  UserCheck,
  Check,
  Search,
  ChevronRight,
  Award,
  Users,
} from 'lucide-react';
import { useTranslation } from '../../shared/LanguageContext';
import { useRole } from '../../shared/RoleContext';
import { Toast } from '../../shared/ui/Toast';
import {
  CourseTeamRecord,
  FacultyTeamsTab,
  TeamMemberItem,
  UnassignedStudent,
} from '../components/assignments/FacultyTeamsTab';
import { GradingDrawer } from '../components/assignments/GradingDrawer';
import { CreateAssignmentForm } from '../components/assignments/CreateAssignmentForm';
import { AssignmentType, SubmissionMode } from '../../shared/types/core';
import {
  COURSE_CATALOG,
  INITIAL_FACULTY_TEAMS,
  INITIAL_SUBMISSIONS,
  INITIAL_UNASSIGNED,
  SubmissionEntry,
} from '../components/assignments/facultyAssignmentsData';

interface FacultyAssignmentsPageProps {
  embeddedCourseCode?: string;
}

export const AssignmentsPage: React.FC<FacultyAssignmentsPageProps> = ({
  embeddedCourseCode,
}) => {
  const { t, language } = useTranslation('faculty');
  const isAr = language === 'ar';
  const { role } = useRole();

  const [submissions, setSubmissions] = useState<SubmissionEntry[]>(INITIAL_SUBMISSIONS);
  const [publishedCount, setPublishedCount] = useState(5);
  const [activeTab, setActiveTab] = useState<'submissions' | 'teams'>('submissions');
  const [courseFilter, setCourseFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'graded'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Course Teams state
  const [facultyTeams, setFacultyTeams] = useState<CourseTeamRecord[]>(INITIAL_FACULTY_TEAMS);
  const [unassigned, setUnassigned] = useState<UnassignedStudent[]>(INITIAL_UNASSIGNED);

  // Create Assignment Form
  const [showCreate, setShowCreate] = useState(false);
  const [newCourse, setNewCourse] = useState('HUM201');
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState<AssignmentType>('assignment');
  const [newModes, setNewModes] = useState<SubmissionMode[]>(['file', 'link']);
  const [newDue, setNewDue] = useState('Dec 12, 11:59 PM');
  const [newPoints, setNewPoints] = useState(10);
  const [newIsTeam, setNewIsTeam] = useState(false);
  const [newTeamRequired, setNewTeamRequired] = useState(true);
  const [newMinTeam, setNewMinTeam] = useState(2);
  const [newMaxTeam, setNewMaxTeam] = useState(4);
  const [newLatePolicy, setNewLatePolicy] = useState('-10% per day');
  const [newDesc, setNewDesc] = useState('');

  // Grading Drawer
  const [activeSubId, setActiveSubId] = useState<string | null>(null);
  const [rubricScores, setRubricScores] = useState<number[]>([]);
  const [feedbackDraft, setFeedbackDraft] = useState('');

  const graderName =
    role === 'ta' ? 'Eng. Sarah Nabil (TA)' : 'Prof. Dr. Ahmed Mansour';

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  const toggleTeamLock = (teamId: string) => {
    setFacultyTeams((prev) =>
      prev.map((t) => (t.id === teamId ? { ...t, isLocked: !t.isLocked } : t))
    );
  };

  const assignStudentToTeam = (studentId: string, teamId: string) => {
    const student = unassigned.find((u) => u.id === studentId);
    if (!student) return;
    setUnassigned((prev) => prev.filter((u) => u.id !== studentId));
    setFacultyTeams((prev) =>
      prev.map((t) =>
        t.id === teamId
          ? {
              ...t,
              members: [
                ...t.members,
                { id: student.id, name: student.name, studentId: student.studentId },
              ],
            }
          : t
      )
    );
    showToast(t('ui.faculty_pages_AssignmentsPage.added_to_team', { v0: student.name }));
  };

  const removeMemberFromTeam = (teamId: string, member: TeamMemberItem) => {
    const targetTeam = facultyTeams.find((t) => t.id === teamId);
    if (!targetTeam) return;
    setFacultyTeams((prev) =>
      prev.map((t) =>
        t.id === teamId
          ? { ...t, members: t.members.filter((m) => m.id !== member.id) }
          : t
      )
    );
    setUnassigned((prev) => [
      ...prev,
      {
        id: member.id,
        name: member.name,
        studentId: member.studentId,
        courseCode: targetTeam.courseCode,
      },
    ]);
  };

  const autoPairUnassigned = () => {
    const targetCourse = courseFilter === 'ALL' ? null : courseFilter;
    const pool = unassigned.filter((u) => !targetCourse || u.courseCode === targetCourse);
    if (pool.length === 0) return;

    const byCourse = new Map<string, UnassignedStudent[]>();
    for (const s of pool) {
      const list = byCourse.get(s.courseCode) || [];
      list.push(s);
      byCourse.set(s.courseCode, list);
    }

    const newTeams: CourseTeamRecord[] = [];
    byCourse.forEach((students, code) => {
      for (let i = 0; i < students.length; i += 2) {
        const pair = students.slice(i, i + 2);
        newTeams.push({
          id: `ft-${Date.now()}-${i}-${code}`,
          courseCode: code,
          name: `Auto Team #${facultyTeams.length + newTeams.length + 1}`,
          inviteCode: `${code}-A${newTeams.length + 1}`,
          maxSize: 3,
          isLocked: false,
          members: pair.map((p) => ({ id: p.id, name: p.name, studentId: p.studentId })),
        });
      }
    });

    const pairedIds = new Set(pool.map((p) => p.id));
    setUnassigned((prev) => prev.filter((u) => !pairedIds.has(u.id)));
    setFacultyTeams((prev) => [...prev, ...newTeams]);
    showToast(
      t('ui.faculty_pages_AssignmentsPage.auto_paired_students_into_teams', { v0: pool.length, v1: newTeams.length })
    );
  };

  const toggleMode = (mode: SubmissionMode) => {
    setNewModes((prev) =>
      prev.includes(mode)
        ? prev.length > 1
          ? prev.filter((m) => m !== mode)
          : prev
        : [...prev, mode]
    );
  };

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setPublishedCount((c) => c + 1);
    showToast(
      t('ui.faculty_pages_AssignmentsPage.published_2', { v0: newTitle.trim(), v1: newCourse })
    );
    setNewTitle('');
    setNewDesc('');
    setShowCreate(false);
  };

  const activeCourseFilter = embeddedCourseCode || courseFilter;

  const filteredSubmissions = useMemo(() => {
    return submissions.filter((s) => {
      if (activeCourseFilter !== 'ALL' && s.courseCode !== activeCourseFilter) return false;
      if (statusFilter !== 'all' && s.status !== statusFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay =
          `${s.studentName} ${s.studentId} ${s.courseCode} ${s.assignmentTitle} ${s.artifact}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [submissions, activeCourseFilter, statusFilter, searchQuery]);

  const activeSubmission = useMemo(
    () => submissions.find((s) => s.id === activeSubId) || null,
    [submissions, activeSubId]
  );

  const openGradeDrawer = (sub: SubmissionEntry) => {
    const initialRubric =
      sub.rubricEarned && sub.rubricEarned.length > 0
        ? sub.rubricEarned
        : sub.rubric.map((r) => r.max);
    setRubricScores(initialRubric);
    setFeedbackDraft(sub.feedback || '');
    setActiveSubId(sub.id);
  };

  const totalDraftScore = useMemo(() => {
    const sum = rubricScores.reduce((acc, v) => acc + (Number(v) || 0), 0);
    return Math.round(sum * 10) / 10;
  }, [rubricScores]);

  const handlePublishGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSubmission) return;
    const finalScore = Math.min(activeSubmission.maxScore, Math.max(0, totalDraftScore));
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === activeSubmission.id
          ? {
              ...s,
              score: finalScore,
              feedback: feedbackDraft.trim() || 'Well done. Meets all rubric criteria.',
              rubricEarned: rubricScores,
              status: 'graded',
              gradedBy: graderName,
            }
          : s
      )
    );
    showToast(
      t('ui.faculty_pages_AssignmentsPage.published_grade_for', { v0: finalScore, v1: activeSubmission.maxScore, v2: activeSubmission.studentName })
    );
    setActiveSubId(null);
  };

  const stats = useMemo(() => {
    const pending = submissions.filter((s) => s.status === 'pending').length;
    const graded = submissions.filter((s) => s.status === 'graded').length;
    const flagged = submissions.filter((s) => s.similarityPct >= 50).length;
    return { pending, graded, flagged };
  }, [submissions]);

  const modeBadge = (mode: SubmissionMode) => {
    if (mode === 'text') return { icon: AlignLeft, label: t('ui.faculty_pages_AssignmentsPage.written') };
    if (mode === 'link') return { icon: Link2, label: t('ui.faculty_pages_AssignmentsPage.link') };
    if (mode === 'in_person') return { icon: UserCheck, label: t('ui.faculty_pages_AssignmentsPage.in_person') };
    return { icon: Paperclip, label: t('ui.faculty_pages_AssignmentsPage.file') };
  };

  return (
    <div className={embeddedCourseCode ? 'p-4 sm:p-5 bg-[#f8fafc]' : 'flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-[#f8fafc]'}>
      <div className="max-w-6xl mx-auto space-y-4">
        <Toast message={toastMsg} />

        {/* Header */}
        <div className={`flex flex-col sm:flex-row sm:items-center gap-3 ${embeddedCourseCode ? 'justify-end' : 'justify-between'}`}>
          {!embeddedCourseCode && (
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                {t('ui.faculty_pages_AssignmentsPage.coursework_submissions_grading')}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {t('ui.faculty_pages_AssignmentsPage.publish_assignments_across_any_d')}
              </p>
            </div>
          )}

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <div className="inline-flex p-1 bg-slate-200/75 rounded-xl text-xs font-semibold border border-slate-200">
              <button
                type="button"
                onClick={() => setActiveTab('submissions')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeTab === 'submissions'
                    ? 'bg-white text-slate-900 shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t('ui.faculty_pages_AssignmentsPage.submissions')}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('teams')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                  activeTab === 'teams'
                    ? 'bg-white text-slate-900 shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>{t('ui.faculty_pages_AssignmentsPage.course_teams')}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowCreate((v) => !v)}
              className="inline-flex items-center justify-center gap-1.5 h-10 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{t('ui.faculty_pages_AssignmentsPage.new_assignment')}</span>
            </button>
          </div>
        </div>

        {/* Summary Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                {t('ui.faculty_pages_AssignmentsPage.published')}
              </p>
              <p className="text-xl font-extrabold text-slate-900 mt-0.5">{publishedCount}</p>
            </div>
            <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center">
              <FileText className="w-4 h-4 text-slate-600" />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                {t('ui.faculty_pages_AssignmentsPage.needs_grading')}
              </p>
              <p className="text-xl font-extrabold text-amber-700 mt-0.5">{stats.pending}</p>
            </div>
            <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200/70 flex items-center justify-center">
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                {t('ui.faculty_pages_AssignmentsPage.graded')}
              </p>
              <p className="text-xl font-extrabold text-emerald-700 mt-0.5">{stats.graded}</p>
            </div>
            <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200/70 flex items-center justify-center">
              <Award className="w-4 h-4 text-emerald-600" />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                {t('ui.faculty_pages_AssignmentsPage.similarity_flags')}
              </p>
              <p className="text-xl font-extrabold text-rose-600 mt-0.5">{stats.flagged}</p>
            </div>
            <div className="w-9 h-9 rounded-lg bg-rose-50 border border-rose-200/70 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
            </div>
          </div>
        </div>

        {showCreate && (
          <CreateAssignmentForm
            isAr={isAr}
            newCourse={newCourse}
            setNewCourse={setNewCourse}
            newType={newType}
            setNewType={setNewType}
            newPoints={newPoints}
            setNewPoints={setNewPoints}
            newTitle={newTitle}
            setNewTitle={setNewTitle}
            newDue={newDue}
            setNewDue={setNewDue}
            newModes={newModes}
            toggleMode={toggleMode}
            newIsTeam={newIsTeam}
            setNewIsTeam={setNewIsTeam}
            newTeamRequired={newTeamRequired}
            setNewTeamRequired={setNewTeamRequired}
            newMinTeam={newMinTeam}
            setNewMinTeam={setNewMinTeam}
            newMaxTeam={newMaxTeam}
            setNewMaxTeam={setNewMaxTeam}
            newDesc={newDesc}
            setNewDesc={setNewDesc}
            newLatePolicy={newLatePolicy}
            setNewLatePolicy={setNewLatePolicy}
            onClose={() => setShowCreate(false)}
            onSubmit={handleCreateAssignment}
          />
        )}

        {activeTab === 'submissions' ? (
          <>
            {/* Filters */}
            <div className="bg-white border border-slate-200 rounded-2xl p-3.5 flex flex-col md:flex-row gap-3 md:items-center justify-between shadow-2xs">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                t('ui.faculty_pages_AssignmentsPage.search_student_id_course_or_arti')
              }
              className="w-full h-9 pl-9 pr-3 rtl:pr-9 rtl:pl-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap text-xs">
            {!embeddedCourseCode && (
              <select
                value={courseFilter}
                onChange={(e) => setCourseFilter(e.target.value)}
                className="h-9 font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 text-slate-800"
              >
                <option value="ALL">{t('ui.faculty_pages_AssignmentsPage.all_courses')}</option>
                {COURSE_CATALOG.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code}
                  </option>
                ))}
              </select>
            )}

            {(
              [
                { id: 'all', label: t('ui.faculty_pages_AssignmentsPage.all') },
                { id: 'pending', label: t('ui.faculty_pages_AssignmentsPage.needs_grading') },
                { id: 'graded', label: t('ui.faculty_pages_AssignmentsPage.graded') },
              ] as const
            ).map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStatusFilter(st.id)}
                className={`h-9 px-3 rounded-xl font-semibold cursor-pointer ${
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

        {/* Submissions List */}
        <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden shadow-2xs">
          {filteredSubmissions.map((sub) => {
            const highSim = sub.similarityPct >= 50;
            const mode = modeBadge(sub.submissionMode);
            const ModeIcon = mode.icon;

            return (
              <div
                key={sub.id}
                onClick={() => openGradeDrawer(sub)}
                className="p-4 sm:p-5 hover:bg-slate-50/80 transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-mono font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-200">
                      {sub.courseCode}
                    </span>
                    {sub.teamName && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-violet-50 text-violet-700 border border-violet-200 px-2 py-0.5 rounded">
                        <Users className="w-3 h-3" />
                        {sub.teamName}
                      </span>
                    )}
                    <span className="text-sm font-bold text-slate-900">{sub.studentName}</span>
                    <span className="text-xs font-mono text-slate-400">#{sub.studentId}</span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                      <ModeIcon className="w-3 h-3" />
                      {mode.label}
                    </span>
                  </div>

                  <p className="text-xs font-medium text-slate-700">
                    {isAr ? sub.assignmentTitleAr : sub.assignmentTitle}
                  </p>
                  <p className="text-[11px] text-slate-500 font-mono truncate">
                    {sub.artifact} • {sub.submittedAt}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  {sub.submissionMode !== 'in_person' && (
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                        highSim
                          ? 'bg-rose-50 text-rose-700 border-rose-200'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      {highSim && <AlertTriangle className="w-3.5 h-3.5" />}
                      <span>{sub.similarityPct}% Similarity</span>
                    </span>
                  )}

                  {sub.status === 'graded' ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        {sub.score} / {sub.maxScore}
                      </span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold">
                      <span>{t('ui.faculty_pages_AssignmentsPage.grade')}</span>
                      <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
          </>
        ) : (
          <FacultyTeamsTab
            courseFilter={courseFilter}
            setCourseFilter={setCourseFilter}
            courseCatalog={COURSE_CATALOG}
            facultyTeams={facultyTeams}
            unassigned={unassigned}
            isAr={isAr}
            onToggleLock={toggleTeamLock}
            onAssignStudent={assignStudentToTeam}
            onRemoveMember={removeMemberFromTeam}
            onAutoPair={autoPairUnassigned}
          />
        )}
      </div>

      <GradingDrawer
        activeSubmission={activeSubmission}
        onClose={() => setActiveSubId(null)}
        rubricScores={rubricScores}
        setRubricScores={setRubricScores}
        feedbackDraft={feedbackDraft}
        setFeedbackDraft={setFeedbackDraft}
        totalDraftScore={totalDraftScore}
        graderName={graderName}
        onPublishGrade={handlePublishGrade}
        isAr={isAr}
      />
    </div>
  );
};

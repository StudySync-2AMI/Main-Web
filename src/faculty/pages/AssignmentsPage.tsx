import React, { useState } from 'react';
import { Plus, AlertTriangle, CheckCircle2, FileCode2 } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';

interface SubmissionEntry {
  id: string;
  studentName: string;
  studentId: string;
  courseCode: string;
  assignmentTitle: string;
  submittedAt: string;
  artifact: string;
  similarityPct: number;
  score: number;
  maxScore: number;
  status: 'pending' | 'graded';
  feedback: string;
}

const INITIAL_SUBMISSIONS: SubmissionEntry[] = [
  {
    id: 'sub-1',
    studentName: 'Kareem Tarek El-Masry',
    studentId: '202401842',
    courseCode: 'CS302',
    assignmentTitle: 'Lab #3: xv6 System Calls & Trap Handling',
    submittedAt: '2 hours ago',
    artifact: 'github.com/kareemtarek/xv6-lab3',
    similarityPct: 11,
    score: 9,
    maxScore: 10,
    status: 'pending',
    feedback: '',
  },
  {
    id: 'sub-2',
    studentName: 'Omar Sherif Hassan',
    studentId: '202401915',
    courseCode: 'CS302',
    assignmentTitle: 'Lab #3: xv6 System Calls & Trap Handling',
    submittedAt: 'Yesterday',
    artifact: 'xv6_lab3_omar.zip',
    similarityPct: 64,
    score: 7,
    maxScore: 10,
    status: 'pending',
    feedback: 'Verify trapframe register order in section review.',
  },
  {
    id: 'sub-3',
    studentName: 'Kareem Tarek El-Masry',
    studentId: '202401842',
    courseCode: 'AI304',
    assignmentTitle: 'Lab #2: PyTorch MNIST CNN Classifier',
    submittedAt: 'Nov 15',
    artifact: 'mnist_cnn_kareem.ipynb',
    similarityPct: 8,
    score: 9.5,
    maxScore: 10,
    status: 'graded',
    feedback: 'Clean training loop and 98.7% test accuracy.',
  },
];

export const AssignmentsPage: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [submissions, setSubmissions] = useState(INITIAL_SUBMISSIONS);
  const [courseFilter, setCourseFilter] = useState('ALL');
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [createdNotice, setCreatedNotice] = useState<string | null>(null);

  const handleGrade = (id: string, score: number, feedback: string) => {
    setSubmissions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score, feedback, status: 'graded' } : s))
    );
  };

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setCreatedNotice(newTitle.trim());
    setNewTitle('');
    setShowCreate(false);
    setTimeout(() => setCreatedNotice(null), 3000);
  };

  const filtered = submissions.filter((s) => courseFilter === 'ALL' || s.courseCode === courseFilter);

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50">
      <div className="max-w-6xl mx-auto space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              {isAr ? 'تسليمات المعامل وفحص التشابه' : 'Lab Submissions & Similarity Review'}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {isAr
                ? 'مراجعة حلول الطلاب، فحص نسبة التشابه البرمجي، وإرسال التقييم لبوابة الطالب'
                : 'Grade student lab submissions, inspect code similarity flags, and publish feedback'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              className="text-xs font-semibold bg-white border border-slate-200 rounded-lg px-3 py-2 text-slate-800"
            >
              <option value="ALL">{isAr ? 'كل المقررات' : 'All Courses'}</option>
              <option value="CS301">CS301</option>
              <option value="CS302">CS302</option>
              <option value="AI304">AI304</option>
            </select>

            <button
              type="button"
              onClick={() => setShowCreate((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isAr ? 'إضافة تكليف' : 'New Assignment'}</span>
            </button>
          </div>
        </div>

        {createdNotice && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5 text-xs font-semibold text-emerald-800">
            Published "{createdNotice}" to Student Campus Hub Assignments!
          </div>
        )}

        {showCreate && (
          <form onSubmit={handleCreateAssignment} className="bg-white border border-blue-200 rounded-xl p-4 flex flex-col sm:flex-row gap-2 text-xs">
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Assignment title (e.g. CS301 Assignment #4: Greedy & MST)"
              className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
            />
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold cursor-pointer">
              {isAr ? 'نشر للطلاب' : 'Publish'}
            </button>
          </form>
        )}

        <div className="space-y-3">
          {filtered.map((sub) => {
            const highSim = sub.similarityPct >= 50;
            return (
              <div key={sub.id} className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-2xs space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-mono font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-200">
                        {sub.courseCode}
                      </span>
                      <span className="text-sm font-bold text-slate-900">{sub.studentName}</span>
                      <span className="text-xs font-mono text-slate-400">#{sub.studentId}</span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{sub.assignmentTitle}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5 inline-flex items-center gap-1.5 font-mono">
                      <FileCode2 className="w-3.5 h-3.5 text-slate-400" />
                      {sub.artifact} • {sub.submittedAt}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                        highSim
                          ? 'bg-rose-50 text-rose-700 border-rose-200'
                          : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {highSim && <AlertTriangle className="w-3.5 h-3.5" />}
                      <span>{sub.similarityPct}% Similarity</span>
                    </span>

                    {sub.status === 'graded' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{sub.score} / {sub.maxScore}</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleGrade(sub.id, sub.score, sub.feedback || 'Good implementation.')}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                      >
                        {isAr ? 'اعتماد الدرجة' : `Grade (${sub.score}/${sub.maxScore})`}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};


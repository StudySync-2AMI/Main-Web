import React, { useState } from 'react';
import { Upload, CheckCircle2, Clock, Link2, FolderKanban, FileCheck2 } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';

interface AssignmentItem {
  id: string;
  courseCode: string;
  title: string;
  dueDate: string;
  maxPoints: number;
  status: 'pending' | 'submitted' | 'graded';
  score?: number;
  feedback?: string;
  submissionRef?: string;
}

const INITIAL_ASSIGNMENTS: AssignmentItem[] = [
  {
    id: 'as-1',
    courseCode: 'CS301',
    title: 'Assignment #3: Dynamic Programming & 1D Knapsack',
    dueDate: 'Nov 28, 11:59 PM',
    maxPoints: 10,
    status: 'pending',
  },
  {
    id: 'as-2',
    courseCode: 'CS302',
    title: 'Lab #3: xv6 System Calls & Trap Handling',
    dueDate: 'Nov 24, 11:59 PM',
    maxPoints: 10,
    status: 'submitted',
    submissionRef: 'github.com/kareemtarek/xv6-lab3',
  },
  {
    id: 'as-3',
    courseCode: 'AI304',
    title: 'Lab #2: PyTorch MNIST CNN Classifier',
    dueDate: 'Nov 15, 11:59 PM',
    maxPoints: 10,
    status: 'graded',
    score: 9.5,
    feedback: 'Clean training loop and 98.7% test accuracy. Minor deduction on missing confusion matrix plot.',
    submissionRef: 'mnist_cnn_kareem.ipynb',
  },
];

const GP_MILESTONES = [
  { id: 'gp1', title: 'Proposal Abstract & Problem Statement', due: 'Oct 30', status: 'approved', note: 'Approved by Prof. Dr. Ahmed Mansour' },
  { id: 'gp2', title: 'System Architecture & Dataset Pipeline', due: 'Nov 30', status: 'in_progress', note: 'Review scheduled Sun 12:15 PM' },
  { id: 'gp3', title: 'Prototype Demo & Evaluation Benchmarks', due: 'Dec 22', status: 'upcoming', note: 'Mid-year defense' },
];

export const AssignmentsPage: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [tab, setTab] = useState<'assignments' | 'gp'>('assignments');
  const [assignments, setAssignments] = useState(INITIAL_ASSIGNMENTS);
  const [activeSubmitId, setActiveSubmitId] = useState<string | null>(null);
  const [repoOrFile, setRepoOrFile] = useState('');

  const handleSubmitWork = (e: React.FormEvent, id: string) => {
    e.preventDefault();
    if (!repoOrFile.trim()) return;
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: 'submitted', submissionRef: repoOrFile.trim() } : a
      )
    );
    setRepoOrFile('');
    setActiveSubmitId(null);
  };

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50">
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              {isAr ? 'التكليفات ومشروع التخرج' : 'Assignments, Labs & GP Tracker'}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {isAr
                ? 'تسليم تكليفات المعامل ومتابعة تقييم المعيدين ومراحل مشروع التخرج'
                : 'Submit lab work directly to your course TAs and track Graduation Project milestones'}
            </p>
          </div>

          <div className="flex items-center gap-1 bg-slate-200/70 p-1 rounded-xl text-xs font-semibold self-start">
            <button
              type="button"
              onClick={() => setTab('assignments')}
              className={`px-3 py-1.5 rounded-lg cursor-pointer ${
                tab === 'assignments' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'
              }`}
            >
              {isAr ? 'التكليفات واللابات' : 'Assignments & Labs'}
            </button>
            <button
              type="button"
              onClick={() => setTab('gp')}
              className={`px-3 py-1.5 rounded-lg cursor-pointer ${
                tab === 'gp' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'
              }`}
            >
              {isAr ? 'مشروع التخرج' : 'GP Milestones'}
            </button>
          </div>
        </div>

        {tab === 'assignments' ? (
          <div className="space-y-3">
            {assignments.map((item) => (
              <div key={item.id} className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-2xs space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded">
                        {item.courseCode}
                      </span>
                      <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>Due: {item.dueDate} • {item.maxPoints} pts</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {item.status === 'graded' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{item.score} / {item.maxPoints}</span>
                      </span>
                    ) : item.status === 'submitted' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold">
                        <FileCheck2 className="w-3.5 h-3.5" />
                        <span>{isAr ? 'تم التسليم' : 'Submitted'}</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveSubmitId(activeSubmitId === item.id ? null : item.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>{isAr ? 'تسليم الحل' : 'Submit Work'}</span>
                      </button>
                    )}
                  </div>
                </div>

                {item.submissionRef && (
                  <div className="text-xs text-slate-600 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 flex items-center gap-2">
                    <Link2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="font-mono truncate">{item.submissionRef}</span>
                  </div>
                )}

                {item.feedback && (
                  <div className="text-xs text-emerald-900 bg-emerald-50/60 border border-emerald-200 px-3 py-2 rounded-lg">
                    <strong>TA Feedback:</strong> {item.feedback}
                  </div>
                )}

                {activeSubmitId === item.id && (
                  <form onSubmit={(e) => handleSubmitWork(e, item.id)} className="flex flex-col sm:flex-row gap-2 pt-1">
                    <input
                      type="text"
                      required
                      value={repoOrFile}
                      onChange={(e) => setRepoOrFile(e.target.value)}
                      placeholder="Paste GitHub URL or file name (e.g. cs301_dp_kareem.zip)"
                      className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      {isAr ? 'تأكيد التسليم' : 'Confirm Submit'}
                    </button>
                  </form>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <FolderKanban className="w-5 h-5 text-blue-600" />
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Autonomous Drone Navigation using Edge AI & SLAM
                  </h3>
                  <p className="text-xs text-slate-500">Supervisor: Prof. Dr. Ahmed Mansour • Team: 3/4 Members</p>
                </div>
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {GP_MILESTONES.map((m) => (
                <div key={m.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-slate-900">{m.title}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">Due: {m.due} • {m.note}</p>
                  </div>
                  <span
                    className={`self-start sm:self-center text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                      m.status === 'approved'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : m.status === 'in_progress'
                        ? 'bg-blue-50 text-blue-700 border-blue-200'
                        : 'bg-slate-100 text-slate-600 border-slate-200'
                    }`}
                  >
                    {m.status === 'approved' ? 'Approved' : m.status === 'in_progress' ? 'In Progress' : 'Upcoming'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};


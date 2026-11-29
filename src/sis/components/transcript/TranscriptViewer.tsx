import React, { useState } from 'react';
import { mockTranscriptSemesters, mockStudentProfile } from '../../data/sisData';
import { 
  Award, 
  TrendingUp, 
  Sparkles, 
  BookOpen, 
  Calculator, 
  HelpCircle,
  FileCheck2,
  Printer
} from 'lucide-react';

export const TranscriptViewer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'official' | 'simulator'>('official');

  // GPA Simulator state: 5 courses for next semester
  const [simulatedCourses, setSimulatedCourses] = useState([
    { name: 'CS311 Compiler Construction', hours: 3, grade: 'A' },
    { name: 'CS312 Computer Networks', hours: 3, grade: 'A' },
    { name: 'AI314 Natural Language Processing', hours: 3, grade: 'A-' },
    { name: 'SE315 Cloud DevOps', hours: 3, grade: 'B+' },
    { name: 'IS316 Information Security', hours: 3, grade: 'A' },
  ]);

  const gradePoints: Record<string, number> = {
    'A+': 4.0,
    'A': 4.0,
    'A-': 3.7,
    'B+': 3.3,
    'B': 3.0,
    'B-': 2.7,
    'C+': 2.3,
    'C': 2.0,
    'D': 1.0,
    'F': 0.0,
  };

  // Current stats:
  const currentTotalHours = mockStudentProfile.totalEarnedHours;
  const currentTotalPoints = currentTotalHours * mockStudentProfile.cumulativeGpa;

  // Simulator calculations:
  const simHours = simulatedCourses.reduce((sum, c) => sum + c.hours, 0);
  const simPoints = simulatedCourses.reduce(
    (sum, c) => sum + c.hours * (gradePoints[c.grade] || 0),
    0
  );
  const projectedGpa = (
    (currentTotalPoints + simPoints) /
    (currentTotalHours + simHours)
  ).toFixed(2);

  const handleSimGradeChange = (index: number, newGrade: string) => {
    const updated = [...simulatedCourses];
    updated[index].grade = newGrade;
    setSimulatedCourses(updated);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50">
      {/* Top Banner & Stats */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
        <div>
          <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
            Official University Academic Records
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-2">
            Academic Transcript & GPA Progress
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Complete grades history across all completed terms, credit hour fulfillment, and GPA simulation engine.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-2xl">
            <span className="block text-2xl font-black text-blue-700">
              {mockStudentProfile.cumulativeGpa.toFixed(2)}
            </span>
            <span className="text-[10px] text-blue-800 font-bold uppercase tracking-wider">
              Cumulative GPA
            </span>
          </div>

          <div className="text-center px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-2xl">
            <span className="block text-2xl font-black text-emerald-700">
              {mockStudentProfile.totalEarnedHours} / {mockStudentProfile.totalRequiredHours}
            </span>
            <span className="text-[10px] text-emerald-800 font-bold uppercase tracking-wider">
              Credits Earned
            </span>
          </div>

          <button
            onClick={() => window.print()}
            className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl transition-colors"
            title="Print Official Transcript"
          >
            <Printer className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setActiveTab('official')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'official'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Semester-by-Semester Records</span>
        </button>

        <button
          onClick={() => setActiveTab('simulator')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'simulator'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>Interactive GPA Predictor Simulator</span>
        </button>
      </div>

      {activeTab === 'official' ? (
        /* Semester Records */
        <div className="space-y-6">
          {mockTranscriptSemesters.map((sem, sIdx) => (
            <div
              key={sIdx}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs"
            >
              <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-800">{sem.semester}</h3>
                  <span className="text-xs text-slate-500">{sem.hours} Registered Hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 font-medium">Term GPA:</span>
                  <span className="font-extrabold text-sm text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-lg border border-blue-200">
                    {sem.gpa.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="divide-y divide-slate-100 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50/50">
                    <tr>
                      <th className="px-6 py-2.5">Code</th>
                      <th className="px-6 py-2.5">Course Name</th>
                      <th className="px-6 py-2.5">Credits</th>
                      <th className="px-6 py-2.5">Letter Grade</th>
                      <th className="px-6 py-2.5">Points</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {sem.courses.map((c, cIdx) => (
                      <tr key={cIdx} className="hover:bg-slate-50/70 transition-colors">
                        <td className="px-6 py-3 font-bold text-blue-700">{c.code}</td>
                        <td className="px-6 py-3 font-semibold text-slate-800">{c.title}</td>
                        <td className="px-6 py-3">{c.credits}</td>
                        <td className="px-6 py-3">
                          <span
                            className={`font-bold px-2 py-0.5 rounded text-[11px] ${
                              c.grade === 'In Progress'
                                ? 'bg-amber-100 text-amber-800'
                                : c.grade.startsWith('A')
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}
                          >
                            {c.grade}
                          </span>
                        </td>
                        <td className="px-6 py-3 font-mono">{c.points.toFixed(1)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* GPA Simulator */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
            <div>
              <h3 className="font-extrabold text-base text-slate-900">
                Spring 2027 Course Grade Predictor
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Simulate potential target grades for next semester to calculate your expected Cumulative GPA at graduation.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {simulatedCourses.map((c, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200"
                >
                  <div>
                    <p className="font-bold text-xs text-slate-800">{c.name}</p>
                    <span className="text-[11px] text-slate-400">{c.hours} Credit Hours</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <label className="text-[11px] text-slate-500 font-medium">Expected Grade:</label>
                    <select
                      value={c.grade}
                      onChange={(e) => handleSimGradeChange(idx, e.target.value)}
                      className="bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-500"
                    >
                      <option value="A+">A+ (4.0)</option>
                      <option value="A">A (4.0)</option>
                      <option value="A-">A- (3.7)</option>
                      <option value="B+">B+ (3.3)</option>
                      <option value="B">B (3.0)</option>
                      <option value="B-">B- (2.7)</option>
                      <option value="C+">C+ (2.3)</option>
                      <option value="C">C (2.0)</option>
                      <option value="D">D (1.0)</option>
                      <option value="F">F (0.0)</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Outcome Prediction Card */}
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-blue-700 via-indigo-700 to-slate-900 text-white rounded-3xl p-6 shadow-xl space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 text-blue-200 px-2.5 py-1 rounded-full">
                Simulated Projection
              </span>

              <div>
                <p className="text-xs text-blue-200">Current Cumulative GPA</p>
                <p className="text-2xl font-black">{mockStudentProfile.cumulativeGpa.toFixed(2)}</p>
              </div>

              <div className="pt-3 border-t border-white/10">
                <p className="text-xs text-blue-200">Projected Cumulative GPA</p>
                <p className="text-4xl font-black text-emerald-300">{projectedGpa}</p>
                <p className="text-[11px] text-emerald-200 font-semibold mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>
                    {Number(projectedGpa) >= mockStudentProfile.cumulativeGpa ? '+' : ''}
                    {(Number(projectedGpa) - mockStudentProfile.cumulativeGpa).toFixed(2)} GPA difference
                  </span>
                </p>
              </div>

              <div className="pt-2 text-[11px] text-blue-100 leading-relaxed border-t border-white/10">
                Maintaining this level keeps you in <strong>First-Class Honors</strong> standing with priority course registration!
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


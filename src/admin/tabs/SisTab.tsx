import React from 'react';
import { AdminGradeRow, AdminInquiryRow, AdminPaymentRow, NotifyFn } from '../types';
import { CreditCard, FileCheck2, GraduationCap } from 'lucide-react';

interface SisTabProps {
  grades: AdminGradeRow[];
  setGrades: React.Dispatch<React.SetStateAction<AdminGradeRow[]>>;
  payments: AdminPaymentRow[];
  setPayments: React.Dispatch<React.SetStateAction<AdminPaymentRow[]>>;
  inquiries: AdminInquiryRow[];
  setInquiries: React.Dispatch<React.SetStateAction<AdminInquiryRow[]>>;
  notify: NotifyFn;
}

export const SisTab: React.FC<SisTabProps> = ({
  grades,
  setGrades,
  payments,
  setPayments,
  inquiries,
  setInquiries,
  notify,
}) => {
  return (
    <div className="space-y-5">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs">
        <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-blue-600" />
          <span>SIS Gradebook Override (Direct Edit)</span>
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left rtl:text-right">
            <thead className="text-[11px] uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-2 pr-3">Student</th>
                <th className="py-2 pr-3">Course</th>
                <th className="py-2 pr-3">Midterm (20)</th>
                <th className="py-2 pr-3">Year Work (20)</th>
                <th className="py-2 pr-3">Final (60)</th>
                <th className="py-2">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {grades.map((g) => (
                <tr key={g.id}>
                  <td className="py-2.5 pr-3 font-bold text-slate-900">
                    {g.studentName} <span className="font-mono text-slate-400">#{g.studentId}</span>
                  </td>
                  <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">{g.courseCode}</td>
                  <td className="py-2.5 pr-3">
                    <input
                      type="number"
                      min={0}
                      max={20}
                      value={g.midterm}
                      onChange={(e) =>
                        setGrades((prev) =>
                          prev.map((r) => (r.id === g.id ? { ...r, midterm: Number(e.target.value) } : r))
                        )
                      }
                      className="w-16 h-7 px-2 border border-slate-200 rounded bg-slate-50 font-mono"
                    />
                  </td>
                  <td className="py-2.5 pr-3">
                    <input
                      type="number"
                      min={0}
                      max={20}
                      value={g.yearWork}
                      onChange={(e) =>
                        setGrades((prev) =>
                          prev.map((r) => (r.id === g.id ? { ...r, yearWork: Number(e.target.value) } : r))
                        )
                      }
                      className="w-16 h-7 px-2 border border-slate-200 rounded bg-slate-50 font-mono"
                    />
                  </td>
                  <td className="py-2.5 pr-3">
                    <input
                      type="number"
                      min={0}
                      max={60}
                      value={g.finalExam}
                      onChange={(e) =>
                        setGrades((prev) =>
                          prev.map((r) => (r.id === g.id ? { ...r, finalExam: Number(e.target.value) } : r))
                        )
                      }
                      className="w-16 h-7 px-2 border border-slate-200 rounded bg-slate-50 font-mono"
                    />
                  </td>
                  <td className="py-2.5 font-mono font-extrabold text-slate-900">
                    {g.midterm + g.yearWork + g.finalExam} / 100
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs">
          <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-emerald-600" />
            <span>Tuition & Fawry Payments</span>
          </h2>
          <div className="divide-y divide-slate-100 text-xs">
            {payments.map((p) => (
              <div key={p.id} className="py-3 flex items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-slate-900">
                    {p.studentName} — {p.amount}
                  </p>
                  <p className="text-[11px] text-slate-500">{p.title}</p>
                </div>
                <select
                  value={p.status}
                  onChange={(e) => {
                    const next = e.target.value as AdminPaymentRow['status'];
                    setPayments((prev) => prev.map((r) => (r.id === p.id ? { ...r, status: next } : r)));
                    notify(`Payment ${next}`, `Updated payment ${p.id} for ${p.studentName} to ${next}`);
                  }}
                  className="h-8 px-2 bg-slate-50 border border-slate-200 rounded-lg font-semibold"
                >
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                  <option value="waived">Waived</option>
                </select>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs">
          <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-amber-600" />
            <span>SIS Inquiries & Petitions</span>
          </h2>
          <div className="divide-y divide-slate-100 text-xs">
            {inquiries.map((inq) => (
              <div key={inq.id} className="py-3 flex items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-slate-900">{inq.subject}</p>
                  <p className="text-[11px] text-slate-500">
                    {inq.studentName} • {inq.department}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const next = inq.status === 'open' ? 'resolved' : 'open';
                    setInquiries((prev) => prev.map((r) => (r.id === inq.id ? { ...r, status: next } : r)));
                    notify(`Inquiry ${next}`, `Set SIS inquiry "${inq.subject}" to ${next}`);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                    inq.status === 'resolved'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}
                >
                  {inq.status === 'resolved' ? 'Resolved' : 'Mark Resolved'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};


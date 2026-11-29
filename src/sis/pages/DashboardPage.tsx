import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, 
  BookPlus, 
  CreditCard, 
  Clock, 
  Calendar, 
  UserCheck, 
  ShieldCheck, 
  ArrowUpRight, 
  ChevronRight,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { mockStudentProfile, availableSpringCourses, mockCurrentInvoice } from '../data/sisData';

export const DashboardPage: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50">
      <div className="max-w-6xl mx-auto space-y-6">
      {/* Student Welcome & Profile Summary */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 relative z-10">
          <div className="flex items-start md:items-center gap-4">
            <img
              src={mockStudentProfile.avatar}
              alt={mockStudentProfile.fullName}
              className="w-14 h-14 rounded-xl object-cover ring-2 ring-blue-100 shadow-xs shrink-0"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-0.5">
                <h1 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  {mockStudentProfile.fullName}
                </h1>
                <span className="text-xs text-slate-500 font-medium">({mockStudentProfile.fullNameAr})</span>
              </div>
              <p className="text-xs text-slate-600 font-medium">
                Academic ID: <strong className="text-blue-700 font-bold">{mockStudentProfile.id}</strong> • {mockStudentProfile.department}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                {mockStudentProfile.faculty} • Level {mockStudentProfile.level} ({mockStudentProfile.academicYear})
              </p>
            </div>
          </div>

          {/* GPA & Standing Badges */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-2.5 text-center">
              <span className="block text-xl font-black text-blue-700">
                {mockStudentProfile.cumulativeGpa.toFixed(2)}
              </span>
              <span className="text-[10px] text-blue-800 font-bold uppercase tracking-wider">
                Cumulative GPA
              </span>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5 text-center">
              <span className="block text-xl font-black text-emerald-700">
                {mockStudentProfile.totalEarnedHours} / {mockStudentProfile.totalRequiredHours}
              </span>
              <span className="text-[10px] text-emerald-800 font-bold uppercase tracking-wider">
                Earned Credits
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Banners Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Registration Open Card */}
        <div className="bg-white border border-blue-200 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 border border-blue-200 text-[11px] font-bold px-2.5 py-0.5 rounded-md mb-3">
              <span>Spring 2027 Registration Active</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1.5">Semester Course Registration</h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-5">
              Browse available course schedules, check prerequisites, configure your weekly timetable, and register up to {mockStudentProfile.maxAllowedHoursThisSemester} credit hours.
            </p>
          </div>

          <Link
            to="/student/sis/registration"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2.5 rounded-xl text-xs transition-colors shadow-xs self-start"
          >
            <BookPlus className="w-4 h-4" />
            <span>Open Registration Portal</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Tuition Fee & Payment Gateway Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                <span>Pending Tuition Invoice</span>
              </span>
              <span className="text-xs text-slate-400">Due: Dec 10, 2026</span>
            </div>

            <h3 className="text-lg font-bold text-slate-900 mb-1">
              {mockCurrentInvoice.semester} Tuition Dues
            </h3>
            <div className="text-2xl font-black text-slate-900 my-2">
              {mockCurrentInvoice.totalAmount.toLocaleString()} {mockCurrentInvoice.currency}
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              Pay via Fawry Reference Code <strong>({mockCurrentInvoice.fawryRefCode})</strong>, Bank Card, or Smart Wallet before registration confirmation deadline.
            </p>
          </div>

          <Link
            to="/student/sis/payments"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-3 rounded-xl text-xs transition-all shadow-sm self-start"
          >
            <CreditCard className="w-4 h-4" />
            <span>View & Pay Invoice</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Academic Advisor & Standing Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Academic Advisor
          </span>
          <h4 className="text-sm font-bold text-slate-800">{mockStudentProfile.academicAdvisor.name}</h4>
          <p className="text-xs text-slate-500">{mockStudentProfile.academicAdvisor.email}</p>
          <p className="text-xs text-slate-400">{mockStudentProfile.academicAdvisor.office}</p>
        </div>

        <div className="space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Registration Load Limit
          </span>
          <h4 className="text-sm font-bold text-emerald-700">
            Min: {mockStudentProfile.minRequiredHoursThisSemester} hrs • Max: {mockStudentProfile.maxAllowedHoursThisSemester} hrs
          </h4>
          <p className="text-xs text-slate-500">
            Allowed up to 19 hours because Cumulative GPA is above 3.00.
          </p>
        </div>

        <div className="space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Campus Life Hub
          </span>
          <h4 className="text-sm font-bold text-slate-800">Community & Group Chats</h4>
          <p className="text-xs text-slate-500 mb-2">Connect with professors, TAs, and classmates.</p>
          <a
            href="/student/campus"
            
            className="inline-flex items-center gap-1.5 text-xs text-teal-700 font-bold hover:underline"
          >
            <span>Launch Campus Hub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
      </div>
    </div>
  );
};


import React, { useState } from 'react';
import { mockStudentProfile, mockOfficialRequests } from '../data/sisData';
import { StudentAffairsRequest } from '../types/student';
import { useTranslation } from '../../shared/LanguageContext';
import { 
  ShieldCheck, 
  Printer, 
  FileText, 
  Award, 
  User, 
  CreditCard, 
  FileCheck, 
  Download,
  Building2
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { t, language, dir } = useTranslation('sis');
  const [activeTab, setActiveTab] = useState<'record' | 'idcard' | 'requests'>('record');
  const [requests, setRequests] = useState<StudentAffairsRequest[]>(mockOfficialRequests);
  const [showNewRequestModal, setShowNewRequestModal] = useState(false);
  const [newReqType, setNewReqType] = useState(() =>
    t('ui.sis_pages_ProfilePage.doc_opt_enrollment')
  );
  const [newReqDest, setNewReqDest] = useState(() =>
    t('ui.sis_pages_ProfilePage.default_destination')
  );

  const profile = mockStudentProfile;
  const isAr = language === 'ar';

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const newReq: StudentAffairsRequest = {
      id: 'req-' + Date.now(),
      title: newReqType,
      titleAr: newReqType,
      destination: newReqDest,
      requestDate: new Date().toISOString().split('T')[0],
      status: t('ui.sis_pages_ProfilePage.status_under_review') as StudentAffairsRequest['status'],
      fees: 50,
      code: 'REQ-' + Date.now().toString().slice(-6),
    };
    setRequests([newReq, ...requests]);
    setShowNewRequestModal(false);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-100/70">
      {/* Official University Header */}
      <div className="bg-white border-2 border-slate-300 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b-2 border-slate-200 pb-4">
          <div className="text-center rtl:md:text-right ltr:md:text-left">
            <h4 className="text-xs font-bold text-slate-600">{t('profile.republic')}</h4>
            <h1 className="text-lg md:text-xl font-black text-slate-900 mt-0.5">
              {isAr ? profile.universityAr : profile.university} - {isAr ? profile.facultyAr : profile.faculty}
            </h1>
            <p className="text-xs font-bold text-blue-900 mt-0.5">
              {t('profile.officialSystem')}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-center bg-slate-50 border border-slate-300 px-4 py-2 rounded-xl">
              <span className="block text-[10px] font-bold text-slate-500 uppercase">{t('common.academicId')}</span>
              <span className="text-base font-black font-mono text-blue-800">{profile.academicId}</span>
            </div>

            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{t('common.print')}</span>
            </button>
          </div>
        </div>

        {/* Main Bureaucratic Banner */}
        <div className="pt-4 flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="relative shrink-0">
            <img
              src={profile.avatar}
              alt={profile.fullNameAr}
              className="w-28 h-36 rounded-lg object-cover border-2 border-slate-400 shadow-md bg-slate-200"
            />
            <div className="absolute -bottom-2 right-2 left-2 bg-slate-900/90 text-white text-[10px] font-bold text-center py-0.5 rounded shadow">
              {t('ui.sis_pages_ProfilePage.official_photo')}
            </div>
          </div>

          <div className="flex-1 text-center rtl:md:text-right ltr:md:text-left space-y-2">
            <div className="flex flex-wrap items-center justify-center rtl:md:justify-start ltr:md:justify-start gap-2">
              <h2 className="text-xl md:text-2xl font-black text-slate-950 font-serif">
                {profile.fullNameAr}
              </h2>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-0.5 rounded-full border border-emerald-300">
                {profile.enrollmentStatus}
              </span>
            </div>

            <p className="text-xs font-mono font-semibold text-slate-600">
              {profile.fullNameEn}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs">
              <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                <span className="block text-[10px] text-slate-400 font-bold">{t('common.nationalId')}:</span>
                <span className="font-mono font-bold text-slate-800">{profile.nationalId}</span>
              </div>
              <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                <span className="block text-[10px] text-slate-400 font-bold">{t('ui.sis_pages_ProfilePage.department')}</span>
                <span className="font-bold text-slate-800">{isAr ? profile.departmentAr : profile.department}</span>
              </div>
              <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                <span className="block text-[10px] text-slate-400 font-bold">{t('common.gpa')}:</span>
                <span className="font-bold font-mono text-blue-800 text-sm">
                  {profile.cumulativeGpa.toFixed(2)} / 4.00
                </span>
              </div>
              <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                <span className="block text-[10px] text-slate-400 font-bold">{t('common.credits')}:</span>
                <span className="font-bold text-emerald-700">
                  {profile.totalEarnedHours} / {profile.totalRequiredHours} hrs
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b-2 border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('record')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'record'
              ? 'bg-blue-800 text-white shadow-sm'
              : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-300'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>{t('profile.officialRecord')}</span>
        </button>

        <button
          onClick={() => setActiveTab('idcard')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'idcard'
              ? 'bg-blue-800 text-white shadow-sm'
              : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-300'
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>{t('profile.idCard')}</span>
        </button>

        <button
          onClick={() => setActiveTab('requests')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'requests'
              ? 'bg-blue-800 text-white shadow-sm'
              : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-300'
          }`}
        >
          <FileCheck className="w-4 h-4" />
          <span>{t('profile.requests')}</span>
        </button>
      </div>

      {activeTab === 'record' && (
        <div className="space-y-6">
          {/* Section 1: Civil & Personal Status */}
          <div className="bg-white border border-slate-300 rounded-2xl p-6 shadow-xs space-y-4">
            <h3 className="font-black text-sm text-slate-900 border-b border-slate-200 pb-2 flex items-center gap-2">
              <User className="w-4 h-4 text-blue-700" />
              <span>{t('profile.personalData')}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="block text-[11px] text-slate-500 font-bold mb-0.5">{t('profile.dob')}:</span>
                <span className="font-bold text-slate-800">{profile.dateOfBirth} ({profile.placeOfBirth} - {profile.governorate})</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="block text-[11px] text-slate-500 font-bold mb-0.5">{t('profile.nationalityReligion')}:</span>
                <span className="font-bold text-slate-800">{profile.nationality} • {profile.religion}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="block text-[11px] text-slate-500 font-bold mb-0.5">{t('profile.genderBlood')}:</span>
                <span className="font-bold text-slate-800">{profile.gender} • ({profile.bloodGroup})</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl md:col-span-2">
                <span className="block text-[11px] text-slate-500 font-bold mb-0.5">{t('profile.civilAddress')}:</span>
                <span className="font-bold text-slate-800">{profile.address}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="block text-[11px] text-slate-500 font-bold mb-0.5">{t('profile.contactNumbers')}:</span>
                <span className="font-mono font-bold text-slate-800">{profile.mobileNumber} / {profile.parentMobileNumber}</span>
              </div>
            </div>
          </div>

          {/* Section 2: High School & Admission */}
          <div className="bg-white border border-slate-300 rounded-2xl p-6 shadow-xs space-y-4">
            <h3 className="font-black text-sm text-slate-900 border-b border-slate-200 pb-2 flex items-center gap-2">
              <Award className="w-4 h-4 text-blue-700" />
              <span>{t('profile.admissionData')}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl md:col-span-2">
                <span className="block text-[11px] text-slate-500 font-bold mb-0.5">{t('profile.highSchool')}:</span>
                <span className="font-bold text-slate-800">{profile.highSchoolType} ({profile.highSchoolYear})</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="block text-[11px] text-slate-500 font-bold mb-0.5">{t('profile.seatAndScore')}:</span>
                <span className="font-bold text-slate-800">No: {profile.highSchoolSeatNumber} • {profile.highSchoolScore}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl md:col-span-2">
                <span className="block text-[11px] text-slate-500 font-bold mb-0.5">{t('profile.admissionMethod')}:</span>
                <span className="font-bold text-slate-800">{profile.admissionRoute} - {profile.nominationCardNumber}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="block text-[11px] text-slate-500 font-bold mb-0.5">{t('ui.sis_pages_ProfilePage.curriculum_system')}</span>
                <span className="font-bold text-slate-800">{profile.studySystem}</span>
              </div>
            </div>
          </div>

          {/* Section 3: Military Service & Education */}
          <div className="bg-white border border-slate-300 rounded-2xl p-6 shadow-xs space-y-4">
            <h3 className="font-black text-sm text-slate-900 border-b border-slate-200 pb-2 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-700" />
              <span>{t('profile.militaryData')}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="block text-[11px] text-slate-500 font-bold mb-0.5">{t('profile.militaryTriple')}:</span>
                <span className="font-mono font-bold text-slate-800">{profile.militaryTripleNumber}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="block text-[11px] text-slate-500 font-bold mb-0.5">{t('profile.militaryStatus')}:</span>
                <span className="font-bold text-emerald-800">{profile.militaryStatus}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="block text-[11px] text-slate-500 font-bold mb-0.5">{t('profile.militaryEdu')}:</span>
                <span className="font-bold text-blue-800">{profile.militaryEducationStatus}</span>
              </div>
            </div>
          </div>

          {/* Section 4: Academic Standing & Advisor */}
          <div className="bg-white border border-slate-300 rounded-2xl p-6 shadow-xs space-y-4">
            <h3 className="font-black text-sm text-slate-900 border-b border-slate-200 pb-2 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-blue-700" />
              <span>{t('profile.academicData')}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="block text-[11px] text-slate-500 font-bold mb-0.5">{t('profile.advisorOffice')}:</span>
                <span className="font-bold text-slate-800">{isAr ? profile.academicAdvisor.nameAr : profile.academicAdvisor.name}</span>
                <span className="block text-[10px] text-slate-500 mt-1">{profile.academicAdvisor.office}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="block text-[11px] text-slate-500 font-bold mb-0.5">{t('profile.levelAndCohort')}:</span>
                <span className="font-bold text-slate-800">Level {profile.level} - {profile.academicGroup}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="block text-[11px] text-slate-500 font-bold mb-0.5">{t('profile.examSeat')}:</span>
                <span className="font-mono font-black text-lg text-blue-800">{profile.seatNumber}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'idcard' && (
        <div className="flex flex-col items-center space-y-6">
          <div className="text-center max-w-md">
            <h3 className="text-base font-black text-slate-900">
              {t('ui.sis_pages_ProfilePage.official_digital_university_id_c')}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {t('ui.sis_pages_ProfilePage.valid_for_campus_turnstiles_univ')}
            </p>
          </div>

          {/* ID Card Front */}
          <div className="w-full max-w-md bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-950 text-white rounded-3xl p-6 shadow-2xl border-4 border-slate-300 relative overflow-hidden">
            <div className="absolute -left-12 -bottom-12 w-48 h-48 rounded-full border-8 border-white/5 pointer-events-none" />

            <div className="border-b border-white/20 pb-3 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-blue-200 font-bold">{t('profile.republic')}</p>
                <h4 className="text-sm font-black tracking-tight">{isAr ? profile.universityAr : profile.university}</h4>
                <p className="text-xs text-blue-300 font-bold">{isAr ? profile.facultyAr : profile.faculty}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center font-black text-lg shadow-inner">
                FCAI
              </div>
            </div>

            <div className="py-4 flex items-center gap-4">
              <div className="relative shrink-0">
                <img
                  src={profile.avatar}
                  alt={profile.fullNameAr}
                  className="w-24 h-28 rounded-xl object-cover border-2 border-white/80 shadow-md"
                />
                <span className="absolute bottom-1 right-1 bg-emerald-500 w-3 h-3 rounded-full ring-2 ring-slate-900" />
              </div>

              <div className="space-y-1 text-xs">
                <h5 className="font-black text-sm text-white">{profile.fullNameAr}</h5>
                <p className="text-[10px] font-mono text-blue-200 truncate">{profile.fullNameEn}</p>
                <div className="text-[11px] pt-1 space-y-0.5 text-blue-100">
                  <p>{t('common.academicId')}: <strong className="font-mono text-white text-xs">{profile.academicId}</strong></p>
                  <p>{t('ui.sis_pages_ProfilePage.dept')} <strong className="text-white">{isAr ? profile.departmentAr : profile.department}</strong></p>
                  <p>{t('ui.sis_pages_ProfilePage.level')} <strong className="text-white">Level {profile.level} (Credit Hours)</strong></p>
                  <p>{t('common.nationalId')}: <strong className="font-mono text-white text-[10px]">{profile.nationalId}</strong></p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/20 flex items-center justify-between text-[10px]">
              <div>
                <span className="block text-blue-300">{t('profile.idCardValid')}: {profile.idCardValidUntil}</span>
                <span className="block font-mono text-white/60">BARCODE: *{profile.academicId}*</span>
              </div>

              <div className="text-center bg-white/10 px-3 py-1 rounded-lg border border-white/20">
                <span className="block font-bold text-[9px] text-blue-200">{t('ui.sis_pages_ProfilePage.student_affairs')}</span>
                <span className="text-[11px] text-emerald-300 font-bold">{t('profile.certifiedDigital')}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-6 py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold shadow-md transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{t('profile.printPvc')}</span>
          </button>
        </div>
      )}

      {activeTab === 'requests' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-300 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-black text-base text-slate-900">{t('profile.requestsTitle')}</h3>
              <p className="text-xs text-slate-500 mt-1">{t('profile.requestsSub')}</p>
            </div>

            <button
              onClick={() => setShowNewRequestModal(true)}
              className="px-5 py-2.5 bg-blue-800 hover:bg-blue-900 text-white rounded-xl text-xs font-bold shadow-sm transition-all cursor-pointer shrink-0"
            >
              {t('profile.newRequest')}
            </button>
          </div>

          <div className="bg-white border border-slate-300 rounded-2xl overflow-hidden shadow-xs">
            <div className="divide-y divide-slate-200 text-xs">
              {requests.map((req) => (
                <div key={req.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900">{isAr ? req.titleAr : req.title}</span>
                      <span className="font-mono text-[10px] text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                        {req.code}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">
                      {t('ui.sis_pages_ProfilePage.destination')} <strong className="text-slate-800">{req.destination}</strong> • {t('ui.sis_pages_ProfilePage.date')} {req.requestDate}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full border ${
                        req.status === '\u062a\u0645 \u0627\u0644\u0627\u0639\u062a\u0645\u0627\u062f \u0648\u0627\u0644\u0637\u0628\u0627\u0639\u0629'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                          : 'bg-amber-50 text-amber-800 border-amber-300'
                      }`}
                    >
                      {req.status}
                    </span>

                    {req.status === '\u062a\u0645 \u0627\u0644\u0627\u0639\u062a\u0645\u0627\u062f \u0648\u0627\u0644\u0637\u0628\u0627\u0639\u0629' && (
                      <button
                        onClick={() =>
                          alert(
                            t('ui.sis_pages_ProfilePage.downloading_pdf', {
                              title: isAr ? req.titleAr : req.title,
                            })
                          )
                        }
                        className="flex items-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-bold transition-colors cursor-pointer"
                        title="Download Certificate"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{t('profile.downloadCert')}</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* New Request Modal */}
      {showNewRequestModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-300">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="font-black text-sm text-slate-900">{t('ui.sis_pages_ProfilePage.new_official_request_title')}</h3>
              <button
                onClick={() => setShowNewRequestModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateRequest} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">{t('ui.sis_pages_ProfilePage.document_type_label')}</label>
                <select
                  value={newReqType}
                  onChange={(e) => setNewReqType(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold focus:outline-none focus:border-blue-600"
                >
                  <option value={t('ui.sis_pages_ProfilePage.doc_opt_enrollment')}>{t('ui.sis_pages_ProfilePage.doc_opt_enrollment_label')}</option>
                  <option value={t('ui.sis_pages_ProfilePage.doc_opt_military')}>{t('ui.sis_pages_ProfilePage.doc_opt_military_label')}</option>
                  <option value={t('ui.sis_pages_ProfilePage.doc_opt_transcript_ar')}>{t('ui.sis_pages_ProfilePage.doc_opt_transcript_ar_label')}</option>
                  <option value={t('ui.sis_pages_ProfilePage.doc_opt_transcript_en')}>{t('ui.sis_pages_ProfilePage.doc_opt_transcript_en_label')}</option>
                  <option value={t('ui.sis_pages_ProfilePage.doc_opt_travel')}>{t('ui.sis_pages_ProfilePage.doc_opt_travel_label')}</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">{t('ui.sis_pages_ProfilePage.destination_label')}</label>
                <input
                  type="text"
                  required
                  value={newReqDest}
                  onChange={(e) => setNewReqDest(e.target.value)}
                  placeholder={t('ui.sis_pages_ProfilePage.destination_placeholder')}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-900 leading-relaxed">
                {t('ui.sis_pages_ProfilePage.review_sla_notice')}
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowNewRequestModal(false)}
                  className="px-4 py-2 font-medium text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                >
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 font-bold bg-blue-800 hover:bg-blue-900 text-white rounded-xl shadow-sm cursor-pointer"
                >
                  {t('ui.sis_pages_ProfilePage.submit_request')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

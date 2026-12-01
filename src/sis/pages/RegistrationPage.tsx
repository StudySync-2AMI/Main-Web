import React, { useState } from 'react';
import { availableSpringCourses, mockStudentProfile } from '../data/sisData';
import { Course } from '../types/course';
import { CourseCard } from '../components/registration/CourseCard';
import { RegistrationCart } from '../components/registration/RegistrationCart';
import { PaymentGatewayModal } from '../components/payment/PaymentGatewayModal';
import { useTranslation } from '../../shared/LanguageContext';
import {
  Search,
  Filter,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  BookOpen
} from 'lucide-react';

export const RegistrationPage: React.FC = () => {
  const { t } = useTranslation('sis');
  const [courses] = useState<Course[]>(availableSpringCourses);
  const [selectedCourses, setSelectedCourses] = useState<Course[]>([
    availableSpringCourses[0], // CS311
    availableSpringCourses[1], // CS312
    availableSpringCourses[2], // AI314
    availableSpringCourses[3], // SE315
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [registrationConfirmed, setRegistrationConfirmed] = useState(false);

  // Check schedule conflict between courses
  const checkTimeConflict = (c1: Course, c2: Course) => {
    if (c1.code === c2.code) return false;
    for (const slot1 of c1.schedule) {
      for (const slot2 of c2.schedule) {
        if (slot1.day === slot2.day) {
          // If times overlap
          if (slot1.startTime < slot2.endTime && slot1.endTime > slot2.startTime) {
            return true;
          }
        }
      }
    }
    return false;
  };

  const hasAnyConflict = () => {
    for (let i = 0; i < selectedCourses.length; i++) {
      for (let j = i + 1; j < selectedCourses.length; j++) {
        if (checkTimeConflict(selectedCourses[i], selectedCourses[j])) {
          return true;
        }
      }
    }
    return false;
  };

  const hasConflictWithSelected = (course: Course) => {
    return selectedCourses.some((sc) => checkTimeConflict(course, sc));
  };

  const handleToggleSelect = (course: Course) => {
    if (selectedCourses.some((c) => c.code === course.code)) {
      setSelectedCourses(selectedCourses.filter((c) => c.code !== course.code));
    } else {
      setSelectedCourses([...selectedCourses, course]);
    }
  };

  const handleRemoveCourse = (code: string) => {
    setSelectedCourses(selectedCourses.filter((c) => c.code !== code));
  };

  const filteredCourses = courses.filter((c) => {
    const matchCategory = selectedCategory === 'ALL' || c.category === selectedCategory;
    const matchSearch =
      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.doctor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const totalCredits = selectedCourses.reduce((sum, c) => sum + c.credits, 0);
  const totalAmount = totalCredits * 650 + 1250;

  return (
    <div className="flex-1 flex flex-col md:flex-row overflow-y-auto md:overflow-hidden bg-slate-50">
      {/* Main Course Catalog Column */}
      <div className="flex-1 flex flex-col md:h-full md:overflow-hidden border-b md:border-b-0 md:border-r border-slate-200">
        {/* Top Registration Controls */}
        <div className="p-4 sm:p-6 bg-white border-b border-slate-200 shrink-0">
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                Official Term Enrollment
              </span>
              <h2 className="text-xl font-bold text-slate-900 mt-1">
                Spring 2027 Course Registration
              </h2>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-500 block">Registration Period:</span>
              <span className="text-xs font-bold text-emerald-700">Open until Dec 10, 2026</span>
            </div>
          </div>

          {registrationConfirmed && (
            <div className="mt-3 p-3 bg-emerald-50 border border-emerald-300 rounded-xl flex items-center justify-between text-xs text-emerald-900">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span className="font-bold">
                  Registration Officially Confirmed! Your courses and seat numbers are finalized.
                </span>
              </div>
              <button
                onClick={() => window.print()}
                className="font-bold underline text-emerald-800 hover:text-emerald-950"
              >
                Print Schedule Card
              </button>
            </div>
          )}

          {/* Filter Bar */}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="text-xs font-semibold bg-slate-100 border border-slate-300 rounded-lg px-3 py-2 text-slate-700 focus:outline-none focus:border-blue-500"
            >
              <option value="ALL">{t('ui.sis_pages_RegistrationPage.all_course_types')}</option>
              <option value="Major Mandatory">{t('ui.sis_pages_RegistrationPage.type_major_mandatory')}</option>
              <option value="Major Elective">{t('ui.sis_pages_RegistrationPage.type_major_elective')}</option>
              <option value="Faculty Core">{t('ui.sis_pages_RegistrationPage.type_faculty_core')}</option>
              <option value="University Req">{t('ui.sis_pages_RegistrationPage.type_university_req')}</option>
            </select>

            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search course code, name, or doctor..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-100 text-slate-800 rounded-lg border border-slate-200 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Courses Cards Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {filteredCourses.map((course) => {
              const isSelected = selectedCourses.some((c) => c.code === course.code);
              const hasConflict = hasConflictWithSelected(course);

              return (
                <CourseCard
                  key={course.code}
                  course={course}
                  isSelected={isSelected}
                  hasTimeConflict={hasConflict}
                  onToggleSelect={handleToggleSelect}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Cart & Verification Sidebar Column */}
      <div className="w-full md:w-80 lg:w-96 bg-white p-4 sm:p-6 shrink-0 md:h-full md:overflow-y-auto border-t md:border-t-0 md:border-l border-slate-200">
        <RegistrationCart
          selectedCourses={selectedCourses}
          onRemoveCourse={handleRemoveCourse}
          onProceedToPayment={() => setShowPaymentModal(true)}
          hasConflicts={hasAnyConflict()}
        />
      </div>

      {/* Payment Gateway Modal */}
      {showPaymentModal && (
        <PaymentGatewayModal
          totalAmount={totalAmount}
          courseCount={selectedCourses.length}
          totalCredits={totalCredits}
          onClose={() => setShowPaymentModal(false)}
          onPaymentSuccess={() => {
            setRegistrationConfirmed(true);
          }}
        />
      )}
    </div>
  );
};


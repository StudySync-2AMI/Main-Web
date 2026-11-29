export interface StudentOfficialRecord {
  // Basic Aliases
  id: string;
  fullName: string;
  academicStanding: string;

  // Bureaucratic Identity
  academicId: string;           // رقم القيد الأكاديمي
  nationalId: string;           // الرقم القومي
  fullNameAr: string;           // الاسم باللغة العربية رباعي
  fullNameEn: string;           // الاسم باللغة الإنجليزية
  dateOfBirth: string;          // تاريخ الميلاد
  placeOfBirth: string;         // محل الميلاد
  governorate: string;          // المحافظة
  nationality: string;          // الجنسية
  religion: string;             // الديانة
  gender: 'ذكر' | 'أنثى';        // النوع
  address: string;              // العنوان المسجل ببطاقة الرقم القومي
  mobileNumber: string;         // رقم الهاتف الشخصي
  parentMobileNumber: string;   // رقم هاتف ولي الأمر
  bloodGroup: string;           // فصيلة الدم
  avatar: string;

  // High School & Admission
  highSchoolType: string;       // الشهادة الثانوية
  highSchoolYear: string;       // سنة الحصول عليها
  highSchoolSeatNumber: string; // رقم جلوس الثانوية العامة
  highSchoolScore: string;      // المجموع والنسبة المئوية
  admissionRoute: string;       // نوع القبول (مكتب التنسيق / تحويل)
  nominationCardNumber: string; // رقم بطاقة الترشيح

  // Military Records (Egyptian Univ Requirement)
  militaryTripleNumber?: string;// الرقم العسكري الثلاثي
  militaryStatus?: string;      // الموقف التجنيدي
  militaryEducationStatus: string; // موقف التربية العسكرية

  // Academic Affiliation
  university: string;           // اسم الجامعة
  universityAr: string;
  faculty: string;              // اسم الكلية
  facultyAr: string;
  department: string;           // القسم
  departmentAr: string;
  studySystem: string;          // نظام الدراسة (ساعات معتمدة)
  academicYear: string;         // العام الجامعي
  currentSemester: string;      // الفصل الدراسي الحالي
  level: number;                // المستوى الدراسي
  academicGroup: string;        // المجموعة والسكشن
  seatNumber: string;           // رقم الجلوس بالامتحانات

  // Academic Standing
  enrollmentStatus: 'مقيد ومنتظم' | 'موقوف قيده' | 'منذر أكاديمياً' | 'خريج';
  academicAdvisor: {
    name: string;
    nameAr: string;
    email: string;
    office: string;
  };
  cumulativeGpa: number;
  maxGpa: number;
  appreciation: string;         // التقدير التراكمي (ممتاز / جيد جداً)
  warningsCount: number;        // عدد الإنذارات
  totalEarnedHours: number;
  totalRequiredHours: number;
  maxAllowedHoursThisSemester: number;
  minRequiredHoursThisSemester: number;
  tuitionStatus: 'مسدد بالكامل' | 'غير مسدد' | 'مسدد جزئياً';
  idCardValidUntil: string;
}

export type StudentProfile = StudentOfficialRecord;

export interface StudentAffairsRequest {
  id: string;
  title: string;
  titleAr: string;
  destination: string;
  requestDate: string;
  status: 'تم الاعتماد والطباعة' | 'قيد المراجعة بشؤون الطلاب' | 'بانتظار توقيع العميد';
  fees: number;
  code: string;
}

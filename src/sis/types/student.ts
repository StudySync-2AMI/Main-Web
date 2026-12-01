export interface StudentOfficialRecord {
  // Basic Aliases
  id: string;
  fullName: string;
  academicStanding: string;

  // Bureaucratic Identity
  academicId: string;
  nationalId: string;
  fullNameAr: string;
  fullNameEn: string;
  dateOfBirth: string;
  placeOfBirth: string;
  governorate: string;
  nationality: string;
  religion: string;
  gender: string;
  address: string;
  mobileNumber: string;
  parentMobileNumber: string;
  bloodGroup: string;
  avatar: string;

  // High School & Admission
  highSchoolType: string;
  highSchoolYear: string;
  highSchoolSeatNumber: string;
  highSchoolScore: string;
  admissionRoute: string;
  nominationCardNumber: string;

  // Military Records (Egyptian Univ Requirement)
  militaryTripleNumber?: string;
  militaryStatus?: string;
  militaryEducationStatus: string;

  // Academic Affiliation
  university: string;
  universityAr: string;
  faculty: string;
  facultyAr: string;
  department: string;
  departmentAr: string;
  studySystem: string;
  academicYear: string;
  currentSemester: string;
  level: number;
  academicGroup: string;
  seatNumber: string;

  // Academic Standing
  enrollmentStatus: string;
  academicAdvisor: {
    name: string;
    nameAr: string;
    email: string;
    office: string;
  };
  cumulativeGpa: number;
  maxGpa: number;
  appreciation: string;
  warningsCount: number;
  totalEarnedHours: number;
  totalRequiredHours: number;
  maxAllowedHoursThisSemester: number;
  minRequiredHoursThisSemester: number;
  tuitionStatus: string;
  idCardValidUntil: string;
}

export type StudentProfile = StudentOfficialRecord;

export interface StudentAffairsRequest {
  id: string;
  title: string;
  titleAr: string;
  destination: string;
  requestDate: string;
  status: string;
  fees: number;
  code: string;
}

export type MaterialType = 'lecture' | 'lab' | 'summary' | 'past-exam' | 'assignment' | 'reference';

export interface CourseMaterial {
  id: string;
  courseCode: string;
  courseName: string;
  title: string;
  description?: string;
  type: MaterialType;
  uploadedBy: string;
  uploaderRole: 'doctor' | 'ta' | 'student';
  uploadDate: string;
  fileSize: string;
  fileType: 'pdf' | 'pptx' | 'zip' | 'py' | 'docx' | 'mp4';
  downloadCount: number;
  likes: number;
  isBookmarked?: boolean;
  semester: string;
  weekNumber?: number;
}

export interface CourseSubject {
  code: string;
  title: string;
  titleAr: string;
  department: string;
  doctor: string;
  materialsCount: number;
  semester: string;
  icon: string;
}


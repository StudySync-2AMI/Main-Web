export type AssignmentType = 'assignment' | 'lab' | 'essay' | 'project' | 'presentation';
export type SubmissionMode = 'file' | 'link' | 'text' | 'in_person';

export interface CourseTeam {
  id: string;
  courseCode: string;
  name: string;
  inviteCode: string;
  members: string[];
  isLocked: boolean;
}


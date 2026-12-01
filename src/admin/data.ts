import {
  AdminAnnouncementRow,
  AdminAssignmentRow,
  AdminGradeRow,
  AdminInquiryRow,
  AdminPaymentRow,
  AdminRoomRow,
  AdminTeamRow,
} from './types';

export const INITIAL_ROOMS: AdminRoomRow[] = [
  { id: 'rm-1', name: 'Auditorium 2', building: 'Building A', capacity: 180, type: 'Lecture Hall', status: 'available' },
  { id: 'rm-2', name: 'Lab 305', building: 'Building B', capacity: 40, type: 'Lab', status: 'available' },
  { id: 'rm-3', name: 'Room C-204', building: 'Building C', capacity: 25, type: 'Office', status: 'available' },
  { id: 'rm-4', name: 'Lab 102 (AI Cluster)', building: 'Building B', capacity: 35, type: 'Lab', status: 'maintenance' },
];

export const INITIAL_GRADES: AdminGradeRow[] = [
  { id: 'gr-1', studentName: 'Kareem Tarek', studentId: '20230142', courseCode: 'CS301', midterm: 18, yearWork: 19, finalExam: 54 },
  { id: 'gr-2', studentName: 'Omar Sherif', studentId: '20230188', courseCode: 'CS302', midterm: 17, yearWork: 18, finalExam: 50 },
  { id: 'gr-3', studentName: 'Nour El-Din', studentId: '20230076', courseCode: 'AI304', midterm: 19, yearWork: 20, finalExam: 56 },
];

export const INITIAL_PAYMENTS: AdminPaymentRow[] = [
  { id: 'pay-1', studentName: 'Kareem Tarek', title: 'Fall 2026 Tuition & Credit Hours', amount: '4,850 EGP', status: 'paid' },
  { id: 'pay-2', studentName: 'Omar Sherif', title: 'Fall 2026 Lab & Graduation Fee', amount: '1,200 EGP', status: 'pending' },
];

export const INITIAL_INQUIRIES: AdminInquiryRow[] = [
  { id: 'inq-1', studentName: 'Kareem Tarek', subject: 'Prerequisite Override for AI304', department: 'Academic Affairs', status: 'open' },
  { id: 'inq-2', studentName: 'Salma Hassan', subject: 'Fawry Payment Receipt Sync Delay', department: 'Finance & SIS', status: 'open' },
];

export const INITIAL_ASSIGNMENTS_ADMIN: AdminAssignmentRow[] = [
  { id: 'aa-1', courseCode: 'SE301', title: 'Sprint #2: Stakeholder Workflows & Architecture', dueDate: 'Yesterday, 11:59 PM', maxPoints: 15, teamRequired: true },
  { id: 'aa-2', courseCode: 'CS302', title: 'Team Project: Distributed Raft Key-Value Store', dueDate: 'Dec 14, 11:59 PM', maxPoints: 20, teamRequired: true },
  { id: 'aa-3', courseCode: 'HUM201', title: 'Case Brief #2: Informed Consent & Data Privacy', dueDate: 'Tomorrow, 11:59 PM', maxPoints: 10, teamRequired: false },
];

export const INITIAL_TEAMS_ADMIN: AdminTeamRow[] = [
  { id: 'at-1', courseCode: 'SE301', name: 'Team #4', members: ['Kareem Tarek', 'Omar Sherif', 'Salma Hassan'], isLocked: true },
  { id: 'at-2', courseCode: 'CS302', name: 'Raft Builders', members: ['Nourhan Adel', 'Youssef Samir'], isLocked: false },
];

export const INITIAL_ANNOUNCEMENTS: AdminAnnouncementRow[] = [
  { id: 'an-1', author: 'Prof. Dr. Ahmed Mansour', title: 'Summer Research Internship Applications Open', platform: 'Campus Notice' },
  { id: 'an-2', author: 'Cairo Tech Hub', title: 'Egypt HealthCare AI Hackathon — Registration', platform: 'LinkedIn' },
];


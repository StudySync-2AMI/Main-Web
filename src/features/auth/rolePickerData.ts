import React from 'react';
import {
  BookOpenCheck,
  FileText,
  FlaskConical,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { UserRole } from '../../shared/RoleContext';

export interface TestRoleItem {
  id: string;
  role: UserRole;
  studentPortal?: 'campus' | 'sis';
  initials: string;
  name: string;
  nameAr: string;
  roleTag: string;
  roleTagAr: string;
  portal: string;
  portalAr: string;
  icon: React.ComponentType<{ className?: string }>;
  avatarClass: string;
  pillClass: string;
}

export const TEST_ROLES: TestRoleItem[] = [
  {
    id: 'test-student-campus',
    role: 'student',
    studentPortal: 'campus',
    initials: 'KT',
    name: 'Kareem Tarek',
    nameAr: 'كريم طارق',
    roleTag: 'Student',
    roleTagAr: 'طالب',
    portal: 'Campus Hub • Chats, AI Co-Pilot & Labs',
    portalAr: 'المجتمع • المحادثات والمساعد الذكي',
    icon: MessageSquare,
    avatarClass: 'bg-blue-600 text-white',
    pillClass: 'bg-blue-50 text-blue-700 border-blue-200/80',
  },
  {
    id: 'test-student-sis',
    role: 'student',
    studentPortal: 'sis',
    initials: 'KT',
    name: 'Kareem Tarek',
    nameAr: 'كريم طارق',
    roleTag: 'Student',
    roleTagAr: 'طالب',
    portal: 'SIS Portal • Registration, Fawry & Grades',
    portalAr: 'ابن الهيثم • التسجيل، فوري والدرجات',
    icon: FileText,
    avatarClass: 'bg-cyan-600 text-white',
    pillClass: 'bg-cyan-50 text-cyan-700 border-cyan-200/80',
  },
  {
    id: 'test-prof',
    role: 'professor',
    initials: 'AM',
    name: 'Prof. Ahmed Mansour',
    nameAr: 'أ.د. أحمد منصور',
    roleTag: 'Professor',
    roleTagAr: 'دكتور',
    portal: 'Faculty Gate • Grading, Risk & Advising',
    portalAr: 'بوابة الأساتذة • الدرجات والإرشاد',
    icon: BookOpenCheck,
    avatarClass: 'bg-violet-600 text-white',
    pillClass: 'bg-violet-50 text-violet-700 border-violet-200/80',
  },
  {
    id: 'test-ta',
    role: 'ta',
    initials: 'SN',
    name: 'Eng. Sarah Nabil',
    nameAr: 'م. سارة نبيل',
    roleTag: 'TA',
    roleTagAr: 'معيد',
    portal: 'Faculty Gate • Labs, Attendance & Q&A',
    portalAr: 'الهيئة المعاونة • المعامل والمنتدى',
    icon: FlaskConical,
    avatarClass: 'bg-teal-600 text-white',
    pillClass: 'bg-teal-50 text-teal-700 border-teal-200/80',
  },
  {
    id: 'test-it-admin',
    role: 'it_admin',
    initials: 'IT',
    name: 'Eng. Karim Fathy',
    nameAr: 'م. كريم فتحي',
    roleTag: 'IT Admin',
    roleTagAr: 'مسؤول IT',
    portal: 'IT Control Center • Users, Courses & Overrides',
    portalAr: 'لوحة تحكم IT • المستخدمون والمقررات والنظام',
    icon: ShieldCheck,
    avatarClass: 'bg-slate-900 text-white',
    pillClass: 'bg-slate-100 text-slate-800 border-slate-300',
  },
];


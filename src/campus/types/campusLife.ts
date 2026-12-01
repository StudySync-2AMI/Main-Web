import { User, CustomMessagePayload } from './chat';

export interface DirectMessage {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
  isRead: boolean;
  custom?: CustomMessagePayload;
}

export interface ProjectListing {
  id: string;
  courseCode: string; // e.g. 'CS301', 'CS302', 'GRAD', 'OTHER'
  courseName?: string;
  courseNameAr?: string;
  title: string;
  titleAr: string;
  creator: User;
  description: string;
  descriptionAr: string;
  skills?: string[];
  currentTeamSize: number;
  maxTeamSize: number;
  status: 'Open' | 'Filled';
  postedAt: string;
}

export interface LostAndFoundItem {
  id: string;
  title: string;
  titleAr: string;
  type: 'lost' | 'found';
  location: string;
  date: string;
  description: string;
  contactUser: User;
  status: 'active' | 'resolved';
  image?: string;
}

export interface TimetableBlock {
  id: string;
  day: 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday';
  startTime: string; // e.g. "09:00"
  endTime: string;   // e.g. "11:00"
  courseCode: string;
  courseName: string;
  hall: string;
  instructor: string;
  type: 'lecture' | 'lab' | 'section';
  color: string;
}

export interface CourseReview {
  id: string;
  courseCode: string;
  courseName: string;
  author: User;
  seniorYear: string;
  rating: number; // 1 to 5
  difficulty: 'Easy' | 'Moderate' | 'Challenging' | 'Hardcore';
  adviceText: string;
  examTips: string;
  upvotes: number;
  postedDate: string;
}

export interface ForumQuestion {
  id: string;
  title: string;
  content: string;
  author: User;
  courseCode: string;
  tags: string[];
  upvotes: number;
  answersCount: number;
  isResolved: boolean;
  createdAt: string;
  bestAnswer?: {
    author: User;
    content: string;
    isVerifiedByTA: boolean;
    upvotes: number;
  };
}

export interface AiTutorMessage {
  id: string;
  sender: 'student' | 'ai_tutor';
  text: string;
  timestamp: string;
  codeSnippet?: string;
  suggestedTopics?: string[];
}


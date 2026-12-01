export type UserRole = 'student' | 'ta' | 'doctor' | 'admin';

export interface UserBadge {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
}

export interface User {
  id: string;
  name: string;
  nameAr?: string;
  avatar: string;
  coverImage?: string;
  role: UserRole;
  status: 'online' | 'offline' | 'busy';
  statusMessage?: string;
  email: string;
  faculty: string;
  department?: string;
  level?: number;
  bio?: string;
  skills?: string[];
  interests?: string[];
  github?: string;
  linkedin?: string;
  leetcode?: string;
  badges?: UserBadge[];
  joinedDate?: string;
  officeHours?: string; // For doctors & TAs
  officeLocation?: string;
  studyGroupsCount?: number;
  materialsSharedCount?: number;
}

export type ChannelCategory = 'announcements' | 'faculty' | 'courses' | 'cohort' | 'study-squads' | 'teams' | 'direct-messages';
export type ChannelType = 'broadcast' | 'course' | 'squad' | 'team' | 'social' | 'dm';

export interface Channel {
  id: string;
  name: string;
  nameAr?: string;
  category: ChannelCategory;
  type?: ChannelType;
  description: string;
  courseCode?: string;
  unreadCount?: number;
  memberCount: number;
  isPrivate?: boolean;
  isReadOnlyForStudents?: boolean;
  threadsEnabled?: boolean;
  threadsLocked?: boolean;
  instructor?: User;
  ta?: User;
  members?: string[];
  isDirectMessage?: boolean;
  recipientUser?: User;
}

export interface Attachment {
  id: string;
  name: string;
  size: string;
  type: 'pdf' | 'zip' | 'code' | 'image' | 'doc';
  url: string;
}

export interface PollOption {
  id: string;
  text: string;
  votes: string[]; // user IDs
}

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  closed?: boolean;
}

export interface ThreadReply {
  id: string;
  sender: User;
  content: string;
  timestamp: string;
  reactions?: { emoji: string; count: number; users: string[] }[];
}

export type CustomMessagePayload =
  | {
      type: 'team_invite';
      courseCode: string;
      teamName: string;
      inviteCode: string;
      currentSize: number;
      maxSize: number;
      status: 'pending' | 'accepted' | 'declined' | 'cancelled';
    }
  | {
      type: 'team_join_request';
      courseCode: string;
      postTitle: string;
      requesterName: string;
      status: 'pending' | 'accepted' | 'declined' | 'cancelled';
    }
  | {
      type: 'assignment_ref';
      courseCode: string;
      title: string;
      dueDate: string;
      statusLabel: string;
      submittedBy?: string;
    }
  | {
      type: 'session_rsvp';
      title: string;
      dateTime: string;
      location: string;
      goingNames: string[];
      myRsvp?: 'going' | 'cant';
    }
  | {
      type: 'binding_vote';
      question: string;
      deadline: string;
      requiredVoters: { id: string; name: string }[];
      options: { id: string; text: string; voterIds: string[] }[];
      isClosed?: boolean;
    }
  | {
      type: 'office_hours_booked';
      staffName: string;
      courseCode?: string;
      dayTime: string;
      location: string;
      topic: string;
      status: 'confirmed' | 'cancelled';
    }
  | {
      type: 'system_event';
      text: string;
      textAr?: string;
    };

export interface Message {
  id: string;
  channelId: string;
  sender: User;
  content: string;
  timestamp: string;
  pinned?: boolean;
  attachments?: Attachment[];
  reactions?: { emoji: string; count: number; users: string[] }[];
  poll?: Poll;
  custom?: CustomMessagePayload;
  threadCount?: number;
  threadReplies?: ThreadReply[];
  threadLocked?: boolean;
  isEdited?: boolean;
}

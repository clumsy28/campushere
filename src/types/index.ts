export type Locale = "tr" | "en";

export type ThemeMode = "light" | "dark" | "system";

export interface LocalizedText {
  tr: string;
  en: string;
}

export interface StudentProfile {
  id: string;
  studentNumber: string;
  nationalId: string;
  firstName: string;
  lastName: string;
  department: LocalizedText;
  faculty: LocalizedText;
  email: string;
  schoolName: LocalizedText;
  campus: LocalizedText;
  year: number;
}

export interface NavItem {
  key: string;
  path: string;
  labelKey: string;
}

export interface AttendanceRecord {
  id: string;
  courseCode: string;
  courseName: LocalizedText;
  instructor: string;
  date: string;
  status: "present" | "late" | "failed";
  method: "qr" | "code";
  codeUsed?: string;
}

export interface CardBalance {
  cardNumber: string;
  amount: number;
  updatedAt: string;
}

export interface CardTransaction {
  id: string;
  title: LocalizedText;
  location: LocalizedText;
  amount: number;
  date: string;
  type: "topup" | "transport" | "cafeteria" | "printing";
}

export interface Club {
  id: string;
  name: LocalizedText;
  category: LocalizedText;
  description: LocalizedText;
  memberCount: number;
  isFollowing: boolean;
}

export interface ClubPost {
  id: string;
  clubId: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  date: string;
  pinned?: boolean;
}

export interface ClubMessage {
  id: string;
  clubId: string;
  author: string;
  text: LocalizedText;
  timestamp: string;
}

export interface CourseMaterial {
  id: string;
  title: LocalizedText;
  type: "pdf" | "slide" | "recording" | "link";
  available: boolean;
}

export interface LiveSession {
  id: string;
  title: LocalizedText;
  startAt: string;
  state: "live" | "recorded";
  linkLabel: LocalizedText;
}

export interface CourseWeek {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  materials: CourseMaterial[];
  liveSession?: LiveSession;
}

export interface Course {
  id: string;
  code: string;
  title: LocalizedText;
  instructor: string;
  schedule: LocalizedText;
  credits: number;
  announcements: LocalizedText[];
  weeks: CourseWeek[];
}

export interface GradeRecord {
  id: string;
  courseCode: string;
  courseTitle: LocalizedText;
  midterm: number;
  final: number;
  average: number;
  letter: string;
}

export interface TranscriptEntry {
  id: string;
  term: LocalizedText;
  courseCode: string;
  courseTitle: LocalizedText;
  credits: number;
  letter: string;
}

export interface AbsenceRecord {
  id: string;
  courseCode: string;
  courseTitle: LocalizedText;
  absentHours: number;
  limitHours: number;
}

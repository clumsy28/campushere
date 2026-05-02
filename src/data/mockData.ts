import type {
  AbsenceRecord,
  AttendanceRecord,
  CardBalance,
  CardTransaction,
  Club,
  ClubMessage,
  ClubPost,
  Course,
  GradeRecord,
  StudentProfile,
  TranscriptEntry,
} from "../types";

export const demoStudent: StudentProfile = {
  id: "student-1",
  studentNumber: "20240001",
  nationalId: "12345678901",
  firstName: "Deniz",
  lastName: "Yilmaz",
  department: {
    tr: "Yazilim Muhendisligi",
    en: "Software Engineering",
  },
  faculty: {
    tr: "Muhendislik Fakultesi",
    en: "Faculty of Engineering",
  },
  email: "deniz.yilmaz@campus.edu",
  schoolName: {
    tr: "KampuSphere Universitesi",
    en: "Campusphere University",
  },
  campus: {
    tr: "Merkez Kampus",
    en: "Main Campus",
  },
  year: 2,
};

export const attendanceCodeRegistry = [
  {
    code: "SE201-A1",
    qrPayload: "qr-se201-week07",
    courseCode: "SE201",
  },
  {
    code: "HUM110-B2",
    qrPayload: "qr-hum110-week05",
    courseCode: "HUM110",
  },
  {
    code: "MATH202-C3",
    qrPayload: "qr-math202-week04",
    courseCode: "MATH202",
  },
];

export const initialAttendanceRecords: AttendanceRecord[] = [
  {
    id: "att-1",
    courseCode: "SE201",
    courseName: { tr: "Veri Yapilari", en: "Data Structures" },
    instructor: "Dr. Aylin Kara",
    date: "2026-04-29T09:00:00.000Z",
    status: "present",
    method: "qr",
    codeUsed: "qr-se201-week06",
  },
  {
    id: "att-2",
    courseCode: "MATH202",
    courseName: { tr: "Ayrik Matematik", en: "Discrete Mathematics" },
    instructor: "Prof. Eren Cetin",
    date: "2026-04-28T12:30:00.000Z",
    status: "late",
    method: "code",
    codeUsed: "MATH202-C2",
  },
  {
    id: "att-3",
    courseCode: "HUM110",
    courseName: { tr: "Akademik Yazim", en: "Academic Writing" },
    instructor: "Dr. Selin Aksoy",
    date: "2026-04-24T14:00:00.000Z",
    status: "present",
    method: "code",
    codeUsed: "HUM110-B1",
  },
];

export const initialCardBalance: CardBalance = {
  cardNumber: "6081 23** **** 48",
  amount: 186.75,
  updatedAt: "2026-05-02T08:10:00.000Z",
};

export const initialCardTransactions: CardTransaction[] = [
  {
    id: "txn-1",
    title: { tr: "Ring Seferi", en: "Shuttle Ride" },
    location: { tr: "Kampus Ic Hat", en: "Campus Inner Line" },
    amount: -18,
    date: "2026-05-02T07:55:00.000Z",
    type: "transport",
  },
  {
    id: "txn-2",
    title: { tr: "Kafeterya", en: "Cafeteria" },
    location: { tr: "Merkez Yemekhane", en: "Main Cafeteria" },
    amount: -42.5,
    date: "2026-05-01T11:42:00.000Z",
    type: "cafeteria",
  },
  {
    id: "txn-3",
    title: { tr: "Kart Yukleme", en: "Card Top-up" },
    location: { tr: "Mobil Odeme", en: "Mobile Payment" },
    amount: 250,
    date: "2026-04-30T18:30:00.000Z",
    type: "topup",
  },
  {
    id: "txn-4",
    title: { tr: "Baski Merkezi", en: "Print Center" },
    location: { tr: "Kutuphane Zemin Kat", en: "Library Ground Floor" },
    amount: -9,
    date: "2026-04-29T15:10:00.000Z",
    type: "printing",
  },
];

export const initialClubs: Club[] = [
  {
    id: "club-1",
    name: { tr: "Yapay Zeka Kulubu", en: "AI Society" },
    category: { tr: "Teknoloji", en: "Technology" },
    description: {
      tr: "Atolye, panel ve mini proje takvimleri paylasan teknik kulup.",
      en: "Technical club sharing workshops, panels, and mini project schedules.",
    },
    memberCount: 324,
    isFollowing: true,
  },
  {
    id: "club-2",
    name: { tr: "Tasarim Toplulugu", en: "Design Collective" },
    category: { tr: "Sanat", en: "Arts" },
    description: {
      tr: "Afis, arayuz ve gorsel anlatim odakli etkinlikler duzenler.",
      en: "Hosts events focused on posters, interfaces, and visual storytelling.",
    },
    memberCount: 189,
    isFollowing: false,
  },
  {
    id: "club-3",
    name: { tr: "Girisimcilik Platformu", en: "Startup Forum" },
    category: { tr: "Kariyer", en: "Career" },
    description: {
      tr: "Ekip bulusmalari, fikir sunumlari ve mezun sohbetleri.",
      en: "Team meetups, idea pitches, and alumni talks.",
    },
    memberCount: 241,
    isFollowing: true,
  },
];

export const initialClubPosts: ClubPost[] = [
  {
    id: "post-1",
    clubId: "club-1",
    title: {
      tr: "Haftalik model egitimi oturumu acildi",
      en: "Weekly model training session is open",
    },
    excerpt: {
      tr: "Cumartesi gunu laboratuvarda uygulamali bir oturum yapacagiz.",
      en: "We are hosting a hands-on lab session on Saturday.",
    },
    date: "2026-05-02T09:00:00.000Z",
    pinned: true,
  },
  {
    id: "post-2",
    clubId: "club-3",
    title: {
      tr: "Mezunla urun yonetimi sohbeti",
      en: "Product management talk with an alum",
    },
    excerpt: {
      tr: "Persembe aksami acik oturum ve soru-cevap olacak.",
      en: "There will be an open session and Q&A on Thursday evening.",
    },
    date: "2026-05-01T17:20:00.000Z",
  },
  {
    id: "post-3",
    clubId: "club-2",
    title: {
      tr: "Yeni afis serisi icin gonullu cagrisi",
      en: "Volunteer call for the new poster series",
    },
    excerpt: {
      tr: "Festival haftasi gorselleri icin ekip ariyoruz.",
      en: "We are looking for a team for festival week visuals.",
    },
    date: "2026-04-30T13:45:00.000Z",
  },
];

export const initialClubMessages: ClubMessage[] = [
  {
    id: "msg-1",
    clubId: "club-1",
    author: "Zeynep",
    text: {
      tr: "Yarin meetup icin dataset paylasilacak mi?",
      en: "Will the dataset be shared for tomorrow's meetup?",
    },
    timestamp: "2026-05-02T08:15:00.000Z",
  },
  {
    id: "msg-2",
    clubId: "club-1",
    author: "Mert",
    text: {
      tr: "Evet, duyuru altina link eklenecek.",
      en: "Yes, the link will be added under the announcement.",
    },
    timestamp: "2026-05-02T08:18:00.000Z",
  },
  {
    id: "msg-3",
    clubId: "club-3",
    author: "Elif",
    text: {
      tr: "Pitch deck atolyeleri icin takvim hazirlaniyor.",
      en: "A schedule is being prepared for the pitch deck workshops.",
    },
    timestamp: "2026-05-01T19:10:00.000Z",
  },
];

export const initialCourses: Course[] = [
  {
    id: "course-1",
    code: "SE201",
    title: { tr: "Veri Yapilari", en: "Data Structures" },
    instructor: "Dr. Aylin Kara",
    schedule: { tr: "Pzt 09:00 - 10:50", en: "Mon 09:00 - 10:50" },
    credits: 4,
    announcements: [
      {
        tr: "Hafta 7 laboratuvar notlari yuklendi.",
        en: "Week 7 lab notes have been uploaded.",
      },
      {
        tr: "Kisa quiz bu hafta dersin ilk 15 dakikasinda.",
        en: "A short quiz will be held in the first 15 minutes this week.",
      },
    ],
    weeks: [
      {
        id: "week-1",
        title: { tr: "Hafta 7", en: "Week 7" },
        summary: {
          tr: "Agac yapilari ve arama islemleri.",
          en: "Tree structures and search operations.",
        },
        materials: [
          {
            id: "mat-1",
            title: { tr: "Ders Slayti", en: "Lecture Slides" },
            type: "slide",
            available: true,
          },
          {
            id: "mat-2",
            title: { tr: "Laboratuvar PDF", en: "Lab PDF" },
            type: "pdf",
            available: true,
          },
        ],
        liveSession: {
          id: "live-1",
          title: { tr: "Canli tekrar oturumu", en: "Live recap session" },
          startAt: "2026-05-03T18:00:00.000Z",
          state: "live",
          linkLabel: { tr: "Canli baglanti", en: "Live link" },
        },
      },
      {
        id: "week-2",
        title: { tr: "Hafta 6", en: "Week 6" },
        summary: {
          tr: "Hash tablolari ve carpisma cozumleri.",
          en: "Hash tables and collision handling.",
        },
        materials: [
          {
            id: "mat-3",
            title: { tr: "Kayit videosu", en: "Session recording" },
            type: "recording",
            available: true,
          },
        ],
      },
    ],
  },
  {
    id: "course-2",
    code: "MATH202",
    title: { tr: "Ayrik Matematik", en: "Discrete Mathematics" },
    instructor: "Prof. Eren Cetin",
    schedule: { tr: "Sal 12:30 - 14:20", en: "Tue 12:30 - 14:20" },
    credits: 3,
    announcements: [
      {
        tr: "Odev 3 icin teslim tarihi uzatildi.",
        en: "Deadline for assignment 3 has been extended.",
      },
    ],
    weeks: [
      {
        id: "week-3",
        title: { tr: "Hafta 5", en: "Week 5" },
        summary: {
          tr: "Graf teorisine giris.",
          en: "Introduction to graph theory.",
        },
        materials: [
          {
            id: "mat-4",
            title: { tr: "Haftalik notlar", en: "Weekly notes" },
            type: "pdf",
            available: true,
          },
        ],
      },
    ],
  },
  {
    id: "course-3",
    code: "HUM110",
    title: { tr: "Akademik Yazim", en: "Academic Writing" },
    instructor: "Dr. Selin Aksoy",
    schedule: { tr: "Per 14:00 - 15:50", en: "Thu 14:00 - 15:50" },
    credits: 2,
    announcements: [
      {
        tr: "Taslak raporlar sisteme yuklendi.",
        en: "Draft reports have been uploaded to the system.",
      },
    ],
    weeks: [
      {
        id: "week-4",
        title: { tr: "Hafta 4", en: "Week 4" },
        summary: {
          tr: "Kaynak kullanimi ve atif duzeni.",
          en: "Source usage and citation style.",
        },
        materials: [
          {
            id: "mat-5",
            title: { tr: "Atif rehberi", en: "Citation guide" },
            type: "pdf",
            available: true,
          },
          {
            id: "mat-6",
            title: { tr: "Sinif kaydi", en: "Class recording" },
            type: "recording",
            available: true,
          },
        ],
      },
    ],
  },
];

export const gradeRecords: GradeRecord[] = [
  {
    id: "grade-1",
    courseCode: "SE201",
    courseTitle: { tr: "Veri Yapilari", en: "Data Structures" },
    midterm: 78,
    final: 86,
    average: 83,
    letter: "BA",
  },
  {
    id: "grade-2",
    courseCode: "MATH202",
    courseTitle: { tr: "Ayrik Matematik", en: "Discrete Mathematics" },
    midterm: 71,
    final: 75,
    average: 73,
    letter: "BB",
  },
  {
    id: "grade-3",
    courseCode: "HUM110",
    courseTitle: { tr: "Akademik Yazim", en: "Academic Writing" },
    midterm: 88,
    final: 90,
    average: 89,
    letter: "AA",
  },
];

export const transcriptEntries: TranscriptEntry[] = [
  {
    id: "trn-1",
    term: { tr: "2025 Guz", en: "2025 Fall" },
    courseCode: "SE101",
    courseTitle: { tr: "Programlamaya Giris", en: "Introduction to Programming" },
    credits: 4,
    letter: "AA",
  },
  {
    id: "trn-2",
    term: { tr: "2025 Guz", en: "2025 Fall" },
    courseCode: "MATH101",
    courseTitle: { tr: "Lineer Cebir", en: "Linear Algebra" },
    credits: 3,
    letter: "BA",
  },
  {
    id: "trn-3",
    term: { tr: "2026 Bahar", en: "2026 Spring" },
    courseCode: "SE201",
    courseTitle: { tr: "Veri Yapilari", en: "Data Structures" },
    credits: 4,
    letter: "BA",
  },
];

export const absenceRecords: AbsenceRecord[] = [
  {
    id: "abs-1",
    courseCode: "SE201",
    courseTitle: { tr: "Veri Yapilari", en: "Data Structures" },
    absentHours: 3,
    limitHours: 12,
  },
  {
    id: "abs-2",
    courseCode: "MATH202",
    courseTitle: { tr: "Ayrik Matematik", en: "Discrete Mathematics" },
    absentHours: 2,
    limitHours: 10,
  },
  {
    id: "abs-3",
    courseCode: "HUM110",
    courseTitle: { tr: "Akademik Yazim", en: "Academic Writing" },
    absentHours: 1,
    limitHours: 8,
  },
];

export const registrationSummary = {
  gpa: 3.42,
  earnedCredits: 41,
  selectedCredits: 18,
  termStatus: {
    tr: "Kayit tamamlandi",
    en: "Registration completed",
  },
};

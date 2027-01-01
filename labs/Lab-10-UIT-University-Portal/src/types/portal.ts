export interface StudentProfile {
  name: string;
  rollNo: string;
  regNo: string;
  department: string;
  degree: string;
  stream: string;
  batch: string;
  currentSemester: number;
  totalSemesters: number;
  cgpa: number;
  sgpa: number;
  creditsEarned: number;
  totalCredits: number;
  overallAttendance: number;
  academicStanding: string;
  avatarUrl: string;
  email: string;
  phone: string;
  advisor: string;
  rfidToken: string;
  securityClearance: string;
  bloodGroup: string;
}

export interface CourseModule {
  id: string;
  code: string;
  title: string;
  instructor: string;
  instructorTitle: string;
  credits: number;
  category: 'Core' | 'Elective' | 'Lab' | 'General';
  attendancePct: number;
  attendedLectures: number;
  totalLectures: number;
  midtermScore?: number;
  currentGradeLetter: string;
  currentGradePct: number;
  venue: string;
  scheduleDay: string;
  scheduleTime: string;
  syllabus: {
    week: number;
    topic: string;
    completed: boolean;
    hasRecording: boolean;
  }[];
  assignments: {
    id: string;
    title: string;
    dueDate: string;
    weightPct: number;
    status: 'Pending' | 'Submitted' | 'Graded';
    score?: string;
  }[];
}

export interface AttendanceRecord {
  id: string;
  courseCode: string;
  courseTitle: string;
  date: string;
  time: string;
  type: 'Theory' | 'Lab' | 'Seminar';
  status: 'Present' | 'Absent' | 'Excused';
  biometricConfidence: number; // e.g. 99.8%
  terminal: string; // e.g. Gate 3 - Cyber-Physical Lab
  lectureTopic: string;
}

export interface SemesterTranscript {
  semester: number;
  term: string;
  year: number;
  sgpa: number;
  cgpa: number;
  credits: number;
  courses: {
    code: string;
    title: string;
    credits: number;
    grade: string;
    points: number;
    percentage: number;
  }[];
}

export interface TimetableSlot {
  id: string;
  courseCode: string;
  courseTitle: string;
  instructor: string;
  room: string;
  building: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
  startTime: string;
  endTime: string;
  type: 'Theory' | 'Lab' | 'Tutorial';
  isLiveNow?: boolean;
}

export interface FeeChallan {
  challanNo: string;
  semester: string;
  issueDate: string;
  dueDate: string;
  totalAmount: number;
  paidAmount: number;
  status: 'Paid' | 'Unpaid' | 'Pending Verification';
  paidDate?: string;
  paymentMethod?: string;
  breakdown: {
    title: string;
    amount: number;
  }[];
}

export interface AcademicRequest {
  id: string;
  type: string;
  submittedDate: string;
  status: 'In Review' | 'Approved' | 'Completed' | 'Rejected';
  processingTime: string;
  purpose: string;
  deliveryMethod: 'Digital Cryptographic Download' | 'Holo-Kiosk Terminal Pickup';
  trackingHash: string;
}

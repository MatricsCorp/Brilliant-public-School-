import type { AttendanceStatus, FeeRecord } from '../utils/schoolLogic';

export interface NoticeItem {
  id: string;
  title: string;
  category: 'Admissions' | 'Academics' | 'Events' | 'Transport' | 'General';
  date: string;
  summary: string;
  isDemoContent: boolean;
  pinned?: boolean;
}

export interface NewsEventItem {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  verifiedSource?: string;
  imageId?: string;
  videoUrl?: string;
  isDemoContent: boolean;
}

export interface DemoStudent {
  id: string;
  rollNo: string;
  name: string;
  className: string;
  section: string;
  guardianName: string;
  village: string;
  busRoute: string;
  attendanceToday: AttendanceStatus;
}

export interface DemoFaculty {
  id: string;
  name: string;
  designation: string;
  subjects: string;
  classes: string;
  status: 'Active (Demo)' | 'Placeholder';
}

export interface AdmissionEnquiryRecord {
  id: string;
  studentName: string;
  parentName: string;
  phone: string;
  applyingClass: string;
  villageOrLocality: string;
  message: string;
  submittedAt: string;
  status: 'New Enquiry' | 'Contacted' | 'Campus Visit Scheduled';
}

export interface AcademicCalendarEvent {
  id: string;
  dateLabel: string;
  title: string;
  type: 'Celebration' | 'Academic' | 'Assessment' | 'Holiday';
  note: string;
}

export interface TimetableSlot {
  period: string;
  time: string;
  monTue: string;
  wedThu: string;
  friSat: string;
}

export interface StudentProgressRecord {
  id: string;
  studentName: string;
  className: string;
  term: string;
  english: number;
  mathematics: number;
  scienceEvs: number;
  hindi: number;
  socialStudies: number;
  remarks: string;
}

export interface ParentMessage {
  id: string;
  from: string;
  to: string;
  subject: string;
  body: string;
  sentAt: string;
  channel: 'Parent Desk' | 'Faculty Notice' | 'Transport Desk';
}

export const INITIAL_NOTICES: NoticeItem[] = [
  {
    id: 'n-adm-2026',
    title: 'Admissions Enquiry Desk Open for Nursery & Primary Classes (Sample Notice)',
    category: 'Admissions',
    date: '15 Dec 2026',
    summary:
      'Demonstration notice: Parents across Bhathagaon, Kosir, and Sarangarh-Bilaigarh may submit an enquiry online or contact the school office at +91 88899 94349. Confirm exact session dates with school management.',
    isDemoContent: true,
    pinned: true,
  },
  {
    id: 'n-rep-2026',
    title: 'Republic Day Parade & Cultural Assembly Highlights',
    category: 'Events',
    date: '26 Jan 2026',
    summary:
      'Students and faculty presented the Republic Day tableau float and assembly programme in Bhathagaon, Kosir, documented on the official @brilliantpublicschoolkosir channel.',
    isDemoContent: false,
  },
  {
    id: 'n-bus-2026',
    title: 'School Bus Route Registration for Nearby Villages (Sample Notice)',
    category: 'Transport',
    date: '10 Dec 2026',
    summary:
      'Demonstration notice: Guardians seeking Force Motors bus pickup for the upcoming term are requested to register village stop preferences at the transport desk. Route chart awaiting management confirmation.',
    isDemoContent: true,
  },
  {
    id: 'n-ptm-2026',
    title: 'Parent-Teacher Progress Review Schedule (Sample Notice)',
    category: 'Academics',
    date: '05 Dec 2026',
    summary:
      'Demonstration notice: Class-wise parent consultation slots are structured for Saturday morning hours. Exact dates to be published upon Principal approval.',
    isDemoContent: true,
  },
];

export const NEWS_AND_EVENTS: NewsEventItem[] = [
  {
    id: 'ev-rep-2026',
    title: 'Republic Day 2026 Tableau & Patriotic Procession',
    date: '26 January 2026',
    category: 'National Celebration',
    summary:
      'Students of Brilliant Public School, Bhathagaon (Kosir) participated in a decorated tricolor tableau procession and cultural tribute celebrating Republic Day.',
    verifiedSource: 'Official YouTube Channel (@brilliantpublicschoolkosir)',
    imageId: 'bps-republic-day-2026',
    videoUrl: 'https://www.youtube.com/watch?v=bXhFjJgVCGY',
    isDemoContent: false,
  },
  {
    id: 'ev-annual-stage',
    title: 'Annual Function & Cultural Evening',
    date: 'Annual Showcase',
    category: 'Annual Day',
    summary:
      'Families, students, and local dignitaries gathered on campus for stage performances, student awards, and the Director’s annual address to the Kosir community.',
    verifiedSource: 'Official YouTube Channel (@brilliantpublicschoolkosir)',
    imageId: 'bps-annual-function-stage',
    videoUrl: 'https://www.youtube.com/watch?v=eNKnrfVVpjk',
    isDemoContent: false,
  },
  {
    id: 'ev-director-speech',
    title: 'Director’s Annual Address to Parents & Students',
    date: 'Annual Showcase',
    category: 'Leadership',
    summary:
      'An inspiring address from the Director emphasizing discipline, daily practice over mere precept, and strong community partnership across Bhathagaon and Kosir.',
    verifiedSource: 'Official YouTube Channel (@brilliantpublicschoolkosir)',
    imageId: 'bps-director-address',
    videoUrl: 'https://www.youtube.com/shorts/bR4D1YFOxRY',
    isDemoContent: false,
  },
  {
    id: 'ev-bus-fleet',
    title: 'Addition of Dedicated Force Motors School Bus',
    date: 'Campus Fleet Expansion',
    category: 'Transport Milestone',
    summary:
      'Brilliant Public School expanded student transport capacity with a new yellow Force Motors school bus serving families across the Kosir–Sarangarh belt.',
    verifiedSource: 'Official YouTube Channel (@brilliantpublicschoolkosir)',
    imageId: 'bps-school-bus-fleet',
    videoUrl: 'https://www.youtube.com/shorts/l67-X86JYKI',
    isDemoContent: false,
  },
];

export const DEMO_STUDENTS: DemoStudent[] = [
  {
    id: 'stu-01',
    rollNo: 'BPS-101',
    name: 'Aaradhya Patel (Demo)',
    className: 'Class V',
    section: 'A',
    guardianName: 'Shri Mahesh Patel',
    village: 'Bhathagaon',
    busRoute: 'Route 1 · Kosir – Bhathagaon',
    attendanceToday: 'present',
  },
  {
    id: 'stu-02',
    rollNo: 'BPS-102',
    name: 'Devansh Sahu (Demo)',
    className: 'Class V',
    section: 'A',
    guardianName: 'Shri Rajendra Sahu',
    village: 'Kosir',
    busRoute: 'Self / Local',
    attendanceToday: 'present',
  },
  {
    id: 'stu-03',
    rollNo: 'BPS-103',
    name: 'Prachi Chauhan (Demo)',
    className: 'Class IV',
    section: 'A',
    guardianName: 'Smt. Sunita Chauhan',
    village: 'Dansara',
    busRoute: 'Route 2 · Dansara – Kosir',
    attendanceToday: 'present',
  },
  {
    id: 'stu-04',
    rollNo: 'BPS-104',
    name: 'Harshvardhan Yadav (Demo)',
    className: 'Class VI',
    section: 'A',
    guardianName: 'Shri Kishore Yadav',
    village: 'Bilaigarh Road',
    busRoute: 'Route 1 · Kosir – Bhathagaon',
    attendanceToday: 'late',
  },
  {
    id: 'stu-05',
    rollNo: 'BPS-105',
    name: 'Niharika Verma (Demo)',
    className: 'Class III',
    section: 'A',
    guardianName: 'Shri Ashok Verma',
    village: 'Sarangarh',
    busRoute: 'Route 3 · Sarangarh Link',
    attendanceToday: 'absent',
  },
  {
    id: 'stu-06',
    rollNo: 'BPS-106',
    name: 'Yuvraj Kurre (Demo)',
    className: 'Nursery',
    section: 'A',
    guardianName: 'Smt. Kavita Kurre',
    village: 'Bhathagaon',
    busRoute: 'Self / Local',
    attendanceToday: 'present',
  },
];

export const DEMO_FACULTY: DemoFaculty[] = [
  {
    id: 'fac-01',
    name: '[Principal Name — Confirm with School]',
    designation: 'Principal (Placeholder)',
    subjects: 'Academic Supervision & School Administration',
    classes: 'All Classes',
    status: 'Placeholder',
  },
  {
    id: 'fac-02',
    name: 'Sample Faculty — Primary Coordinator (Demo)',
    designation: 'Foundational & Primary Lead',
    subjects: 'English & Environmental Studies',
    classes: 'Nursery – Class III',
    status: 'Active (Demo)',
  },
  {
    id: 'fac-03',
    name: 'Sample Faculty — Mathematics & Science (Demo)',
    designation: 'Middle School Teacher',
    subjects: 'Mathematics & General Science',
    classes: 'Class IV – Class VIII',
    status: 'Active (Demo)',
  },
  {
    id: 'fac-04',
    name: 'Sample Faculty — Hindi & Social Studies (Demo)',
    designation: 'Language & Humanities Teacher',
    subjects: 'Hindi & Social Science',
    classes: 'Class III – Class VIII',
    status: 'Active (Demo)',
  },
];

export const INITIAL_FEES: FeeRecord[] = [
  {
    id: 'fee-01',
    studentName: 'Aaradhya Patel (Demo)',
    className: 'Class V',
    termLabel: 'Term 2 Tuition & Transport (Demo)',
    amountDue: 4800,
    amountPaid: 4800,
    dueDate: '15 Dec 2026',
    status: 'paid',
  },
  {
    id: 'fee-02',
    studentName: 'Devansh Sahu (Demo)',
    className: 'Class V',
    termLabel: 'Term 2 Tuition (Demo)',
    amountDue: 3600,
    amountPaid: 3600,
    dueDate: '15 Dec 2026',
    status: 'paid',
  },
  {
    id: 'fee-03',
    studentName: 'Prachi Chauhan (Demo)',
    className: 'Class IV',
    termLabel: 'Term 2 Tuition & Transport (Demo)',
    amountDue: 4500,
    amountPaid: 2500,
    dueDate: '20 Dec 2026',
    status: 'partial',
  },
  {
    id: 'fee-04',
    studentName: 'Harshvardhan Yadav (Demo)',
    className: 'Class VI',
    termLabel: 'Term 2 Tuition & Transport (Demo)',
    amountDue: 5000,
    amountPaid: 0,
    dueDate: '22 Dec 2026',
    status: 'pending',
  },
];

export const INITIAL_ENQUIRIES: AdmissionEnquiryRecord[] = [
  {
    id: 'ENQ-BPS-2026-01',
    studentName: 'Rohan Patel (Sample Enquiry)',
    parentName: 'Shri Dinesh Patel',
    phone: '9826100001',
    applyingClass: 'Nursery',
    villageOrLocality: 'Bhathagaon, Kosir',
    message: 'Enquiring about Nursery timings and morning school bus pickup.',
    submittedAt: '14 Dec 2026, 10:30 AM',
    status: 'Campus Visit Scheduled',
  },
];

export const DEMO_CALENDAR: AcademicCalendarEvent[] = [
  {
    id: 'cal-1',
    dateLabel: '26 Jan',
    title: 'Republic Day Flag Hoisting & Cultural Tableau',
    type: 'Celebration',
    note: 'Verified annual tradition at Bhathagaon, Kosir campus.',
  },
  {
    id: 'cal-2',
    dateLabel: 'Feb (Annual)',
    title: 'Annual Day & Cultural Function (Sample Schedule)',
    type: 'Celebration',
    note: 'Stage performances, Director’s address, and parent gathering.',
  },
  {
    id: 'cal-3',
    dateLabel: '15 Aug',
    title: 'Independence Day Assembly & Cultural Programme',
    type: 'Celebration',
    note: 'Verified national celebration documented on school channel.',
  },
  {
    id: 'cal-4',
    dateLabel: 'Mar – Apr',
    title: 'Annual Assessment & New Session Admissions (Sample)',
    type: 'Assessment',
    note: 'Exact exam & admission dates awaiting management confirmation.',
  },
];

export const DEMO_TIMETABLE: TimetableSlot[] = [
  {
    period: 'Assembly',
    time: '08:30 – 08:50',
    monTue: 'Morning Prayer & Pledge',
    wedThu: 'Morning Prayer & Thought',
    friSat: 'PT & Moral Assembly',
  },
  {
    period: 'Period 1',
    time: '08:50 – 09:35',
    monTue: 'English Language',
    wedThu: 'English Reading',
    friSat: 'English Composition',
  },
  {
    period: 'Period 2',
    time: '09:35 – 10:20',
    monTue: 'Mathematics',
    wedThu: 'Mathematics Practice',
    friSat: 'Mental Maths',
  },
  {
    period: 'Period 3',
    time: '10:20 – 11:05',
    monTue: 'Science / EVS',
    wedThu: 'Practical Activity',
    friSat: 'Science / EVS',
  },
  {
    period: 'Recess',
    time: '11:05 – 11:25',
    monTue: 'Mid-Morning Break',
    wedThu: 'Mid-Morning Break',
    friSat: 'Mid-Morning Break',
  },
  {
    period: 'Period 4',
    time: '11:25 – 12:10',
    monTue: 'Hindi Sahitya',
    wedThu: 'Social Studies',
    friSat: 'Drawing / Cultural Arts',
  },
];

export const DEMO_PROGRESS_REPORTS: StudentProgressRecord[] = [
  {
    id: 'rep-01',
    studentName: 'Aaradhya Patel (Demo)',
    className: 'Class V · Sec A',
    term: 'Half-Yearly Demonstration Report',
    english: 86,
    mathematics: 88,
    scienceEvs: 84,
    hindi: 90,
    socialStudies: 85,
    remarks: 'Consistent daily class participation and neat written practice.',
  },
  {
    id: 'rep-02',
    studentName: 'Devansh Sahu (Demo)',
    className: 'Class V · Sec A',
    term: 'Half-Yearly Demonstration Report',
    english: 78,
    mathematics: 91,
    scienceEvs: 82,
    hindi: 80,
    socialStudies: 79,
    remarks: 'Strong analytical problem-solving in mathematics.',
  },
];

export const INITIAL_MESSAGES: ParentMessage[] = [
  {
    id: 'msg-01',
    from: 'Parent Desk (Demo)',
    to: 'All Guardians — Bhathagaon & Kosir',
    subject: 'Winter Morning Uniform & Assembly Reminder (Sample)',
    body: 'Demonstration communication: Students are requested to wear clean navy sweaters along with their regular uniform and carry their school ID card daily.',
    sentAt: '12 Dec 2026',
    channel: 'Parent Desk',
  },
  {
    id: 'msg-02',
    from: 'Transport Desk (Demo)',
    to: 'Bus Route Guardians',
    subject: 'Morning Pickup Buffer Timing (Sample)',
    body: 'Demonstration communication: Please ensure students reach their designated Kosir–Bhathagaon road bus stop 5 minutes ahead of scheduled arrival.',
    sentAt: '10 Dec 2026',
    channel: 'Transport Desk',
  },
];

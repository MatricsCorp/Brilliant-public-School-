import { useState, type FormEvent } from 'react';
import {
  Award,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Inbox,
  IndianRupee,
  LogOut,
  MessageSquare,
  RotateCcw,
  Search,
  Shield,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react';
import type { AppRoute } from '../components/Header';
import { SCHOOL_CONFIG } from '../config/schoolConfig';
import {
  DEMO_CALENDAR,
  DEMO_FACULTY,
  DEMO_PROGRESS_REPORTS,
  DEMO_TIMETABLE,
  type AdmissionEnquiryRecord,
  type NoticeItem,
} from '../data/demoPortalData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useSchoolStore, type PortalRole } from '../state/useSchoolStore';
import {
  computeAttendanceStats,
  computeFeeSummary,
  computeMediaReadiness,
  type AttendanceStatus,
} from '../utils/schoolLogic';

type PortalTab =
  | 'overview'
  | 'enquiries'
  | 'students'
  | 'teachers'
  | 'attendance'
  | 'fees'
  | 'messages'
  | 'notices'
  | 'calendar'
  | 'timetable'
  | 'results'
  | 'checklist';

interface PortalPageProps {
  onNavigate: (route: AppRoute) => void;
}

const ROLE_LABELS: Record<Exclude<PortalRole, null>, string> = {
  admin: 'Principal / Administration (Demo)',
  teacher: 'Teaching Faculty (Demo)',
  parent: 'Parent / Student Desk (Demo)',
};

export function PortalPage({ onNavigate }: PortalPageProps) {
  const {
    notices,
    enquiries,
    students,
    fees,
    messages,
    portalRole,
    setPortalRole,
    updateEnquiryStatus,
    addNotice,
    deleteNotice,
    setStudentAttendance,
    recordFeePayment,
    addParentMessage,
    resetDemoState,
  } = useSchoolStore();

  const [activeTab, setActiveTab] = useState<PortalTab>('overview');
  const [studentSearch, setStudentSearch] = useState('');

  // Notice composer state
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeCategory, setNoticeCategory] = useState<NoticeItem['category']>('General');
  const [noticeSummary, setNoticeSummary] = useState('');

  // Parent message composer state
  const [msgTo, setMsgTo] = useState('All Guardians — Bhathagaon & Kosir');
  const [msgSubject, setMsgSubject] = useState('');
  const [msgBody, setMsgBody] = useState('');

  const attendanceStats = computeAttendanceStats(
    students.map((s) => ({ studentId: s.id, status: s.attendanceToday }))
  );
  const feeSummary = computeFeeSummary(fees);
  const mediaReadiness = computeMediaReadiness(MEDIA_ASSETS);

  if (!portalRole) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="border border-stone-200 bg-white p-8 sm:p-10">
          <div className="flex items-center gap-3">
            <img
              src="/src/assets/branding/school-logo.jpg"
              alt="Brilliant Public School crest"
              className="h-12 w-12 object-contain"
              referrerPolicy="no-referrer"
            />
            <div>
              <p className="text-xs font-semibold tracking-wider text-amber-800 uppercase">
                Demonstration Preview · Local Browser Storage Only
              </p>
              <h1 className="font-serif text-3xl font-bold text-[#0F2D3A]">
                Brilliant Public School Management Portal
              </h1>
            </div>
          </div>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-600">
            Select a demonstration workspace role below to preview student attendance, fee
            management, parent communication, notices publishing, timetables, progress reports, and
            the live Admission Enquiries inbox. All records shown here are clearly labeled sample
            demonstration records stored locally in your browser.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <button
              type="button"
              onClick={() => {
                setPortalRole('admin');
                setActiveTab('overview');
              }}
              className="flex flex-col items-start border border-stone-200 bg-[#FAF9F6] p-6 text-left transition-colors hover:border-[#134E5E] hover:bg-white"
            >
              <Shield className="h-6 w-6 text-[#134E5E]" aria-hidden="true" />
              <h2 className="mt-3 font-serif text-lg font-bold text-stone-900">
                Principal / Admin
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                Full access to enquiry inbox, notices publishing, fees, students, faculty, and
                management verification checklist.
              </p>
              <span className="mt-4 text-xs font-semibold text-[#134E5E]">
                Enter Admin Demo →
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setPortalRole('teacher');
                setActiveTab('attendance');
              }}
              className="flex flex-col items-start border border-stone-200 bg-[#FAF9F6] p-6 text-left transition-colors hover:border-[#134E5E] hover:bg-white"
            >
              <UserCheck className="h-6 w-6 text-[#134E5E]" aria-hidden="true" />
              <h2 className="mt-3 font-serif text-lg font-bold text-stone-900">
                Teacher Workspace
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                Mark daily student attendance, view class timetable, review progress marks, and
                post parent updates.
              </p>
              <span className="mt-4 text-xs font-semibold text-[#134E5E]">
                Enter Teacher Demo →
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setPortalRole('parent');
                setActiveTab('results');
              }}
              className="flex flex-col items-start border border-stone-200 bg-[#FAF9F6] p-6 text-left transition-colors hover:border-[#134E5E] hover:bg-white"
            >
              <Users className="h-6 w-6 text-[#134E5E]" aria-hidden="true" />
              <h2 className="mt-3 font-serif text-lg font-bold text-stone-900">
                Parent / Student
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                Inspect sample attendance, fee status, term progress report, school notices, and
                academic calendar.
              </p>
              <span className="mt-4 text-xs font-semibold text-[#134E5E]">
                Enter Parent Demo →
              </span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  const navItems: { id: PortalTab; label: string; icon: typeof Users; badge?: number }[] = [
    { id: 'overview', label: 'Dashboard', icon: Shield },
    { id: 'enquiries', label: 'Admission Enquiries', icon: Inbox, badge: enquiries.length },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'teachers', label: 'Faculty', icon: UserCheck },
    { id: 'attendance', label: 'Attendance', icon: ClipboardCheck },
    { id: 'fees', label: 'Fee Management', icon: IndianRupee },
    { id: 'messages', label: 'Parent Desk', icon: MessageSquare },
    { id: 'notices', label: 'Notices', icon: Bell },
    { id: 'calendar', label: 'Academic Calendar', icon: Calendar },
    { id: 'timetable', label: 'Timetable', icon: BookOpen },
    { id: 'results', label: 'Results & Progress', icon: Award },
    { id: 'checklist', label: 'Management Checklist', icon: CheckCircle2 },
  ];

  const handlePublishNotice = (e: FormEvent) => {
    e.preventDefault();
    if (!noticeTitle.trim() || !noticeSummary.trim()) return;
    addNotice({
      title: noticeTitle.trim(),
      category: noticeCategory,
      summary: noticeSummary.trim(),
      isDemoContent: true,
    });
    setNoticeTitle('');
    setNoticeSummary('');
  };

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!msgSubject.trim() || !msgBody.trim()) return;
    addParentMessage({
      from: ROLE_LABELS[portalRole],
      to: msgTo,
      subject: msgSubject.trim(),
      body: msgBody.trim(),
      channel: 'Parent Desk',
    });
    setMsgSubject('');
    setMsgBody('');
  };

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(studentSearch.toLowerCase()) ||
      s.village.toLowerCase().includes(studentSearch.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Portal Context Bar */}
      <div className="mb-6 flex flex-col justify-between gap-4 border border-stone-200 bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold tracking-wider text-amber-800 uppercase">
            Demonstration Mode · Sample Data Stored Locally (Not Connected to Live Server)
          </p>
          <h1 className="mt-1 font-serif text-2xl font-bold text-[#0F2D3A]">
            {SCHOOL_CONFIG.fullTitle} — {ROLE_LABELS[portalRole]}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={resetDemoState}
            className="inline-flex items-center gap-1.5 border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-stone-700 hover:bg-stone-50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Sample Data
          </button>
          <button
            type="button"
            onClick={() => setPortalRole(null)}
            className="inline-flex items-center gap-1.5 bg-[#0F2D3A] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#134E5E] whitespace-nowrap shrink-0"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Switch Role
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <nav
            aria-label="Management portal sections"
            className="border border-stone-200 bg-white p-2"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm transition-colors ${
                    active
                      ? 'bg-[#134E5E] font-semibold text-white'
                      : 'text-stone-700 hover:bg-[#FAF9F6] hover:text-stone-900'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        active ? 'text-teal-200' : 'text-stone-500'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Portal Workspace */}
        <div className="lg:col-span-9">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="border border-stone-200 bg-white p-5">
                  <p className="text-xs text-stone-500">Demo Roster</p>
                  <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-stone-900">
                    {students.length}
                  </p>
                  <p className="mt-1 text-xs text-stone-500">Sample student records</p>
                </div>
                <div className="border border-stone-200 bg-white p-5">
                  <p className="text-xs text-stone-500">Demo Attendance Rate</p>
                  <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#0D9488]">
                    {attendanceStats.ratePercent}%
                  </p>
                  <p className="mt-1 text-xs text-stone-500">
                    {attendanceStats.present} Present · {attendanceStats.late} Late
                  </p>
                </div>
                <div className="border border-stone-200 bg-white p-5">
                  <p className="text-xs text-stone-500">Demo Fee Collected</p>
                  <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-stone-900">
                    ₹{feeSummary.totalCollected.toLocaleString('en-IN')}
                  </p>
                  <p className="mt-1 text-xs text-amber-800">
                    Pending ₹{feeSummary.totalPending.toLocaleString('en-IN')}
                  </p>
                </div>
                <div className="border border-stone-200 bg-white p-5">
                  <p className="text-xs text-stone-500">Enquiry Inbox</p>
                  <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-stone-900">
                    {enquiries.length}
                  </p>
                  <p className="mt-1 text-xs text-stone-500">Local browser queue</p>
                </div>
              </div>

              <div className="border border-stone-200 bg-white p-6">
                <h2 className="font-serif text-xl font-bold text-stone-900">
                  Website & Media Readiness Summary
                </h2>
                <p className="mt-1 text-sm text-stone-600">
                  <span className="font-mono font-semibold tabular-nums">
                    {mediaReadiness.verified} of {mediaReadiness.total}
                  </span>{' '}
                  institutional media slots are populated with verified Brilliant Public School,
                  Kosir assets. Remaining slots show honest placeholders until management shares
                  campus interior and classroom photos.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('enquiries')}
                    className="bg-[#134E5E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F2D3A]"
                  >
                    Review Admission Enquiries
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('checklist')}
                    className="border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                  >
                    View Management Confirmation Checklist
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/notices')}
                    className="border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                  >
                    Preview Public Notice Board
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'enquiries' && (
            <div className="border border-stone-200 bg-white">
              <div className="border-b border-stone-200 p-6">
                <h2 className="font-serif text-xl font-bold text-stone-900">
                  Admission Enquiries Inbox (Local Demonstration Queue)
                </h2>
                <p className="mt-1 text-sm text-stone-600">
                  Entries submitted via the public Admission Enquiry form appear here immediately.
                </p>
              </div>
              {enquiries.length === 0 ? (
                <div className="p-10 text-center text-sm text-stone-500">
                  No enquiries in local queue yet.
                </div>
              ) : (
                <div className="divide-y divide-stone-200">
                  {enquiries.map((enq) => (
                    <div
                      key={enq.id}
                      className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-start"
                    >
                      <div>
                        <p className="font-mono text-xs text-stone-500">
                          {enq.id} · {enq.submittedAt}
                        </p>
                        <h3 className="mt-1 font-serif text-lg font-semibold text-stone-900">
                          {enq.studentName} — {enq.applyingClass}
                        </h3>
                        <p className="mt-1 text-sm text-stone-600">
                          Guardian: {enq.parentName} · Mobile:{' '}
                          <span className="font-mono tabular-nums">{enq.phone}</span> · Village:{' '}
                          {enq.villageOrLocality}
                        </p>
                        {enq.message && (
                          <p className="mt-2 text-xs text-stone-600">“{enq.message}”</p>
                        )}
                      </div>
                      <select
                        aria-label={`Update status for ${enq.studentName}`}
                        value={enq.status}
                        onChange={(e) =>
                          updateEnquiryStatus(
                            enq.id,
                            e.target.value as AdmissionEnquiryRecord['status']
                          )
                        }
                        className="border border-stone-300 bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-stone-800"
                      >
                        <option value="New Enquiry">New Enquiry</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Campus Visit Scheduled">Campus Visit Scheduled</option>
                      </select>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'students' && (
            <div className="border border-stone-200 bg-white">
              <div className="flex flex-col justify-between gap-4 border-b border-stone-200 p-6 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-serif text-xl font-bold text-stone-900">
                    Student Directory (Sample Demonstration Roster)
                  </h2>
                  <p className="mt-1 text-xs text-amber-800">
                    Illustrative student names for workflow demonstration only.
                  </p>
                </div>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                    placeholder="Search student or village..."
                    aria-label="Search demonstration students"
                    className="border border-stone-300 bg-[#FAF9F6] py-2 pl-9 pr-3 text-sm focus:border-[#134E5E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-stone-200 bg-[#FAF9F6] text-xs font-semibold text-stone-600 uppercase">
                      <th className="px-5 py-3">Roll ID</th>
                      <th className="px-5 py-3">Student</th>
                      <th className="px-5 py-3">Class</th>
                      <th className="px-5 py-3">Guardian</th>
                      <th className="px-5 py-3">Village & Transport</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {filteredStudents.map((s) => (
                      <tr key={s.id} className="hover:bg-[#FAF9F6]">
                        <td className="px-5 py-3 font-mono text-xs tabular-nums text-stone-600">
                          {s.rollNo}
                        </td>
                        <td className="px-5 py-3 font-medium text-stone-900">{s.name}</td>
                        <td className="px-5 py-3 text-stone-700">
                          {s.className} · {s.section}
                        </td>
                        <td className="px-5 py-3 text-stone-700">{s.guardianName}</td>
                        <td className="px-5 py-3 text-xs text-stone-600">
                          {s.village} · {s.busRoute}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'teachers' && (
            <div className="border border-stone-200 bg-white">
              <div className="border-b border-stone-200 p-6">
                <h2 className="font-serif text-xl font-bold text-stone-900">
                  Faculty Directory (Placeholder & Demo Slots)
                </h2>
                <p className="mt-1 text-sm text-stone-600">
                  Real teacher names and qualifications are omitted until verified by school
                  management.
                </p>
              </div>
              <div className="divide-y divide-stone-200">
                {DEMO_FACULTY.map((f) => (
                  <div key={f.id} className="flex flex-col justify-between gap-2 p-6 sm:flex-row">
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-stone-900">{f.name}</h3>
                      <p className="text-sm text-stone-600">
                        {f.designation} · {f.subjects}
                      </p>
                    </div>
                    <div className="text-xs sm:text-right">
                      <p className="font-medium text-stone-800">{f.classes}</p>
                      <p className="text-amber-800">{f.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'attendance' && (
            <div className="border border-stone-200 bg-white">
              <div className="flex flex-col justify-between gap-4 border-b border-stone-200 p-6 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-serif text-xl font-bold text-stone-900">
                    Daily Attendance Register (Demo)
                  </h2>
                  <p className="mt-1 text-sm text-stone-600">
                    Rate:{' '}
                    <strong className="font-mono tabular-nums text-[#0D9488]">
                      {attendanceStats.ratePercent}%
                    </strong>{' '}
                    ({attendanceStats.present} Present · {attendanceStats.late} Late ·{' '}
                    {attendanceStats.absent} Absent)
                  </p>
                </div>
              </div>
              <div className="divide-y divide-stone-200">
                {students.map((s) => (
                  <div
                    key={s.id}
                    className="flex flex-col justify-between gap-3 px-6 py-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-medium text-stone-900">
                        {s.name}{' '}
                        <span className="font-mono text-xs text-stone-500">({s.rollNo})</span>
                      </p>
                      <p className="text-xs text-stone-500">
                        {s.className} · {s.village}
                      </p>
                    </div>
                    <div className="flex gap-1.5" role="group" aria-label={`Attendance for ${s.name}`}>
                      {(['present', 'late', 'absent'] as AttendanceStatus[]).map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setStudentAttendance(s.id, status)}
                          className={`px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                            s.attendanceToday === status
                              ? status === 'present'
                                ? 'bg-[#0D9488] text-white'
                                : status === 'late'
                                ? 'bg-amber-700 text-white'
                                : 'bg-red-700 text-white'
                              : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'fees' && (
            <div className="border border-stone-200 bg-white">
              <div className="flex flex-col justify-between gap-3 border-b border-stone-200 p-6 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-serif text-xl font-bold text-stone-900">
                    Fee Ledger (Sample Demonstration Figures)
                  </h2>
                  <p className="mt-1 text-xs text-amber-800">
                    Illustrative amounts only — confirm actual tuition & bus fees with the school
                    office.
                  </p>
                </div>
                <div className="text-sm font-mono tabular-nums text-stone-800">
                  Collected: ₹{feeSummary.totalCollected.toLocaleString('en-IN')} / ₹
                  {feeSummary.totalBilled.toLocaleString('en-IN')}
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-stone-200 bg-[#FAF9F6] text-xs font-semibold text-stone-600 uppercase">
                      <th className="px-5 py-3">Student</th>
                      <th className="px-5 py-3">Term</th>
                      <th className="px-5 py-3 text-right">Due</th>
                      <th className="px-5 py-3 text-right">Paid</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {fees.map((f) => (
                      <tr key={f.id}>
                        <td className="px-5 py-3 font-medium text-stone-900">
                          {f.studentName}
                          <span className="block text-xs text-stone-500">{f.className}</span>
                        </td>
                        <td className="px-5 py-3 text-xs text-stone-600">{f.termLabel}</td>
                        <td className="px-5 py-3 text-right font-mono tabular-nums">
                          ₹{f.amountDue.toLocaleString('en-IN')}
                        </td>
                        <td className="px-5 py-3 text-right font-mono tabular-nums">
                          ₹{f.amountPaid.toLocaleString('en-IN')}
                        </td>
                        <td className="px-5 py-3 text-xs font-semibold capitalize">
                          <span
                            className={
                              f.status === 'paid'
                                ? 'text-[#0D9488]'
                                : f.status === 'partial'
                                ? 'text-amber-700'
                                : 'text-red-700'
                            }
                          >
                            {f.status}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-right">
                          {f.status !== 'paid' ? (
                            <button
                              type="button"
                              onClick={() => recordFeePayment(f.id)}
                              className="bg-[#134E5E] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#0F2D3A] whitespace-nowrap"
                            >
                              Mark Paid (Demo)
                            </button>
                          ) : (
                            <span className="text-xs text-stone-400">Cleared</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'messages' && (
            <div className="space-y-6">
              <form
                onSubmit={handleSendMessage}
                className="border border-stone-200 bg-white p-6"
              >
                <h2 className="font-serif text-xl font-bold text-stone-900">
                  Post Parent / Transport Desk Update (Demo)
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="msg-to" className="block text-xs font-medium text-stone-700">
                      Recipient Group
                    </label>
                    <select
                      id="msg-to"
                      value={msgTo}
                      onChange={(e) => setMsgTo(e.target.value)}
                      className="mt-1 w-full border border-stone-300 bg-[#FAF9F6] px-3 py-2 text-sm"
                    >
                      <option>All Guardians — Bhathagaon & Kosir</option>
                      <option>Bus Route Guardians</option>
                      <option>Pre-Primary & Nursery Parents</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="msg-subj" className="block text-xs font-medium text-stone-700">
                      Subject
                    </label>
                    <input
                      id="msg-subj"
                      type="text"
                      required
                      value={msgSubject}
                      onChange={(e) => setMsgSubject(e.target.value)}
                      placeholder="e.g., Republic Day Rehearsal Timing"
                      className="mt-1 w-full border border-stone-300 bg-[#FAF9F6] px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="msg-body" className="block text-xs font-medium text-stone-700">
                      Message Text
                    </label>
                    <textarea
                      id="msg-body"
                      rows={2}
                      required
                      value={msgBody}
                      onChange={(e) => setMsgBody(e.target.value)}
                      placeholder="Write demonstration communication..."
                      className="mt-1 w-full border border-stone-300 bg-[#FAF9F6] px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-4 bg-[#134E5E] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0F2D3A]"
                >
                  Send Demo Update
                </button>
              </form>

              <div className="divide-y divide-stone-200 border border-stone-200 bg-white">
                {messages.map((m) => (
                  <div key={m.id} className="p-6">
                    <p className="text-xs text-stone-500">
                      {m.channel} · To: {m.to} · {m.sentAt}
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-semibold text-stone-900">
                      {m.subject}
                    </h3>
                    <p className="mt-1.5 text-sm text-stone-600">{m.body}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notices' && (
            <div className="space-y-6">
              <form
                onSubmit={handlePublishNotice}
                className="border border-stone-200 bg-white p-6"
              >
                <h2 className="font-serif text-xl font-bold text-stone-900">
                  Publish Notice to Public Website (Local Demo)
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label htmlFor="not-title" className="block text-xs font-medium text-stone-700">
                      Notice Headline
                    </label>
                    <input
                      id="not-title"
                      type="text"
                      required
                      value={noticeTitle}
                      onChange={(e) => setNoticeTitle(e.target.value)}
                      placeholder="e.g., Winter Break & Reopening Schedule (Sample)"
                      className="mt-1 w-full border border-stone-300 bg-[#FAF9F6] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="not-cat" className="block text-xs font-medium text-stone-700">
                      Category
                    </label>
                    <select
                      id="not-cat"
                      value={noticeCategory}
                      onChange={(e) =>
                        setNoticeCategory(e.target.value as NoticeItem['category'])
                      }
                      className="mt-1 w-full border border-stone-300 bg-[#FAF9F6] px-3 py-2 text-sm"
                    >
                      <option value="General">General</option>
                      <option value="Admissions">Admissions</option>
                      <option value="Academics">Academics</option>
                      <option value="Events">Events</option>
                      <option value="Transport">Transport</option>
                    </select>
                  </div>
                  <div className="sm:col-span-3">
                    <label htmlFor="not-sum" className="block text-xs font-medium text-stone-700">
                      Details
                    </label>
                    <textarea
                      id="not-sum"
                      rows={2}
                      required
                      value={noticeSummary}
                      onChange={(e) => setNoticeSummary(e.target.value)}
                      placeholder="Provide notice details..."
                      className="mt-1 w-full border border-stone-300 bg-[#FAF9F6] px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-4 bg-[#134E5E] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0F2D3A]"
                >
                  Publish Notice
                </button>
              </form>

              <div className="divide-y divide-stone-200 border border-stone-200 bg-white">
                {notices.map((n) => (
                  <div key={n.id} className="flex items-start justify-between gap-4 p-5">
                    <div>
                      <p className="text-xs text-stone-500">
                        {n.category} · <span className="font-mono tabular-nums">{n.date}</span>
                      </p>
                      <h3 className="mt-1 font-serif text-base font-semibold text-stone-900">
                        {n.title}
                      </h3>
                      <p className="mt-1 text-xs text-stone-600">{n.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteNotice(n.id)}
                      aria-label={`Delete notice ${n.title}`}
                      className="p-2 text-stone-400 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'calendar' && (
            <div className="border border-stone-200 bg-white">
              <div className="border-b border-stone-200 p-6">
                <h2 className="font-serif text-xl font-bold text-stone-900">
                  Academic & Celebration Calendar
                </h2>
              </div>
              <div className="divide-y divide-stone-200">
                {DEMO_CALENDAR.map((c) => (
                  <div key={c.id} className="flex flex-col justify-between gap-2 p-6 sm:flex-row">
                    <div>
                      <p className="font-mono text-xs font-semibold text-[#134E5E]">
                        {c.dateLabel} · {c.type}
                      </p>
                      <h3 className="mt-1 font-serif text-lg font-semibold text-stone-900">
                        {c.title}
                      </h3>
                      <p className="mt-1 text-sm text-stone-600">{c.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'timetable' && (
            <div className="border border-stone-200 bg-white">
              <div className="border-b border-stone-200 p-6">
                <h2 className="font-serif text-xl font-bold text-stone-900">
                  Sample Class Timetable (Demonstration Schedule)
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-stone-200 bg-[#FAF9F6] text-xs font-semibold text-stone-600 uppercase">
                      <th className="px-5 py-3">Period</th>
                      <th className="px-5 py-3">Time</th>
                      <th className="px-5 py-3">Mon – Tue</th>
                      <th className="px-5 py-3">Wed – Thu</th>
                      <th className="px-5 py-3">Fri – Sat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {DEMO_TIMETABLE.map((slot) => (
                      <tr key={slot.period}>
                        <td className="px-5 py-3 font-medium text-stone-900">{slot.period}</td>
                        <td className="px-5 py-3 font-mono text-xs tabular-nums text-stone-600">
                          {slot.time}
                        </td>
                        <td className="px-5 py-3">{slot.monTue}</td>
                        <td className="px-5 py-3">{slot.wedThu}</td>
                        <td className="px-5 py-3">{slot.friSat}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'results' && (
            <div className="border border-stone-200 bg-white">
              <div className="border-b border-stone-200 p-6">
                <h2 className="font-serif text-xl font-bold text-stone-900">
                  Results & Progress Reports (Sample Demonstration)
                </h2>
                <p className="mt-1 text-xs text-amber-800">
                  Demonstration assessment format — not live student exam records.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-stone-200 bg-[#FAF9F6] text-xs font-semibold text-stone-600 uppercase">
                      <th className="px-5 py-3">Student</th>
                      <th className="px-5 py-3 text-right">English</th>
                      <th className="px-5 py-3 text-right">Maths</th>
                      <th className="px-5 py-3 text-right">Science/EVS</th>
                      <th className="px-5 py-3 text-right">Hindi</th>
                      <th className="px-5 py-3 text-right">Social St.</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {DEMO_PROGRESS_REPORTS.map((r) => (
                      <tr key={r.id}>
                        <td className="px-5 py-3">
                          <p className="font-medium text-stone-900">{r.studentName}</p>
                          <p className="text-xs text-stone-500">
                            {r.className} · {r.remarks}
                          </p>
                        </td>
                        <td className="px-5 py-3 text-right font-mono tabular-nums">{r.english}</td>
                        <td className="px-5 py-3 text-right font-mono tabular-nums">
                          {r.mathematics}
                        </td>
                        <td className="px-5 py-3 text-right font-mono tabular-nums">
                          {r.scienceEvs}
                        </td>
                        <td className="px-5 py-3 text-right font-mono tabular-nums">{r.hindi}</td>
                        <td className="px-5 py-3 text-right font-mono tabular-nums">
                          {r.socialStudies}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'checklist' && (
            <div className="space-y-6">
              <div className="border border-stone-200 bg-white p-6">
                <h2 className="font-serif text-xl font-bold text-stone-900">
                  Institutional Facts Requiring Management Confirmation
                </h2>
                <div className="mt-4 divide-y divide-stone-200">
                  {SCHOOL_CONFIG.unverifiedChecklist.map((row) => (
                    <div
                      key={row.item}
                      className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
                    >
                      <span className="text-sm text-stone-800">{row.item}</span>
                      <span className="text-xs font-medium text-amber-800">{row.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-stone-200 bg-white p-6">
                <h2 className="font-serif text-xl font-bold text-stone-900">
                  Photographs Still Required from School Management
                </h2>
                <div className="mt-4 divide-y divide-stone-200">
                  {MEDIA_ASSETS.filter((a) => a.verificationStatus === 'required-from-management').map(
                    (asset) => (
                      <div key={asset.id} className="py-3">
                        <p className="text-sm font-semibold text-stone-900">{asset.title}</p>
                        <p className="text-xs text-stone-600">{asset.requiredSpec}</p>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

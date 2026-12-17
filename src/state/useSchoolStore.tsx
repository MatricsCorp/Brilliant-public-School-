import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEMO_STUDENTS,
  INITIAL_ENQUIRIES,
  INITIAL_FEES,
  INITIAL_MESSAGES,
  INITIAL_NOTICES,
  type AdmissionEnquiryRecord,
  type DemoStudent,
  type NoticeItem,
  type ParentMessage,
} from '../data/demoPortalData';
import type { AttendanceStatus, FeeRecord } from '../utils/schoolLogic';

export type PortalRole = 'admin' | 'teacher' | 'parent' | null;

interface SchoolStoreContextValue {
  notices: NoticeItem[];
  enquiries: AdmissionEnquiryRecord[];
  students: DemoStudent[];
  fees: FeeRecord[];
  messages: ParentMessage[];
  portalRole: PortalRole;
  setPortalRole: (role: PortalRole) => void;
  addEnquiry: (entry: Omit<AdmissionEnquiryRecord, 'id' | 'submittedAt' | 'status'>) => AdmissionEnquiryRecord;
  updateEnquiryStatus: (id: string, status: AdmissionEnquiryRecord['status']) => void;
  addNotice: (notice: Omit<NoticeItem, 'id' | 'date'>) => void;
  deleteNotice: (id: string) => void;
  setStudentAttendance: (studentId: string, status: AttendanceStatus) => void;
  recordFeePayment: (feeId: string) => void;
  addParentMessage: (msg: Omit<ParentMessage, 'id' | 'sentAt'>) => void;
  resetDemoState: () => void;
}

const STORAGE_KEY = 'bps_kosir_demo_state_v1';

const SchoolStoreContext = createContext<SchoolStoreContextValue | null>(null);

interface PersistedState {
  notices: NoticeItem[];
  enquiries: AdmissionEnquiryRecord[];
  students: DemoStudent[];
  fees: FeeRecord[];
  messages: ParentMessage[];
  portalRole: PortalRole;
}

function loadInitialState(): PersistedState {
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        return {
          notices: parsed.notices ?? INITIAL_NOTICES,
          enquiries: parsed.enquiries ?? INITIAL_ENQUIRIES,
          students: parsed.students ?? DEMO_STUDENTS,
          fees: parsed.fees ?? INITIAL_FEES,
          messages: parsed.messages ?? INITIAL_MESSAGES,
          portalRole: parsed.portalRole ?? null,
        };
      }
    } catch {
      // ignore corrupted storage
    }
  }
  return {
    notices: INITIAL_NOTICES,
    enquiries: INITIAL_ENQUIRIES,
    students: DEMO_STUDENTS,
    fees: INITIAL_FEES,
    messages: INITIAL_MESSAGES,
    portalRole: null,
  };
}

export function SchoolStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const setPortalRole = (role: PortalRole) => {
    setState((prev) => ({ ...prev, portalRole: role }));
  };

  const addEnquiry: SchoolStoreContextValue['addEnquiry'] = (entry) => {
    const now = new Date();
    const formatted = now.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const record: AdmissionEnquiryRecord = {
      ...entry,
      id: `ENQ-BPS-${String(state.enquiries.length + 1).padStart(3, '0')}`,
      submittedAt: `${formatted} (Demo Preview)`,
      status: 'New Enquiry',
    };
    setState((prev) => ({ ...prev, enquiries: [record, ...prev.enquiries] }));
    return record;
  };

  const updateEnquiryStatus = (id: string, status: AdmissionEnquiryRecord['status']) => {
    setState((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((e) => (e.id === id ? { ...e, status } : e)),
    }));
  };

  const addNotice: SchoolStoreContextValue['addNotice'] = (notice) => {
    const today = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const item: NoticeItem = {
      ...notice,
      id: `notice-${Date.now()}`,
      date: today,
    };
    setState((prev) => ({ ...prev, notices: [item, ...prev.notices] }));
  };

  const deleteNotice = (id: string) => {
    setState((prev) => ({
      ...prev,
      notices: prev.notices.filter((n) => n.id !== id),
    }));
  };

  const setStudentAttendance = (studentId: string, status: AttendanceStatus) => {
    setState((prev) => ({
      ...prev,
      students: prev.students.map((s) =>
        s.id === studentId ? { ...s, attendanceToday: status } : s
      ),
    }));
  };

  const recordFeePayment = (feeId: string) => {
    setState((prev) => ({
      ...prev,
      fees: prev.fees.map((f) =>
        f.id === feeId ? { ...f, amountPaid: f.amountDue, status: 'paid' } : f
      ),
    }));
  };

  const addParentMessage: SchoolStoreContextValue['addParentMessage'] = (msg) => {
    const today = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const next: ParentMessage = {
      ...msg,
      id: `msg-${Date.now()}`,
      sentAt: today,
    };
    setState((prev) => ({ ...prev, messages: [next, ...prev.messages] }));
  };

  const resetDemoState = () => {
    const fresh: PersistedState = {
      notices: INITIAL_NOTICES,
      enquiries: INITIAL_ENQUIRIES,
      students: DEMO_STUDENTS,
      fees: INITIAL_FEES,
      messages: INITIAL_MESSAGES,
      portalRole: state.portalRole,
    };
    setState(fresh);
  };

  return (
    <SchoolStoreContext.Provider
      value={{
        notices: state.notices,
        enquiries: state.enquiries,
        students: state.students,
        fees: state.fees,
        messages: state.messages,
        portalRole: state.portalRole,
        setPortalRole,
        addEnquiry,
        updateEnquiryStatus,
        addNotice,
        deleteNotice,
        setStudentAttendance,
        recordFeePayment,
        addParentMessage,
        resetDemoState,
      }}
    >
      {children}
    </SchoolStoreContext.Provider>
  );
}

export function useSchoolStore() {
  const ctx = useContext(SchoolStoreContext);
  if (!ctx) {
    throw new Error('useSchoolStore must be used inside SchoolStoreProvider');
  }
  return ctx;
}

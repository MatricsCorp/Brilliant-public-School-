import type { AssetCategory, MediaAssetRecord } from '../data/mediaAssets';

export interface AdmissionEnquiryInput {
  studentName: string;
  parentName: string;
  phone: string;
  applyingClass: string;
  villageOrLocality?: string;
  message?: string;
}

export interface ValidationResult {
  valid: boolean;
  normalizedPhone: string;
  errors: Partial<Record<keyof AdmissionEnquiryInput, string>>;
}

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function validateAdmissionEnquiry(input: AdmissionEnquiryInput): ValidationResult {
  const errors: Partial<Record<keyof AdmissionEnquiryInput, string>> = {};
  const student = input.studentName.trim();
  const parent = input.parentName.trim();
  const normalizedPhone = normalizeIndianPhone(input.phone);

  if (student.length < 2) {
    errors.studentName = 'Please enter the student’s full name (at least 2 characters).';
  }
  if (parent.length < 2) {
    errors.parentName = 'Please enter the parent or guardian’s full name.';
  }
  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number (starting with 6–9).';
  }
  if (!input.applyingClass.trim()) {
    errors.applyingClass = 'Please select the class applying for.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    normalizedPhone,
    errors,
  };
}

export type AttendanceStatus = 'present' | 'absent' | 'late';

export interface AttendanceRecord {
  studentId: string;
  status: AttendanceStatus;
}

export function computeAttendanceStats(records: AttendanceRecord[]) {
  const total = records.length;
  const present = records.filter((r) => r.status === 'present').length;
  const late = records.filter((r) => r.status === 'late').length;
  const absent = records.filter((r) => r.status === 'absent').length;
  const ratePercent = total === 0 ? 0 : Math.round(((present + late) / total) * 100);
  return { total, present, late, absent, ratePercent };
}

export interface FeeRecord {
  id: string;
  studentName: string;
  className: string;
  termLabel: string;
  amountDue: number;
  amountPaid: number;
  dueDate: string;
  status: 'paid' | 'partial' | 'pending';
}

export function computeFeeSummary(records: FeeRecord[]) {
  const totalBilled = records.reduce((sum, r) => sum + r.amountDue, 0);
  const totalCollected = records.reduce((sum, r) => sum + r.amountPaid, 0);
  const totalPending = Math.max(0, totalBilled - totalCollected);
  const pendingAccounts = records.filter((r) => r.amountPaid < r.amountDue).length;
  return { totalBilled, totalCollected, totalPending, pendingAccounts };
}

export function filterGalleryAssets(
  assets: MediaAssetRecord[],
  filter: 'all' | 'verified' | 'required' | AssetCategory
): MediaAssetRecord[] {
  if (filter === 'all') return assets;
  if (filter === 'verified') return assets.filter((a) => a.verificationStatus === 'verified');
  if (filter === 'required') return assets.filter((a) => a.verificationStatus === 'required-from-management');
  return assets.filter((a) => a.category === filter);
}

export function computeMediaReadiness(assets: MediaAssetRecord[]) {
  const total = assets.length;
  const verified = assets.filter((a) => a.verificationStatus === 'verified').length;
  const required = total - verified;
  const percent = total === 0 ? 0 : Math.round((verified / total) * 100);
  return { total, verified, required, percent };
}

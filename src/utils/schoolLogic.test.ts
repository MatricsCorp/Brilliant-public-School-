import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeAttendanceStats,
  computeFeeSummary,
  computeMediaReadiness,
  filterGalleryAssets,
  normalizeIndianPhone,
  validateAdmissionEnquiry,
} from './schoolLogic';
import { MEDIA_ASSETS } from '../data/mediaAssets';

test('normalizes Indian mobile numbers with +91 or leading zero', () => {
  assert.equal(normalizeIndianPhone('+91 88899 94349'), '8889994349');
  assert.equal(normalizeIndianPhone('08889994349'), '8889994349');
  assert.equal(normalizeIndianPhone('8889994349'), '8889994349');
});

test('validates admission enquiry inputs strictly', () => {
  const invalid = validateAdmissionEnquiry({
    studentName: 'A',
    parentName: '',
    phone: '12345',
    applyingClass: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.studentName);
  assert.ok(invalid.errors.parentName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.applyingClass);

  const valid = validateAdmissionEnquiry({
    studentName: 'Aarohi Patel',
    parentName: 'Ramesh Patel',
    phone: '+91 98261 12345',
    applyingClass: 'Nursery',
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.normalizedPhone, '9826112345');
  assert.deepEqual(valid.errors, {});
});

test('computes attendance stats accurately including empty list', () => {
  assert.deepEqual(computeAttendanceStats([]), {
    total: 0,
    present: 0,
    late: 0,
    absent: 0,
    ratePercent: 0,
  });

  const stats = computeAttendanceStats([
    { studentId: '1', status: 'present' },
    { studentId: '2', status: 'present' },
    { studentId: '3', status: 'late' },
    { studentId: '4', status: 'absent' },
  ]);
  assert.deepEqual(stats, {
    total: 4,
    present: 2,
    late: 1,
    absent: 1,
    ratePercent: 75,
  });
});

test('computes fee summary totals accurately', () => {
  const summary = computeFeeSummary([
    {
      id: 'f1',
      studentName: 'Student A',
      className: 'Class III',
      termLabel: 'Term 1',
      amountDue: 4500,
      amountPaid: 4500,
      dueDate: '2026-07-15',
      status: 'paid',
    },
    {
      id: 'f2',
      studentName: 'Student B',
      className: 'Class V',
      termLabel: 'Term 1',
      amountDue: 5000,
      amountPaid: 2000,
      dueDate: '2026-07-15',
      status: 'partial',
    },
  ]);
  assert.deepEqual(summary, {
    totalBilled: 9500,
    totalCollected: 6500,
    totalPending: 3000,
    pendingAccounts: 1,
  });
});

test('filters gallery assets and computes media readiness', () => {
  const verifiedOnly = filterGalleryAssets(MEDIA_ASSETS, 'verified');
  const requiredOnly = filterGalleryAssets(MEDIA_ASSETS, 'required');
  const readiness = computeMediaReadiness(MEDIA_ASSETS);

  assert.equal(verifiedOnly.length, readiness.verified);
  assert.equal(requiredOnly.length, readiness.required);
  assert.equal(verifiedOnly.length + requiredOnly.length, MEDIA_ASSETS.length);
  assert.ok(verifiedOnly.every((a) => a.localPath !== null));
  assert.ok(requiredOnly.every((a) => a.localPath === null));
});

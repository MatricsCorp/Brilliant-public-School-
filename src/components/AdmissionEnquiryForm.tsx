import { useState, type FormEvent } from 'react';
import { CheckCircle2, PhoneCall } from 'lucide-react';
import { SCHOOL_CONFIG } from '../config/schoolConfig';
import { useSchoolStore } from '../state/useSchoolStore';
import { validateAdmissionEnquiry, type AdmissionEnquiryInput } from '../utils/schoolLogic';

const CLASS_OPTIONS = [
  'Nursery',
  'LKG',
  'UKG',
  'Class I',
  'Class II',
  'Class III',
  'Class IV',
  'Class V',
  'Class VI',
  'Class VII',
  'Class VIII',
  'Other / Confirm Upper Classes with Office',
];

interface AdmissionEnquiryFormProps {
  compact?: boolean;
}

export function AdmissionEnquiryForm({ compact = false }: AdmissionEnquiryFormProps) {
  const { addEnquiry } = useSchoolStore();
  const [form, setForm] = useState<AdmissionEnquiryInput>({
    studentName: '',
    parentName: '',
    phone: '',
    applyingClass: 'Nursery',
    villageOrLocality: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof AdmissionEnquiryInput, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateAdmissionEnquiry(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    const saved = addEnquiry({
      studentName: form.studentName.trim(),
      parentName: form.parentName.trim(),
      phone: result.normalizedPhone,
      applyingClass: form.applyingClass,
      villageOrLocality: form.villageOrLocality?.trim() || 'Kosir / Bhathagaon Area',
      message: form.message?.trim() || '',
    });
    setSubmittedRef(saved.id);
    setForm({
      studentName: '',
      parentName: '',
      phone: '',
      applyingClass: 'Nursery',
      villageOrLocality: '',
      message: '',
    });
  };

  if (submittedRef) {
    return (
      <div className="border border-[#134E5E]/25 bg-white p-8">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0D9488]" aria-hidden="true" />
          <div>
            <p className="font-mono text-xs text-stone-500">
              Demonstration Reference · <span className="tabular-nums">{submittedRef}</span>
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-stone-900">
              Enquiry Recorded in Local Preview Queue
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              This preview demonstrates the admission intake workflow and stores your entry in the
              portal’s local inbox on this browser. It has <strong>not</strong> been transmitted to a
              live school server yet.
            </p>
            <p className="mt-3 text-sm text-stone-700">
              For immediate admission enquiries, please call the school office at{' '}
              <a
                href={`tel:${SCHOOL_CONFIG.contacts.primaryPhone.value.replace(/\s+/g, '')}`}
                className="font-semibold text-[#134E5E] underline underline-offset-4"
              >
                {SCHOOL_CONFIG.contacts.primaryPhone.value}
              </a>
              .
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-50 whitespace-nowrap shrink-0"
              >
                Submit Another Enquiry
              </button>
              <a
                href={`tel:${SCHOOL_CONFIG.contacts.primaryPhone.value.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 bg-[#134E5E] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0F2D3A] whitespace-nowrap shrink-0"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                Call School Office
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-stone-200 bg-white p-6 sm:p-8"
      aria-label="Admission Enquiry Form"
    >
      <div className="mb-6 border-b border-stone-200 pb-4">
        <p className="text-xs font-medium tracking-wider text-amber-800 uppercase">
          Frontend Demonstration Mode
        </p>
        <h3 className="mt-1 font-serif text-2xl font-semibold text-stone-900">
          Admission Enquiry
        </h3>
        <p className="mt-1 text-sm text-stone-600">
          Enquiries submitted here appear immediately inside the School Management Portal preview.
        </p>
      </div>

      <div className={`grid gap-5 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'}`}>
        <div>
          <label htmlFor="enq-student" className="block text-sm font-medium text-stone-800">
            Student Name <span className="text-red-700">*</span>
          </label>
          <input
            id="enq-student"
            name="studentName"
            type="text"
            required
            value={form.studentName}
            onChange={(e) => setForm({ ...form, studentName: e.target.value })}
            placeholder="e.g., Aarohi Patel"
            className="mt-1.5 w-full border border-stone-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#134E5E] focus:bg-white focus:outline-none"
          />
          {errors.studentName && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.studentName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enq-parent" className="block text-sm font-medium text-stone-800">
            Parent / Guardian Name <span className="text-red-700">*</span>
          </label>
          <input
            id="enq-parent"
            name="parentName"
            type="text"
            required
            value={form.parentName}
            onChange={(e) => setForm({ ...form, parentName: e.target.value })}
            placeholder="e.g., Shri Ramesh Patel"
            className="mt-1.5 w-full border border-stone-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#134E5E] focus:bg-white focus:outline-none"
          />
          {errors.parentName && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.parentName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enq-phone" className="block text-sm font-medium text-stone-800">
            Contact Mobile Number <span className="text-red-700">*</span>
          </label>
          <input
            id="enq-phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="10-digit mobile number"
            className="mt-1.5 w-full border border-stone-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-mono tabular-nums text-stone-900 focus:border-[#134E5E] focus:bg-white focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enq-class" className="block text-sm font-medium text-stone-800">
            Class Applying For <span className="text-red-700">*</span>
          </label>
          <select
            id="enq-class"
            name="applyingClass"
            value={form.applyingClass}
            onChange={(e) => setForm({ ...form, applyingClass: e.target.value })}
            className="mt-1.5 w-full border border-stone-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#134E5E] focus:bg-white focus:outline-none"
          >
            {CLASS_OPTIONS.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
          {errors.applyingClass && (
            <p className="mt-1 text-xs text-red-700" role="alert">
              {errors.applyingClass}
            </p>
          )}
        </div>

        {!compact && (
          <div className="sm:col-span-2">
            <label htmlFor="enq-village" className="block text-sm font-medium text-stone-800">
              Village / Locality (for Bus Route Guidance)
            </label>
            <input
              id="enq-village"
              name="villageOrLocality"
              type="text"
              value={form.villageOrLocality}
              onChange={(e) => setForm({ ...form, villageOrLocality: e.target.value })}
              placeholder="e.g., Bhathagaon, Kosir, Dansara, Sarangarh"
              className="mt-1.5 w-full border border-stone-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#134E5E] focus:bg-white focus:outline-none"
            />
          </div>
        )}

        <div className="sm:col-span-2">
          <label htmlFor="enq-message" className="block text-sm font-medium text-stone-800">
            Message or Questions for the School Office
          </label>
          <textarea
            id="enq-message"
            name="message"
            rows={compact ? 2 : 3}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Share transport needs, previous class details, or preferred campus visit day..."
            className="mt-1.5 w-full border border-stone-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#134E5E] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-5">
        <p className="text-xs text-stone-500">
          Direct Admission Helpline: <span className="font-mono font-medium text-stone-800">08889994349</span>
        </p>
        <button
          type="submit"
          className="bg-[#134E5E] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0F2D3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#134E5E] whitespace-nowrap shrink-0"
        >
          Submit Enquiry
        </button>
      </div>
    </form>
  );
}

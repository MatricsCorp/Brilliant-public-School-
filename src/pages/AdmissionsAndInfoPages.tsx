import { useState } from 'react';
import { Calendar, ExternalLink, MapPin, Phone } from 'lucide-react';
import { AdmissionEnquiryForm } from '../components/AdmissionEnquiryForm';
import { MediaFrame } from '../components/MediaFrame';
import type { AppRoute } from '../components/Header';
import { SCHOOL_CONFIG } from '../config/schoolConfig';
import { NEWS_AND_EVENTS } from '../data/demoPortalData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useSchoolStore } from '../state/useSchoolStore';

interface AdmissionsAndInfoPagesProps {
  route: '/news-events' | '/admissions' | '/admission-enquiry' | '/notices' | '/contact';
  onNavigate: (route: AppRoute) => void;
}

export function AdmissionsAndInfoPages({ route, onNavigate }: AdmissionsAndInfoPagesProps) {
  const { notices } = useSchoolStore();
  const [noticeFilter, setNoticeFilter] = useState<string>('All');
  const assetById = (id: string) => MEDIA_ASSETS.find((a) => a.id === id);

  if (route === '/news-events') {
    return (
      <div>
        <section className="border-b border-stone-200 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold tracking-widest text-[#134E5E] uppercase">
              School Chronicle
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold text-[#0F2D3A]">
              News & Campus Events
            </h1>
            <p className="mt-4 max-w-2xl text-base text-stone-600">
              Verified public events and community milestones documented by Brilliant Public
              School, Bhathagaon (Kosir).
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
          {NEWS_AND_EVENTS.map((ev) => {
            const media = ev.imageId ? assetById(ev.imageId) : undefined;
            return (
              <article
                key={ev.id}
                className="grid overflow-hidden border border-stone-200 bg-white md:grid-cols-12"
              >
                {media && (
                  <div className="md:col-span-5">
                    <MediaFrame asset={media} className="aspect-[16/10] h-full w-full" />
                  </div>
                )}
                <div className="flex flex-col justify-between p-6 md:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                      <span className="font-semibold text-[#134E5E]">{ev.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{ev.date}</span>
                    </div>
                    <h2 className="mt-2 font-serif text-2xl font-bold text-stone-900">
                      {ev.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-stone-600">{ev.summary}</p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4 text-xs">
                    <span className="text-stone-500">{ev.verifiedSource}</span>
                    {ev.videoUrl && (
                      <a
                        href={ev.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#134E5E] hover:underline"
                      >
                        <span>Watch Original Clip on YouTube</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    );
  }

  if (route === '/notices') {
    const categories = ['All', 'Admissions', 'Academics', 'Events', 'Transport'];
    const visible =
      noticeFilter === 'All' ? notices : notices.filter((n) => n.category === noticeFilter);

    return (
      <div>
        <section className="border-b border-stone-200 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold tracking-widest text-[#134E5E] uppercase">
              Official Bulletin
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold text-[#0F2D3A]">
              Notices & Announcements
            </h1>
            <p className="mt-4 max-w-2xl text-base text-stone-600">
              Announcements published via the Management Portal appear here automatically. Sample
              notices are clearly labeled until live notices are published by the school office.
            </p>

            <div className="mt-7 flex flex-wrap gap-1.5 border border-stone-200 bg-[#FAF9F6] p-1.5 w-fit">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setNoticeFilter(cat)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    noticeFilter === cat
                      ? 'bg-[#134E5E] text-white'
                      : 'text-stone-700 hover:bg-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="divide-y divide-stone-200 border border-stone-200 bg-white">
            {visible.map((notice) => (
              <div key={notice.id} className="p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                  <span className="font-semibold text-[#134E5E]">{notice.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{notice.date}</span>
                  {notice.isDemoContent && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-amber-800">Sample Demonstration Content</span>
                    </>
                  )}
                </div>
                <h2 className="mt-1.5 font-serif text-xl font-bold text-stone-900">
                  {notice.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{notice.summary}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (route === '/admissions') {
    return (
      <div>
        <section className="border-b border-stone-200 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold tracking-widest text-[#134E5E] uppercase">
              Admissions
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold text-[#0F2D3A]">
              Admissions at Brilliant Public School, Kosir
            </h1>
            <p className="mt-4 max-w-2xl text-base text-stone-600">
              Nursery admissions are verified on campus signage. Contact the Bhathagaon school
              office at +91 88899 94349 for exact class availability, age criteria, and fee
              schedules.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="border border-stone-200 bg-white p-6">
              <p className="font-mono text-xs font-semibold text-[#134E5E]">STEP 01</p>
              <h2 className="mt-2 font-serif text-xl font-bold text-stone-900">
                Submit Enquiry or Call
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Complete the Admission Enquiry form or speak with the office desk on +91 88899 94349
                to confirm seats for your child’s class.
              </p>
            </div>
            <div className="border border-stone-200 bg-white p-6">
              <p className="font-mono text-xs font-semibold text-[#134E5E]">STEP 02</p>
              <h2 className="mt-2 font-serif text-xl font-bold text-stone-900">
                Campus Visit & Document Check
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Visit the Bhathagaon, Kosir campus with Birth Certificate, Aadhaar copy, passport
                photographs, and Transfer Certificate (where applicable).
              </p>
            </div>
            <div className="border border-stone-200 bg-white p-6">
              <p className="font-mono text-xs font-semibold text-[#134E5E]">STEP 03</p>
              <h2 className="mt-2 font-serif text-xl font-bold text-stone-900">
                Enrolment & Bus Allocation
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Complete registration formalities at the office and confirm Force Motors bus stop
                coverage if transport is required.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/admission-enquiry')}
              className="bg-[#134E5E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0F2D3A] whitespace-nowrap shrink-0"
            >
              Go to Admission Enquiry Form
            </button>
            <a
              href="tel:+918889994349"
              className="border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-800 hover:bg-stone-50 whitespace-nowrap shrink-0"
            >
              Call +91 88899 94349
            </a>
          </div>
        </section>
      </div>
    );
  }

  if (route === '/admission-enquiry') {
    return (
      <div>
        <section className="border-b border-stone-200 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold tracking-widest text-[#134E5E] uppercase">
              Enquiry Desk
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold text-[#0F2D3A]">
              Admission Enquiry Form
            </h1>
            <p className="mt-4 max-w-2xl text-base text-stone-600">
              Submit student details below to preview our digital admissions workflow. Entries
              appear inside the Management Portal’s Admissions Inbox on this device.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <AdmissionEnquiryForm />
        </section>
      </div>
    );
  }

  // Default: /contact
  return (
    <div>
      <section className="border-b border-stone-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-[#134E5E] uppercase">
            Contact Us
          </p>
          <h1 className="mt-3 font-serif text-4xl font-bold text-[#0F2D3A]">
            Campus Location & Office Contact
          </h1>
          <p className="mt-4 max-w-2xl text-base text-stone-600">
            Reach Brilliant Public School at Bhathagaon, Kosir in District Sarangarh-Bilaigarh,
            Chhattisgarh.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-6 lg:col-span-5">
          <div className="border border-stone-200 bg-white p-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#134E5E]" aria-hidden="true" />
              <div>
                <h2 className="font-serif text-lg font-bold text-stone-900">School Address</h2>
                <p className="mt-1 text-sm leading-relaxed text-stone-600">
                  {SCHOOL_CONFIG.address.full}
                </p>
                <a
                  href={SCHOOL_CONFIG.address.mapQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#134E5E] hover:underline"
                >
                  <span>Directions on Google Maps</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="border border-stone-200 bg-white p-6">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#134E5E]" aria-hidden="true" />
              <div>
                <h2 className="font-serif text-lg font-bold text-stone-900">Phone Numbers</h2>
                <p className="mt-1.5 text-xs font-semibold text-[#0D9488]">
                  Primary Office Number (Verified)
                </p>
                <a
                  href="tel:+918889994349"
                  className="mt-0.5 block font-mono text-base font-semibold tabular-nums text-stone-900 hover:underline"
                >
                  {SCHOOL_CONFIG.contacts.primaryPhone.value}
                </a>
                <p className="mt-3 text-xs font-semibold text-amber-800">
                  Secondary Directory Number (Awaiting Confirmation)
                </p>
                <p className="mt-0.5 font-mono text-sm tabular-nums text-stone-700">
                  {SCHOOL_CONFIG.contacts.secondaryPhone.value}
                </p>
              </div>
            </div>
          </div>

          <div className="border border-stone-200 bg-white p-6">
            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-[#134E5E]" aria-hidden="true" />
              <div>
                <h2 className="font-serif text-lg font-bold text-stone-900">Office Hours</h2>
                <p className="mt-1 text-sm text-stone-600">
                  {SCHOOL_CONFIG.contacts.officeHours.value}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <AdmissionEnquiryForm />
        </div>
      </section>
    </div>
  );
}

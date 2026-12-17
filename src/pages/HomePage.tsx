import { ArrowRight, Bus, Calendar, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { AdmissionEnquiryForm } from '../components/AdmissionEnquiryForm';
import { MediaFrame } from '../components/MediaFrame';
import type { AppRoute } from '../components/Header';
import { SCHOOL_CONFIG } from '../config/schoolConfig';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useSchoolStore } from '../state/useSchoolStore';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

const ACADEMIC_PILLARS = [
  {
    index: '01.',
    title: 'Foundational Learning',
    body: 'Strong early literacy, reading fluency, and number sense starting from Nursery so every child builds confidence early.',
  },
  {
    index: '02.',
    title: 'Practice Over Precept',
    body: 'Guided by the school’s core motto, lessons emphasise regular written practice, recitation, and hands-on understanding.',
  },
  {
    index: '03.',
    title: 'Structured Classroom Discipline',
    body: 'Daily morning assembly, uniform pride, and attentive classroom habits foster responsibility and mutual respect.',
  },
  {
    index: '04.',
    title: 'Critical & Analytical Thinking',
    body: 'Encouraging curiosity, questioning, and step-by-step reasoning across mathematics, science, and environmental studies.',
  },
  {
    index: '05.',
    title: 'Cultural & Civic Values',
    body: 'Active student participation in Republic Day, Independence Day, and local cultural programmes rooted in Chhattisgarh.',
  },
  {
    index: '06.',
    title: 'Parent-School Partnership',
    body: 'Accessible communication with families across Bhathagaon, Kosir, and nearby villages for steady student progress.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const { notices } = useSchoolStore();
  const assetById = (id: string) => MEDIA_ASSETS.find((a) => a.id === id)!;

  const heroPhoto = assetById('bps-republic-day-2026');
  const assemblyBanner = assetById('bps-morning-assembly');
  const busPhoto = assetById('bps-school-bus-fleet');
  const annualStage = assetById('bps-annual-function-stage');
  const directorPhoto = assetById('bps-director-address');
  const culturalVenue = assetById('bps-cultural-annual-day');
  const classroomPlaceholder = assetById('req-classroom-learning');
  const campusPlaceholder = assetById('req-campus-exterior');

  const go = (route: AppRoute) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* B. Hero Section */}
      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl items-stretch gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-widest text-[#134E5E] uppercase">
              Bhathagaon, Kosir · Sarangarh-Bilaigarh, Chhattisgarh
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-[#0F2D3A] sm:text-5xl">
              Practice is Better than Percepts.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
              Welcome to <strong className="font-semibold text-stone-900">Brilliant Public School</strong>,
              an educational institution serving students and families in Kosir, Bhathagaon, and
              across the Sarangarh-Bilaigarh region with discipline, care, and purposeful learning.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-8 sm:gap-4">
              <button
                type="button"
                onClick={() => go('/admission-enquiry')}
                className="inline-flex items-center gap-2 bg-[#134E5E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F2D3A] whitespace-nowrap shrink-0"
              >
                Admission Enquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go('/about')}
                className="border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-800 transition-colors hover:border-stone-400 hover:bg-[#FAF9F6] whitespace-nowrap shrink-0"
              >
                Explore School
              </button>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3 border-t border-stone-200 pt-5 sm:mt-10 sm:grid-cols-3 sm:gap-4 sm:pt-6">
              <div>
                <p className="text-xs text-stone-500">Campus Location</p>
                <p className="mt-0.5 text-sm font-semibold text-stone-900">
                  Bhathagaon, Kosir (496445)
                </p>
              </div>
              <div>
                <p className="text-xs text-stone-500">Verified Helpline</p>
                <p className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-stone-900">
                  +91 88899 94349
                </p>
              </div>
              <div>
                <p className="text-xs text-stone-500">Management Portal</p>
                <button
                  type="button"
                  onClick={() => go('/portal')}
                  className="mt-0.5 text-sm font-semibold text-[#134E5E] underline underline-offset-4 hover:text-[#0F2D3A]"
                >
                  Open Portal Preview
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:col-span-6">
            <div className="flex-1 overflow-hidden border border-stone-200 bg-stone-100">
              <MediaFrame
                asset={heroPhoto}
                priority
                className="aspect-[16/10] w-full lg:h-full lg:aspect-auto"
                onClick={() => go('/gallery')}
              />
            </div>
            <p className="mt-2.5 font-serif text-xs italic text-stone-500">
              Fig. 01 — Students of Brilliant Public School, Bhathagaon (Kosir) during the 26 January
              2026 Republic Day celebration.
            </p>
          </div>
        </div>
      </section>

      {/* C. School Introduction & Authentic Assembly Panorama */}
      <section className="border-b border-stone-200 bg-[#FAF9F6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-widest text-[#134E5E] uppercase">
                Our Institution
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0F2D3A] sm:text-4xl">
                Rooted in Kosir & Bhathagaon, Committed to Everyday Practice
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
                Brilliant Public School brings structured English-medium schooling close to families
                in Bhathagaon, Kosir, and surrounding Sarangarh-Bilaigarh villages—combining morning
                assembly discipline, attentive teaching, and community participation.
              </p>
            </div>
          </div>

          <div className="mt-10 overflow-hidden border border-stone-200 bg-white">
            <MediaFrame asset={assemblyBanner} className="w-full aspect-[21/5] min-h-[160px]" />
            <div className="flex flex-col justify-between gap-2 border-t border-stone-200 px-5 py-3.5 sm:flex-row sm:items-center">
              <p className="font-serif text-xs italic text-stone-600">
                Fig. 02 — Morning school assembly at Brilliant Public School, Kosir · Coral-pink &
                navy uniform with school ID lanyards.
              </p>
              <button
                type="button"
                onClick={() => go('/about')}
                className="text-xs font-semibold text-[#134E5E] hover:underline whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                Read Institution Profile →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* D. Academic Approach */}
      <section className="border-b border-stone-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-[#134E5E] uppercase">
                Academic Philosophy
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0F2D3A]">
                An Education Built Around Steady Daily Growth
              </h2>
            </div>
            <button
              type="button"
              onClick={() => go('/academics')}
              className="text-sm font-semibold text-[#134E5E] hover:underline whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              Explore Academics & Curriculum →
            </button>
          </div>

          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {ACADEMIC_PILLARS.map((item) => (
              <article key={item.index} className="border-t border-stone-200 pt-5">
                <p className="font-mono text-xs font-semibold text-[#134E5E]">{item.index}</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-stone-900">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-600">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* E. Facilities & Verified Transport */}
      <section className="border-b border-stone-200 bg-[#FAF9F6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-[#134E5E] uppercase">
                Campus & Facilities
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0F2D3A]">
                Safe Transport & Evolving Campus Infrastructure
              </h2>
            </div>
            <button
              type="button"
              onClick={() => go('/facilities')}
              className="text-sm font-semibold text-[#134E5E] hover:underline whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              View Facilities & Transport →
            </button>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Verified School Bus Card */}
            <div className="border border-stone-200 bg-white lg:col-span-5">
              <div className="grid sm:grid-cols-2 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <MediaFrame asset={busPhoto} className="aspect-[3/4] w-full h-full" />
                </div>
                <div className="flex flex-col justify-between p-6 lg:col-span-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#0D9488]">
                      <Bus className="h-4 w-4" aria-hidden="true" />
                      <span>Verified Transport Fleet</span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-stone-900">
                      Force Motors School Bus Service
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                      Dedicated yellow school bus service connecting families across Bhathagaon,
                      Kosir, and neighbouring villages safely to the campus.
                    </p>
                  </div>
                  <p className="mt-6 border-t border-stone-100 pt-3 text-xs text-stone-500">
                    Exact village pickup list & timings confirmed through the school office.
                  </p>
                </div>
              </div>
            </div>

            {/* Clean Editorial Placeholders for Unverified Campus/Classroom Photos */}
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              <div className="flex flex-col border border-stone-200 bg-white">
                <MediaFrame asset={campusPlaceholder} className="aspect-[16/10] w-full" />
                <div className="p-5">
                  <h3 className="font-serif text-lg font-semibold text-stone-900">
                    Main Campus & Entrance
                  </h3>
                  <p className="mt-1.5 text-sm text-stone-600">
                    Slot reserved for authentic daylight photography of the school building and
                    gate from management.
                  </p>
                </div>
              </div>

              <div className="flex flex-col border border-stone-200 bg-white">
                <MediaFrame asset={classroomPlaceholder} className="aspect-[16/10] w-full" />
                <div className="p-5">
                  <h3 className="font-serif text-lg font-semibold text-stone-900">
                    Classrooms, Labs & Library
                  </h3>
                  <p className="mt-1.5 text-sm text-stone-600">
                    Dedicated frames awaiting authentic interior photos from the Bhathagaon campus.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. Campus Life & Authentic Celebrations */}
      <section className="border-b border-stone-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-[#134E5E] uppercase">
                Campus Life & Events
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0F2D3A]">
                Celebrations, Community & Student Expression
              </h2>
            </div>
            <div className="flex gap-5">
              <button
                type="button"
                onClick={() => go('/campus-life')}
                className="text-sm font-semibold text-[#134E5E] hover:underline whitespace-nowrap shrink-0"
              >
                Campus Life →
              </button>
              <button
                type="button"
                onClick={() => go('/gallery')}
                className="text-sm font-semibold text-[#134E5E] hover:underline whitespace-nowrap shrink-0"
              >
                Full Photo Gallery →
              </button>
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="border border-stone-200 bg-[#FAF9F6] lg:col-span-5">
              <MediaFrame
                asset={annualStage}
                className="aspect-[16/10] w-full"
                onClick={() => go('/gallery')}
              />
              <div className="p-6">
                <p className="text-xs text-stone-500">Annual Showcase · Bhathagaon, Kosir</p>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-stone-900">
                  Annual Function Evening Stage
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Families and local residents gather each year to celebrate student cultural
                  performances, speeches, and academic recognition.
                </p>
              </div>
            </div>

            <div className="border border-stone-200 bg-[#FAF9F6] lg:col-span-3">
              <MediaFrame
                asset={directorPhoto}
                className="aspect-[3/4] w-full"
                onClick={() => go('/managements-message')}
              />
              <div className="p-5">
                <p className="text-xs text-stone-500">Leadership Address</p>
                <h3 className="mt-1 font-serif text-lg font-semibold text-stone-900">
                  Director’s Annual Remarks
                </h3>
              </div>
            </div>

            <div className="border border-stone-200 bg-[#FAF9F6] lg:col-span-4">
              <MediaFrame
                asset={culturalVenue}
                className="aspect-[16/10] w-full"
                onClick={() => go('/news-events')}
              />
              <div className="p-6">
                <p className="text-xs text-stone-500">Community Participation</p>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-stone-900">
                  Parent & Community Engagement
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Strong family attendance at Annual Day and national observances reflects deep
                  community trust across the Kosir region.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. Latest Notices & Updates */}
      <section className="border-b border-stone-200 bg-[#FAF9F6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-[#134E5E] uppercase">
                Notice Board
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#0F2D3A]">
                Latest Notices & Announcements
              </h2>
            </div>
            <button
              type="button"
              onClick={() => go('/notices')}
              className="text-sm font-semibold text-[#134E5E] hover:underline whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              View All Notices →
            </button>
          </div>

          <div className="mt-8 divide-y divide-stone-200 border border-stone-200 bg-white">
            {notices.slice(0, 4).map((notice) => (
              <div
                key={notice.id}
                className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-start"
              >
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                    <span className="font-semibold text-[#134E5E]">{notice.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{notice.date}</span>
                    {notice.isDemoContent && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-amber-800">Sample Demonstration Notice</span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-serif text-lg font-semibold text-stone-900">
                    {notice.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                    {notice.summary}
                  </p>
                </div>
                <Calendar className="hidden h-5 w-5 shrink-0 text-stone-300 sm:block" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G & I. Admissions Enquiry + Campus Contact */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest text-[#134E5E] uppercase">
              Admissions & Campus Visit
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#0F2D3A]">
              Visit Bhathagaon Campus or Submit an Enquiry
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base">
              Families seeking Nursery and primary admissions near Kosir, Bhathagaon, Dansara, or
              Sarangarh can contact the school office directly or test our digital admission
              enquiry workflow here.
            </p>

            <dl className="mt-8 space-y-5 border-t border-stone-200 pt-6 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#134E5E]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-stone-900">Campus Address</dt>
                  <dd className="mt-0.5 text-stone-600">{SCHOOL_CONFIG.address.full}</dd>
                  <a
                    href={SCHOOL_CONFIG.address.mapQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-xs font-semibold text-[#134E5E] underline underline-offset-4"
                  >
                    Open Directions on Google Maps
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#134E5E]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-stone-900">Verified Office Helpline</dt>
                  <dd className="mt-0.5 font-mono font-medium tabular-nums text-stone-900">
                    <a href="tel:+918889994349" className="hover:underline">
                      {SCHOOL_CONFIG.contacts.primaryPhone.value}
                    </a>
                  </dd>
                  <dd className="mt-1 text-xs text-stone-500">
                    {SCHOOL_CONFIG.contacts.primaryPhone.source}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#134E5E]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-stone-900">Institutional Transparency</dt>
                  <dd className="mt-0.5 text-stone-600">
                    All unverified school particulars remain clearly labeled for management review
                    rather than fabricated.{' '}
                    <button
                      type="button"
                      onClick={() => go('/about')}
                      className="font-semibold text-[#134E5E] underline underline-offset-4"
                    >
                      Review verification checklist
                    </button>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <AdmissionEnquiryForm compact />
          </div>
        </div>
      </section>
    </div>
  );
}

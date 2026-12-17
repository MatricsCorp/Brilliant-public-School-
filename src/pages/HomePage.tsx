import { ArrowRight, Bus, Calendar, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { AdmissionEnquiryForm } from '../components/AdmissionEnquiryForm';
import type { AppRoute } from '../components/Header';
import { HeroShowcase } from '../components/HeroShowcase';
import { MediaFrame } from '../components/MediaFrame';
import { Reveal } from '../components/MotionReveal';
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
      {/* A / B. Architectural Deep-Navy Hero with Interactive Animated Stage */}
      <section className="architectural-hero-bg relative overflow-hidden border-b border-[#C89B3C]/25 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="hero-enter-1 text-xs font-semibold tracking-widest text-[#E0B85C] uppercase">
              Bhathagaon, Kosir · Sarangarh-Bilaigarh, Chhattisgarh
            </p>
            <h1 className="hero-enter-2 mt-3 font-serif text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
              Practice is Better than Percepts.
            </h1>
            <div
              className="hero-rule-animate mt-5 h-[2px] w-24 bg-[#C89B3C]"
              aria-hidden="true"
            />
            <p className="hero-enter-3 mt-5 max-w-xl text-base leading-relaxed text-stone-200 sm:text-lg">
              Welcome to{' '}
              <strong className="font-semibold text-white">Brilliant Public School</strong>, an
              educational institution serving students and families in Kosir, Bhathagaon, and across
              the Sarangarh-Bilaigarh region with discipline, care, and purposeful learning.
            </p>

            <div className="hero-enter-4 mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8 sm:gap-4">
              <button
                type="button"
                onClick={() => go('/admission-enquiry')}
                className="inline-flex items-center gap-2 bg-[#C89B3C] px-6 py-3 text-sm font-bold text-[#081B24] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E0B85C] whitespace-nowrap shrink-0"
              >
                Admission Enquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go('/about')}
                className="border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E0B85C] hover:bg-white/10 whitespace-nowrap shrink-0"
              >
                Explore School
              </button>
            </div>

            <div className="hero-enter-4 mt-8 grid grid-cols-1 gap-3.5 border-t border-white/15 pt-5 sm:mt-10 sm:grid-cols-3 sm:gap-5 sm:pt-6">
              <div>
                <p className="text-xs text-stone-400">Campus Location</p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  Bhathagaon, Kosir (496445)
                </p>
              </div>
              <div>
                <p className="text-xs text-stone-400">Verified Helpline</p>
                <a
                  href="tel:+918889994349"
                  className="mt-0.5 inline-block font-mono text-sm font-semibold tabular-nums text-[#E0B85C] hover:underline"
                >
                  +91 88899 94349
                </a>
              </div>
              <div>
                <p className="text-xs text-stone-400">Management Portal</p>
                <button
                  type="button"
                  onClick={() => go('/portal')}
                  className="mt-0.5 text-sm font-semibold text-teal-300 underline decoration-teal-400/50 underline-offset-4 transition-colors hover:text-white"
                >
                  Open Portal Preview
                </button>
              </div>
            </div>
          </div>

          <div className="hero-enter-2 lg:col-span-6">
            <HeroShowcase onExploreGallery={() => go('/gallery')} />
          </div>
        </div>
      </section>

      {/* C. School Introduction & Authentic Assembly Panorama */}
      <section className="border-b border-stone-200 bg-[#FAF9F6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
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
          </Reveal>

          <Reveal delayMs={100}>
            <div className="editorial-card-lift mt-10 overflow-hidden border border-stone-200 bg-white">
              <MediaFrame
                asset={assemblyBanner}
                className="aspect-[21/5] w-full min-h-[160px]"
                onClick={() => go('/gallery')}
              />
              <div className="flex flex-col justify-between gap-2 border-t border-stone-200 px-5 py-3.5 sm:flex-row sm:items-center">
                <p className="font-serif text-xs italic text-stone-600">
                  Fig. 01 — Morning school assembly at Brilliant Public School, Kosir · Coral-pink &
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
          </Reveal>
        </div>
      </section>

      {/* D. Academic Approach */}
      <section className="border-b border-stone-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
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
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ACADEMIC_PILLARS.map((item, idx) => (
              <Reveal key={item.index} delayMs={idx * 55}>
                <article className="editorial-card-lift group relative h-full border border-stone-200 bg-[#FAF9F6] p-6">
                  <div
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#C89B3C] transition-transform duration-300 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-xs font-semibold text-[#134E5E]">{item.index}</p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-stone-900">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* E. Facilities & Verified Transport */}
      <section className="border-b border-stone-200 bg-[#F3F1EC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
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
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Verified School Bus Card */}
            <Reveal className="lg:col-span-5" delayMs={60}>
              <div className="editorial-card-lift h-full overflow-hidden border border-stone-200 bg-white">
                <div className="grid h-full sm:grid-cols-2 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <MediaFrame
                      asset={busPhoto}
                      className="aspect-[3/4] h-full w-full"
                      onClick={() => go('/facilities')}
                    />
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
            </Reveal>

            {/* Clean Editorial Placeholders for Unverified Campus/Classroom Photos */}
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              <Reveal delayMs={120}>
                <div className="editorial-card-lift flex h-full flex-col border border-stone-200 bg-white">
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
              </Reveal>

              <Reveal delayMs={180}>
                <div className="editorial-card-lift flex h-full flex-col border border-stone-200 bg-white">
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
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* F. Deep Midnight Showcase — Campus Life & Authentic Celebrations */}
      <section className="architectural-hero-bg border-b border-white/10 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#E0B85C] uppercase">
                  Campus Life & Events
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold text-white">
                  Celebrations, Community & Student Expression
                </h2>
              </div>
              <div className="flex gap-5">
                <button
                  type="button"
                  onClick={() => go('/campus-life')}
                  className="text-sm font-semibold text-[#E0B85C] hover:underline whitespace-nowrap shrink-0"
                >
                  Campus Life →
                </button>
                <button
                  type="button"
                  onClick={() => go('/gallery')}
                  className="text-sm font-semibold text-teal-300 hover:underline whitespace-nowrap shrink-0"
                >
                  Full Photo Gallery →
                </button>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5" delayMs={60}>
              <div className="group h-full overflow-hidden border border-white/15 bg-[#081B24]/85 transition-colors hover:border-[#C89B3C]/60">
                <MediaFrame
                  asset={annualStage}
                  className="aspect-[16/10] w-full"
                  onClick={() => go('/gallery')}
                />
                <div className="p-6">
                  <p className="text-xs text-[#E0B85C]">Annual Showcase · Bhathagaon, Kosir</p>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold text-white">
                    Annual Function Evening Stage
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-300">
                    Families and local residents gather each year to celebrate student cultural
                    performances, speeches, and academic recognition.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-3" delayMs={120}>
              <div className="group h-full overflow-hidden border border-white/15 bg-[#081B24]/85 transition-colors hover:border-[#C89B3C]/60">
                <MediaFrame
                  asset={directorPhoto}
                  className="aspect-[3/4] w-full"
                  onClick={() => go('/managements-message')}
                />
                <div className="p-5">
                  <p className="text-xs text-[#E0B85C]">Leadership Address</p>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-white">
                    Director’s Annual Remarks
                  </h3>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-4" delayMs={180}>
              <div className="group h-full overflow-hidden border border-white/15 bg-[#081B24]/85 transition-colors hover:border-[#C89B3C]/60">
                <MediaFrame
                  asset={culturalVenue}
                  className="aspect-[16/10] w-full"
                  onClick={() => go('/news-events')}
                />
                <div className="p-6">
                  <p className="text-xs text-[#E0B85C]">Community Participation</p>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold text-white">
                    Parent & Community Engagement
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-300">
                    Strong family attendance at Annual Day and national observances reflects deep
                    community trust across the Kosir region.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* H. Latest Notices & Updates */}
      <section className="border-b border-stone-200 bg-[#FAF9F6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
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
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-8 divide-y divide-stone-200 border border-stone-200 bg-white">
              {notices.slice(0, 4).map((notice) => (
                <div
                  key={notice.id}
                  className="flex flex-col justify-between gap-4 p-6 transition-colors hover:bg-[#FAF9F6] sm:flex-row sm:items-start"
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
                  <Calendar
                    className="hidden h-5 w-5 shrink-0 text-stone-300 sm:block"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* G & I. Admissions Enquiry + Campus Contact */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-5">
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
          </Reveal>

          <Reveal className="lg:col-span-7" delayMs={100}>
            <AdmissionEnquiryForm compact />
          </Reveal>
        </div>
      </section>
    </div>
  );
}

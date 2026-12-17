import { CheckCircle2, Clock } from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import type { AppRoute } from '../components/Header';
import { SCHOOL_CONFIG } from '../config/schoolConfig';
import { MEDIA_ASSETS } from '../data/mediaAssets';

interface AboutPagesProps {
  route: '/about' | '/vision-mission' | '/principals-message' | '/managements-message';
  onNavigate: (route: AppRoute) => void;
}

function PageHeader({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="border-b border-stone-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-widest text-[#134E5E] uppercase">{kicker}</p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-[#0F2D3A] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

export function AboutPages({ route, onNavigate }: AboutPagesProps) {
  const assetById = (id: string) => MEDIA_ASSETS.find((a) => a.id === id)!;

  if (route === '/vision-mission') {
    return (
      <div>
        <PageHeader
          kicker="Guiding Purpose"
          title="Vision, Mission & Educational Motto"
          subtitle="Guided by the published institutional motto — “Practice is Better than Percepts” — Brilliant Public School, Kosir focuses on steady character, daily habit, and practical learning."
        />
        <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="border-y border-stone-300 py-10 text-center">
            <p className="text-xs font-semibold tracking-widest text-stone-500 uppercase">
              Institutional Motto
            </p>
            <blockquote className="mt-3 font-serif text-3xl italic text-[#0F2D3A] sm:text-4xl">
              “{SCHOOL_CONFIG.motto}”
            </blockquote>
            <p className="mt-3 text-xs text-stone-500">
              Verified on official domain brilliantpublicschool.co.in
            </p>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <div className="border border-stone-200 bg-white p-8">
              <p className="font-mono text-xs font-semibold text-[#134E5E]">01 · VISION</p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-stone-900">
                Accessible Quality Schooling in Sarangarh-Bilaigarh
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                To nurture disciplined, curious, and confident young learners in Bhathagaon, Kosir,
                and surrounding villages by making consistent English-medium education accessible
                close to home.
              </p>
            </div>

            <div className="border border-stone-200 bg-white p-8">
              <p className="font-mono text-xs font-semibold text-[#134E5E]">02 · MISSION</p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-stone-900">
                Consistent Daily Practice & Community Values
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                To pair foundational academics with structured daily routines, moral assemblies,
                cultural expression, and attentive teacher-parent communication.
              </p>
            </div>
          </div>

          <div className="mt-10 border border-stone-200 bg-[#F3F1EC] p-6 text-sm text-stone-700">
            <strong className="text-stone-900">Note for Management:</strong> Formal signed Vision
            and Mission wording from the school’s trust/society charter can replace this summary
            directly in <span className="font-mono text-xs">schoolConfig.ts</span>.
          </div>
        </section>
      </div>
    );
  }

  if (route === '/principals-message') {
    const placeholderPortrait = assetById('req-faculty-leadership');
    return (
      <div>
        <PageHeader
          kicker="Academic Leadership"
          title="Principal’s Message"
          subtitle="A dedicated space for the Principal of Brilliant Public School, Bhathagaon (Kosir) to address students, parents, and educators."
        />
        <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <MediaFrame asset={placeholderPortrait} className="aspect-[3/4] w-full" />
              <div className="mt-4 border-t border-stone-200 pt-3">
                <p className="font-serif text-lg font-semibold text-stone-900">
                  {SCHOOL_CONFIG.institutionalProfile.principal.name}
                </p>
                <p className="text-xs text-stone-500">
                  {SCHOOL_CONFIG.institutionalProfile.principal.qualification}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="border border-stone-200 bg-white p-8">
                <p className="text-xs font-semibold tracking-wider text-amber-800 uppercase">
                  Draft Template · Awaiting Principal’s Verified Text & Name
                </p>
                <div className="mt-5 space-y-4 font-serif text-base leading-relaxed text-stone-700">
                  <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:text-[#0F2D3A]">
                    Dear Parents and Students, at Brilliant Public School in Bhathagaon, Kosir, we
                    believe that true learning is shaped every single day through patience,
                    discipline, and consistent practice.
                  </p>
                  <p>
                    From our morning assembly to classroom exercises and annual cultural
                    celebrations, our aim is to help every child grow in confidence, respectful
                    conduct, and foundational knowledge.
                  </p>
                  <p className="border-t border-stone-200 pt-4 font-sans text-xs text-stone-500">
                    Management Confirmation Needed: Please provide the Principal’s full name,
                    qualifications, formal portrait photograph, and official signed message to
                    publish here.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (route === '/managements-message') {
    const directorPhoto = assetById('bps-director-address');
    return (
      <div>
        <PageHeader
          kicker="School Leadership"
          title="Management’s Message"
          subtitle="Leadership vision and community stewardship for Brilliant Public School, Bhathagaon, Kosir."
        />
        <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="border border-stone-200 bg-white">
                <MediaFrame asset={directorPhoto} className="aspect-[3/4] w-full" />
                <div className="p-4">
                  <p className="font-serif text-lg font-semibold text-stone-900">
                    {SCHOOL_CONFIG.institutionalProfile.director.name}
                  </p>
                  <p className="text-xs text-stone-600">
                    {SCHOOL_CONFIG.institutionalProfile.director.role}
                  </p>
                  <p className="mt-2 text-xs text-stone-500">
                    Photographed addressing families on stage at the Annual Function, Bhathagaon
                    Kosir.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-stone-200 bg-white p-8">
                <p className="text-xs font-semibold tracking-wider text-[#134E5E] uppercase">
                  Leadership Note · Editable for Final Publication
                </p>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-stone-700">
                  <p>
                    Brilliant Public School was established to serve families across Bhathagaon,
                    Kosir, and the wider Sarangarh-Bilaigarh belt with dependable schooling, safe
                    transport connectivity, and strong moral grounding.
                  </p>
                  <p>
                    Guided by our motto <em>“{SCHOOL_CONFIG.motto}”</em>, school management
                    continues to invest in student transport, organized campus celebrations, and
                    modern digital tools for parents and faculty.
                  </p>
                  <p className="border-t border-stone-200 pt-4 text-xs text-stone-500">
                    Management Confirmation Needed: Confirm the Director’s & Management Committee’s
                    official names, designations, and approved statement text.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Default: /about
  const assemblyBanner = assetById('bps-morning-assembly');
  return (
    <div>
      <PageHeader
        kicker="Institutional Profile"
        title="About Brilliant Public School, Kosir"
        subtitle="Serving Bhathagaon, Kosir, and District Sarangarh-Bilaigarh (PIN 496445), Chhattisgarh."
      />

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="overflow-hidden border border-stone-200 bg-white">
          <MediaFrame asset={assemblyBanner} className="aspect-[21/6] w-full min-h-[150px]" />
          <div className="p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-bold text-[#0F2D3A]">
              Who We Are
            </h2>
            <p className="mt-3 text-base leading-relaxed text-stone-600">
              Brilliant Public School ({SCHOOL_CONFIG.hindiName}) is a co-educational school
              located at Bhathagaon, Kosir in Sarangarh-Bilaigarh district, Chhattisgarh. Known
              for community-engaged annual functions, national day celebrations, disciplined morning
              assemblies, and dedicated school bus transport, the institution focuses on bringing
              dependable education to local families.
            </p>
            <p className="mt-3 text-sm text-stone-500">
              Note: This website is dedicated solely to the Bhathagaon / Kosir institution and
              intentionally excludes unrelated schools sharing the name in Bilaspur, Korba, or
              Ambikapur.
            </p>
          </div>
        </div>

        {/* Institutional Verification Audit for Management */}
        <div className="mt-12 border border-stone-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#134E5E] uppercase">
                Data Transparency & Audit
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-stone-900">
                Information Requiring School Management Confirmation
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/gallery')}
              className="text-xs font-semibold text-[#134E5E] underline underline-offset-4 whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              View Photo Readiness Checklist →
            </button>
          </div>

          <div className="mt-4 divide-y divide-stone-200">
            <div className="flex items-start justify-between gap-4 py-3.5">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-stone-900">
                    School Name, Motto, Bhathagaon Kosir Address & Helpline (+91 88899 94349)
                  </p>
                  <p className="text-xs text-stone-500">
                    Verified from brilliantpublicschool.co.in and official @brilliantpublicschoolkosir media
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-[#0D9488] whitespace-nowrap">Verified</span>
            </div>

            {SCHOOL_CONFIG.unverifiedChecklist.map((row) => (
              <div key={row.item} className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center">
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                  <p className="text-sm text-stone-800">{row.item}</p>
                </div>
                <span className="text-xs font-medium text-amber-800 sm:text-right">
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

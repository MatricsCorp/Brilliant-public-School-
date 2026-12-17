import { Bus, CheckCircle2 } from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import type { AppRoute } from '../components/Header';
import { SCHOOL_CONFIG } from '../config/schoolConfig';
import { DEMO_TIMETABLE } from '../data/demoPortalData';
import { MEDIA_ASSETS } from '../data/mediaAssets';

interface AcademicsAndFacilitiesPagesProps {
  route: '/academics' | '/curriculum' | '/facilities' | '/campus-life' | '/sports-activities';
  onNavigate: (route: AppRoute) => void;
}

export function AcademicsAndFacilitiesPages({
  route,
  onNavigate,
}: AcademicsAndFacilitiesPagesProps) {
  const assetById = (id: string) => MEDIA_ASSETS.find((a) => a.id === id)!;

  if (route === '/curriculum') {
    return (
      <div>
        <section className="border-b border-stone-200 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold tracking-widest text-[#134E5E] uppercase">
              Curriculum Framework
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold text-[#0F2D3A]">
              Structured Subject Progression & Daily Timetable
            </h1>
            <p className="mt-4 max-w-2xl text-base text-stone-600">
              Nursery admissions are confirmed at the Bhathagaon campus. Exact upper-grade
              affiliation details (CGBSE / CBSE) and subject streams await confirmation from school
              management.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="border border-stone-200 bg-white p-6">
              <p className="font-mono text-xs font-semibold text-[#134E5E]">FOUNDATIONAL</p>
              <h2 className="mt-2 font-serif text-xl font-bold text-stone-900">
                Pre-Primary (Nursery – KG)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Phonics, early numeracy, storytelling, drawing, motor skills, and cheerful morning
                habits. Nursery intake confirmed via campus signage.
              </p>
            </div>

            <div className="border border-stone-200 bg-white p-6">
              <p className="font-mono text-xs font-semibold text-[#134E5E]">PRIMARY</p>
              <h2 className="mt-2 font-serif text-xl font-bold text-stone-900">
                Classes I – V (Scope Confirmable)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                English, Hindi, Mathematics, Environmental Studies, General Knowledge, and moral
                education focused on reading & written fluency.
              </p>
            </div>

            <div className="border border-stone-200 bg-white p-6">
              <p className="font-mono text-xs font-semibold text-[#134E5E]">MIDDLE & BEYOND</p>
              <h2 className="mt-2 font-serif text-xl font-bold text-stone-900">
                Upper Classes (Pending Confirmation)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Exact highest class offered (Class VIII / X / XII) and board affiliation code will
                be published once verified by the Principal’s office.
              </p>
            </div>
          </div>

          {/* Sample Timetable Table */}
          <div className="mt-12 border border-stone-200 bg-white">
            <div className="flex flex-col justify-between gap-2 border-b border-stone-200 p-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-serif text-2xl font-bold text-stone-900">
                  Illustrative Daily Academic Schedule (Sample)
                </h2>
                <p className="mt-1 text-xs text-amber-800">
                  Demonstration timetable — exact summer/winter timings to be confirmed by school office.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/portal')}
                className="text-xs font-semibold text-[#134E5E] underline underline-offset-4 whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                Manage in Portal →
              </button>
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
                    <tr key={slot.period} className="hover:bg-[#FAF9F6]">
                      <td className="px-5 py-3 font-medium text-stone-900">{slot.period}</td>
                      <td className="px-5 py-3 font-mono text-xs tabular-nums text-stone-600">
                        {slot.time}
                      </td>
                      <td className="px-5 py-3 text-stone-700">{slot.monTue}</td>
                      <td className="px-5 py-3 text-stone-700">{slot.wedThu}</td>
                      <td className="px-5 py-3 text-stone-700">{slot.friSat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (route === '/facilities') {
    const busPhoto = assetById('bps-school-bus-fleet');
    const campusReq = assetById('req-campus-exterior');
    const labsReq = assetById('req-labs-library');
    const sportsReq = assetById('req-sports-playground');

    return (
      <div>
        <section className="border-b border-stone-200 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold tracking-widest text-[#134E5E] uppercase">
              Infrastructure & Student Services
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold text-[#0F2D3A]">
              Facilities & School Transport
            </h1>
            <p className="mt-4 max-w-2xl text-base text-stone-600">
              Verified transport capability combined with transparent facility slots awaiting
              verified on-campus photographs from school management.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
          {/* Verified Bus Transport */}
          <div className="grid overflow-hidden border border-stone-200 bg-white md:grid-cols-12">
            <div className="md:col-span-5">
              <MediaFrame asset={busPhoto} className="aspect-[3/4] h-full w-full" />
            </div>
            <div className="flex flex-col justify-center p-8 md:col-span-7">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0D9488]">
                <Bus className="h-4 w-4" aria-hidden="true" />
                <span>Verified Facility</span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-bold text-stone-900">
                Dedicated Force Motors School Bus Fleet
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                {SCHOOL_CONFIG.institutionalProfile.transportSummary.value}. Documented directly on
                the school’s official channel, supporting safe daily commute for families from
                Bhathagaon, Kosir, and nearby rural corridors.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-stone-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                  <span>High-visibility yellow school bus specification</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                  <span>Village pickup confirmation available via +91 88899 94349</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="border border-stone-200 bg-white">
              <MediaFrame asset={campusReq} className="aspect-[16/10] w-full" />
              <div className="p-5">
                <h3 className="font-serif text-lg font-semibold text-stone-900">
                  School Building & Classrooms
                </h3>
                <p className="mt-1.5 text-sm text-stone-600">
                  Slot prepared for daylight photographs of the Bhathagaon campus facade and
                  ventilated classrooms.
                </p>
              </div>
            </div>

            <div className="border border-stone-200 bg-white">
              <MediaFrame asset={labsReq} className="aspect-[16/10] w-full" />
              <div className="p-5">
                <h3 className="font-serif text-lg font-semibold text-stone-900">
                  Laboratories & Library
                </h3>
                <p className="mt-1.5 text-sm text-stone-600">
                  Awaiting verified inventory and photos of Computer Lab, Science Lab, and Reading
                  Library before listing specific capacities.
                </p>
              </div>
            </div>

            <div className="border border-stone-200 bg-white">
              <MediaFrame asset={sportsReq} className="aspect-[16/10] w-full" />
              <div className="p-5">
                <h3 className="font-serif text-lg font-semibold text-stone-900">
                  Outdoor Playground
                </h3>
                <p className="mt-1.5 text-sm text-stone-600">
                  Morning assembly ground verified; dedicated sports ground photographs requested
                  from management.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (route === '/campus-life' || route === '/sports-activities') {
    const isSports = route === '/sports-activities';
    const republicPhoto = assetById('bps-republic-day-2026');
    const stagePhoto = assetById('bps-annual-function-stage');
    const culturalPhoto = assetById('bps-cultural-annual-day');
    const sportsReq = assetById('req-sports-playground');

    return (
      <div>
        <section className="border-b border-stone-200 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold tracking-widest text-[#134E5E] uppercase">
              {isSports ? 'Co-Curricular & Athletics' : 'Student Experience'}
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold text-[#0F2D3A]">
              {isSports ? 'Sports, Cultural & Co-Curricular Activities' : 'Campus Life at Kosir'}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-stone-600">
              {isSports
                ? 'Cultural stage performances, annual winter excursions, and physical training form an active part of school life alongside classroom academics.'
                : 'From disciplined morning assemblies to joyful Annual Functions and national day celebrations, student life balances routine with creative expression.'}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <article className="border border-stone-200 bg-white">
              <MediaFrame asset={republicPhoto} className="aspect-[16/10] w-full" />
              <div className="p-6">
                <p className="text-xs font-semibold text-[#134E5E]">26 January 2026 · Verified</p>
                <h2 className="mt-1.5 font-serif text-xl font-bold text-stone-900">
                  Republic Day & Independence Day Celebrations
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Students participate enthusiastically in flag hoisting, decorated tableau floats,
                  speeches, and patriotic cultural presentations in Bhathagaon and Kosir.
                </p>
              </div>
            </article>

            <article className="border border-stone-200 bg-white">
              <MediaFrame asset={stagePhoto} className="aspect-[16/10] w-full" />
              <div className="p-6">
                <p className="text-xs font-semibold text-[#134E5E]">Annual Showcase · Verified</p>
                <h2 className="mt-1.5 font-serif text-xl font-bold text-stone-900">
                  Annual Function & Stage Performances
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Chhattisgarhi folk dances, drama, student anchoring, and awards night attended
                  by hundreds of proud parents and local guests.
                </p>
              </div>
            </article>

            <article className="border border-stone-200 bg-white">
              <MediaFrame asset={culturalPhoto} className="aspect-[16/10] w-full" />
              <div className="p-6">
                <p className="text-xs font-semibold text-[#134E5E]">Excursions & Cultural Arts</p>
                <h2 className="mt-1.5 font-serif text-xl font-bold text-stone-900">
                  Annual Winter Excursions & Assemblies
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Educational winter trips and structured morning assemblies build camaraderie,
                  responsibility, and real-world observation beyond textbooks.
                </p>
              </div>
            </article>

            <article className="border border-stone-200 bg-white">
              <MediaFrame asset={sportsReq} className="aspect-[16/10] w-full" />
              <div className="p-6">
                <p className="text-xs font-semibold text-amber-800">Sports Photo Requested</p>
                <h2 className="mt-1.5 font-serif text-xl font-bold text-stone-900">
                  Athletics & Playground Activities
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  We have reserved this spotlight for authentic Annual Sports Day, track, kabaddi,
                  or kho-kho photographs once shared by school management.
                </p>
              </div>
            </article>
          </div>
        </section>
      </div>
    );
  }

  // Default: /academics
  const classroomReq = assetById('req-classroom-learning');
  return (
    <div>
      <section className="border-b border-stone-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-[#134E5E] uppercase">
            Academics
          </p>
          <h1 className="mt-3 font-serif text-4xl font-bold text-[#0F2D3A]">
            Academic Approach & Teaching Standards
          </h1>
          <p className="mt-4 max-w-2xl text-base text-stone-600">
            Grounded in the institutional motto “{SCHOOL_CONFIG.motto}”, classroom instruction
            focuses on daily guided practice, clear fundamentals, and individual student support.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <MediaFrame asset={classroomReq} className="aspect-[16/10] w-full border border-stone-200" />
            <p className="mt-2.5 font-serif text-xs italic text-stone-500">
              Classroom interior photograph slot reserved for authentic Bhathagaon campus photo.
            </p>
          </div>
          <div className="space-y-4 lg:col-span-6">
            <h2 className="font-serif text-2xl font-bold text-stone-900">
              Consistent Practice, Regular Assessment
            </h2>
            <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
              Rather than rote memorization, teachers encourage daily notebook practice, reading
              aloud, regular classwork checks, and supportive parent-teacher reviews so learning
              gaps are addressed promptly.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/curriculum')}
                className="bg-[#134E5E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F2D3A] whitespace-nowrap shrink-0"
              >
                View Curriculum & Timetable
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/admission-enquiry')}
                className="border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 hover:bg-stone-50 whitespace-nowrap shrink-0"
              >
                Admission Enquiry
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export interface VerifiableField {
  value: string;
  verified: boolean;
  source?: string;
  note?: string;
}

export const SCHOOL_CONFIG = {
  name: 'Brilliant Public School',
  hindiName: 'ब्रिलियंट पब्लिक स्कूल',
  shortName: 'BPS',
  fullTitle: 'Brilliant Public School, Kosir',
  motto: 'Practice is Better than Percepts',
  tagline: 'Bhathagaon, Kosir · District Sarangarh-Bilaigarh, Chhattisgarh',
  establishedNote: 'Establishment year pending confirmation from school management',
  address: {
    line1: 'Bhathagaon, Kosir',
    line2: 'Tehsil Sarangarh, District Sarangarh-Bilaigarh',
    state: 'Chhattisgarh',
    pincode: '496445',
    country: 'India',
    full: 'Bhathagaon, Kosir, District Sarangarh-Bilaigarh, Chhattisgarh 496445, India',
    directionsNote: 'Located on the Bhathagaon–Kosir road corridor in Sarangarh-Bilaigarh district (PIN 496445).',
    mapQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Brilliant+Public+School+Bhathagaon+Kosir+Sarangarh+Chhattisgarh+496445',
  },
  contacts: {
    primaryPhone: {
      value: '+91 88899 94349',
      raw: '08889994349',
      verified: true,
      source: 'Verified on official stage banner displayed during Annual Function (@brilliantpublicschoolkosir)',
    } as VerifiableField,
    secondaryPhone: {
      value: '+91 88899 06406',
      raw: '08889906406',
      verified: false,
      note: 'Publicly listed secondary directory number; awaiting direct confirmation from school office.',
    } as VerifiableField,
    email: {
      value: 'admissions@brilliantpublicschool.co.in (Placeholder — Confirm Official Email)',
      verified: false,
      note: 'Official email address not published on website; confirm before enabling live mail routing.',
    } as VerifiableField,
    officeHours: {
      value: 'Monday – Saturday · Confirm exact school timings with office',
      verified: false,
      note: 'Exact seasonal assembly and office timings to be confirmed by school management.',
    } as VerifiableField,
  },
  digitalPresence: {
    website: 'https://brilliantpublicschool.co.in/',
    youtube: 'https://www.youtube.com/@brilliantpublicschoolkosir',
    youtubeHandle: '@brilliantpublicschoolkosir',
    justdialListing: 'https://www.justdial.com/Raigarh-Chhattisgarh/Brilliant-Public-School-At-Bhathagaon-Sarangarh-Kosir/9999P7762-7762-221126213050-M9F1_BZDET',
  },
  institutionalProfile: {
    medium: {
      value: 'English Medium (Nursery onwards)',
      verified: true,
      source: 'Nursery Admissions banner visible on Bhathagaon campus boundary wall and local school directories',
    } as VerifiableField,
    classesOffered: {
      value: 'Nursery & Primary onwards (Exact upper grade range awaiting management confirmation)',
      verified: false,
      note: 'Nursery admission confirmed via campus wall signage; full class span (e.g., up to Class VIII / X / XII) requires confirmation.',
    } as VerifiableField,
    affiliation: {
      value: 'Board Affiliation & UDISE+ Code — Pending School Confirmation',
      verified: false,
      note: 'Do not assume CGBSE or CBSE affiliation number until management provides official affiliation certificate.',
    } as VerifiableField,
    principal: {
      name: '[Principal Name — To Be Confirmed]',
      qualification: '[Qualification & Tenure — To Be Confirmed]',
      verified: false,
    },
    director: {
      name: '[Director Name — To Be Confirmed]',
      role: 'Director, Brilliant Public School, Bhathagaon (Kosir)',
      verified: false,
      note: 'Director’s stage address photographed at Annual Function (@brilliantpublicschoolkosir); formal name & biography pending confirmation.',
    },
    uniformIdentity: {
      value: 'Coral-pink collared shirts with navy/checkered skirts & shorts, formal tie and school ID lanyard',
      verified: true,
      source: 'Observed directly in official Morning Assembly photograph (@brilliantpublicschoolkosir channel banner)',
    } as VerifiableField,
    transportSummary: {
      value: 'Dedicated yellow Force Motors Traveller school bus service',
      verified: true,
      source: 'Official bus delivery documentation published on @brilliantpublicschoolkosir',
    } as VerifiableField,
  },
  unverifiedChecklist: [
    { item: 'Year of Establishment & Registration Number', status: 'Pending confirmation' },
    { item: 'Board Affiliation (CGBSE / CBSE) & Affiliation / UDISE+ Code', status: 'Pending confirmation' },
    { item: 'Exact Grade Levels Offered (Nursery to Class VIII / X / XII)', status: 'Nursery confirmed; upper classes pending' },
    { item: 'Principal & Director Full Names, Designations & Signed Messages', status: 'Director stage photo verified; names pending' },
    { item: 'Verified Secondary Contact (+91 88899 06406) & Official School Email', status: '08889994349 verified on stage banner; 08889906406 & email pending' },
    { item: 'Total Student Strength, Classrooms Count & Faculty Roster', status: 'Demo figures shown in Management Portal only' },
    { item: 'Campus Facilities Specifications (Science Lab, Computer Lab, Library)', status: 'Awaiting inspection & photos' },
    { item: 'School Bus Routes, Pickup Villages & Annual Fee Structure', status: 'Bus fleet verified; route map & fee schedule pending' },
    { item: 'Verified Facebook Page & Instagram Handle (if active)', status: 'YouTube @brilliantpublicschoolkosir & website verified' },
  ],
} as const;

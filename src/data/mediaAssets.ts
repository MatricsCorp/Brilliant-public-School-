export type AssetCategory =
  | 'branding'
  | 'campus'
  | 'classrooms'
  | 'students'
  | 'teachers'
  | 'activities'
  | 'sports'
  | 'events';

export type VerificationStatus = 'verified' | 'required-from-management';

export interface MediaAssetRecord {
  id: string;
  category: AssetCategory;
  title: string;
  caption: string;
  alt: string;
  localPath: string | null;
  sourceUrl: string;
  sourcePage: string;
  verificationStatus: VerificationStatus;
  aspectRatio: '16:9' | '3:4' | '1:1' | 'banner';
  requiredSpec?: string;
}

export const MEDIA_CATEGORY_LABELS: Record<AssetCategory, string> = {
  branding: 'Branding & Crest',
  campus: 'Campus & Transport',
  classrooms: 'Classrooms & Labs',
  students: 'Student Life',
  teachers: 'Faculty & Leadership',
  activities: 'Cultural & Excursions',
  sports: 'Sports & Playground',
  events: 'Celebrations & Events',
};

export const MEDIA_ASSETS: MediaAssetRecord[] = [
  {
    id: 'bps-logo-crest',
    category: 'branding',
    title: 'Official Brilliant Public School Crest',
    caption: 'Laurel-wreath institutional emblem featuring the graduation cap, open book, crimson star, and BPS monogram.',
    alt: 'Official crest emblem of Brilliant Public School, Kosir featuring laurel leaves, open book, and BPS monogram',
    localPath: '/src/assets/branding/school-logo.jpg',
    sourceUrl: 'https://yt3.googleusercontent.com/0JpW9ED_h2OudP9ICHG8cZkRHlkwP9gDuuo_QXzfPPCg5lzDSoe_0lzAtHUXvWnYhQ58ynjG9Hs=s900-c-k-c0x00ffffff-no-rj',
    sourcePage: 'https://www.youtube.com/@brilliantpublicschoolkosir',
    verificationStatus: 'verified',
    aspectRatio: '1:1',
  },
  {
    id: 'bps-morning-assembly',
    category: 'students',
    title: 'Morning School Assembly at Campus Ground',
    caption: 'Students standing in disciplined morning assembly lines wearing the coral-pink and navy/checkered BPS Kosir uniform.',
    alt: 'Students of Brilliant Public School Kosir assembled in rows on the campus ground during morning prayer and assembly',
    localPath: '/src/assets/students/morning-assembly-banner.jpg',
    sourceUrl: 'https://yt3.googleusercontent.com/1CNeHs8TgShm0daarPsIiTQ6rBH4FOAL06Me5nQ5EMFy6DbvEHgqyl_pAHCLZ28MjV48SFNy=w2120-fcrop64=1,00005a57ffffa5a8-k-c0xffffffff-no-nd-rj',
    sourcePage: 'https://www.youtube.com/@brilliantpublicschoolkosir',
    verificationStatus: 'verified',
    aspectRatio: 'banner',
  },
  {
    id: 'bps-republic-day-2026',
    category: 'events',
    title: 'Republic Day Celebration & Tableau Float (26 January 2026)',
    caption: 'Students participating in the Republic Day 2026 tableau procession alongside the Brilliant Public School Bhathagaon boundary wall.',
    alt: 'Brilliant Public School Bhathagaon Kosir students seated in a tricolor-decorated Republic Day float on 26 January 2026',
    localPath: '/src/assets/events/republic-day-float-2026.jpg',
    sourceUrl: 'https://i.ytimg.com/vi/bXhFjJgVCGY/maxresdefault.jpg',
    sourcePage: 'https://www.youtube.com/watch?v=bXhFjJgVCGY',
    verificationStatus: 'verified',
    aspectRatio: '16:9',
  },
  {
    id: 'bps-annual-function-stage',
    category: 'events',
    title: 'Annual Function Evening Gathering & Stage',
    caption: 'Parents, families, and community members gathered for the evening cultural programme and Annual Day showcase.',
    alt: 'Evening Annual Function celebration at Brilliant Public School Kosir showing illuminated stage and seated parent audience',
    localPath: '/src/assets/events/annual-function-stage.jpg',
    sourceUrl: 'https://i.ytimg.com/vi/eNKnrfVVpjk/maxresdefault.jpg',
    sourcePage: 'https://www.youtube.com/watch?v=eNKnrfVVpjk',
    verificationStatus: 'verified',
    aspectRatio: '16:9',
  },
  {
    id: 'bps-director-address',
    category: 'events',
    title: 'Director’s Address at the Annual Function',
    caption: 'School Director speaking from the BPS podium in front of the official Bhathagaon Kosir stage banner.',
    alt: 'School Director addressing students and parents from the Brilliant Public School podium at the Annual Function',
    localPath: '/src/assets/events/director-annual-function-address.jpg',
    sourceUrl: 'https://i.ytimg.com/vi/bR4D1YFOxRY/oar3.jpg',
    sourcePage: 'https://www.youtube.com/shorts/bR4D1YFOxRY',
    verificationStatus: 'verified',
    aspectRatio: '3:4',
  },
  {
    id: 'bps-cultural-annual-day',
    category: 'activities',
    title: 'Annual Day Community Celebration',
    caption: 'Wide view of students, families, and teachers gathered before the main stage bearing the Brilliant Public School emblem.',
    alt: 'Families and students gathered at the Annual Day venue with the Brilliant Public School emblem displayed on stage',
    localPath: '/src/assets/activities/cultural-performance-annual-day.jpg',
    sourceUrl: 'https://i.ytimg.com/vi/t0TgKA88E6Q/maxresdefault.jpg',
    sourcePage: 'https://www.youtube.com/watch?v=t0TgKA88E6Q',
    verificationStatus: 'verified',
    aspectRatio: '16:9',
  },
  {
    id: 'bps-school-bus-fleet',
    category: 'campus',
    title: 'School Transport Fleet — Force Motors Bus Delivery',
    caption: 'Dedicated yellow school bus acquired for safe student transport across Kosir, Bhathagaon, and neighbouring villages.',
    alt: 'Yellow Force Motors school bus decorated with balloons upon delivery for Brilliant Public School Kosir',
    localPath: '/src/assets/campus/school-bus-force-traveller.jpg',
    sourceUrl: 'https://i.ytimg.com/vi/l67-X86JYKI/oar2.jpg',
    sourcePage: 'https://www.youtube.com/shorts/l67-X86JYKI',
    verificationStatus: 'verified',
    aspectRatio: '3:4',
  },
  // Explicitly requested photographs not yet publicly verified — no unrelated stock substitution
  {
    id: 'req-campus-exterior',
    category: 'campus',
    title: 'Main School Building & Entrance Gate',
    caption: 'Awaiting high-resolution horizontal photograph of the Bhathagaon campus exterior and main entrance signage.',
    alt: 'Placeholder frame for Brilliant Public School Kosir main building exterior photograph',
    localPath: null,
    sourceUrl: '',
    sourcePage: 'Required from School Management',
    verificationStatus: 'required-from-management',
    aspectRatio: '16:9',
    requiredSpec: 'Landscape 16:9 (min 1600×900px) — Clear daylight shot of school building facade & entrance gate',
  },
  {
    id: 'req-classroom-learning',
    category: 'classrooms',
    title: 'Active Classroom Learning & Teaching Session',
    caption: 'Awaiting classroom photograph showing desks, blackboard/smartboard, and teacher-student interaction.',
    alt: 'Placeholder frame for Brilliant Public School Kosir classroom interior photograph',
    localPath: null,
    sourceUrl: '',
    sourcePage: 'Required from School Management',
    verificationStatus: 'required-from-management',
    aspectRatio: '16:9',
    requiredSpec: 'Landscape 16:9 — Well-lit classroom with students seated and teacher instructing',
  },
  {
    id: 'req-labs-library',
    category: 'classrooms',
    title: 'Computer Lab, Science Lab & Library Facilities',
    caption: 'Awaiting verified photographs of computer workstations, science apparatus, and reading room shelves.',
    alt: 'Placeholder frame for Brilliant Public School Kosir laboratories and library photograph',
    localPath: null,
    sourceUrl: '',
    sourcePage: 'Required from School Management',
    verificationStatus: 'required-from-management',
    aspectRatio: '16:9',
    requiredSpec: 'Landscape 16:9 — Individual photos of Science Lab, Computer Lab, and Library',
  },
  {
    id: 'req-faculty-leadership',
    category: 'teachers',
    title: 'Principal Portrait & Faculty Group Photograph',
    caption: 'Awaiting formal portrait of the Principal and group photograph of the teaching faculty with verified names.',
    alt: 'Placeholder frame for Principal and faculty portrait at Brilliant Public School Kosir',
    localPath: null,
    sourceUrl: '',
    sourcePage: 'Required from School Management',
    verificationStatus: 'required-from-management',
    aspectRatio: '3:4',
    requiredSpec: 'Portrait 3:4 & Landscape 16:9 — Principal office portrait plus teaching staff group photo',
  },
  {
    id: 'req-sports-playground',
    category: 'sports',
    title: 'Playground, Athletics & Outdoor Sports',
    caption: 'Awaiting photographs of Annual Sports Day, kho-kho/kabaddi/cricket practice, and physical education sessions.',
    alt: 'Placeholder frame for sports and playground activities at Brilliant Public School Kosir',
    localPath: null,
    sourceUrl: '',
    sourcePage: 'Required from School Management',
    verificationStatus: 'required-from-management',
    aspectRatio: '16:9',
    requiredSpec: 'Landscape 16:9 — Students engaged in outdoor sports or Annual Sports Day races',
  },
];

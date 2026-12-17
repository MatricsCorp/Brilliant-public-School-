import { MapPin, Phone, Youtube, ExternalLink } from 'lucide-react';
import { SCHOOL_CONFIG } from '../config/schoolConfig';
import type { AppRoute } from './Header';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (route: AppRoute) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-stone-200 bg-[#0F2D3A] text-stone-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* School Identity */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <img
                src="/src/assets/branding/school-logo.jpg"
                alt="Brilliant Public School crest"
                className="h-12 w-12 rounded-sm bg-white p-0.5 object-contain"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="font-serif text-lg font-bold text-white">{SCHOOL_CONFIG.name}</p>
                <p className="text-xs text-stone-300">{SCHOOL_CONFIG.hindiName}</p>
              </div>
            </div>
            <p className="mt-4 font-serif text-sm italic text-amber-200">
              “{SCHOOL_CONFIG.motto}”
            </p>
            <p className="mt-3 text-sm leading-relaxed text-stone-300">
              Serving students and families across Bhathagaon, Kosir, and District
              Sarangarh-Bilaigarh, Chhattisgarh.
            </p>
          </div>

          {/* Institutional Links */}
          <div>
            <p className="text-xs font-semibold tracking-wider text-stone-400 uppercase">
              Institution
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="/about" onClick={go('/about')} className="hover:text-white">
                  About the School
                </a>
              </li>
              <li>
                <a href="/vision-mission" onClick={go('/vision-mission')} className="hover:text-white">
                  Vision & Mission
                </a>
              </li>
              <li>
                <a href="/principals-message" onClick={go('/principals-message')} className="hover:text-white">
                  Principal’s Message
                </a>
              </li>
              <li>
                <a href="/managements-message" onClick={go('/managements-message')} className="hover:text-white">
                  Management’s Message
                </a>
              </li>
              <li>
                <a href="/academics" onClick={go('/academics')} className="hover:text-white">
                  Academics & Curriculum
                </a>
              </li>
            </ul>
          </div>

          {/* Campus & Admissions */}
          <div>
            <p className="text-xs font-semibold tracking-wider text-stone-400 uppercase">
              Campus & Admissions
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="/facilities" onClick={go('/facilities')} className="hover:text-white">
                  Facilities & Transport
                </a>
              </li>
              <li>
                <a href="/gallery" onClick={go('/gallery')} className="hover:text-white">
                  Verified Photo Gallery
                </a>
              </li>
              <li>
                <a href="/news-events" onClick={go('/news-events')} className="hover:text-white">
                  News & Events
                </a>
              </li>
              <li>
                <a href="/admissions" onClick={go('/admissions')} className="hover:text-white">
                  Admissions Overview
                </a>
              </li>
              <li>
                <a href="/portal" onClick={go('/portal')} className="hover:text-white">
                  School Management Portal (Demo)
                </a>
              </li>
            </ul>
          </div>

          {/* Verified Contact */}
          <div>
            <p className="text-xs font-semibold tracking-wider text-stone-400 uppercase">
              Campus Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm text-stone-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                <span>{SCHOOL_CONFIG.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                <a
                  href="tel:+918889994349"
                  className="font-mono tabular-nums text-white hover:underline"
                >
                  {SCHOOL_CONFIG.contacts.primaryPhone.value}
                </a>
              </li>
              <li>
                <a
                  href={SCHOOL_CONFIG.digitalPresence.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-stone-200 hover:text-white"
                >
                  <Youtube className="h-4 w-4 text-red-400" aria-hidden="true" />
                  <span>YouTube ({SCHOOL_CONFIG.digitalPresence.youtubeHandle})</span>
                  <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SCHOOL_CONFIG.digitalPresence.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-stone-300 hover:text-white"
                >
                  <span>Official Domain: brilliantpublicschool.co.in</span>
                  <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-xs text-stone-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SCHOOL_CONFIG.fullTitle}. Demonstration build prepared
            exclusively for school management review.
          </p>
          <p>
            Bhathagaon · Kosir · Sarangarh-Bilaigarh · Chhattisgarh 496445
          </p>
        </div>
      </div>
    </footer>
  );
}

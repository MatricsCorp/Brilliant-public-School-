import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SCHOOL_CONFIG } from '../config/schoolConfig';

export type AppRoute =
  | '/'
  | '/about'
  | '/vision-mission'
  | '/principals-message'
  | '/managements-message'
  | '/academics'
  | '/curriculum'
  | '/facilities'
  | '/campus-life'
  | '/sports-activities'
  | '/gallery'
  | '/news-events'
  | '/admissions'
  | '/admission-enquiry'
  | '/notices'
  | '/contact'
  | '/portal';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

interface NavGroup {
  label: string;
  route: AppRoute;
  items?: { label: string; route: AppRoute }[];
}

const NAV_GROUPS: NavGroup[] = [
  { label: 'Home', route: '/' },
  {
    label: 'About Us',
    route: '/about',
    items: [
      { label: 'About the School', route: '/about' },
      { label: 'Vision & Mission', route: '/vision-mission' },
      { label: 'Principal’s Message', route: '/principals-message' },
      { label: 'Management’s Message', route: '/managements-message' },
    ],
  },
  {
    label: 'Academics',
    route: '/academics',
    items: [
      { label: 'Academic Approach', route: '/academics' },
      { label: 'Curriculum Framework', route: '/curriculum' },
      { label: 'Facilities & Transport', route: '/facilities' },
    ],
  },
  {
    label: 'Campus Life',
    route: '/campus-life',
    items: [
      { label: 'Campus Life', route: '/campus-life' },
      { label: 'Sports & Activities', route: '/sports-activities' },
      { label: 'Photo Gallery', route: '/gallery' },
      { label: 'News & Events', route: '/news-events' },
    ],
  },
  {
    label: 'Admissions',
    route: '/admissions',
    items: [
      { label: 'Admissions Process', route: '/admissions' },
      { label: 'Admission Enquiry', route: '/admission-enquiry' },
      { label: 'Notices & Updates', route: '/notices' },
    ],
  },
  { label: 'Contact', route: '/contact' },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      if (!progressBarRef.current) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      progressBarRef.current.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onOutside);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onOutside);
    };
  }, [currentRoute]);

  const handleLinkClick = (route: AppRoute) => {
    onNavigate(route);
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-stone-200/90 bg-white/95 backdrop-blur-md">
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#C89B3C]"
        style={{ transform: 'scaleX(0)' }}
      />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line institutional brand mark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#134E5E]"
        >
          <img
            src="/src/assets/branding/school-logo.jpg"
            alt="Brilliant Public School crest"
            className="h-10 w-10 rounded-sm object-contain"
            referrerPolicy="no-referrer"
          />
          <span className="font-serif text-lg font-bold tracking-tight text-[#0F2D3A]">
            {SCHOOL_CONFIG.name}
          </span>
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex">
          {NAV_GROUPS.map((group) => {
            const isActive =
              currentRoute === group.route ||
              group.items?.some((item) => item.route === currentRoute);

            if (!group.items) {
              return (
                <a
                  key={group.route}
                  href={group.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(group.route);
                  }}
                  className={`py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#134E5E] underline decoration-[#134E5E] decoration-2 underline-offset-8'
                      : 'text-stone-700 hover:text-[#134E5E]'
                  }`}
                >
                  {group.label}
                </a>
              );
            }

            return (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={openDropdown === group.label}
                  onClick={() =>
                    setOpenDropdown(openDropdown === group.label ? null : group.label)
                  }
                  className={`inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive ? 'text-[#134E5E]' : 'text-stone-700 hover:text-[#134E5E]'
                  }`}
                >
                  {group.label}
                  <ChevronDown className="h-3.5 w-3.5 text-stone-400" aria-hidden="true" />
                </button>

                {openDropdown === group.label && (
                  <div className="absolute left-0 top-full w-56 border border-stone-200 bg-white py-1.5 shadow-sm">
                    {group.items.map((item) => (
                      <a
                        key={item.route}
                        href={item.route}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(item.route);
                        }}
                        className={`block px-4 py-2 text-sm transition-colors ${
                          currentRoute === item.route
                            ? 'bg-[#F3F1EC] font-medium text-[#134E5E]'
                            : 'text-stone-700 hover:bg-[#FAF9F6] hover:text-[#134E5E]'
                        }`}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <a
            href="/portal"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/portal');
            }}
            className={`py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              currentRoute === '/portal'
                ? 'text-[#134E5E] underline decoration-[#134E5E] decoration-2 underline-offset-8'
                : 'text-stone-700 hover:text-[#134E5E]'
            }`}
          >
            Portal Login
          </a>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/admission-enquiry"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/admission-enquiry');
            }}
            className="hidden bg-[#134E5E] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#0F2D3A] sm:inline-block whitespace-nowrap shrink-0"
          >
            Admission Enquiry
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center border border-stone-200 text-stone-800 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="max-h-[82vh] overflow-y-auto border-t border-stone-200 bg-white px-4 py-5 lg:hidden">
          <div className="space-y-4">
            {NAV_GROUPS.map((group) => (
              <div key={group.label} className="border-b border-stone-100 pb-3">
                {group.items ? (
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-stone-500 uppercase">
                      {group.label}
                    </p>
                    <div className="mt-2 grid grid-cols-1 gap-1">
                      {group.items.map((item) => (
                        <a
                          key={item.route}
                          href={item.route}
                          onClick={(e) => {
                            e.preventDefault();
                            handleLinkClick(item.route);
                          }}
                          className={`block py-2 text-sm font-medium ${
                            currentRoute === item.route ? 'text-[#134E5E]' : 'text-stone-800'
                          }`}
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <a
                    href={group.route}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(group.route);
                    }}
                    className={`block py-1 text-sm font-semibold ${
                      currentRoute === group.route ? 'text-[#134E5E]' : 'text-stone-900'
                    }`}
                  >
                    {group.label}
                  </a>
                )}
              </div>
            ))}

            <div className="flex flex-col gap-2.5 pt-2">
              <a
                href="/portal"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/portal');
                }}
                className="border border-stone-300 px-4 py-2.5 text-center text-sm font-medium text-stone-800"
              >
                Parent / Student / Admin Portal
              </a>
              <a
                href="/admission-enquiry"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/admission-enquiry');
                }}
                className="bg-[#134E5E] px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Admission Enquiry
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

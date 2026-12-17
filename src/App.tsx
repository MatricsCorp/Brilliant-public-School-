import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header, type AppRoute } from './components/Header';
import { SCHOOL_CONFIG } from './config/schoolConfig';
import { AboutPages } from './pages/AboutPages';
import { AcademicsAndFacilitiesPages } from './pages/AcademicsAndFacilitiesPages';
import { AdmissionsAndInfoPages } from './pages/AdmissionsAndInfoPages';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { PortalPage } from './pages/PortalPage';
import { SchoolStoreProvider } from './state/useSchoolStore';

const PAGE_TITLES: Record<AppRoute, string> = {
  '/': `${SCHOOL_CONFIG.fullTitle} | Bhathagaon, Sarangarh-Bilaigarh`,
  '/about': `About the School | ${SCHOOL_CONFIG.fullTitle}`,
  '/vision-mission': `Vision & Mission | ${SCHOOL_CONFIG.fullTitle}`,
  '/principals-message': `Principal’s Message | ${SCHOOL_CONFIG.fullTitle}`,
  '/managements-message': `Management’s Message | ${SCHOOL_CONFIG.fullTitle}`,
  '/academics': `Academics | ${SCHOOL_CONFIG.fullTitle}`,
  '/curriculum': `Curriculum & Timetable | ${SCHOOL_CONFIG.fullTitle}`,
  '/facilities': `Facilities & School Bus | ${SCHOOL_CONFIG.fullTitle}`,
  '/campus-life': `Campus Life | ${SCHOOL_CONFIG.fullTitle}`,
  '/sports-activities': `Sports & Activities | ${SCHOOL_CONFIG.fullTitle}`,
  '/gallery': `Photo Gallery | ${SCHOOL_CONFIG.fullTitle}`,
  '/news-events': `News & Events | ${SCHOOL_CONFIG.fullTitle}`,
  '/admissions': `Admissions | ${SCHOOL_CONFIG.fullTitle}`,
  '/admission-enquiry': `Admission Enquiry | ${SCHOOL_CONFIG.fullTitle}`,
  '/notices': `Notices & Announcements | ${SCHOOL_CONFIG.fullTitle}`,
  '/contact': `Contact Us | ${SCHOOL_CONFIG.fullTitle}`,
  '/portal': `School Management Portal (Demo) | ${SCHOOL_CONFIG.fullTitle}`,
};

function parseRoute(pathname: string): AppRoute {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (clean in PAGE_TITLES) {
    return clean as AppRoute;
  }
  return '/';
}

function AppShell() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.pathname) : '/'
  );

  useEffect(() => {
    const onPop = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[route];
  }, [route]);

  const navigate = (next: AppRoute) => {
    if (next !== route) {
      window.history.pushState({}, '', next);
      setRoute(next);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (route) {
      case '/':
        return <HomePage onNavigate={navigate} />;
      case '/about':
      case '/vision-mission':
      case '/principals-message':
      case '/managements-message':
        return <AboutPages route={route} onNavigate={navigate} />;
      case '/academics':
      case '/curriculum':
      case '/facilities':
      case '/campus-life':
      case '/sports-activities':
        return <AcademicsAndFacilitiesPages route={route} onNavigate={navigate} />;
      case '/gallery':
        return <GalleryPage />;
      case '/news-events':
      case '/admissions':
      case '/admission-enquiry':
      case '/notices':
      case '/contact':
        return <AdmissionsAndInfoPages route={route} onNavigate={navigate} />;
      case '/portal':
        return <PortalPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#111827]">
      <Header currentRoute={route} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

export default function App() {
  return (
    <SchoolStoreProvider>
      <AppShell />
    </SchoolStoreProvider>
  );
}

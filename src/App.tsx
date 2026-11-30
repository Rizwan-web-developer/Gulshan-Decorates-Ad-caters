/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CoordinatorModal } from './components/CoordinatorModal';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PageRoute } from './data/siteData';
import { updatePageSeo } from './lib/seo';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { EventsPage } from './pages/EventsPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { VideosPage } from './pages/VideosPage';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/services',
  '/gallery',
  '/videos',
  '/events',
  '/contact',
];

function getInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return '/';
  const pathname = window.location.pathname as PageRoute;
  return VALID_ROUTES.includes(pathname) ? pathname : '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(getInitialRoute);
  const [preselectedEventType, setPreselectedEventType] = useState<string | undefined>(undefined);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [coordinatorOpen, setCoordinatorOpen] = useState(false);

  useEffect(() => {
    updatePageSeo(route);
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(getInitialRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextRoute: PageRoute, hash?: string) => {
    if (nextRoute !== route) {
      window.history.pushState({}, '', nextRoute);
      setRoute(nextRoute);
    }

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectForBooking = (title: string) => {
    setPreselectedEventType(title);
    navigate('/contact', 'booking-quote');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF9F0] text-[#252020]">
      <Navbar currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        {route === '/' && (
          <HomePage
            onNavigate={navigate}
            onSelectServiceForBooking={handleSelectForBooking}
          />
        )}
        {route === '/about' && <AboutPage onNavigate={navigate} />}
        {route === '/services' && (
          <ServicesPage
            onNavigate={navigate}
            onSelectServiceForBooking={handleSelectForBooking}
          />
        )}
        {route === '/gallery' && <GalleryPage />}
        {route === '/videos' && (
          <VideosPage
            adminToken={adminToken}
            onOpenCoordinator={() => setCoordinatorOpen(true)}
          />
        )}
        {route === '/events' && (
          <EventsPage
            onNavigate={navigate}
            onSelectEventForBooking={handleSelectForBooking}
          />
        )}
        {route === '/contact' && (
          <ContactPage preselectedEventType={preselectedEventType} />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenCoordinator={() => setCoordinatorOpen(true)}
      />
      <FloatingActions />

      <CoordinatorModal
        open={coordinatorOpen}
        onClose={() => setCoordinatorOpen(false)}
        adminToken={adminToken}
        onAuthSuccess={(token) => setAdminToken(token)}
        onSignOut={() => setAdminToken(null)}
      />
    </div>
  );
}

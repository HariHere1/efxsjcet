import { useEffect, useState } from 'react';
import asmeLogo from './assets/images/asme-efx-logo.png';
import sjcetLogo from './assets/images/SJCET NEW LOGO.png';
import { Dock } from './components/Dock';
import { LoadingScreen } from './components/LoadingScreen';
import { BookingPage } from './pages/BookingPage';
import { HomePage } from './pages/HomePage';
import { X } from 'lucide-react';

export type RouteType =
  | 'home'
  | 'updates'
  | 'accommodation'
  | 'booking';

export interface RouteInfo {
  type: RouteType;
  id?: string;
}

const siteUrl = 'https://efxsjcet-mu.vercel.app';

const routeMetadata: Record<RouteType, { title: string; description: string; canonicalPath: string }> = {
  home: {
    title: 'EFx India 2027 | ASME SJCET Palai',
    description: 'Discover EFx India 2027, hosted by ASME SJCET in Palai, Kerala. Find event updates, venue details, and suggested participant accommodation.',
    canonicalPath: '/',
  },
  updates: {
    title: 'EFx India 2027 Updates | ASME SJCET',
    description: 'Read the latest registration and campus updates for EFx India 2027, hosted by ASME SJCET in Palai, Kerala.',
    canonicalPath: '/updates',
  },
  accommodation: {
    title: 'EFx India 2027 Accommodation | Stays in Palai',
    description: 'Explore suggested accommodation for EFx India 2027 participants near St. Joseph’s College of Engineering and Technology in Palai.',
    canonicalPath: '/accommodation',
  },
  booking: {
    title: 'EFx India 2027 Accommodation | Stays in Palai',
    description: 'Explore suggested accommodation for EFx India 2027 participants near St. Joseph’s College of Engineering and Technology in Palai.',
    canonicalPath: '/accommodation',
  },
};

export function parseRoute(): RouteInfo {
  const hash = window.location.hash || '';
  const path = window.location.pathname || '';

  // Updates route: #updates, /updates
  if (hash === '#updates' || path === '/updates') {
    return { type: 'updates' };
  }

  // Accommodation routes: #accommodation, #stay, /accommodation, /stay
  if (
    hash === '#accommodation' ||
    hash === '#stay' ||
    path === '/accommodation' ||
    path === '/stay'
  ) {
    return { type: 'accommodation' };
  }

  // Booking route: #booking..., /booking
  if (hash.startsWith('#booking') || path === '/booking') {
    return { type: 'booking' };
  }

  return { type: 'home' };
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [routeInfo, setRouteInfo] = useState<RouteInfo>(parseRoute);

  useEffect(() => {
    const handleRouteChange = () => {
      setRouteInfo(parseRoute());
    };

    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  useEffect(() => {
    const metadata = routeMetadata[routeInfo.type];
    document.title = metadata.title;

    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const openGraphTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    const openGraphDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    const openGraphUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (description) description.content = metadata.description;
    if (openGraphTitle) openGraphTitle.content = metadata.title;
    if (openGraphDescription) openGraphDescription.content = metadata.description;
    if (openGraphUrl) openGraphUrl.content = `${siteUrl}${metadata.canonicalPath}`;
    if (canonical) canonical.href = `${siteUrl}${metadata.canonicalPath}`;
  }, [routeInfo.type]);

  useEffect(() => {
    if (isLoading) return;

    const scrollTarget = routeInfo.type === 'updates'
      ? document.getElementById('updates')
      : null;

    if (scrollTarget) {
      requestAnimationFrame(() => scrollTarget.scrollIntoView({ behavior: 'smooth' }));
    } else {
      window.scrollTo(0, 0);
    }
  }, [isLoading, routeInfo.type]);

  if (isLoading) {
    return <LoadingScreen onFinish={() => setIsLoading(false)} />;
  }

  return (
    <div className="site-shell">
      <Dock
        activeRoute={routeInfo.type}
        onNavClick={() => {
          // Handled via hashchange/popstate
        }}
      />

      {routeInfo.type === 'accommodation' || routeInfo.type === 'booking' ? (
        <BookingPage />
      ) : (
        <HomePage />
      )}

      <footer className="footer">
        <div className="footer-brand">
          <img className="asme-logo" src={asmeLogo} alt="ASME EFx" />
          <span className="brand-rule" aria-hidden="true">|</span>
          <span className="sjcet-logo-wrap">
            <img className="sjcet-logo" src={sjcetLogo} alt="SJCET Palai" />
          </span>
        </div>
        <div className="footer-social-group">
          <span className="footer-social-label">Follow us on</span>
          <div className="footer-social" aria-label="Follow accommodation updates from EFx India 2027">
          <a
            href="https://www.instagram.com/asme_sjcet/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/company/asme-sjcet-student-chapter/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a
            href="https://x.com/ASMESJCETX"
            target="_blank"
            rel="noreferrer"
            aria-label="X / Twitter"
          >
            <X aria-hidden="true" size={20} />
          </a>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=asmesjcet@gmail.com" aria-label="Email">
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

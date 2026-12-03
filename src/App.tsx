import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { PageRoute } from './data/catalog';
import { buildWhatsAppLink, EstimatorCategoryId } from './utils/estimator';
import { loadSavedEnquiries, SubmittedEnquiry } from './utils/filters';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { PortfolioPage } from './components/PortfolioPage';
import { EstimatorPage } from './components/EstimatorPage';
import { MaterialsTrustPage } from './components/MaterialsTrustPage';
import { OrderTrackerTradePage } from './components/OrderTrackerTradePage';
import { LocationsPage } from './components/LocationsPage';
import { ConversionDrawer } from './components/ConversionDrawer';
import { Footer } from './components/Footer';

const VALID_PAGES: PageRoute[] = [
  'home',
  'portfolio',
  'estimator',
  'materials',
  'tracker',
  'locations',
];

function getInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace(/^#\/?/, '').trim() as PageRoute;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

const CONTEXTUAL_WHATSAPP: Record<PageRoute, string> = {
  home: "Namaste Ramesh ji, I'm exploring Shreeji's Wood website and would like to enquire about custom solid-wood furniture.",
  portfolio:
    "Namaste Ramesh ji, I viewed your project case studies and would like pricing for a similar custom build.",
  estimator:
    "Namaste Ramesh ji, I'm using your 60-second Budget Estimator and would like to discuss my room dimensions.",
  materials:
    "Namaste Ramesh ji, I read your Sheesham vs Teak guide and warranty terms—can we book a timber sample visit?",
  tracker:
    "Namaste Ramesh ji, I'm checking on an order / trade requirement via Shreeji's Wood portal.",
  locations:
    "Namaste Ramesh ji, I'd like to schedule a free doorstep measurement visit in my locality.",
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);
  const [estimatorCategory, setEstimatorCategory] = useState<EstimatorCategoryId>('sofa');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerContext, setDrawerContext] = useState('Free Doorstep Measurement Visit');
  const [enquiries, setEnquiries] = useState<SubmittedEnquiry[]>(() => loadSavedEnquiries());
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('shreejis_theme') === 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      window.localStorage.setItem('shreejis_theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('shreejis_theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialRoute();
      setCurrentPage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', page === 'home' ? '#/' : `#/${page}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleStartEstimate = (category?: EstimatorCategoryId) => {
    if (category) setEstimatorCategory(category);
    handleNavigate('estimator');
  };

  const handleOpenBooking = (context?: string) => {
    setDrawerContext(context || 'Free Doorstep Measurement Visit');
    setDrawerOpen(true);
  };

  const handleEnquirySaved = (record: SubmittedEnquiry) => {
    setEnquiries((prev) => [record, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] dark:bg-[#161411] text-[#1F1C18] dark:text-[#F0ECE4] transition-colors duration-200">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenBooking={handleOpenBooking}
      />

      <main id="main-content" className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onStartEstimate={handleStartEstimate}
            onOpenBooking={handleOpenBooking}
          />
        )}

        {currentPage === 'portfolio' && (
          <PortfolioPage
            onOpenBooking={handleOpenBooking}
            onStartEstimate={() => handleStartEstimate('sofa')}
          />
        )}

        {currentPage === 'estimator' && (
          <EstimatorPage
            initialCategory={estimatorCategory}
            onEnquirySaved={handleEnquirySaved}
            onOpenBooking={handleOpenBooking}
          />
        )}

        {currentPage === 'materials' && (
          <MaterialsTrustPage
            onOpenBooking={handleOpenBooking}
            onStartEstimate={() => handleStartEstimate('bed')}
          />
        )}

        {currentPage === 'tracker' && (
          <OrderTrackerTradePage
            enquiries={enquiries}
            onEnquirySaved={handleEnquirySaved}
          />
        )}

        {currentPage === 'locations' && (
          <LocationsPage
            onOpenBooking={handleOpenBooking}
            onStartEstimate={() => handleStartEstimate('sofa')}
          />
        )}
      </main>

      <Footer
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onNavigate={handleNavigate}
        onOpenBooking={handleOpenBooking}
      />

      {/* Contextual Floating WhatsApp Button (Unobtrusive, respects 15% mobile sticky cap) */}
      <a
        href={buildWhatsAppLink(CONTEXTUAL_WHATSAPP[currentPage])}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Shreeji's Wood on WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 h-12 px-4 rounded-full bg-[#1F7A44] hover:bg-[#176135] text-white text-xs font-semibold shadow-lg transition-transform duration-150 hover:scale-[1.03]"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp Workshop</span>
      </a>

      <ConversionDrawer
        open={drawerOpen}
        initialContext={drawerContext}
        onClose={() => setDrawerOpen(false)}
        onEnquirySaved={handleEnquirySaved}
      />
    </div>
  );
}

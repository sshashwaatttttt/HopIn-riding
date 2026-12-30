import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { GatekeeperAuth } from './components/GatekeeperAuth';
import { PWAPrompt } from './components/PWAPrompt';
import { JoinRequestNotification } from './components/JoinRequestNotification';
import { LiveRideBoard } from './pages/LiveRideBoard';
import { CreateRide } from './pages/CreateRide';
import { RideDetail } from './pages/RideDetail';
import { SquadChat } from './pages/SquadChat';
import { Profile } from './pages/Profile';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsAndConditions } from './pages/TermsAndConditions';
import { ScrollToTop } from './components/ScrollToTop';
import { AboutModal } from './components/AboutModal';

const AppRoutes = ({ deferredPrompt, installPWA }) => {
  const { user } = useAuth();
  const [pwaDismissed, setPwaDismissed] = useState(false);
  const [showFooterAbout, setShowFooterAbout] = useState(false);
  const location = useLocation();

  const isPublicLegalRoute = location.pathname === '/privacy' || location.pathname === '/terms';

  // Strict Gatekeeper Protection: Unauthenticated users can ONLY access GatekeeperAuth or public legal pages
  if (!user && !isPublicLegalRoute) {
    return (
      <div className="min-h-screen aesthetic-bg text-ink-950 dark:text-ivory flex flex-col justify-between items-center p-4 relative overflow-hidden transition-colors duration-200">
        {/* Subtle Electric Teal Ambient Glow */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-gradient-to-b from-teal-500/[0.08] via-teal-400/[0.03] to-transparent pointer-events-none blur-3xl -z-10" />
        <div className="fixed bottom-0 right-1/4 w-72 h-72 bg-teal-500/[0.04] pointer-events-none blur-3xl -z-10" />

        <div className="w-full flex-1 flex items-center justify-center py-6">
          <div className="relative z-10 w-full flex justify-center">
            <GatekeeperAuth onOpenAbout={() => setShowFooterAbout(true)} />
          </div>
        </div>

        {/* Public Gatekeeper Footer */}
        <footer className="py-4 text-center border-t border-ivory-300 dark:border-ink-800 text-xs font-semibold text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-center gap-2 sm:gap-4 px-4 relative z-10 w-full max-w-2xl mx-auto">
          <span>HopIn • Verified Campus Ride-Pooling</span>
          <span className="hidden sm:inline text-slate-300 dark:text-slate-700">•</span>
          <button
            type="button"
            onClick={() => setShowFooterAbout(true)}
            className="text-teal-600 dark:text-teal-400 font-bold hover:underline"
          >
            About & Contact
          </button>
          <span className="hidden sm:inline text-slate-300 dark:text-slate-700">•</span>
          <Link to="/privacy" className="text-teal-600 dark:text-teal-400 font-bold hover:underline">
            Privacy Policy
          </Link>
          <span className="hidden sm:inline text-slate-300 dark:text-slate-700">•</span>
          <Link to="/terms" className="text-teal-600 dark:text-teal-400 font-bold hover:underline">
            Terms & Conditions
          </Link>
        </footer>

        {/* About Modal */}
        <AboutModal isOpen={showFooterAbout} onClose={() => setShowFooterAbout(false)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen aesthetic-bg text-ink-950 dark:text-ivory flex flex-col font-sans transition-colors duration-200 relative selection:bg-teal-500/25 selection:text-ink-950 dark:selection:text-ivory w-full max-w-[100vw] overflow-x-hidden">
      
      {/* Subtle Electric Teal Ambient Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-72 bg-gradient-to-b from-teal-500/[0.08] via-teal-400/[0.02] to-transparent pointer-events-none -z-10 blur-3xl" />

      {/* Route Navigation Scroll & Focus Reset */}
      <ScrollToTop />

      {/* Persistent Navbar */}
      <Navbar deferredPrompt={deferredPrompt} installPWA={installPWA} />

      {/* Real-Time Join Request Host Notification Popup */}
      {user && <JoinRequestNotification />}

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Routes>
          <Route path="/" element={user ? <LiveRideBoard /> : <Navigate to="/" replace />} />
          <Route path="/create" element={user ? <CreateRide /> : <Navigate to="/" replace />} />
          <Route path="/ride/:rideId" element={user ? <RideDetail /> : <Navigate to="/" replace />} />
          <Route path="/chat/:rideId" element={user ? <SquadChat /> : <Navigate to="/" replace />} />
          <Route path="/profile" element={user ? <Profile /> : <Navigate to="/" replace />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsAndConditions />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* PWA Floating Install Prompt */}
      {!pwaDismissed && (
        <PWAPrompt
          deferredPrompt={deferredPrompt}
          onInstall={installPWA}
          onDismiss={() => setPwaDismissed(true)}
        />
      )}

      {/* Footer */}
      <footer className="py-6 text-center border-t border-ivory-300 dark:border-ink-800 text-xs font-semibold text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-center gap-2 sm:gap-4 px-4">
        <span>HopIn • Verified Campus Ride-Pooling</span>
        <span className="hidden sm:inline text-slate-300 dark:text-slate-700">•</span>
        <button
          type="button"
          onClick={() => setShowFooterAbout(true)}
          className="text-teal-600 dark:text-teal-400 font-bold hover:underline"
        >
          About & Contact
        </button>
        <span className="hidden sm:inline text-slate-300 dark:text-slate-700">•</span>
        <Link to="/privacy" className="text-teal-600 dark:text-teal-400 font-bold hover:underline">
          Privacy Policy
        </Link>
        <span className="hidden sm:inline text-slate-300 dark:text-slate-700">•</span>
        <Link to="/terms" className="text-teal-600 dark:text-teal-400 font-bold hover:underline">
          Terms & Conditions
        </Link>
      </footer>

      {/* Footer About Modal */}
      <AboutModal isOpen={showFooterAbout} onClose={() => setShowFooterAbout(false)} />

    </div>
  );
};

export function App() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const installPWA = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('User accepted the install prompt');
        }
        setDeferredPrompt(null);
      });
    }
  };

  return (
    <BrowserRouter>
      <AuthProvider>
        <LanguageProvider>
          <AppRoutes deferredPrompt={deferredPrompt} installPWA={installPWA} />
        </LanguageProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

import React, { useEffect, useRef } from 'react';
import { Navigation, MapPin, Search, ShieldCheck, X } from 'lucide-react';

/**
 * GeolocationPrePermissionModal:
 * Friendly pre-permission prompt that explains WHY HopIn needs location data
 * before invoking navigator.geolocation. Avoids jarring browser permission traps.
 */
export const GeolocationPrePermissionModal = ({
  isOpen,
  onClose,
  onAllowLocation,
  onChooseManualSearch
}) => {
  const allowBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    const timer = setTimeout(() => {
      if (allowBtnRef.current) allowBtnRef.current.focus();
    }, 50);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timer);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="geo-modal-title"
      aria-describedby="geo-modal-desc"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md aesthetic-card rounded-xl p-6 shadow-2xl border border-ivory-300 dark:border-ink-800 bg-white dark:bg-ink-900 overflow-hidden relative space-y-4 animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-teal-500 to-emerald-400" />

        <div className="flex items-start gap-3.5 pt-1">
          <div className="w-11 h-11 rounded-lg bg-teal-500/15 text-teal-600 dark:text-teal-400 border border-teal-500/30 flex items-center justify-center shrink-0">
            <Navigation className="w-5 h-5 animate-pulse text-teal-500" aria-hidden="true" />
          </div>

          <div className="flex-1 min-w-0 pr-6">
            <div className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-teal-700 dark:text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded-md mb-1 border border-teal-500/20">
              <ShieldCheck className="w-3 h-3 text-teal-500" />
              <span>Campus Privacy Assured</span>
            </div>
            <h2
              id="geo-modal-title"
              className="text-base sm:text-lg font-black text-ink-950 dark:text-ivory leading-tight"
            >
              Allow Location Access
            </h2>
            <p
              id="geo-modal-desc"
              className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-1 leading-relaxed"
            >
              Allow HopIn to access your location to find nearby rides, calculate accurate auto/cab splits, and anchor to your nearest campus gate.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close location prompt"
            className="absolute top-4 right-4 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-400 hover:text-ink-950 dark:hover:text-ivory transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Benefits list */}
        <div className="p-3.5 rounded-lg bg-ivory-50 dark:bg-ink-850 border border-ivory-300 dark:border-ink-750 space-y-2 text-xs">
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <MapPin className="w-4 h-4 text-teal-500 shrink-0" />
            <span className="font-semibold">Auto-sets your current pickup spot accurately</span>
          </div>
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <Navigation className="w-4 h-4 text-teal-500 shrink-0" />
            <span className="font-semibold">Shows active rides within 2 km radius</span>
          </div>
        </div>

        {/* Action Buttons: Normal Buttons (rounded-lg) */}
        <div className="flex flex-col-reverse sm:flex-row items-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              if (onChooseManualSearch) onChooseManualSearch();
            }}
            className="w-full sm:flex-1 min-h-[40px] px-4 py-2 rounded-lg border border-ivory-300 dark:border-ink-700 bg-white hover:bg-ivory-100 dark:bg-ink-800 dark:hover:bg-ink-700 text-ink-950 dark:text-ivory text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
          >
            <Search className="w-3.5 h-3.5 text-teal-500" />
            <span>Search Manually</span>
          </button>

          <button
            ref={allowBtnRef}
            type="button"
            onClick={() => {
              onClose();
              onAllowLocation();
            }}
            className="w-full sm:flex-1 min-h-[40px] px-4 py-2 rounded-lg bg-teal-500 hover:bg-teal-400 text-ink-950 font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-teal-500/20 flex items-center justify-center gap-1.5 active:scale-98"
          >
            <Navigation className="w-3.5 h-3.5 text-ink-950" />
            <span>Allow Location</span>
          </button>
        </div>
      </div>
    </div>
  );
};

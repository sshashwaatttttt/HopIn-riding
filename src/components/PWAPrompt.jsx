import React from 'react';
import { Download, Sparkles, X } from 'lucide-react';

export const PWAPrompt = ({ deferredPrompt, onInstall, onDismiss }) => {
  if (!deferredPrompt) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-96 z-50 p-4 rounded-2xl bg-ink-950 text-ivory shadow-2xl border border-teal-500/40 animate-float">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-teal-500 text-ink-950 text-2xl flex items-center justify-center font-black shadow-lg shadow-teal-500/30">
            🛺
          </div>
          <div>
            <h4 className="text-sm font-black flex items-center gap-1.5 text-ivory">
              <span>Install HopIn App</span>
              <Sparkles className="w-3.5 h-3.5 text-teal-400" />
            </h4>
            <p className="text-[11px] text-ivory-300 mt-0.5 font-medium">
              Add to Home Screen for instant BBD Lucknow ride pooling!
            </p>
          </div>
        </div>

        <button onClick={onDismiss} className="text-ink-400 hover:text-ivory p-1">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="mt-3.5 flex gap-2">
        <button
          onClick={onInstall}
          className="flex-1 py-2 px-3 text-xs font-black rounded-lg bg-teal-500 hover:bg-teal-400 text-ink-950 flex items-center justify-center gap-1.5 shadow transition-all active:scale-98"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Install Now</span>
        </button>
        <button
          onClick={onDismiss}
          className="py-2 px-3 text-xs font-extrabold rounded-lg bg-ink-800 hover:bg-ink-700 text-ivory-300 transition-colors"
        >
          Not Now
        </button>
      </div>
    </div>
  );
};

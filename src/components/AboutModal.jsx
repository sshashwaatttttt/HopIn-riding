import React, { useState } from 'react';
import { HopInLogo } from './HopInLogo';
import {
  X,
  Instagram,
  Mail,
  ShieldCheck,
  ExternalLink,
  Copy,
  Check,
  GraduationCap,
  Users,
  Car,
  Share2
} from 'lucide-react';
import { ShareModal } from './ShareModal';

// Official HopIn Links
export const HOPIN_INSTAGRAM_HANDLE = "hopin.poolride";
export const HOPIN_INSTAGRAM_URL = "https://instagram.com/hopin.poolride";
export const HOPIN_BUSINESS_EMAIL = "hopin.ridehelp@gmail.com";
export const HOPIN_EMAIL_SUBJECT = "HopIn Support & Inquiry";
export const HOPIN_GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${HOPIN_BUSINESS_EMAIL}&su=${encodeURIComponent(HOPIN_EMAIL_SUBJECT)}`;

export const AboutModal = ({ isOpen, onClose, onOpenShare }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showInternalShare, setShowInternalShare] = useState(false);

  if (!isOpen) return null;

  const handleCopyEmail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(HOPIN_BUSINESS_EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleMailClick = (e) => {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile) {
      e.preventDefault();
      window.location.href = `mailto:${HOPIN_BUSINESS_EMAIL}?subject=${encodeURIComponent(HOPIN_EMAIL_SUBJECT)}`;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/70 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Aesthetic Modal Card */}
      <div 
        className="w-full max-w-lg aesthetic-card rounded-xl p-6 sm:p-7 shadow-2xl relative overflow-hidden text-ink-950 dark:text-ivory border border-ivory-300 dark:border-ink-800 space-y-5"
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-modal-title"
      >
        {/* Top Electric Teal Accent Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-teal-500 to-emerald-400"></div>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-ink-950 dark:hover:text-ivory bg-ivory-100 dark:bg-ink-850 hover:bg-ivory-200 dark:hover:bg-ink-700 transition-colors border border-ivory-300 dark:border-ink-700"
          aria-label="Close About Modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header with Logo */}
        <div className="text-center space-y-2 pt-1">
          <HopInLogo size={56} className="mx-auto mb-2" />
          <h2 id="about-modal-title" className="text-2xl font-black tracking-tight text-ink-950 dark:text-ivory flex items-center justify-center gap-1.5">
            <span>About HopIn</span>
            <span className="inline-block w-2 h-2 rounded-full bg-teal-500"></span>
          </h2>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
            The Safe Student Ride-Pooling & Commute Coordination Platform.
          </p>
        </div>

        {/* Core Purpose & Value: Direct & Non-Vague */}
        <div className="p-4 rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700 space-y-2.5 text-left text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          <p>
            <strong>HopIn</strong> connects verified students from @bbdu.ac.in, @bbdniit.ac.in, and @bbdnitm.ac.in heading in the same transit direction to share auto-rickshaws and cabs, coordinate pickups, and split travel expenses.
          </p>
          <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] font-bold text-ink-950 dark:text-ivory">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-500" />
              <span>Verified College Domain</span>
            </div>
            <div className="flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-teal-500" />
              <span>Campus Batchmates</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-teal-500" />
              <span>Women-Only Safe Pool</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Car className="w-3.5 h-3.5 text-teal-500" />
              <span>Direct Fare Splitting</span>
            </div>
          </div>
        </div>

        {/* Official Social & Business Contact Actions */}
        <div className="space-y-3 pt-1">
          
          {/* Instagram Profile Link */}
          <a
            href={HOPIN_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-500 hover:to-teal-400 text-ink-950 font-black text-xs shadow-md shadow-teal-500/20 active:scale-98 transition-all flex items-center justify-between group"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-ink-950/15 flex items-center justify-center">
                <Instagram className="w-4 h-4 text-ink-950" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold opacity-90 leading-tight">Follow us on Instagram</p>
                <p className="font-black text-xs leading-tight">@{HOPIN_INSTAGRAM_HANDLE}</p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 opacity-80 group-hover:translate-x-0.5 transition-transform" />
          </a>

          {/* Business Email Action */}
          <div className="p-3 rounded-lg bg-ivory-100 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700 flex items-center justify-between gap-2">
            <a
              href={HOPIN_GMAIL_COMPOSE_URL}
              onClick={handleMailClick}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 flex-1 min-w-0 hover:opacity-90 transition-all group"
              title="Click to open Gmail compose directly"
              id="hopin-about-mail-btn"
            >
              <div className="w-8 h-8 rounded-md bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0 border border-teal-500/20 group-hover:scale-105 transition-transform">
                <Mail className="w-4 h-4" />
              </div>
              <div className="text-left truncate">
                <div className="flex items-center gap-1.5">
                  <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 leading-tight">
                    Direct Email Support
                  </p>
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20 leading-none">
                    Gmail
                  </span>
                </div>
                <p className="text-xs font-mono font-bold text-ink-900 dark:text-ivory truncate leading-tight group-hover:text-teal-500 transition-colors">
                  {HOPIN_BUSINESS_EMAIL}
                </p>
              </div>
            </a>

            {/* Quick Actions: Direct Web Compose & Copy Button */}
            <div className="flex items-center gap-1.5 shrink-0">
              <a
                href={HOPIN_GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white dark:bg-ink-800 border border-ivory-300 dark:border-ink-700 text-slate-600 dark:text-slate-300 hover:text-teal-500 transition-colors"
                title="Open Gmail Web in new tab"
                aria-label="Open Gmail Web"
              >
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2 rounded-lg bg-white dark:bg-ink-800 border border-ivory-300 dark:border-ink-700 text-slate-600 dark:text-slate-300 hover:text-teal-500 transition-colors"
                title="Copy email address"
                aria-label="Copy email address"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Share HopIn with Campus Friends Action */}
          <button
            type="button"
            onClick={() => {
              if (onOpenShare) {
                onOpenShare();
              } else {
                setShowInternalShare(true);
              }
            }}
            className="w-full py-3 px-4 rounded-lg bg-teal-500 hover:bg-teal-400 text-ink-950 font-black text-xs shadow-md shadow-teal-500/20 active:scale-98 transition-all flex items-center justify-between group"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-ink-950/15 flex items-center justify-center">
                <Share2 className="w-4 h-4 text-ink-950" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-ink-950/80 leading-tight">Spread the Word</p>
                <p className="font-black text-xs leading-tight">Share on WhatsApp, Instagram & More</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-black bg-ink-950/15 px-2.5 py-1 rounded-md">
              <span>Share</span>
              <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>

        </div>

        {/* Footer info */}
        <div className="pt-2 text-center text-[10px] font-semibold text-slate-400 dark:text-slate-500">
          HopIn • Verified Campus Commute Coordination
        </div>

      </div>

      {/* Internal Share Modal */}
      <ShareModal isOpen={showInternalShare} onClose={() => setShowInternalShare(false)} />
    </div>
  );
};

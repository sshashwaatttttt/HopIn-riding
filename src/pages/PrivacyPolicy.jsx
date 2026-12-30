import React from 'react';
import { Link } from 'react-router-dom';
import { HopInLogo } from '../components/HopInLogo';
import { 
  ShieldCheck, 
  Lock, 
  MapPin, 
  EyeOff, 
  Mail, 
  ArrowLeft, 
  CheckCircle2, 
  UserCheck, 
  AlertTriangle 
} from 'lucide-react';

export const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8 animate-in fade-in duration-200">
      
      {/* Navigation & Header */}
      <div className="flex items-center justify-between border-b border-ivory-200 dark:border-ink-800 pb-5">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white dark:bg-ink-850 text-ink-950 dark:text-ivory text-xs font-bold border border-ivory-300 dark:border-ink-700 hover:border-teal-500 transition-all active:scale-95 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4 text-teal-500" />
          <span>Back to App</span>
        </Link>

        <div className="flex items-center gap-2">
          <HopInLogo size={32} showGlow={false} />
          <span className="font-black text-sm tracking-tight text-ink-950 dark:text-ivory">HopIn Legal</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-teal-500/10 text-teal-700 dark:text-teal-400 border border-teal-500/20 text-xs font-bold">
          <ShieldCheck className="w-4 h-4 text-teal-500" />
          <span>Campus Data Protection Standard</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-ink-950 dark:text-ivory tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Last updated: November 2026 • Effective for all HopIn users at Babu Banarasi Das University & affiliated institutions.
        </p>
      </div>

      {/* Main Content Sections */}
      <div className="aesthetic-card rounded-xl p-6 sm:p-8 space-y-8 border border-ivory-200 dark:border-ink-800">
        
        {/* Section 1 */}
        <section className="space-y-3">
          <h2 className="text-lg font-black text-ink-950 dark:text-ivory flex items-center gap-2">
            <span className="text-teal-500">1.</span> Purpose & Scope
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            HopIn ("we", "our", or "platform") is a peer-to-peer ride coordination tool built exclusively for verified university students, faculty, and campus staff. This Privacy Policy transparently details how we collect, handle, store, and safeguard your personal details when accessing the HopIn Progressive Web App (PWA).
          </p>
          <div className="p-3.5 rounded-lg bg-teal-500/5 border border-teal-500/20 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
            <span>
              <strong>Campus-Only Gatekeeper:</strong> Platform access is restricted strictly to active collegiate email domains (@bbdu.ac.in, @bbdniit.ac.in, @bbdnitm.ac.in). General public access is prohibited.
            </span>
          </div>
        </section>

        {/* Section 2 */}
        <section className="space-y-3">
          <h2 className="text-lg font-black text-ink-950 dark:text-ivory flex items-center gap-2">
            <span className="text-teal-500">2.</span> Information We Collect
          </h2>
          <div className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            <p className="leading-relaxed">We only gather necessary operational information required to coordinate student carpools and auto-shares safely:</p>
            <ul className="list-disc pl-5 space-y-1.5 pt-1">
              <li>
                <strong>Google Authentication Identity:</strong> Your full name, verified institutional email address, and profile photo provided by Google OAuth.
              </li>
              <li>
                <strong>Student Profile Information:</strong> Self-selected gender identity (utilized to enable optional "Girls Only" safety filters) and voluntary contact numbers (e.g., WhatsApp) for squad coordination.
              </li>
              <li>
                <strong>Ride Coordination Records:</strong> Pickup point, destination hub, departure time, seat availability, and in-ride squad chat communications.
              </li>
              <li>
                <strong>Client-Side Proximity Coordinates:</strong> GPS location coordinates when explicitly activated by you to calculate the 2 km proximity filter around transit hubs.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 3 */}
        <section className="space-y-3">
          <h2 className="text-lg font-black text-ink-950 dark:text-ivory flex items-center gap-2">
            <span className="text-teal-500">3.</span> How Your Location is Treated
          </h2>
          <div className="p-4 rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-teal-600 dark:text-teal-400">
              <MapPin className="w-4 h-4 text-teal-500" />
              <span>Zero Continuous Background Tracking</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              HopIn respects student freedom and battery life. We do <strong>NOT</strong> track your device in the background when the app is closed, nor do we track historical route traces. Location queries are executed strictly in the active browser session when you tap "Use Live GPS" to filter nearby campus rides.
            </p>
          </div>
        </section>

        {/* Section 4 */}
        <section className="space-y-3">
          <h2 className="text-lg font-black text-ink-950 dark:text-ivory flex items-center gap-2">
            <span className="text-teal-500">4.</span> Payments & Financial Independence
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            HopIn does <strong>NOT</strong> process, collect, escrow, or deduct money from students. We do not store debit/credit card numbers or UPI PINs. All fare splitting is an informal, non-commercial cost-sharing arrangement settled directly between students in cash or via peer-to-peer UPI upon reaching your destination.
          </p>
        </section>

        {/* Section 5 */}
        <section className="space-y-3">
          <h2 className="text-lg font-black text-ink-950 dark:text-ivory flex items-center gap-2">
            <span className="text-teal-500">5.</span> Data Sharing & Third-Party Services
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            We never sell, rent, monetize, or trade student profiles or transit data to commercial marketing agencies or ad brokers. Data is processed solely through authenticated infrastructure:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            <li><strong>Google Identity Services:</strong> Account authentication and email verification.</li>
            <li><strong>Firebase Infrastructure:</strong> Encrypted real-time database synchronization.</li>
            <li><strong>Deep Links:</strong> 1-Tap links to Uber, Ola, or Rapido open third-party apps directly with your destination pre-filled; their independent privacy policies govern their services.</li>
          </ul>
        </section>

        {/* Section 6 */}
        <section className="space-y-3">
          <h2 className="text-lg font-black text-ink-950 dark:text-ivory flex items-center gap-2">
            <span className="text-teal-500">6.</span> Safety, Blocking & Moderation
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Students have full autonomy over their interactions. You can block any co-rider from your Profile settings at any time, instantly hiding their posted rides and preventing them from seeing your slots. Violations of community safety, harassment, or fake identities result in permanent domain exclusion.
          </p>
        </section>

        {/* Section 7 */}
        <section className="space-y-3">
          <h2 className="text-lg font-black text-ink-950 dark:text-ivory flex items-center gap-2">
            <span className="text-teal-500">7.</span> Data Rights & Contact Information
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            You may request complete deletion of your account record, profile data, and posted rides at any time. For privacy inquiries, data deletion requests, or safety reports, contact our student safety team directly:
          </p>
          <div className="p-4 rounded-lg bg-ivory-100 dark:bg-ink-850 border border-ivory-300 dark:border-ink-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-teal-500 shrink-0" />
              <span className="font-mono font-bold text-ink-950 dark:text-ivory">hopin.ridehelp@gmail.com</span>
            </div>
            <a
              href="mailto:hopin.ridehelp@gmail.com?subject=HopIn%20Privacy%20Inquiry"
              className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-ink-950 font-black text-xs transition-colors shadow-sm self-start sm:self-auto"
            >
              Contact Privacy Team
            </a>
          </div>
        </section>

      </div>

      {/* Footer Nav */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 pt-2">
        <Link to="/terms" className="text-teal-600 dark:text-teal-400 hover:underline">
          View Terms & Conditions →
        </Link>
        <Link to="/" className="text-teal-600 dark:text-teal-400 hover:underline">
          Return to Ride Board
        </Link>
      </div>

    </div>
  );
};


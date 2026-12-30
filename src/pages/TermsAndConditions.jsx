import React from 'react';
import { Link } from 'react-router-dom';
import { HopInLogo } from '../components/HopInLogo';
import { 
  FileText, 
  Scale, 
  ShieldAlert, 
  Users, 
  AlertCircle, 
  ArrowLeft, 
  CheckCircle2, 
  Mail 
} from 'lucide-react';

export const TermsAndConditions = () => {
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
          <Scale className="w-4 h-4 text-teal-500" />
          <span>Student Community Standards & Terms of Use</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-ink-950 dark:text-ivory tracking-tight">
          Terms and Conditions
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Last revised: November 2026 • Governs usage of the HopIn campus platform.
        </p>
      </div>

      {/* Main Content Sections */}
      <div className="aesthetic-card rounded-xl p-6 sm:p-8 space-y-8 border border-ivory-200 dark:border-ink-800">
        
        {/* Section 1 */}
        <section className="space-y-3">
          <h2 className="text-lg font-black text-ink-950 dark:text-ivory flex items-center gap-2">
            <span className="text-teal-500">1.</span> Acceptance & Collegiate Eligibility
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            By creating a profile, browsing ride listings, or posting transit slots on HopIn, you confirm that you are an actively enrolled student, faculty member, or authorized staff member with a valid institutional email address from:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
            <div className="p-3 rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700 text-center">
              <span className="font-mono text-xs font-bold text-teal-600 dark:text-teal-400">@bbdu.ac.in</span>
              <span className="block text-[10px] text-slate-500 mt-0.5">BBD University</span>
            </div>
            <div className="p-3 rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700 text-center">
              <span className="font-mono text-xs font-bold text-teal-600 dark:text-teal-400">@bbdniit.ac.in</span>
              <span className="block text-[10px] text-slate-500 mt-0.5">BBD NIIT</span>
            </div>
            <div className="p-3 rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700 text-center">
              <span className="font-mono text-xs font-bold text-teal-600 dark:text-teal-400">@bbdnitm.ac.in</span>
              <span className="block text-[10px] text-slate-500 mt-0.5">BBD NITM</span>
            </div>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Use of unauthorized domains or attempting to circumvent campus email domain validation is strictly prohibited.
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-3">
          <h2 className="text-lg font-black text-ink-950 dark:text-ivory flex items-center gap-2">
            <span className="text-teal-500">2.</span> Platform Character & Non-Commercial Status
          </h2>
          <div className="p-4 rounded-lg bg-teal-500/5 border border-teal-500/20 text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-2">
            <p className="font-semibold text-ink-950 dark:text-ivory">
              HopIn is a peer-to-peer student coordination platform, NOT a taxi operator or commercial motor carrier.
            </p>
            <p className="text-xs leading-relaxed">
              HopIn does not own, operate, lease, or dispatch vehicles, nor do we employ drivers. The service enables students traveling along similar campus corridors (such as Charbagh, Kamta, Matiyari, Polytechnic, Hazratganj, and BBD Main Gate) to meet up, share auto-rickshaws, e-rickshaws, or booked cabs, and divide the actual travel cost evenly.
            </p>
          </div>
        </section>

        {/* Section 3 */}
        <section className="space-y-3">
          <h2 className="text-lg font-black text-ink-950 dark:text-ivory flex items-center gap-2">
            <span className="text-teal-500">3.</span> True Cost-Sharing Guidelines
          </h2>
          <div className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <p>
              Rides organized via HopIn must adhere strictly to non-profit, actual-expense cost sharing:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Hosts may never charge prices for profit. The shared contribution per rider must reflect an equal division of the actual metered fare or booking charge.</li>
              <li>HopIn takes <strong>0% commission</strong> and charges zero booking fees.</li>
              <li>Payment is executed directly between students through UPI or cash upon arrival. HopIn holds zero financial liability for unpaid individual splits.</li>
            </ul>
          </div>
        </section>

        {/* Section 4 */}
        <section className="space-y-3">
          <h2 className="text-lg font-black text-ink-950 dark:text-ivory flex items-center gap-2">
            <span className="text-teal-500">4.</span> Campus Safety, Respect & Zero-Tolerance Policy
          </h2>
          <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            <p className="leading-relaxed">
              As fellow campus batchmates, members must uphold high standards of personal decorum, safety, and respect:
            </p>
            <div className="p-3.5 rounded-lg bg-red-500/10 border border-red-500/20 text-xs space-y-1.5 text-red-800 dark:text-red-300">
              <div className="flex items-center gap-1.5 font-bold">
                <ShieldAlert className="w-4 h-4 text-red-500 shrink-0" />
                <span>Zero Tolerance Policy:</span>
              </div>
              <p className="leading-relaxed">
                Verbal harassment, sexual misconduct, intimidation, stalking, intoxication, or hate speech will result in immediate permanent account termination and referral to the respective college disciplinary committee and local authorities.
              </p>
            </div>
            <p className="text-xs leading-relaxed">
              <strong>Girls Only Pools:</strong> Rides marked as "Girls Only" are reserved exclusively for female students. Attempting to book or join a "Girls Only" slot under false representation is grounds for permanent exclusion.
            </p>
          </div>
        </section>

        {/* Section 5 */}
        <section className="space-y-3">
          <h2 className="text-lg font-black text-ink-950 dark:text-ivory flex items-center gap-2">
            <span className="text-teal-500">5.</span> Punctuality, Cancellations & Squad Etiquette
          </h2>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <li><strong>Be On Time:</strong> Arrive at the designated pickup hub at least 5 minutes prior to scheduled departure.</li>
            <li><strong>Early Notice on Cancellation:</strong> If plans change, cancel your seat in the app immediately so other waiting batchmates can claim the slot.</li>
            <li><strong>Squad Chat Moderation:</strong> In-app squad chat must be used solely for logistical coordination (pickup confirmation, vehicle color, gate location).</li>
          </ul>
        </section>

        {/* Section 6 */}
        <section className="space-y-3">
          <h2 className="text-lg font-black text-ink-950 dark:text-ivory flex items-center gap-2">
            <span className="text-teal-500">6.</span> Emergency Protocol & Safety
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            The platform includes an in-app emergency alert tool (SOS). In any situation involving immediate personal danger, accidents, or criminal threats, students must prioritize contacting emergency emergency services directly:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700">
              <span className="font-bold text-ink-950 dark:text-ivory block">Uttar Pradesh Police Emergency</span>
              <span className="text-teal-600 dark:text-teal-400 font-mono font-bold text-sm">Dial 112</span>
            </div>
            <div className="p-3 rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700">
              <span className="font-bold text-ink-950 dark:text-ivory block">Women Power Line (UP)</span>
              <span className="text-teal-600 dark:text-teal-400 font-mono font-bold text-sm">Dial 1090</span>
            </div>
          </div>
        </section>

        {/* Section 7 */}
        <section className="space-y-3">
          <h2 className="text-lg font-black text-ink-950 dark:text-ivory flex items-center gap-2">
            <span className="text-teal-500">7.</span> Disclaimers of Liability & Governing Law
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            HopIn provides its software coordination tools on an "as-is" and "as-available" basis without warranties of any kind. Users participate in carpools voluntarily and assume normal transit risks associated with road travel. These terms are governed by the laws of India, under the jurisdiction of the courts of Lucknow, Uttar Pradesh.
          </p>
        </section>

        {/* Section 8 */}
        <section className="space-y-3">
          <h2 className="text-lg font-black text-ink-950 dark:text-ivory flex items-center gap-2">
            <span className="text-teal-500">8.</span> Inquiries & Community Support
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            For questions about these terms or to report misconduct, contact our team:
          </p>
          <div className="p-4 rounded-lg bg-ivory-100 dark:bg-ink-850 border border-ivory-300 dark:border-ink-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-teal-500 shrink-0" />
              <span className="font-mono font-bold text-ink-950 dark:text-ivory">hopin.ridehelp@gmail.com</span>
            </div>
            <a
              href="mailto:hopin.ridehelp@gmail.com?subject=HopIn%20Terms%20Support"
              className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-ink-950 font-black text-xs transition-colors shadow-sm self-start sm:self-auto"
            >
              Contact Support
            </a>
          </div>
        </section>

      </div>

      {/* Footer Nav */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 pt-2">
        <Link to="/privacy" className="text-teal-600 dark:text-teal-400 hover:underline">
          ← View Privacy Policy
        </Link>
        <Link to="/" className="text-teal-600 dark:text-teal-400 hover:underline">
          Return to Ride Board
        </Link>
      </div>

    </div>
  );
};


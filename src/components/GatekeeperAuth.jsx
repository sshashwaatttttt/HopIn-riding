import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth, ALLOWED_COLLEGE_DOMAINS } from '../context/AuthContext';
import { HopInLogo } from './HopInLogo';
import {
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  School,
  ArrowRight,
  User,
  Phone,
  Sparkles,
  ArrowLeft,
  FileText,
  Lock
} from 'lucide-react';

export const GatekeeperAuth = ({ onOpenAbout }) => {
  const {
    signInWithGoogle,
    loading,
    authError,
    needsProfile,
    pendingGoogleUser,
    completeGoogleProfile,
    cancelGoogleSignIn
  } = useAuth();

  const [localError, setLocalError] = useState('');

  // Profile creation state
  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState('female');
  const [phone, setPhone] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  // Pre-fill full name when pendingGoogleUser becomes available
  useEffect(() => {
    if (pendingGoogleUser?.displayName) {
      setFullName(pendingGoogleUser.displayName);
    } else if (pendingGoogleUser?.email) {
      setFullName(pendingGoogleUser.email.split('@')[0]);
    }
  }, [pendingGoogleUser]);

  const handleGoogleSignIn = async () => {
    setLocalError('');
    const res = await signInWithGoogle();
    if (!res.success && res.message) {
      setLocalError(res.message);
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setLocalError('Please enter your full name.');
      return;
    }

    setSavingProfile(true);
    setLocalError('');
    const res = await completeGoogleProfile({
      fullName: fullName.trim(),
      gender,
      phone: phone.trim()
    });
    setSavingProfile(false);

    if (!res.success) {
      setLocalError(res.message || 'Failed to complete profile.');
    }
  };

  const displayError = localError || authError;

  // ──────────────────────────────────────────────────────────────────────────
  // VIEW 2: First-Time Profile Creation Form
  // ──────────────────────────────────────────────────────────────────────────
  if (needsProfile && pendingGoogleUser) {
    return (
      <div className="w-full max-w-md mx-auto p-4 animate-in fade-in zoom-in-95 duration-300">
        <div className="aesthetic-card rounded-xl p-6 sm:p-8 space-y-6 relative overflow-hidden text-ink-950 dark:text-ivory shadow-2xl border border-ivory-300 dark:border-ink-800">
          
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-teal-500 to-emerald-400"></div>

          {/* Header */}
          <div className="text-center space-y-2 pt-1">
            <div className="relative inline-block mx-auto mb-1">
              <img
                src={
                  pendingGoogleUser.photoURL ||
                  `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(pendingGoogleUser.email)}`
                }
                alt={pendingGoogleUser.displayName || 'Avatar'}
                className="w-20 h-20 rounded-xl border-2 border-teal-500 shadow-lg object-cover bg-ivory-100 dark:bg-ink-800"
              />
              <span className="absolute -bottom-1 -right-1 p-1 bg-teal-500 text-ink-950 rounded-md shadow-md">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </span>
            </div>
            
            <h1 className="text-2xl font-black text-ink-950 dark:text-ivory tracking-tight flex items-center justify-center gap-2">
              <span>Complete Student Profile</span>
            </h1>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Welcome! Confirm your details to connect with verified campus co-riders.
            </p>
          </div>

          {/* Verified Account Badge */}
          <div className="p-3.5 rounded-lg bg-teal-500/10 border border-teal-500/25 flex items-center justify-between gap-2 shadow-sm">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="w-8 h-8 rounded-lg bg-teal-500/20 flex items-center justify-center shrink-0 border border-teal-500/30">
                <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              </div>
              <div className="text-left overflow-hidden">
                <p className="text-[10px] font-black text-teal-700 dark:text-teal-400 uppercase tracking-wider">
                  Verified College Email
                </p>
                <p className="text-xs font-bold text-ink-900 dark:text-ivory truncate">
                  {pendingGoogleUser.email}
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-md bg-teal-500/20 text-teal-800 dark:text-teal-300 border border-teal-500/30 text-[10px] font-black shrink-0">
              {pendingGoogleUser.domain}
            </span>
          </div>

          {/* Error Message */}
          {displayError && (
            <div className="p-3.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-300 text-xs font-bold flex items-start gap-2.5 animate-in slide-in-from-top-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
              <span>{displayError}</span>
            </div>
          )}

          {/* Profile Form */}
          <form onSubmit={handleProfileSubmit} className="space-y-4">
            {/* Full Name */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-teal-500" />
                <span>Full Name *</span>
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Arjun Sharma"
                required
                className="w-full px-3.5 py-2.5 rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700 text-ink-950 dark:text-ivory text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all placeholder:text-slate-400"
              />
            </div>

            {/* Gender Selection */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                <span>Gender * (Used for 'Girls Only' safe ride matching)</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'female', label: 'Female', icon: '👩' },
                  { id: 'male', label: 'Male', icon: '👨' },
                  { id: 'other', label: 'Other', icon: '👤' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setGender(item.id)}
                    className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
                      gender === item.id
                        ? 'bg-teal-500 text-ink-950 border-teal-500 shadow-sm font-black'
                        : 'bg-ivory-100 dark:bg-ink-850 text-slate-700 dark:text-slate-300 border-ivory-300 dark:border-ink-700 hover:border-teal-500'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* WhatsApp / Contact (Optional) */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-teal-500" />
                  <span>WhatsApp / Phone Number</span>
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Optional</span>
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 9876543210 (shared only with co-riders)"
                className="w-full px-3.5 py-2.5 rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700 text-ink-950 dark:text-ivory text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all placeholder:text-slate-400"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={savingProfile || !fullName.trim()}
              className="w-full py-3.5 px-4 rounded-lg bg-teal-500 hover:bg-teal-400 text-ink-950 font-black text-sm shadow-lg shadow-teal-500/20 transition-all flex items-center justify-center gap-2 active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {savingProfile ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-ink-950" />
                  <span>Saving Profile...</span>
                </>
              ) : (
                <>
                  <span>Save Profile & Continue</span>
                  <ArrowRight className="w-4 h-4 text-ink-950" />
                </>
              )}
            </button>
          </form>

          {/* Switch Account */}
          <div className="text-center pt-1">
            <button
              type="button"
              onClick={cancelGoogleSignIn}
              className="text-xs font-bold text-slate-500 hover:text-teal-600 dark:hover:text-teal-400 transition-colors flex items-center justify-center gap-1.5 mx-auto"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Use a different Google account</span>
            </button>
          </div>

        </div>
      </div>
    );
  }

  // ──────────────────────────────────────────────────────────────────────────
  // VIEW 1: Main College Student Google Sign-In Gatekeeper
  // ──────────────────────────────────────────────────────────────────────────
  return (
    <div className="w-full max-w-md mx-auto p-4 animate-in fade-in zoom-in-95 duration-300">
      <div className="aesthetic-card rounded-xl p-6 sm:p-8 space-y-6 relative overflow-hidden text-ink-950 dark:text-ivory shadow-2xl border border-ivory-300 dark:border-ink-800">
        
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-teal-500 to-emerald-400"></div>

        {/* Brand Header: Direct, Specific & Meaningful */}
        <div className="text-center space-y-2.5 pt-2">
          <HopInLogo size={64} className="mx-auto mb-2" />
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-ink-950 dark:text-ivory">
            Student Ride-Pooling for BBD University
          </h1>
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 max-w-xs mx-auto leading-relaxed">
            Coordinate shared auto-rickshaws and cabs with verified college batchmates. Split travel costs directly on your daily commute.
          </p>
        </div>

        {/* Error Alert Message */}
        {displayError && (
          <div className="p-3.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-300 text-xs font-bold flex items-start gap-2.5 animate-in slide-in-from-top-2 text-left shadow-sm">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
            <div className="space-y-1 w-full">
              <span className="block font-black text-xs text-red-800 dark:text-red-200">
                Access Restricted
              </span>
              <span className="block font-medium leading-relaxed opacity-95 text-red-700 dark:text-red-300 text-xs">{displayError}</span>
            </div>
          </div>
        )}

        {/* College Domain Gatekeeper Card */}
        <div className="p-4 rounded-lg bg-ivory-100 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700 space-y-3 text-left">
          <div className="flex items-center gap-2 text-teal-700 dark:text-teal-400 text-xs font-black uppercase tracking-wider">
            <School className="w-4 h-4 text-teal-500" />
            <span>Eligible Institutional Domains</span>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="px-2.5 py-1.5 rounded-md bg-white dark:bg-ink-800 text-ink-950 dark:text-ivory text-xs font-bold border border-ivory-300 dark:border-ink-700 shadow-sm flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
              @bbdu.ac.in
            </span>
            <span className="px-2.5 py-1.5 rounded-md bg-white dark:bg-ink-800 text-ink-950 dark:text-ivory text-xs font-bold border border-ivory-300 dark:border-ink-700 shadow-sm flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
              @bbdniit.ac.in
            </span>
            <span className="px-2.5 py-1.5 rounded-md bg-white dark:bg-ink-800 text-ink-950 dark:text-ivory text-xs font-bold border border-ivory-300 dark:border-ink-700 shadow-sm flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
              @bbdnitm.ac.in
            </span>
          </div>

          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-relaxed pt-0.5">
            Sign in with your official college Google account. Personal Gmail accounts are blocked to maintain campus trust.
          </p>
        </div>

        {/* Main "Sign in with Google" Normal Button */}
        <div className="space-y-3 pt-1">
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full py-3.5 px-5 rounded-lg bg-white dark:bg-ink-900 hover:bg-ivory-50 dark:hover:bg-ink-850 text-ink-950 dark:text-ivory font-black text-sm border-2 border-ivory-300 dark:border-ink-700 hover:border-teal-500 dark:hover:border-teal-500 shadow-md transition-all flex items-center justify-center gap-3 active:scale-98 disabled:opacity-85 disabled:cursor-wait group relative"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-teal-500" />
                <span>Connecting to Google...</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4 shrink-0 group-hover:scale-105 transition-transform" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.24v3.15C3.26 21.43 7.33 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.24C.45 8.16 0 9.97 0 12s.45 3.84 1.24 5.42l4.04-3.15z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.57 1.24 6.58l4.04 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                  />
                </svg>
                <span className="font-black tracking-tight text-sm">
                  Sign in with College Google ID
                </span>
                <ArrowRight className="w-4 h-4 ml-auto text-slate-400 group-hover:text-teal-500 transition-colors" />
              </>
            )}
          </button>
        </div>

        {/* Concrete Campus Safety & Terms Footnote */}
        <div className="pt-2 border-t border-ivory-300 dark:border-ink-800 flex flex-wrap items-center justify-center gap-3 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          <Link to="/privacy" className="hover:text-teal-600 dark:hover:text-teal-400 hover:underline">
            Privacy Policy
          </Link>
          <span>•</span>
          <Link to="/terms" className="hover:text-teal-600 dark:hover:text-teal-400 hover:underline">
            Terms & Conditions
          </Link>
          {onOpenAbout && (
            <>
              <span>•</span>
              <button
                type="button"
                onClick={onOpenAbout}
                className="hover:text-teal-600 dark:hover:text-teal-400 hover:underline"
              >
                About & Help
              </button>
            </>
          )}
        </div>

      </div>
    </div>
  );
};

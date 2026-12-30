import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { requestJoinRide, leaveRideSlot, cancelJoinRequest } from '../utils/store';
import { ActionConfirmModal } from './ActionConfirmModal';
import { 
  Star, 
  Clock, 
  Users, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  LogOut,
  Car,
  BadgeCheck,
  Check,
  AlertCircle
} from 'lucide-react';

export const RideCard = ({ ride, onUpdate }) => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [timeLeft, setTimeLeft] = useState('');
  const [requested, setRequested] = useState(false);

  // Modal confirmation states
  const [confirmModalConfig, setConfirmModalConfig] = useState({
    isOpen: false,
    title: '',
    description: '',
    confirmLabel: 'Confirm',
    cancelLabel: 'Cancel',
    isDestructive: true,
    onConfirm: () => {}
  });

  const depTime = new Date(ride.departureTime).getTime();
  const now = Date.now();
  const isPrevious = depTime <= now || ride.status === 'completed';
  const completedTime = ride.completedAt ? new Date(ride.completedAt).getTime() : depTime;
  const purgeMinsLeft = Math.max(0, Math.round((Math.max(depTime, completedTime) + 60 * 60 * 1000 - now) / 60000));

  // Formatted departure time string (e.g., "5:30 PM")
  const formattedDepartureTime = (() => {
    try {
      return new Date(ride.departureTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return 'Departing Soon';
    }
  })();

  useEffect(() => {
    const updateCountdown = () => {
      const currentNow = Date.now();
      const diffMins = Math.round((depTime - currentNow) / 60000);

      if (isPrevious) {
        setTimeLeft(`Completed • Purges in ${purgeMinsLeft}m`);
      } else if (diffMins <= 0) {
        setTimeLeft('Leaving now 🛺');
      } else {
        setTimeLeft(`in ${diffMins} min`);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 20000);
    return () => clearInterval(interval);
  }, [ride.departureTime, isPrevious, purgeMinsLeft]);

  const isMember = (ride?.members || []).some(m => m?.id === user?.id);
  const isHost = (ride?.host?.id || ride?.host) === user?.id;
  const isPending = (ride?.pendingRequests || []).some(p => p?.id === user?.id);
  const totalCapacity = ride?.capacity || 3;
  const memberCount = (ride?.members || []).length;
  const seatsRemaining = Math.max(0, totalCapacity - memberCount);
  const isFull = seatsRemaining <= 0;

  // Transparent per-student fare calculation
  const totalFare = ride?.estimatedFare || (totalCapacity === 2 ? 60 : totalCapacity === 3 ? 90 : 150);
  const perHeadPrice = Math.round(totalFare / totalCapacity);

  // Vehicle confirmation details fallback
  const vehicleType = ride?.vehicle?.type || (totalCapacity <= 2 ? 'Bike / Cab' : totalCapacity === 3 ? 'Auto-Rickshaw' : 'Shared Cab');
  const vehiclePlate = ride?.vehicle?.plateNumber || `UP 32 ${ride?.id ? ride.id.slice(-4).toUpperCase() : 'BK 71'}`;

  const handleJoin = (e) => {
    e.preventDefault();
    if (!user) return;
    if (isMember) {
      navigate(`/chat/${ride.id}`);
      return;
    }

    const updated = requestJoinRide(ride.id, user);
    setRequested(true);
    if (onUpdate) onUpdate(updated);
    navigate(`/ride/${ride.id}?booked=true`);
  };

  const promptLeaveSlot = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) return;

    setConfirmModalConfig({
      isOpen: true,
      title: "Leave Ride Slot?",
      description: "Are you sure you want to leave this ride slot? Your reserved seat will be immediately released for other campus students.",
      confirmLabel: "Yes, Leave Slot",
      cancelLabel: "Stay in Squad",
      isDestructive: true,
      onConfirm: () => {
        const updated = leaveRideSlot(ride.id, user.id);
        if (onUpdate) onUpdate(updated);
      }
    });
  };

  const promptCancelRequest = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) return;

    setConfirmModalConfig({
      isOpen: true,
      title: "Cancel Join Request?",
      description: "Cancel your join request for this ride? You can request to join again if slots remain open.",
      confirmLabel: "Cancel Request",
      cancelLabel: "Keep Waiting",
      isDestructive: true,
      onConfirm: () => {
        const updated = cancelJoinRequest(ride.id, user.id);
        setRequested(false);
        if (onUpdate) onUpdate(updated);
      }
    });
  };

  return (
    <>
      <div 
        role="article"
        aria-label={`Ride from ${ride.pickup} to ${ride.dropoff} hosted by ${ride?.host?.name || 'Student'}`}
        className="relative group aesthetic-card rounded-xl p-5 md:p-6 shadow-md hover:shadow-xl transition-all duration-200 flex flex-col justify-between overflow-hidden border border-ivory-300 dark:border-ink-800"
      >
        {/* Accent Header Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-teal-500 to-emerald-400" />

        <div>
          {/* Top Meta: Host & Verification Badges */}
          <div className="flex items-start justify-between mb-4 gap-2">
            <div className="flex items-center gap-3">
              <img
                src={ride?.host?.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${ride?.id || 'host'}`}
                alt={ride?.host?.name || 'Host'}
                className="w-11 h-11 rounded-lg object-cover border-2 border-teal-500 shadow-sm bg-ivory-100 dark:bg-ink-800 shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-extrabold text-sm text-ink-950 dark:text-ivory leading-tight truncate">
                    {ride?.host?.name || 'Student Host'}
                  </span>
                  {isHost && (
                    <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-teal-500/20 text-teal-800 dark:text-teal-300 uppercase">
                      HOST
                    </span>
                  )}
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-teal-600 dark:text-teal-400">
                    <BadgeCheck className="w-3.5 h-3.5 fill-teal-500/20" />
                    <span>Verified</span>
                  </span>
                </div>
                
                <div className="flex items-center gap-2 mt-0.5 text-xs">
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 truncate">
                    {ride?.host?.organization || ride?.host?.domain || 'BBD Student'}
                  </span>
                </div>
              </div>
            </div>

            {/* Live ETA Badge with aria-live */}
            <div className="flex flex-col items-end gap-1 shrink-0">
              <span 
                aria-live="polite"
                className={`inline-flex items-center gap-1 text-[11px] font-black px-2.5 py-1 rounded-md border ${
                  isPrevious
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                    : 'bg-teal-500/10 text-teal-700 dark:text-teal-400 border-teal-500/30'
                }`}
              >
                {isPrevious ? (
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                ) : (
                  <Clock className="w-3 h-3 text-teal-500" />
                )}
                <span>{timeLeft}</span>
              </span>
              <span className="text-[10px] font-semibold text-slate-400">
                {formattedDepartureTime}
              </span>
            </div>
          </div>

          {/* Route Details with Standardized Pickup (Green) vs Dropoff (Red) Cues */}
          <div className="my-3.5 p-3.5 rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-800 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              <span>{ride.direction === 'toCampus' ? t('toCampus') : t('fromCampus')}</span>
              {ride.womenOnly && (
                <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30">
                  Girls Only 💅
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400">Pickup</span>
                </div>
                <span className="text-xs sm:text-sm font-extrabold text-ink-950 dark:text-ivory truncate block">
                  {ride.pickup}
                </span>
              </div>

              <ArrowRight className="w-4 h-4 text-teal-500 shrink-0 mx-1" />

              <div className="flex-1 min-w-0 text-right">
                <div className="flex items-center justify-end gap-1.5 mb-0.5">
                  <span className="text-[10px] uppercase font-bold text-rose-600 dark:text-rose-400">Destination</span>
                  <span className="w-2 h-2 rounded-sm bg-rose-500 shrink-0" />
                </div>
                <span className="text-xs sm:text-sm font-extrabold text-ink-950 dark:text-ivory truncate block">
                  {ride.dropoff}
                </span>
              </div>
            </div>
          </div>

          {/* Upfront Transparent Pricing & Vehicle Signals */}
          <div className="p-3 rounded-lg bg-ivory-100 dark:bg-ink-850 border border-ivory-300 dark:border-ink-700 flex items-center justify-between mb-3 text-xs">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Estimated Share
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-base font-black text-ink-950 dark:text-ivory">
                  ₹{perHeadPrice}
                </span>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  / seat
                </span>
              </div>
            </div>

            {/* Vehicle Trust Badge */}
            <div className="text-right">
              <div className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-700 dark:text-slate-300">
                <Car className="w-3.5 h-3.5 text-teal-500" />
                <span>{vehicleType}</span>
              </div>
              <div className="mt-0.5">
                <span className="px-1.5 py-0.5 rounded font-mono text-[10px] font-extrabold bg-white dark:bg-ink-900 text-ink-950 dark:text-ivory border border-ivory-300 dark:border-ink-700">
                  {vehiclePlate}
                </span>
              </div>
            </div>
          </div>

          {/* Upfront Capacity with Visual Passenger Icons */}
          <div className="flex items-center justify-between mb-4 pt-1">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5 text-teal-500" aria-hidden="true">
                {Array.from({ length: totalCapacity }).map((_, i) => (
                  <span
                    key={i}
                    className={`inline-block text-xs ${
                      i < memberCount
                        ? 'text-teal-500 font-black'
                        : 'text-slate-300 dark:text-slate-700'
                    }`}
                  >
                    👤
                  </span>
                ))}
              </div>
              <span 
                className="text-xs font-black text-slate-700 dark:text-slate-300"
                aria-live="polite"
              >
                {isPrevious ? (
                  <span>{memberCount} Co-Riders Completed</span>
                ) : (
                  <span>{seatsRemaining} of {totalCapacity} spots left</span>
                )}
              </span>
            </div>

            {/* Member Avatars */}
            <div className="flex -space-x-2 overflow-hidden">
              {(ride.members || []).map((m) => (
                <img
                  key={m.id}
                  src={m.avatar}
                  alt={m.name}
                  className="inline-block h-7 w-7 rounded-md ring-2 ring-white dark:ring-ink-900 object-cover"
                  title={`${m.name} (Verified Student)`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Action Button: Normal Button (rounded-lg) */}
        <div>
          {isPrevious ? (
            <Link
              to={`/ride/${ride.id}`}
              className="w-full min-h-[40px] px-4 rounded-lg bg-ivory-100 hover:bg-ivory-200 dark:bg-ink-850 dark:hover:bg-ink-800 text-ink-950 dark:text-ivory font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all border border-ivory-300 dark:border-ink-700 active:scale-98"
            >
              <span>View Ride Summary 📋</span>
              <ArrowRight className="w-4 h-4 text-teal-500" />
            </Link>
          ) : isMember ? (
            isHost ? (
              <Link
                to={`/ride/${ride.id}`}
                className="w-full min-h-[40px] px-4 rounded-lg bg-teal-500 hover:bg-teal-400 text-ink-950 font-black text-xs uppercase tracking-wider shadow-md shadow-teal-500/20 flex items-center justify-center gap-2 transition-all"
              >
                <span>Manage Slot & Squad 👑</span>
                <ArrowRight className="w-4 h-4 text-ink-950" />
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to={`/ride/${ride.id}`}
                  className="flex-1 min-h-[40px] px-3.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-ink-950 font-black text-xs uppercase tracking-wider shadow-md shadow-teal-500/20 flex items-center justify-center gap-1.5 transition-all"
                >
                  <span>View Slot 📋</span>
                  <ArrowRight className="w-3.5 h-3.5 text-ink-950" />
                </Link>
                <button
                  type="button"
                  onClick={promptLeaveSlot}
                  className="min-h-[40px] min-w-[40px] px-3.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30 hover:border-rose-500 font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1 transition-all active:scale-95 shadow-sm"
                  title="Leave this ride slot"
                  aria-label="Leave this ride slot"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Leave</span>
                </button>
              </div>
            )
          ) : isPending || requested ? (
            <div className="flex items-center gap-2">
              <div className="flex-1 min-h-[40px] px-3 rounded-lg bg-teal-500/15 border border-teal-500/30 text-teal-800 dark:text-teal-300 font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5">
                <Clock className="w-3.5 h-3.5 animate-spin shrink-0 text-teal-500" />
                <span className="truncate">Pending Approval ⏳</span>
              </div>
              <button
                type="button"
                onClick={promptCancelRequest}
                className="min-h-[40px] px-3.5 rounded-lg bg-ivory-100 hover:bg-rose-500/20 dark:bg-ink-850 dark:hover:bg-rose-500/20 text-slate-700 hover:text-rose-600 dark:text-slate-300 dark:hover:text-rose-400 border border-ivory-300 dark:border-ink-700 font-bold text-xs uppercase transition-all shrink-0"
                title="Cancel join request"
                aria-label="Cancel join request"
              >
                <span>Cancel ✕</span>
              </button>
            </div>
          ) : isFull ? (
            <button
              disabled
              className="w-full min-h-[40px] px-4 rounded-lg bg-ivory-100 dark:bg-ink-850 text-slate-400 font-black text-xs uppercase tracking-wider cursor-not-allowed"
            >
              Squad Full 🚫
            </button>
          ) : (
            <button
              onClick={handleJoin}
              className="w-full min-h-[40px] px-4 rounded-lg bg-teal-500 hover:bg-teal-400 text-ink-950 font-black text-xs uppercase tracking-wider shadow-md shadow-teal-500/20 flex items-center justify-center gap-2 transition-all transform active:scale-98"
            >
              <span>{t('enrollSquad')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Accessible Action Confirm Modal */}
      <ActionConfirmModal
        isOpen={confirmModalConfig.isOpen}
        onClose={() => setConfirmModalConfig(prev => ({ ...prev, isOpen: false }))}
        onConfirm={confirmModalConfig.onConfirm}
        title={confirmModalConfig.title}
        description={confirmModalConfig.description}
        confirmLabel={confirmModalConfig.confirmLabel}
        cancelLabel={confirmModalConfig.cancelLabel}
        isDestructive={confirmModalConfig.isDestructive}
      />
    </>
  );
};

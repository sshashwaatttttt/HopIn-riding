import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { saveRide } from '../utils/store';
import { POPULAR_HUBS } from '../utils/seedData';
import { LocationSearchInput } from '../components/LocationSearchInput';
import { GeolocationPrePermissionModal } from '../components/GeolocationPrePermissionModal';
import { fetchAddressFromCoords, resolveLocationCoords, detectLiveCoordinates } from '../utils/fareEngine';
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  Users, 
  ShieldAlert, 
  Sparkles, 
  Navigation, 
  CheckCircle2,
  Car,
  BadgeCheck,
  ShieldCheck,
  Info
} from 'lucide-react';

// Helper to parse human times
const parseTimeString = (str) => {
  if (!str) return null;
  const now = new Date();
  const clean = str.trim().toLowerCase();

  // Relative minutes: "in 15 mins", "15m", "in 30 minutes"
  const relMatch = clean.match(/(?:in\s*)?(\d+)\s*(?:m|min|mins|minutes)/i);
  if (relMatch) {
    const mins = parseInt(relMatch[1], 10);
    return new Date(now.getTime() + mins * 60000);
  }

  // Relative hours: "in 1 hour", "in 2 hrs"
  const relHourMatch = clean.match(/(?:in\s*)?(\d+)\s*(?:h|hr|hrs|hours)/i);
  if (relHourMatch) {
    const hrs = parseInt(relHourMatch[1], 10);
    return new Date(now.getTime() + hrs * 3600000);
  }

  // Absolute 12-hour: "5:30 pm", "11:00 am", "5pm", "6 am"
  const ampmMatch = clean.match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)$/i);
  if (ampmMatch) {
    let hours = parseInt(ampmMatch[1], 10);
    const minutes = ampmMatch[2] ? parseInt(ampmMatch[2], 10) : 0;
    const isPm = ampmMatch[3].toLowerCase() === 'pm';
    if (isPm && hours < 12) hours += 12;
    if (!isPm && hours === 12) hours = 0;

    const target = new Date(now);
    target.setHours(hours, minutes, 0, 0);
    if (target.getTime() < now.getTime() - 10 * 60000) {
      target.setDate(target.getDate() + 1);
    }
    return target;
  }

  // Absolute 24-hour: "17:30", "09:15"
  const militaryMatch = clean.match(/^(\d{1,2}):(\d{2})$/);
  if (militaryMatch) {
    const hours = parseInt(militaryMatch[1], 10);
    const minutes = parseInt(militaryMatch[2], 10);
    const target = new Date(now);
    target.setHours(hours, minutes, 0, 0);
    if (target.getTime() < now.getTime() - 10 * 60000) {
      target.setDate(target.getDate() + 1);
    }
    return target;
  }

  return null;
};

export const CreateRide = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [direction, setDirection] = useState('toCampus');
  const [pickup, setPickup] = useState('Charbagh Railway Station');
  const [dropoff, setDropoff] = useState('BBDU Main Gate');
  const [pickupCoords, setPickupCoords] = useState(null);
  const [locatingLive, setLocatingLive] = useState(false);
  const [showGeoModal, setShowGeoModal] = useState(false);

  // Time & capacity
  const [departureTimeInput, setDepartureTimeInput] = useState('In 15 mins');
  const [capacity, setCapacity] = useState(3);
  const [vehicleType, setVehicleType] = useState('Auto-Rickshaw');
  const [vehicleModel, setVehicleModel] = useState('Bajaj Compact RE (Yellow/Green)');
  const [vehiclePlate, setVehiclePlate] = useState('UP 32 AZ 4821');
  const [womenOnly, setWomenOnly] = useState(user?.gender === 'female');
  const [formError, setFormError] = useState('');

  // Resolved parsed departure date
  const parsedDate = parseTimeString(departureTimeInput);

  // Formatted display
  const getParsedTimeDisplay = () => {
    if (!parsedDate) return null;
    const isToday = parsedDate.getDate() === new Date().getDate();
    const timeStr = parsedDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const diffMins = Math.round((parsedDate.getTime() - Date.now()) / 60000);
    
    if (diffMins > 0 && diffMins <= 120) {
      return `${timeStr} (in ~${diffMins} mins)`;
    }
    return `${isToday ? 'Today' : 'Tomorrow'} at ${timeStr}`;
  };

  // Direction Switch
  const handleDirectionChange = (newDir) => {
    setDirection(newDir);
    if (newDir === 'toCampus') {
      setDropoff('BBDU Main Gate');
      if (pickup === 'BBDU Main Gate') setPickup('Charbagh Railway Station');
    } else {
      setPickup('BBDU Main Gate');
      if (dropoff === 'BBDU Main Gate') setDropoff('Kamta Chauraha Junction');
    }
  };

  // Context-aware geolocation handler: triggers pre-permission modal first
  const handleRequestLiveLocation = () => {
    setShowGeoModal(true);
  };

  const handleExecuteLiveLocation = async () => {
    setLocatingLive(true);
    setFormError('');

    try {
      const coords = await detectLiveCoordinates();
      if (coords && coords.lat && coords.lng) {
        setPickupCoords({ lat: coords.lat, lng: coords.lng });

        const resolvedAddress = await fetchAddressFromCoords(coords.lat, coords.lng);
        if (resolvedAddress) {
          setPickup(resolvedAddress);
        } else {
          setPickup(`Live Location (${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)})`);
        }
      } else {
        setPickup('BBDU Main Gate, Lucknow');
      }
    } catch (err) {
      console.warn('Location detection fallback:', err);
      setPickup('BBDU Main Gate, Lucknow');
    } finally {
      setLocatingLive(false);
    }
  };

  const handleCapacityChange = (e) => {
    const val = parseInt(e.target.value, 10);
    setCapacity(val);
    if (val === 2) {
      setVehicleType('Bike / Cab');
      setVehicleModel('Hero Splendor / Sedan');
    } else if (val === 3) {
      setVehicleType('Auto-Rickshaw');
      setVehicleModel('Bajaj Compact RE (Yellow/Green)');
    } else {
      setVehicleType('Shared Cab');
      setVehicleModel('Maruti WagonR (White)');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!pickup.trim() || !dropoff.trim()) {
      setFormError('Please enter both pickup and drop-off locations.');
      return;
    }

    const depDate = parseTimeString(departureTimeInput) || new Date(Date.now() + 15 * 60000);
    setFormError('');

    // Resolve coordinates for proximity filtering
    const resolvedPickup = pickupCoords || resolveLocationCoords(pickup);
    const resolvedDropoff = resolveLocationCoords(dropoff);

    const estimatedTotal = capacity === 2 ? 60 : capacity === 3 ? 90 : 150;

    const newRide = {
      id: `ride-${Date.now()}`,
      host: {
        id: user?.id || `user-${Date.now()}`,
        name: user?.name || 'BBD Student',
        email: user?.email || 'student@bbdu.ac.in',
        domain: user?.domain || 'bbdu.ac.in',
        organization: user?.organization || 'BBD Educational Group',
        avatar: user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
        gender: user?.gender || 'female'
      },
      direction,
      pickup: pickup.trim(),
      dropoff: dropoff.trim(),
      pickupCoords: resolvedPickup ? { lat: resolvedPickup.lat, lng: resolvedPickup.lng } : null,
      dropoffCoords: resolvedDropoff ? { lat: resolvedDropoff.lat, lng: resolvedDropoff.lng } : null,
      departureTime: depDate.toISOString(),
      capacity: parseInt(capacity, 10),
      estimatedFare: estimatedTotal,
      vehicle: {
        type: vehicleType,
        model: vehicleModel,
        plateNumber: vehiclePlate.trim().toUpperCase() || 'UP 32 AZ 4821'
      },
      members: [
        {
          id: user?.id || `user-${Date.now()}`,
          name: user?.name || 'BBD Student',
          avatar: user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
          isHost: true
        }
      ],
      pendingRequests: [],
      womenOnly: Boolean(womenOnly),
      status: 'active',
      createdAt: new Date().toISOString()
    };

    saveRide(newRide);
    navigate(`/ride/${newRide.id}?created=true`);
  };

  const coRidersNeeded = Math.max(1, parseInt(capacity, 10) - 1);
  const perStudentFare = Math.round((capacity === 2 ? 60 : capacity === 3 ? 90 : 150) / capacity);

  return (
    <div className="max-w-2xl mx-auto py-4 space-y-5 pb-28 md:pb-16">
      
      {/* Back Button with 44px Touch Target */}
      <button
        type="button"
        onClick={() => navigate('/')}
        className="min-h-[40px] inline-flex items-center gap-2 px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-ink-950 dark:hover:text-ivory transition-colors rounded-lg hover:bg-ivory-100 dark:hover:bg-ink-850"
        aria-label="Back to Live Ride Board"
      >
        <ArrowLeft className="w-4 h-4 text-teal-500" />
        <span>Back to Live Board</span>
      </button>

      {/* Main Card */}
      <div className="aesthetic-card rounded-xl p-6 sm:p-8 shadow-xl border border-ivory-300 dark:border-ink-800">
        
        {/* Header */}
        <div className="border-b border-ivory-200 dark:border-ink-800 pb-3.5 sm:pb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🛺</span>
            <h1 className="text-xl sm:text-2xl font-black text-ink-950 dark:text-ivory tracking-tight">
              Create a Ride Slot
            </h1>
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
            Coordinate shared auto-rickshaws and cabs with fellow verified students.
          </p>
        </div>

        {formError && (
          <div 
            role="alert"
            className="p-3.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-rose-700 dark:text-rose-400 text-xs font-bold"
          >
            {formError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6 pt-2">
          
          {/* Step 1: Direction Selector */}
          <div className="space-y-2">
            <span className="block text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
              1. Direction
            </span>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => handleDirectionChange('toCampus')}
                className={`min-h-[60px] p-3 rounded-lg border text-left transition-all flex flex-col justify-between ${
                  direction === 'toCampus'
                    ? 'bg-teal-500 text-ink-950 border-teal-500 shadow-sm font-black'
                    : 'bg-ivory-50 dark:bg-ink-900 border-ivory-300 dark:border-ink-700 text-slate-700 dark:text-slate-300 hover:border-teal-400'
                }`}
              >
                <span className="text-sm font-black block leading-tight">To Campus 🏫</span>
                <span className={`text-[11px] font-semibold mt-0.5 leading-tight ${direction === 'toCampus' ? 'text-ink-900' : 'text-slate-500'}`}>
                  City Hub ➔ BBD Univ
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleDirectionChange('fromCampus')}
                className={`min-h-[60px] p-3 rounded-lg border text-left transition-all flex flex-col justify-between ${
                  direction === 'fromCampus'
                    ? 'bg-teal-500 text-ink-950 border-teal-500 shadow-sm font-black'
                    : 'bg-ivory-50 dark:bg-ink-900 border-ivory-300 dark:border-ink-700 text-slate-700 dark:text-slate-300 hover:border-teal-400'
                }`}
              >
                <span className="text-sm font-black block leading-tight">From Campus 🏠</span>
                <span className={`text-[11px] font-semibold mt-0.5 leading-tight ${direction === 'fromCampus' ? 'text-ink-900' : 'text-slate-500'}`}>
                  BBD Campus ➔ Metro / Home
                </span>
              </button>
            </div>
          </div>

          {/* Step 2: Route Locations */}
          <div className="space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="block text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                2. Route Locations
              </span>
              {/* Context-Aware GPS Pre-permission Button */}
              <button
                type="button"
                onClick={handleRequestLiveLocation}
                disabled={locatingLive}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 text-teal-800 dark:text-teal-300 border border-teal-500/30 text-xs font-bold transition-all active:scale-95 disabled:opacity-50"
                title="Use current GPS live location for pickup"
              >
                <Navigation className={`w-3.5 h-3.5 text-teal-500 ${locatingLive ? 'animate-spin' : ''}`} />
                <span>{locatingLive ? 'Locating...' : 'Set Live Location'}</span>
              </button>
            </div>

            {/* Pickup: Standardized Green Visual Cue */}
            <LocationSearchInput
              id="ride-pickup-input"
              label="Pickup Location"
              isPickup={true}
              value={pickup}
              onChange={(val) => {
                setPickup(val);
                setPickupCoords(null);
                if (formError) setFormError('');
              }}
              placeholder="Enter pickup place or tap Set Live Location..."
              required
            />

            {/* Dropoff: Standardized Red Visual Cue */}
            <LocationSearchInput
              id="ride-dropoff-input"
              label="Drop-off Destination"
              isPickup={false}
              value={dropoff}
              onChange={(val) => {
                setDropoff(val);
                if (formError) setFormError('');
              }}
              placeholder="Enter destination or workplace gate..."
              required
            />

            {/* Quick Presets for Popular Hubs */}
            <div className="pt-1">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block mb-1.5 font-bold">
                {direction === 'toCampus' ? 'Popular pickup spots:' : 'Popular destinations:'}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {POPULAR_HUBS.map((hub) => (
                  <button
                    key={hub}
                    type="button"
                    onClick={() => {
                      if (direction === 'toCampus') setPickup(hub);
                      else setDropoff(hub);
                      if (formError) setFormError('');
                    }}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl text-xs transition-colors border bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold active:scale-95"
                  >
                    {hub}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Step 3: Departure Time */}
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <label htmlFor="ride-departure-input" className="block text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                3. Departure Time
              </label>
              <span className="text-[10px] text-slate-400 font-medium">e.g. 5:30 PM, 17:30, or in 20m</span>
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Clock className="w-4 h-4 text-teal-500" />
              </div>
              <input
                id="ride-departure-input"
                type="text"
                value={departureTimeInput}
                onChange={(e) => setDepartureTimeInput(e.target.value)}
                placeholder="Type any time e.g. 5:30 PM, 17:30, in 25 mins..."
                className="w-full min-h-[44px] pl-10 pr-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700 text-ink-950 dark:text-ivory placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors"
                required
              />
            </div>

            {/* Live Parsing Status */}
            {parsedDate ? (
              <div className="flex items-center gap-1.5 text-xs text-teal-600 dark:text-teal-400 font-bold">
                <CheckCircle2 className="w-4 h-4 text-teal-500" />
                <span>Leaving {getParsedTimeDisplay()}</span>
              </div>
            ) : departureTimeInput.trim() ? (
              <p className="text-xs text-teal-700 dark:text-teal-400 font-semibold">
                Please type a time like "5:30 PM", "17:30", or "20 mins"
              </p>
            ) : null}

            {/* Quick 1-tap presets with normal button shape */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] text-slate-400 mr-1 font-bold">Quick fill:</span>
              {[
                { label: '+10m', text: 'In 10 mins' },
                { label: '+15m', text: 'In 15 mins' },
                { label: '+30m', text: 'In 30 mins' },
                { label: '+1h', text: 'In 1 hour' },
                { label: '5:00 PM', text: '5:00 PM' },
                { label: '6:30 PM', text: '6:30 PM' }
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setDepartureTimeInput(preset.text)}
                  className={`min-h-[34px] px-3 py-1 rounded-lg text-xs transition-colors border font-bold ${
                    departureTimeInput === preset.text
                      ? 'bg-teal-500 text-ink-950 border-teal-500 font-black'
                      : 'bg-ivory-100 dark:bg-ink-850 text-slate-700 dark:text-slate-300 border-ivory-300 dark:border-ink-700 hover:border-teal-400'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 4: Seat Capacity & Vehicle Trust Details */}
          <div className="space-y-3 pt-2 border-t border-ivory-200 dark:border-ink-800">
            <label htmlFor="ride-capacity-select" className="block text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
              4. Vehicle Type & Co-Rider Capacity
            </label>
            <div className="relative">
              <Users className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400 pointer-events-none" />
              <select
                id="ride-capacity-select"
                value={capacity}
                onChange={handleCapacityChange}
                className="w-full min-h-[44px] pl-10 pr-4 py-2 text-xs sm:text-sm font-bold rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700 text-ink-950 dark:text-ivory outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="2">Looking for 1 Co-Rider (2 seats • Bike / Solo Auto)</option>
                <option value="3">Looking for 2 Co-Riders (3 seats • Standard Auto-Rickshaw)</option>
                <option value="4">Looking for 3 Co-Riders (4 seats • Shared Cab / UberGo)</option>
              </select>
            </div>

            {/* Vehicle Model & Plate details for Trust & Safety */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase mb-1">
                  Vehicle Model / Color
                </label>
                <input
                  type="text"
                  value={vehicleModel}
                  onChange={(e) => setVehicleModel(e.target.value)}
                  placeholder="e.g. Bajaj RE (Yellow/Green) or WagonR"
                  className="w-full min-h-[42px] px-3.5 py-2 text-xs font-bold rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700 text-ink-950 dark:text-ivory"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase mb-1">
                  License Plate / Badge
                </label>
                <input
                  type="text"
                  value={vehiclePlate}
                  onChange={(e) => setVehiclePlate(e.target.value)}
                  placeholder="e.g. UP 32 AZ 4821"
                  className="w-full min-h-[42px] px-3.5 py-2 text-xs font-mono font-bold rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700 text-ink-950 dark:text-ivory uppercase"
                />
              </div>
            </div>
          </div>

          {/* Women Only Tag Switcher */}
          <div className="p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">💅</span>
              <div>
                <span className="text-xs font-black text-rose-700 dark:text-rose-400 block">
                  Girls Only Ride Slot
                </span>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Restricts enrollment exclusively to verified female students.
                </span>
              </div>
            </div>
            <input
              type="checkbox"
              id="women-only-toggle"
              checked={womenOnly}
              onChange={(e) => setWomenOnly(e.target.checked)}
              className="w-5 h-5 rounded-md text-rose-600 focus:ring-rose-500 cursor-pointer"
            />
          </div>

          {/* Ride Slot Summary */}
          <div className="p-4 rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-750 text-slate-700 dark:text-slate-300 space-y-2 text-xs">
            <div className="font-black text-ink-950 dark:text-ivory flex items-center justify-between text-[11px] uppercase tracking-wider">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-teal-500" />
                <span>Upfront Ride Summary</span>
              </div>
              <span className="text-teal-600 dark:text-teal-400 font-bold">
                Direct Cost-Splitting
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-[11px]">
              <div>
                <span className="text-slate-400 block font-semibold">Route:</span>
                <span className="font-extrabold truncate block">{pickup} ➔ {dropoff}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">Departure:</span>
                <span className="font-extrabold block">{getParsedTimeDisplay() || departureTimeInput}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">Open Slots:</span>
                <span className="font-extrabold block">{coRidersNeeded} student{coRidersNeeded > 1 ? 's' : ''}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">Estimated Fare:</span>
                <span className="font-black text-ink-950 dark:text-ivory block">~₹{perStudentFare} / student</span>
              </div>
            </div>
          </div>

          {/* Primary Submit Button: Desktop & Tablet Inline (Normal Button) */}
          <div className="hidden sm:block pt-2">
            <button
              type="submit"
              className="w-full min-h-[46px] py-3 px-5 text-sm font-black rounded-lg bg-teal-500 hover:bg-teal-400 text-ink-950 transition-all flex items-center justify-center gap-2 shadow-md shadow-teal-500/20 active:scale-98"
            >
              <span>Publish Ride Slot</span>
              <span className="text-xs font-bold opacity-80">(~₹{perStudentFare}/seat)</span>
            </button>
          </div>

          {/* Mobile Sticky Action Bar */}
          <div className="sm:hidden fixed inset-x-0 bottom-0 z-30 p-3 bg-white/95 dark:bg-ink-900/95 backdrop-blur-md border-t border-ivory-300 dark:border-ink-800 shadow-2xl">
            <button
              type="submit"
              className="w-full min-h-[46px] py-3 px-5 text-sm font-black rounded-lg bg-teal-500 text-ink-950 flex items-center justify-center gap-2 shadow-md shadow-teal-500/20 active:scale-98"
            >
              <span>Publish Ride Slot</span>
              <span className="text-xs font-bold opacity-80">(~₹{perStudentFare}/seat)</span>
            </button>
          </div>

        </form>

      </div>

      {/* Geolocation Pre-Permission Modal */}
      <GeolocationPrePermissionModal
        isOpen={showGeoModal}
        onClose={() => setShowGeoModal(false)}
        onAllowLocation={handleExecuteLiveLocation}
      />
    </div>
  );
};

import React, { useState, useEffect, useRef } from 'react';
import { useAuth, getDomainOrgInfo } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getRides, getPreviousRides, subscribeToSync, getBlockedUserIds } from '../utils/store';
import { CityStreetAnimation } from '../components/CityStreetAnimation';
import { RideCard } from '../components/RideCard';
import { GeolocationPrePermissionModal } from '../components/GeolocationPrePermissionModal';
import { MobileRideBottomSheet } from '../components/MobileRideBottomSheet';
import { resolveLocationCoords, calculateHaversineKm, detectLiveCoordinates } from '../utils/fareEngine';
import { 
  Search, 
  Filter, 
  Sparkles, 
  PlusCircle, 
  MapPin, 
  Navigation,
  CheckCircle2,
  X,
  RotateCcw,
  Building2,
  Clock,
  History,
  Layers
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const LiveRideBoard = () => {
  const { user } = useAuth();
  const { t } = useLanguage();

  const [activeTab, setActiveTab] = useState('active'); // 'active' | 'previous'
  const [rides, setRides] = useState([]);
  const [previousRides, setPreviousRides] = useState([]);
  const [directionFilter, setDirectionFilter] = useState('all'); // 'all', 'toCampus', 'fromCampus'
  const [searchQuery, setSearchQuery] = useState('');
  const [womenOnlyFilter, setWomenOnlyFilter] = useState(false);
  
  // 2 KM Radius Proximity Filter State (Active by default)
  const [radiusFilterActive, setRadiusFilterActive] = useState(true);
  const [userLocation, setUserLocation] = useState(null);
  const [locatingGps, setLocatingGps] = useState(false);
  const [showGeoPrompt, setShowGeoPrompt] = useState(false);

  const searchInputRef = useRef(null);

  // Determine user's base organization hub
  const userOrgInfo = getDomainOrgInfo(user?.email || user?.domain);
  const baseHubName = userOrgInfo?.hub || 'BBDU Main Gate';
  const baseCoords = userOrgInfo?.hubCoords || resolveLocationCoords(baseHubName) || { lat: 26.8917, lng: 81.0608 };

  // Current effective location (GPS if available, else organization hub)
  const effectiveLocation = userLocation || {
    lat: baseCoords.lat,
    lng: baseCoords.lng,
    label: `${userOrgInfo?.org || 'Your Hub'} (${baseHubName})`,
    isGps: false
  };

  const refreshRides = () => {
    const data = getRides();
    const prevData = getPreviousRides();
    const blocked = getBlockedUserIds() || [];
    const cleanActive = (Array.isArray(data) ? data : []).filter(r => r && (!r.host || !blocked.includes(r.host.id)));
    const cleanPrev = (Array.isArray(prevData) ? prevData : []).filter(r => r && (!r.host || !blocked.includes(r.host.id)));
    setRides(cleanActive);
    setPreviousRides(cleanPrev);
  };

  useEffect(() => {
    refreshRides();
    const unsubscribe = subscribeToSync(() => {
      refreshRides();
    });
    // Interval check every 15s to transition completed rides and auto-purge expired rides
    const interval = setInterval(refreshRides, 15000);
    return () => {
      unsubscribe();
      clearInterval(interval);
    };
  }, []);

  // Context-aware location detection: triggers pre-permission modal first
  const requestLocationAccess = () => {
    setShowGeoPrompt(true);
  };

  const executeLiveLocationDetection = async () => {
    setLocatingGps(true);
    try {
      const coords = await detectLiveCoordinates();
      if (coords && coords.lat && coords.lng) {
        setUserLocation({
          lat: coords.lat,
          lng: coords.lng,
          label: coords.source === 'gps' ? 'Live GPS Location' : 'Detected Area (Near Campus)',
          isGps: coords.source === 'gps'
        });
        setRadiusFilterActive(true);
      }
    } catch (err) {
      console.warn('Location detection fallback:', err);
    } finally {
      setLocatingGps(false);
    }
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setDirectionFilter('all');
    setWomenOnlyFilter(false);
    setRadiusFilterActive(false);
  };

  const isFiltered = searchQuery.trim() !== '' || directionFilter !== 'all' || womenOnlyFilter || radiusFilterActive;

  // Filter rides based on criteria and 2 KM radius
  const filteredRides = rides.filter(ride => {
    // 1. Direction Filter
    if (directionFilter !== 'all' && ride.direction !== directionFilter) return false;
    
    // 2. Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchPickup = ride.pickup?.toLowerCase().includes(q);
      const matchDrop = ride.dropoff?.toLowerCase().includes(q);
      const matchHost = ride.host?.name?.toLowerCase().includes(q);
      const matchOrg = ride.host?.organization?.toLowerCase().includes(q);
      if (!matchPickup && !matchDrop && !matchHost && !matchOrg) return false;
    }

    // 3. Women Only Filter
    if (womenOnlyFilter && !ride.womenOnly) return false;

    // 4. 2 KM Proximity Radius Filter
    if (radiusFilterActive && effectiveLocation) {
      const pickupCoords = ride.pickupCoords || resolveLocationCoords(ride.pickup);
      const dropoffCoords = ride.dropoffCoords || resolveLocationCoords(ride.dropoff);

      if (pickupCoords || dropoffCoords) {
        let distPickup = pickupCoords ? calculateHaversineKm(effectiveLocation.lat, effectiveLocation.lng, pickupCoords.lat, pickupCoords.lng) : 999;
        let distDropoff = dropoffCoords ? calculateHaversineKm(effectiveLocation.lat, effectiveLocation.lng, dropoffCoords.lat, dropoffCoords.lng) : 999;
        // Keep if either pickup or drop-off is within 2.5 KM proximity
        if (distPickup > 2.5 && distDropoff > 2.5) {
          return false;
        }
      }
    }

    return true;
  });

  // Reusable Filter & Search Controls Header Component
  const ControlsHeader = (
    <div className="space-y-3.5">
      {/* ── Top Bar: Active/Previous Switcher & Post Slot CTA ────────────────── */}
      <div className="flex items-center justify-between gap-2.5 flex-wrap">
        <div 
          role="tablist" 
          aria-label="Ride board tabs"
          className="flex items-center gap-1 p-1 rounded-lg bg-ivory-100 dark:bg-ink-850 border border-ivory-300 dark:border-ink-700"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'active'}
            onClick={() => setActiveTab('active')}
            className={`min-h-[40px] px-3.5 py-2 rounded-md text-xs font-black transition-all flex items-center gap-1.5 ${
              activeTab === 'active'
                ? 'bg-teal-500 text-ink-950 shadow-sm'
                : 'text-slate-700 dark:text-slate-300 hover:text-ink-950 dark:hover:text-white'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Active</span>
            <span className="text-[10px] opacity-90 font-mono">({filteredRides.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'previous'}
            onClick={() => setActiveTab('previous')}
            className={`min-h-[40px] px-3.5 py-2 rounded-md text-xs font-black transition-all flex items-center gap-1.5 ${
              activeTab === 'previous'
                ? 'bg-teal-500 text-ink-950 shadow-sm'
                : 'text-slate-700 dark:text-slate-300 hover:text-ink-950 dark:hover:text-white'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Previous</span>
            <span className="text-[10px] opacity-90 font-mono">({previousRides.length})</span>
          </button>
        </div>

        <Link
          to="/create"
          aria-label="Post a new ride slot"
          className="min-h-[40px] px-4 py-2 text-xs font-black rounded-lg bg-teal-500 hover:bg-teal-400 text-ink-950 shadow-md shadow-teal-500/20 flex items-center gap-1.5 transition-transform active:scale-95"
        >
          <PlusCircle className="w-4 h-4 text-ink-950" />
          <span className="hidden sm:inline">Create Ride Slot</span>
          <span className="sm:hidden">Post Slot</span>
        </Link>
      </div>

      {/* ── 2 KM Radius Filter Status & Location Anchor Bar ────────────────── */}
      <div className="p-3 rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-800 flex flex-wrap items-center justify-between gap-2.5 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <MapPin className="w-4 h-4 text-teal-500 shrink-0" />
          <div className="min-w-0 truncate">
            <span className="font-bold text-ink-950 dark:text-ivory">
              Anchor:
            </span>
            <span className="text-slate-600 dark:text-slate-300 ml-1 font-semibold truncate">
              {effectiveLocation.label}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Friendly Pre-permission GPS Detect Button */}
          <button
            type="button"
            onClick={requestLocationAccess}
            disabled={locatingGps}
            aria-label="Detect live GPS coordinates"
            className="min-h-[40px] px-3 py-2 rounded-lg bg-white dark:bg-ink-850 text-ink-950 dark:text-ivory border border-ivory-300 dark:border-ink-700 text-xs font-black hover:border-teal-500 flex items-center gap-1.5 transition-all active:scale-98 disabled:opacity-50"
          >
            <Navigation className={`w-3.5 h-3.5 text-teal-500 ${locatingGps ? 'animate-spin' : ''}`} />
            <span>{effectiveLocation.isGps ? 'GPS Active' : 'Use Live GPS'}</span>
          </button>

          {/* 2 KM Toggle Button */}
          <button
            type="button"
            onClick={() => setRadiusFilterActive(!radiusFilterActive)}
            aria-pressed={radiusFilterActive}
            className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-black transition-all flex items-center gap-1.5 ${
              radiusFilterActive
                ? 'bg-teal-600 hover:bg-teal-500 text-ink-950 shadow-sm'
                : 'bg-ivory-200 dark:bg-ink-800 text-slate-700 dark:text-slate-300 hover:text-ink-950 dark:hover:text-white'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{radiusFilterActive ? 'Within 2 km' : 'All Routes'}</span>
          </button>
        </div>
      </div>

      {/* Direction & Women-Only Filter Switchers */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-0.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setDirectionFilter('all')}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-black transition-all ${
              directionFilter === 'all'
                ? 'bg-ink-950 text-ivory dark:bg-ivory dark:text-ink-950 shadow-sm'
                : 'bg-ivory-100 dark:bg-ink-850 text-slate-700 dark:text-slate-300 hover:bg-ivory-200 dark:hover:bg-ink-800'
            }`}
          >
            All Directions
          </button>

          <button
            type="button"
            onClick={() => setDirectionFilter('toCampus')}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-black transition-all ${
              directionFilter === 'toCampus'
                ? 'bg-ink-950 text-ivory dark:bg-ivory dark:text-ink-950 shadow-sm'
                : 'bg-ivory-100 dark:bg-ink-850 text-slate-700 dark:text-slate-300 hover:bg-ivory-200 dark:hover:bg-ink-800'
            }`}
          >
            {t('toCampus')}
          </button>

          <button
            type="button"
            onClick={() => setDirectionFilter('fromCampus')}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-black transition-all ${
              directionFilter === 'fromCampus'
                ? 'bg-ink-950 text-ivory dark:bg-ivory dark:text-ink-950 shadow-sm'
                : 'bg-ivory-100 dark:bg-ink-850 text-slate-700 dark:text-slate-300 hover:bg-ivory-200 dark:hover:bg-ink-800'
            }`}
          >
            {t('fromCampus')}
          </button>

          <button
            type="button"
            onClick={() => setWomenOnlyFilter(!womenOnlyFilter)}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-black transition-all flex items-center gap-1.5 ${
              womenOnlyFilter
                ? 'bg-rose-500 text-white shadow-sm'
                : 'bg-rose-500/10 text-rose-700 dark:text-rose-400 hover:bg-rose-500/20'
            }`}
          >
            <span>Girls Only 💅</span>
          </button>
        </div>

        {/* Reset Filters Shortcut */}
        {isFiltered && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="min-h-[38px] text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      {/* Search Bar Input with normal button border */}
      <div className="relative">
        <label htmlFor="ride-board-search" className="sr-only">
          Search pickup or destination hub
        </label>
        <Search className="w-4 h-4 absolute left-4 top-3.5 text-slate-400 pointer-events-none" />
        <input
          ref={searchInputRef}
          id="ride-board-search"
          type="text"
          placeholder="Search Charbagh, Kamta, Matiyari, Polytechnic..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full min-h-[46px] pl-11 pr-10 py-2.5 text-xs sm:text-sm font-bold rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700 text-ink-950 dark:text-ivory focus:ring-2 focus:ring-teal-500 outline-none transition-all placeholder:text-slate-400"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="absolute right-2.5 top-1.5 min-h-[40px] min-w-[40px] flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            aria-label="Clear search input"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Screen Reader polite status update */}
      <div className="sr-only" aria-live="polite">
        {activeTab === 'active'
          ? `${filteredRides.length} active rides available for current filter.`
          : `${previousRides.length} completed rides found in past hour.`}
      </div>
    </div>
  );

  // Render Grid Content for active/previous
  const RidesListContent = (
    <>
      {activeTab === 'previous' ? (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="p-4 rounded-xl bg-teal-500/10 border border-teal-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-700 dark:text-teal-400 flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <span className="font-extrabold text-ink-950 dark:text-ivory block">
                  Previous Rides (Completed within the past hour)
                </span>
                <span className="text-slate-600 dark:text-slate-400 text-[11px]">
                  All co-riders, route details, and fare splits remain visible for 1 hour before automatic archival.
                </span>
              </div>
            </div>
            <span className="px-3 py-1 rounded-md bg-teal-500/20 text-teal-800 dark:text-teal-300 font-extrabold text-[11px] self-start sm:self-auto shrink-0">
              Auto-Purged After 1 Hour
            </span>
          </div>

          {previousRides.length === 0 ? (
            <div className="aesthetic-card rounded-xl p-10 text-center border border-ivory-300 dark:border-ink-800 shadow-xl my-4">
              <div className="w-14 h-14 rounded-lg bg-ivory-100 dark:bg-ink-800 text-slate-400 text-2xl flex items-center justify-center mx-auto mb-3">
                🕒
              </div>
              <h3 className="text-base font-black text-ink-950 dark:text-ivory">
                No previous rides in the last hour
              </h3>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
                Completed rides remain visible here for 60 minutes with full squad details.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {previousRides.map((ride) => (
                <RideCard key={ride.id} ride={ride} onUpdate={refreshRides} />
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Active Rides Grid */
        filteredRides.length === 0 ? (
          <div className="aesthetic-card rounded-xl p-8 sm:p-10 text-center border border-ivory-300 dark:border-ink-800 shadow-xl my-4">
            <div className="w-14 h-14 rounded-lg bg-teal-500/10 text-teal-500 text-2xl flex items-center justify-center mx-auto mb-3">
              📍
            </div>
            <h3 className="text-base sm:text-lg font-black text-ink-950 dark:text-ivory">
              {radiusFilterActive ? 'No ride slots within 2 km of your location' : 'No active ride slots found'}
            </h3>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto leading-relaxed">
              {radiusFilterActive
                ? `Currently filtering within 2 km of ${effectiveLocation.label}. Try creating a slot or switch to "All City Routes".`
                : 'No active rides match this filter right now. Be the first to publish a slot!'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 mt-5">
              {radiusFilterActive && (
                <button
                  type="button"
                  onClick={() => setRadiusFilterActive(false)}
                  className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-ivory-100 dark:bg-ink-850 text-ink-950 dark:text-ivory font-black text-xs hover:bg-ivory-200 dark:hover:bg-ink-800 transition-all border border-ivory-300 dark:border-ink-700 active:scale-98"
                >
                  <span>View All City Routes</span>
                </button>
              )}
              <Link
                to="/create"
                className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-500 hover:bg-teal-400 text-ink-950 font-black text-xs uppercase tracking-wider shadow-md shadow-teal-500/20 hover:brightness-105 transition-all active:scale-98"
              >
                <PlusCircle className="w-4 h-4 text-ink-950" />
                <span>Publish Ride Slot Here</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredRides.map((ride) => (
              <RideCard key={ride.id} ride={ride} onUpdate={refreshRides} />
            ))}
          </div>
        )
      )}
    </>
  );

  return (
    <div className="space-y-6 pb-20 md:pb-12">
      {/* ── Street Animation & Campus Atmosphere Banner (Always Visible) ───── */}
      <div className="interactive-map-surface" data-interactive-map="true">
        <CityStreetAnimation />
      </div>

      {/* ── Mobile View: Draggable Bottom-Sheet Overlaying Map / Street View ── */}
      {/* ── Desktop View: Responsive Multi-Column Layout ──────────────────── */}
      <MobileRideBottomSheet
        activeCount={filteredRides.length}
        headerContent={ControlsHeader}
      >
        {RidesListContent}
      </MobileRideBottomSheet>

      {/* ── Context-Aware Geolocation Pre-Permission Modal ─────────────────── */}
      <GeolocationPrePermissionModal
        isOpen={showGeoPrompt}
        onClose={() => setShowGeoPrompt(false)}
        onAllowLocation={executeLiveLocationDetection}
        onChooseManualSearch={() => {
          if (searchInputRef.current) {
            searchInputRef.current.focus();
          }
        }}
      />
    </div>
  );
};

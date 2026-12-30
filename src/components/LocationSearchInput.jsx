import React, { useState, useEffect, useRef } from 'react';
import { HUB_COORDINATES, HUB_KEYWORDS } from '../utils/fareEngine';
import { 
  MapPin, 
  Search, 
  X, 
  Loader2, 
  Navigation, 
  Clock, 
  Home, 
  Briefcase, 
  Building2,
  Circle,
  Square
} from 'lucide-react';

const RECENT_KEY = 'hopin_recent_locations_v2';

const DEFAULT_SAVED_SPOTS = [
  { title: "BBDU Main Gate", subtitle: "BBD University Campus Gate, Lucknow", icon: "campus", tag: "Campus" },
  { title: "Matiyari Chauraha", subtitle: "Chinhat, Lucknow", icon: "recent", tag: "Hub" },
  { title: "Kamta Chauraha Junction", subtitle: "Faizabad Road, Lucknow", icon: "recent", tag: "Hub" },
  { title: "Charbagh Railway Station", subtitle: "Railway Hub, Lucknow", icon: "recent", tag: "Station" },
  { title: "Polytechnic Chauraha", subtitle: "Indira Nagar, Lucknow", icon: "recent", tag: "Metro Hub" }
];

/**
 * LocationSearchInput:
 * Accessible, WCAG 2.1 AA compliant search input featuring:
 * 1. Standardized Pickup (Green circle) vs Dropoff (Red pin/square) visual hierarchy
 * 2. Instant Saved/Recent destination chips on focus
 * 3. 250ms debounced fuzzy autocomplete
 * 4. 44x44pt touch targets & aria-live announcements
 */
export const LocationSearchInput = ({
  id,
  label,
  value,
  onChange,
  onSelectLocation,
  placeholder = "Search area, colony, metro or landmark...",
  required = false,
  isPickup = false
}) => {
  const [query, setQuery] = useState(value || '');
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [recentLocations, setRecentLocations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const debounceTimerRef = useRef(null);

  // Detect whether this is pickup or destination from prop or label
  const isPickupMode = isPickup || (label && /pickup|from|origin/i.test(label)) || (id && /pickup/i.test(id));

  // Load recent locations from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(RECENT_KEY);
      if (stored) {
        setRecentLocations(JSON.parse(stored).slice(0, 4));
      } else {
        setRecentLocations(DEFAULT_SAVED_SPOTS.slice(0, 3));
      }
    } catch {
      setRecentLocations(DEFAULT_SAVED_SPOTS.slice(0, 3));
    }
  }, []);

  const saveRecentLocation = (item) => {
    try {
      const stored = localStorage.getItem(RECENT_KEY);
      const current = stored ? JSON.parse(stored) : DEFAULT_SAVED_SPOTS;
      const filtered = current.filter(c => c.title.toLowerCase() !== item.title.toLowerCase());
      const updated = [item, ...filtered].slice(0, 6);
      localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
      setRecentLocations(updated);
    } catch (e) {
      console.warn('Could not save recent location:', e);
    }
  };

  useEffect(() => {
    setQuery(value || '');
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  const searchLocations = async (searchTerm) => {
    if (!searchTerm || searchTerm.trim().length < 2) {
      setSuggestions([]);
      setIsLoading(false);
      return;
    }

    const clean = searchTerm.trim().toLowerCase();
    const localMatches = [];

    // 1. Local Database lookup
    for (const [name, coord] of Object.entries(HUB_COORDINATES)) {
      const matchFound =
        name.toLowerCase().includes(clean) ||
        (coord.name && coord.name.toLowerCase().includes(clean));

      if (matchFound) {
        localMatches.push({
          title: name,
          subtitle: coord.name || "Lucknow, Uttar Pradesh",
          source: "Campus Landmark",
          lat: coord.lat,
          lng: coord.lng
        });
      }
    }

    for (const item of HUB_KEYWORDS) {
      if (item.match.some((k) => k.includes(clean) || clean.includes(k))) {
        const hubName = item.key;
        const coord = HUB_COORDINATES[hubName];
        if (coord && !localMatches.some((m) => m.title === hubName)) {
          localMatches.push({
            title: hubName,
            subtitle: coord.name || "Lucknow, Uttar Pradesh",
            source: "Verified Hub",
            lat: coord.lat,
            lng: coord.lng
          });
        }
      }
    }

    setSuggestions(localMatches.slice(0, 6));

    // 2. Dynamic geocoding
    setIsLoading(true);
    try {
      const searchQuery = `${clean}, Lucknow, Uttar Pradesh, India`;
      const url = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=5&q=${encodeURIComponent(searchQuery)}`;
      
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const remoteItems = data.map((item) => {
            const parts = (item.display_name || '').split(',');
            const primary = parts[0]?.trim() || item.name;
            const secondary = parts.slice(1, 4).join(',').trim();
            return {
              title: primary,
              subtitle: secondary || "Lucknow, Uttar Pradesh",
              source: "Live Maps",
              lat: parseFloat(item.lat),
              lng: parseFloat(item.lon)
            };
          });

          const combined = [...localMatches];
          remoteItems.forEach((r) => {
            if (!combined.some((c) => c.title.toLowerCase() === r.title.toLowerCase())) {
              combined.push(r);
            }
          });

          setSuggestions(combined.slice(0, 7));
        }
      }
    } catch {
      // Ignore network errors
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    onChange(val);
    setIsOpen(true);

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      searchLocations(val);
    }, 250);
  };

  const handleSelect = (item) => {
    setQuery(item.title);
    onChange(item.title);
    saveRecentLocation(item);
    if (onSelectLocation) {
      onSelectLocation(item);
    }
    setIsOpen(false);
  };

  const handleClear = () => {
    setQuery('');
    onChange('');
    setSuggestions([]);
    if (inputRef.current) inputRef.current.focus();
  };

  return (
    <div ref={containerRef} className="relative space-y-1.5">
      {/* Visual Input Hierarchy: Standardized Pickup (Green Circle) vs Dropoff (Red Pin/Square) */}
      {label && (
        <div className="flex items-center justify-between">
          <label
            htmlFor={id}
            className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200"
          >
            {isPickupMode ? (
              <span className="flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/40">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              </span>
            ) : (
              <span className="flex items-center justify-center w-4 h-4 rounded bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/40">
                <span className="w-2 h-2 rounded-sm bg-rose-500" />
              </span>
            )}
            <span>{label}</span>
          </label>
          <span className="text-[10px] font-semibold text-slate-400">
            {isPickupMode ? 'Pickup Spot' : 'Destination'}
          </span>
        </div>
      )}

      {/* Input Field Container with 44px touch target */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin text-teal-500" />
          ) : isPickupMode ? (
            <div className="w-3.5 h-3.5 rounded-full border-2 border-emerald-500 bg-emerald-500/20" />
          ) : (
            <MapPin className="w-4 h-4 text-rose-500" />
          )}
        </div>

        <input
          ref={inputRef}
          id={id}
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => {
            setIsOpen(true);
            if (query.trim().length >= 2) {
              searchLocations(query);
            }
          }}
          placeholder={placeholder}
          required={required}
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={isOpen}
          aria-controls={`${id}-suggestions`}
          className={`w-full min-h-[44px] pl-10 pr-10 py-2.5 text-xs sm:text-sm font-semibold rounded-lg bg-ivory-50 dark:bg-ink-900 border text-ink-950 dark:text-ivory placeholder:text-ink-400 dark:placeholder:text-ivory-400 focus:outline-none focus:ring-2 transition-all ${
            isPickupMode
              ? 'border-ivory-300 dark:border-ink-700 focus:ring-emerald-500/40 focus:border-emerald-500'
              : 'border-ivory-300 dark:border-ink-700 focus:ring-rose-500/40 focus:border-rose-500'
          }`}
        />

        {query && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear location input"
            className="absolute inset-y-0 right-0 pr-3 min-w-[44px] min-h-[44px] flex items-center justify-center text-ink-400 hover:text-ink-700 dark:hover:text-ivory transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Screen reader live updates */}
      <div className="sr-only" aria-live="polite">
        {isOpen && suggestions.length > 0 && `${suggestions.length} location suggestions available.`}
      </div>

      {/* Suggestions Dropdown with Recent Destinations fallback on focus */}
      {isOpen && (
        <div
          id={`${id}-suggestions`}
          className="absolute z-50 left-0 right-0 mt-1 rounded-xl bg-ivory dark:bg-ink-900 border border-ivory-300 dark:border-ink-800 shadow-2xl overflow-hidden divide-y divide-ivory-200 dark:divide-ink-800 animate-in fade-in zoom-in-95 duration-100"
        >
          {suggestions.length > 0 ? (
            <div className="max-h-60 overflow-y-auto">
              <div className="px-3.5 py-1.5 bg-ivory-200/50 dark:bg-ink-950/60 text-[10px] font-black uppercase tracking-wider text-ink-400">
                Matching Spots
              </div>
              {suggestions.map((item, index) => (
                <button
                  key={`${item.title}-${index}`}
                  type="button"
                  onClick={() => handleSelect(item)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-left hover:bg-ivory-200/60 dark:hover:bg-ink-800 flex items-center justify-between gap-3 transition-colors active:bg-ivory-300 dark:active:bg-ink-700"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Navigation className="w-3.5 h-3.5 text-teal-500 shrink-0" />
                    <div className="min-w-0">
                      <span className="text-xs font-bold text-ink-950 dark:text-ivory block truncate">
                        {item.title}
                      </span>
                      <span className="text-[11px] text-ink-600 dark:text-ivory-300 block truncate">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>

                  <span className="text-[9px] px-1.5 py-0.5 rounded font-bold bg-ivory-200 dark:bg-ink-800 text-ink-700 dark:text-ivory-300 shrink-0">
                    {item.source}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            /* Recent / Saved Destinations on Focus (When query is empty or < 2 characters) */
            <div className="p-3 space-y-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-black uppercase tracking-wider text-ink-600 dark:text-ivory-300 flex items-center gap-1.5">
                  <Clock className="w-3 h-3 text-teal-500" />
                  <span>Popular & Recent Destinations</span>
                </span>
                <span className="text-[10px] text-ink-400 font-semibold">1-Tap Select</span>
              </div>

              <div className="space-y-1">
                {recentLocations.map((item, index) => (
                  <button
                    key={`recent-${index}`}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-lg text-left hover:bg-ivory-200/50 dark:hover:bg-ink-800/80 flex items-center justify-between gap-2 transition-colors border border-transparent hover:border-ivory-300 dark:hover:border-ink-700"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                        {item.icon === 'campus' ? (
                          <Building2 className="w-3.5 h-3.5" />
                        ) : (
                          <MapPin className="w-3.5 h-3.5" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-ink-950 dark:text-ivory block truncate">
                          {item.title}
                        </span>
                        <span className="text-[10px] text-ink-600 dark:text-ivory-300 block truncate">
                          {item.subtitle}
                        </span>
                      </div>
                    </div>
                    {item.tag && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded font-black bg-teal-500/10 text-teal-700 dark:text-teal-300 shrink-0">
                        {item.tag}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

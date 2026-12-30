import React, { useState, useRef, useEffect } from 'react';
import { ChevronUp, ChevronDown, Layers, MapPin } from 'lucide-react';

/**
 * MobileRideBottomSheet:
 * Draggable, collapsible bottom-sheet layout for mobile viewports (< md)
 * that overlays the interactive campus transit map / animated street view.
 * Gracefully degrades to a standard multi-column responsive grid on desktop (md+).
 */
export const MobileRideBottomSheet = ({
  children,
  activeCount = 0,
  headerContent = null
}) => {
  // Mobile sheet states: 'peek' (~38vh), 'expanded' (~86vh), 'minimized' (~16vh)
  const [sheetState, setSheetState] = useState('peek');
  const [dragStartY, setDragStartY] = useState(null);
  const [currentTranslateY, setCurrentTranslateY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const sheetRef = useRef(null);

  const handleTouchStart = (e) => {
    // Only drag from handle area
    setDragStartY(e.touches[0].clientY);
    setIsDragging(true);
  };

  const handleTouchMove = (e) => {
    if (!isDragging || dragStartY === null) return;
    const currentY = e.touches[0].clientY;
    const diff = currentY - dragStartY;
    // Allow slight drag resistance
    setCurrentTranslateY(diff);
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    if (currentTranslateY < -60) {
      // Swiped UP -> expand
      setSheetState('expanded');
    } else if (currentTranslateY > 60) {
      // Swiped DOWN
      if (sheetState === 'expanded') {
        setSheetState('peek');
      } else {
        setSheetState('minimized');
      }
    }
    setDragStartY(null);
    setCurrentTranslateY(0);
  };

  const toggleExpand = () => {
    if (sheetState === 'expanded') {
      setSheetState('peek');
    } else {
      setSheetState('expanded');
    }
  };

  const getSheetHeightClasses = () => {
    switch (sheetState) {
      case 'minimized':
        return 'h-[18vh] translate-y-0';
      case 'peek':
        return 'h-[52vh] sm:h-[48vh] translate-y-0';
      case 'expanded':
      default:
        return 'h-[86vh] translate-y-0';
    }
  };

  return (
    <>
      {/* ── DESKTOP VIEW (md+): Standard Unconstrained Layout ──────────────── */}
      <div className="hidden md:block w-full space-y-6">
        {headerContent}
        {children}
      </div>

      {/* ── MOBILE VIEW (< md): Draggable Bottom-Sheet ────────────────────── */}
      <div className="md:hidden">
        {/* Backdrop overlay when fully expanded */}
        {sheetState === 'expanded' && (
          <div
            className="fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-[2px] transition-opacity"
            onClick={() => setSheetState('peek')}
            aria-hidden="true"
          />
        )}

        <div
          ref={sheetRef}
          role="region"
          aria-label="Ride Discovery Sheet"
          className={`fixed inset-x-0 bottom-0 z-40 bg-ivory dark:bg-ink-950 border-t border-ivory-300 dark:border-ink-800 rounded-t-[28px] shadow-2xl transition-all duration-300 ease-out flex flex-col overflow-hidden ${getSheetHeightClasses()}`}
          style={{
            transform: isDragging ? `translateY(${currentTranslateY}px)` : undefined
          }}
        >
          {/* Draggable Handle Header Area */}
          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onClick={toggleExpand}
            className="w-full pt-3 pb-2 px-5 flex flex-col items-center cursor-grab active:cursor-grabbing shrink-0 select-none bg-ivory dark:bg-ink-950"
          >
            {/* Grab Handle bar */}
            <div className="w-12 h-1.5 rounded-full bg-ivory-300 dark:bg-ink-700 mx-auto mb-2.5 transition-colors" />

            <div className="w-full flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-extrabold text-ink-950 dark:text-ivory">
                  Available Ride Pools
                </span>
                <span className="px-2 py-0.5 rounded-md bg-teal-500/15 text-teal-800 dark:text-teal-300 font-black text-[10px]">
                  {activeCount} active
                </span>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleExpand();
                }}
                aria-label={sheetState === 'expanded' ? 'Collapse ride sheet' : 'Expand ride sheet'}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-ink-500 hover:text-ink-800 dark:hover:text-ivory"
              >
                {sheetState === 'expanded' ? (
                  <ChevronDown className="w-5 h-5" />
                ) : (
                  <ChevronUp className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Sticky Header Content (Search & Filters) */}
          {headerContent && (
            <div className="px-4 pb-3 border-b border-ivory-200 dark:border-ink-800/80 shrink-0">
              {headerContent}
            </div>
          )}

          {/* Scrollable Ride Content Body */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 overscroll-contain">
            {children}
          </div>
        </div>
      </div>
    </>
  );
};

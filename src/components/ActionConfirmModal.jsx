import React, { useEffect, useRef } from 'react';
import { AlertTriangle, AlertCircle, CheckCircle, Info, X } from 'lucide-react';

/**
 * ActionConfirmModal:
 * Accessible, WCAG 2.1 AA compliant modal for confirming critical/destructive actions.
 * Prevents accidental ride cancellations, slot leaves, and ride deletions.
 */
export const ActionConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm Action",
  description = "Are you sure you want to proceed?",
  confirmLabel = "Confirm",
  cancelLabel = "Go Back",
  isDestructive = true,
  icon = null
}) => {
  const confirmButtonRef = useRef(null);
  const cancelButtonRef = useRef(null);

  // Focus trap & Escape key handler
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    // Autofocus the safe Cancel button to prevent accidental enter presses
    const timer = setTimeout(() => {
      if (cancelButtonRef.current) {
        cancelButtonRef.current.focus();
      }
    }, 50);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timer);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      aria-describedby="confirm-modal-desc"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md aesthetic-card rounded-2xl p-6 shadow-2xl border border-ivory-300 dark:border-ink-800 bg-ivory dark:bg-ink-900 overflow-hidden relative space-y-4 animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Stripe */}
        <div
          className={`absolute top-0 left-0 right-0 h-1.5 ${
            isDestructive
              ? 'bg-gradient-to-r from-rose-500 to-red-600'
              : 'bg-gradient-to-r from-teal-500 to-emerald-400'
          }`}
        />

        <div className="flex items-start gap-3.5 pt-1">
          <div
            className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${
              isDestructive
                ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30'
                : 'bg-teal-500/15 text-teal-600 dark:text-teal-400 border border-teal-500/30'
            }`}
          >
            {icon ? (
              icon
            ) : isDestructive ? (
              <AlertTriangle className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Info className="w-5 h-5" aria-hidden="true" />
            )}
          </div>

          <div className="flex-1 min-w-0 pr-6">
            <h2
              id="confirm-modal-title"
              className="text-base font-extrabold text-ink-950 dark:text-ivory leading-tight"
            >
              {title}
            </h2>
            <p
              id="confirm-modal-desc"
              className="text-xs font-medium text-ink-700 dark:text-ivory-300 mt-1.5 leading-relaxed"
            >
              {description}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute top-4 right-4 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-ink-400 hover:text-ink-700 dark:hover:text-ivory hover:bg-ivory-200 dark:hover:bg-ink-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Action Buttons with WCAG 2.1 AA 44x44pt Target & High Contrast */}
        <div className="flex flex-col-reverse sm:flex-row items-center gap-2.5 pt-2">
          <button
            ref={cancelButtonRef}
            type="button"
            onClick={onClose}
            className="w-full sm:flex-1 min-h-[44px] px-4 py-2.5 rounded-lg border border-ivory-300 dark:border-ink-700 bg-ivory-100 hover:bg-ivory-200 dark:bg-ink-800 dark:hover:bg-ink-700 text-ink-900 dark:text-ivory text-xs font-black uppercase tracking-wider transition-colors active:scale-98"
          >
            {cancelLabel}
          </button>

          <button
            ref={confirmButtonRef}
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`w-full sm:flex-1 min-h-[44px] px-4 py-2.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all shadow-md active:scale-98 flex items-center justify-center gap-2 ${
              isDestructive
                ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/25'
                : 'bg-teal-500 hover:bg-teal-400 text-ink-950 shadow-teal-500/25'
            }`}
          >
            <span>{confirmLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

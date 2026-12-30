import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Star, CheckCircle2, Award, X } from 'lucide-react';

export const RatingModal = ({ isOpen, onClose, members, currentUserId, onComplete }) => {
  const { t } = useLanguage();
  const [ratings, setRatings] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const coRiders = (members || []).filter(m => m.id !== currentUserId);

  const handleStarClick = (memberId, starValue) => {
    setRatings(prev => ({ ...prev, [memberId]: starValue }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onComplete();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-md bg-ivory dark:bg-ink-900 text-ink-950 dark:text-ivory rounded-2xl shadow-2xl border border-teal-500/30 p-6 md:p-8 overflow-hidden">
        
        <div className="flex items-center justify-between mb-4 border-b border-ivory-300 dark:border-ink-800 pb-3">
          <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 font-black text-lg">
            <Award className="w-6 h-6" />
            <span>{t('rateTitle')}</span>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-ink-400 hover:text-ink-700 dark:hover:text-ivory">
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="text-center py-6">
            <CheckCircle2 className="w-16 h-16 text-teal-500 mx-auto mb-3 animate-bounce" />
            <h3 className="text-lg font-black text-ink-950 dark:text-ivory">Ratings Submitted!</h3>
            <p className="text-xs text-ink-600 dark:text-ivory-300 mt-1">
              Thanks for keeping the BBD HopIn community safe and friendly!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <p className="text-xs font-semibold text-ink-600 dark:text-ivory-300">
              {t('rateDesc')}
            </p>

            <div className="space-y-4">
              {coRiders.length === 0 ? (
                <p className="text-xs text-ink-400 italic">No other co-riders in squad.</p>
              ) : (
                coRiders.map((member) => {
                  const currentRating = ratings[member.id] || 5;
                  return (
                    <div key={member.id} className="p-3.5 rounded-lg bg-ivory-100 dark:bg-ink-800/60 border border-ivory-300 dark:border-ink-700/50 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img src={member.avatar} alt={member.name} className="w-9 h-9 rounded-lg object-cover" />
                        <div>
                          <span className="text-xs font-extrabold text-ink-950 dark:text-ivory block">{member.name}</span>
                          <span className="text-[10px] text-ink-400">Co-rider</span>
                        </div>
                      </div>

                      {/* 1 to 5 Star picker */}
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            type="button"
                            key={star}
                            onClick={() => handleStarClick(member.id, star)}
                            className="p-1 hover:scale-125 transition-transform"
                          >
                            <Star
                              className={`w-5 h-5 ${
                                star <= currentRating
                                  ? 'text-teal-500 fill-teal-500'
                                  : 'text-ivory-400 dark:text-ink-600'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-4 rounded-lg bg-teal-500 hover:bg-teal-400 text-ink-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-teal-500/25 transition-all active:scale-98"
            >
              Submit Squad Ratings ⭐
            </button>
          </form>
        )}

      </div>
    </div>
  );
};

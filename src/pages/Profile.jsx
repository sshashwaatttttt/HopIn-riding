import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getBlockedUsers, unblockUser, subscribeToSync } from '../utils/store';
import {
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  LogOut,
  CheckCircle2,
  Dices,
  User,
  Phone,
  GraduationCap,
  Save,
  Check,
  RefreshCw,
  Palette,
  UserX,
  UserCheck
} from 'lucide-react';

// Curated stylish avatar presets
const PRESET_AVATARS = [
  // Cyber Bots
  { id: 'bot-1', name: 'Cyber Neon', url: 'https://api.dicebear.com/7.x/bottts/svg?seed=CyberNeon' },
  { id: 'bot-2', name: 'Cyber Rover', url: 'https://api.dicebear.com/7.x/bottts/svg?seed=CyberRover' },
  { id: 'bot-3', name: 'Quantum AI', url: 'https://api.dicebear.com/7.x/bottts/svg?seed=QuantumAI' },
  { id: 'bot-4', name: 'Astro Mech', url: 'https://api.dicebear.com/7.x/bottts/svg?seed=AstroMech' },
  // Adventurers / Students
  { id: 'adv-1', name: 'Aria', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Aria' },
  { id: 'adv-2', name: 'Leo', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Leo' },
  { id: 'adv-3', name: 'Maya', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Maya' },
  { id: 'adv-4', name: 'Kabir', url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Kabir' },
  // Cool Expressive Faces
  { id: 'lore-1', name: 'Zara', url: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Zara' },
  { id: 'lore-2', name: 'Rohan', url: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Rohan' },
  { id: 'lore-3', name: 'Ananya', url: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Ananya' },
  { id: 'lore-4', name: 'Vikram', url: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Vikram' }
];

export const Profile = () => {
  const { user, updateUserProfile, logout } = useAuth();
  const { lang, toggleLanguage, t } = useLanguage();

  // Form state
  const [name, setName] = useState(user?.name || '');
  const [gender, setGender] = useState(user?.gender || 'female');
  const [phone, setPhone] = useState(user?.phone || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');

  // UI status
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Blocked users management state
  const [blockedUsers, setBlockedUsers] = useState([]);
  const [unblockNotice, setUnblockNotice] = useState('');

  useEffect(() => {
    setBlockedUsers(getBlockedUsers());
    const unsubscribe = subscribeToSync(() => {
      setBlockedUsers(getBlockedUsers());
    });
    return () => unsubscribe();
  }, []);

  const handleUnblock = (targetUserId, targetUserName) => {
    unblockUser(targetUserId);
    setBlockedUsers(getBlockedUsers());
    setUnblockNotice(`${targetUserName || 'Member'} unblocked successfully.`);
    setTimeout(() => setUnblockNotice(''), 3500);
  };

  if (!user) return null;

  // Generate random avatar
  const handleRandomizeAvatar = async () => {
    const randomSeed = 'hopin_' + Math.random().toString(36).substring(2, 9);
    const styles = ['bottts', 'adventurer', 'lorelei'];
    const randomStyle = styles[Math.floor(Math.random() * styles.length)];
    const newAvatarUrl = `https://api.dicebear.com/7.x/${randomStyle}/svg?seed=${randomSeed}`;
    
    setAvatar(newAvatarUrl);
    await updateUserProfile({ avatar: newAvatarUrl });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  // Select preset avatar
  const handleSelectPreset = async (presetUrl) => {
    setAvatar(presetUrl);
    setShowAvatarPicker(false);
    await updateUserProfile({ avatar: presetUrl });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  // Submit profile details
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setSaving(true);
    const updates = {
      name: name.trim(),
      gender,
      phone: phone.trim()
    };
    if (avatar) updates.avatar = avatar;

    await updateUserProfile(updates);
    setSaving(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="w-full max-w-xl mx-auto space-y-6 pb-20 animate-in fade-in duration-200">
      
      {/* ── Main Profile Card ──────────────────────────────────────────────── */}
      <div className="aesthetic-card rounded-xl p-6 sm:p-8 space-y-6 text-ink-950 dark:text-ivory border border-ivory-300 dark:border-ink-800 shadow-xl relative overflow-hidden">
        
        {/* Top Electric Teal Accent Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-teal-500 to-emerald-400"></div>

        {/* ── Avatar Customization ─────────────────────────────────────────── */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="relative group">
            <div className="w-24 h-24 rounded-xl p-1 bg-ivory-100 dark:bg-ink-850 border-2 border-teal-500 shadow-md">
              <img
                src={avatar || user.avatar}
                alt={user.name}
                className="w-full h-full rounded-lg object-cover bg-ivory-100 dark:bg-ink-800"
              />
            </div>

            {/* Verified student check badge */}
            <span className="absolute -top-1 -left-1 p-1 rounded-md bg-teal-500 text-ink-950 shadow ring-2 ring-white dark:ring-ink-900">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </span>
          </div>

          <div>
            <h2 className="text-2xl font-black text-ink-950 dark:text-ivory tracking-tight">
              {user.name}
            </h2>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-md bg-teal-500/10 text-teal-700 dark:text-teal-400 border border-teal-500/20 mt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-500" />
              <span>{user.email}</span>
              <span className="font-black text-[10px] px-1.5 py-0.5 rounded bg-teal-500/20">
                {user.domain}
              </span>
            </div>
          </div>

          {/* Avatar Customization Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1 w-full">
            {/* Choose avatar gallery */}
            <button
              type="button"
              onClick={() => setShowAvatarPicker(!showAvatarPicker)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all active:scale-95 border ${
                showAvatarPicker
                  ? 'bg-teal-500 text-ink-950 font-black border-teal-500 shadow-sm'
                  : 'bg-ivory-100 hover:bg-ivory-200 dark:bg-ink-850 dark:hover:bg-ink-800 text-ink-950 dark:text-ivory border-ivory-300 dark:border-ink-700'
              }`}
            >
              <Palette className="w-3.5 h-3.5 text-teal-500" />
              <span>{showAvatarPicker ? 'Close Avatars' : 'Pick Avatar 🎭'}</span>
            </button>

            {/* Randomize dice */}
            <button
              type="button"
              onClick={handleRandomizeAvatar}
              className="px-3.5 py-2 rounded-lg bg-ivory-100 hover:bg-ivory-200 dark:bg-ink-850 dark:hover:bg-ink-800 text-ink-950 dark:text-ivory text-xs font-bold flex items-center gap-2 transition-all active:scale-95 border border-ivory-300 dark:border-ink-700"
            >
              <Dices className="w-3.5 h-3.5 text-teal-500" />
              <span>Shuffle 🎲</span>
            </button>
          </div>

          {/* ── Preset Avatar Picker Drawer ───────────────────────────────── */}
          {showAvatarPicker && (
            <div className="w-full pt-3 p-4 rounded-xl bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex items-center justify-between mb-3 text-left">
                <span className="text-xs font-extrabold text-ink-950 dark:text-ivory flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-teal-500" />
                  <span>Choose Your HopIn Avatar</span>
                </span>
                <span className="text-[10px] font-bold text-slate-400">
                  Tap to apply
                </span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {PRESET_AVATARS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset.url)}
                    className={`p-1.5 rounded-lg border-2 transition-all hover:scale-105 active:scale-95 ${
                      avatar === preset.url
                        ? 'border-teal-500 bg-teal-500/10 shadow-sm ring-1 ring-teal-500/30'
                        : 'border-transparent hover:border-ivory-300 dark:hover:border-ink-600 bg-white dark:bg-ink-850'
                    }`}
                  >
                    <img
                      src={preset.url}
                      alt={preset.name}
                      className="w-full aspect-square rounded-md object-cover bg-ivory-100 dark:bg-ink-800"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* ── Save Success Toast ───────────────────────────────────────────── */}
        {saveSuccess && (
          <div className="p-3 rounded-lg bg-teal-500/10 border border-teal-500/30 text-teal-800 dark:text-teal-300 text-xs font-bold flex items-center justify-center gap-2 animate-in zoom-in-95">
            <Check className="w-4 h-4 text-teal-500" />
            <span>Profile and Avatar updated successfully!</span>
          </div>
        )}

        {/* ── Editable Profile Form ────────────────────────────────────────── */}
        <form onSubmit={handleSaveProfile} className="space-y-4 pt-2 border-t border-ivory-300 dark:border-ink-800 text-left">
          
          <div className="flex items-center justify-between border-b border-ivory-200 dark:border-ink-800 pb-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Student Information
            </h3>
            <span className="text-[11px] font-bold text-teal-600 dark:text-teal-400">
              Editable
            </span>
          </div>

          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-teal-500" />
              <span>Full Name</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Arjun Sharma"
              required
              className="w-full px-3.5 py-2.5 rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700 text-ink-950 dark:text-ivory text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Gender Selection */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Gender (Used for 'Women Only' Ride Filter)</span>
            </label>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Self-declared profile setting. Female riders can choose to join or create female-only ride pools.
            </p>
            <div className="grid grid-cols-3 gap-2 pt-0.5">
              {[
                { id: 'female', label: 'Female', icon: '👩' },
                { id: 'male', label: 'Male', icon: '👨' },
                { id: 'other', label: 'Other', icon: '👤' }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setGender(item.id)}
                  className={`min-h-[40px] py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
                    gender === item.id
                      ? 'bg-teal-500 text-ink-950 border-teal-500 font-black shadow-sm'
                      : 'bg-ivory-50 dark:bg-ink-900 text-slate-700 dark:text-slate-300 border-ivory-300 dark:border-ink-700 hover:border-teal-400'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* WhatsApp / Phone with Clear Privacy Notice */}
          <div className="space-y-1.5">
            <label htmlFor="profile-phone-input" className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-teal-500" />
                <span>WhatsApp / Phone Number</span>
              </span>
              <span className="text-[10px] font-semibold text-slate-400">Optional</span>
            </label>
            <input
              id="profile-phone-input"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 9876543210"
              className="w-full min-h-[42px] px-3.5 py-2.5 rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700 text-ink-950 dark:text-ivory text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
            />
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
              🔒 <strong>Privacy:</strong> Only visible to accepted co-riders in your squad for pickup coordination. Never shared publicly.
            </p>
          </div>

          {/* Save Profile Button: Normal Button */}
          <button
            type="submit"
            disabled={saving || !name.trim()}
            className="w-full min-h-[44px] py-3 px-4 rounded-lg bg-teal-500 hover:bg-teal-400 text-ink-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md shadow-teal-500/20 active:scale-98 transition-all disabled:opacity-50"
          >
            {saving ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-ink-950" />
                <span>Saving Changes...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4 text-ink-950" />
                <span>Save Profile Changes</span>
              </>
            )}
          </button>
        </form>

        {/* ── Authentic Student Community Standing (No fake reviews or ratings) ─── */}
        <div className="grid grid-cols-2 gap-3 p-4 rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700 text-center">
          <div>
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase block">Account Status</span>
            <span className="text-xs font-black text-teal-600 dark:text-teal-400 flex items-center justify-center gap-1 mt-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-500" />
              <span>Verified Student</span>
            </span>
            <span className="text-[10px] text-slate-400 block mt-0.5">{user.domain}</span>
          </div>

          <div>
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase block">Campus Access</span>
            <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400 block mt-1">
              BBD Corridor Hub
            </span>
            <span className="text-[10px] text-slate-400 block mt-0.5">
              Active Member
            </span>
          </div>
        </div>

        {/* ── Blocked Users / Safety Section ─────────────────────────────── */}
        <div className="p-4 rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700 space-y-3 text-left">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-red-500" />
              <h3 className="text-xs font-black uppercase tracking-wider text-ink-950 dark:text-ivory">
                {t('blockedUsersTitle')}
              </h3>
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
              blockedUsers.length > 0
                ? 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20'
                : 'bg-teal-500/10 text-teal-700 dark:text-teal-400 border border-teal-500/20'
            }`}>
              {blockedUsers.length} Blocked
            </span>
          </div>

          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {t('blockedUsersDesc')}
          </p>

          {unblockNotice && (
            <div className="p-2.5 rounded-md bg-teal-500/10 border border-teal-500/30 text-teal-700 dark:text-teal-300 text-xs font-bold flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-500 shrink-0" />
              <span>{unblockNotice}</span>
            </div>
          )}

          {blockedUsers.length === 0 ? (
            <div className="p-3.5 rounded-md bg-white dark:bg-ink-850 border border-ivory-300 dark:border-ink-700 text-center flex items-center justify-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-teal-500 shrink-0" />
              <span>{t('noBlockedUsers')}</span>
            </div>
          ) : (
            <div className="space-y-2 pt-1">
              {(blockedUsers || []).filter(Boolean).map((bUser) => (
                <div
                  key={bUser.id}
                  className="p-3 rounded-lg bg-white dark:bg-ink-850 border border-ivory-300 dark:border-ink-700 flex items-center justify-between gap-3 shadow-sm hover:border-red-500/30 transition-all"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={bUser.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${bUser.id}`}
                      alt={bUser.name}
                      className="w-9 h-9 rounded-md object-cover border border-red-500/30 bg-ivory-100 dark:bg-ink-800 shrink-0"
                    />
                    <div className="truncate">
                      <span className="text-xs font-black text-ink-950 dark:text-ivory block truncate">
                        {bUser.name}
                      </span>
                      <span className="text-[10px] font-bold text-red-500 block truncate">
                        {bUser.reason || 'SOS / Safety Block'}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleUnblock(bUser.id, bUser.name)}
                    className="px-3 py-1.5 rounded-md bg-ivory-100 hover:bg-teal-500 text-ink-950 hover:text-ink-950 dark:bg-ink-800 dark:hover:bg-teal-500 dark:text-ivory text-xs font-bold flex items-center gap-1.5 transition-all shrink-0 active:scale-95 border border-ivory-300 dark:border-ink-700 hover:border-teal-500"
                    title={`Unblock ${bUser.name}`}
                  >
                    <UserCheck className="w-3.5 h-3.5 text-teal-500 group-hover:text-ink-950" />
                    <span>{t('unblockBtn')}</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Language Preference */}
        <div className="flex items-center justify-between p-3.5 rounded-lg bg-ivory-50 dark:bg-ink-900 border border-ivory-300 dark:border-ink-700">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-teal-500" />
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Language Mode</span>
          </div>
          <button
            type="button"
            onClick={toggleLanguage}
            className="px-3.5 py-1.5 text-xs font-bold rounded-lg bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/30 hover:bg-teal-500/20 transition-all active:scale-95"
          >
            {lang === 'genz' ? 'Gen-Z 💀' : 'English 🇬🇧'}
          </button>
        </div>

        {/* Logout Button */}
        <button
          type="button"
          onClick={logout}
          className="w-full py-3 px-4 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/30 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-98"
        >
          <LogOut className="w-4 h-4" />
          <span>Log Out of HopIn</span>
        </button>

      </div>
    </div>
  );
};

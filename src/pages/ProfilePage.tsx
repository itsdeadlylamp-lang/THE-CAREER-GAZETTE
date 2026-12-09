import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Compass,
  Database,
  Feather,
  Layers,
  LogOut,
  Microscope,
  Moon,
  Palette,
  Pencil,
  Plus,
  Rocket,
  RotateCcw,
  Sparkles,
  Sun,
  Terminal,
  UserCheck,
  Users,
} from 'lucide-react';
import { DashboardBackdrop } from '../components/DashboardBackdrop';
import { PageFlipBlock } from '../components/PageFlipBlock';
import { PageTransition } from '../components/PageTransition';
import { ProfileSealBadge } from '../components/ProfileSealBadge';
import {
  buildPersonalizedRoadmapWeeks,
  CAREER_PATHS,
  countCompletedRoadmapTasks,
} from '../data/careers';
import {
  ACCENT_OPTIONS,
  AVATAR_EMBLEM_OPTIONS,
  BACKDROP_STYLE_OPTIONS,
  BYLINE_PRESETS,
  FRAME_STYLE_OPTIONS,
  getAccentToken,
  getPaperBgClass,
  PAPER_TONE_OPTIONS,
} from '../data/profileTheme';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { GazetteLayout } from '../layouts/GazetteLayout';
import type {
  AvatarEmblem,
  BackdropStyle,
  PaperTone,
  ProfileAccentColor,
  ProfileFrameStyle,
} from '../types/gazette';

type ProfileTab = 'customize' | 'survey' | 'archive';

function EmblemPreviewIcon({ id, initials }: { id: AvatarEmblem; initials: string }) {
  switch (id) {
    case 'compass':
      return <Compass className="w-4 h-4" />;
    case 'quill':
      return <Feather className="w-4 h-4" />;
    case 'code':
      return <Terminal className="w-4 h-4" />;
    case 'microscope':
      return <Microscope className="w-4 h-4" />;
    case 'palette':
      return <Palette className="w-4 h-4" />;
    case 'rocket':
      return <Rocket className="w-4 h-4" />;
    case 'book':
      return <BookOpen className="w-4 h-4" />;
    case 'initials':
    default:
      return <span className="font-serif text-xs font-bold">{initials || 'CG'}</span>;
  }
}

export function ProfilePage() {
  const navigate = useNavigate();
  const { theme, setTheme, isDark } = useTheme();
  const {
    user,
    activeUid,
    isLocalAccount,
    localReaders,
    profile,
    survey,
    roadmaps,
    savedCareers,
    saveProfileCustomization,
    toggleBookmark,
    switchLocalReader,
    createNewLocalReader,
    signOut,
  } = useAuth();

  const [newReaderName, setNewReaderName] = useState('');
  const [switchingReader, setSwitchingReader] = useState(false);

  const [activeTab, setActiveTab] = useState<ProfileTab>('customize');
  const [displayName, setDisplayName] = useState('');
  const [headlineTag, setHeadlineTag] = useState('');
  const [cohortLabel, setCohortLabel] = useState('');
  const [schoolOrFocus, setSchoolOrFocus] = useState('');
  const [personalMotto, setPersonalMotto] = useState('');
  const [bio, setBio] = useState('');
  const [accentColor, setAccentColor] = useState<ProfileAccentColor>('vermilion');
  const [paperTone, setPaperTone] = useState<PaperTone>('ivory');
  const [avatarIcon, setAvatarIcon] = useState<AvatarEmblem>('initials');
  const [frameStyle, setFrameStyle] = useState<ProfileFrameStyle>('classic');
  const [backdropStyle, setBackdropStyle] = useState<BackdropStyle>('airplanes-notes');

  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setDisplayName(profile?.displayName || user?.displayName || '');
    setHeadlineTag(profile?.headlineTag || 'Curious Explorer');
    setCohortLabel(profile?.cohortLabel || '');
    setSchoolOrFocus(profile?.schoolOrFocus || '');
    setPersonalMotto(profile?.personalMotto || '');
    setBio(profile?.bio || '');
    setAccentColor(profile?.accentColor || 'vermilion');
    setPaperTone(profile?.paperTone || 'ivory');
    setAvatarIcon(profile?.avatarIcon || 'initials');
    setFrameStyle(profile?.frameStyle || 'classic');
    setBackdropStyle(profile?.backdropStyle || 'airplanes-notes');
  }, [profile, user?.displayName]);

  const headlineAccentHex = getAccentToken(accentColor, isDark);

  const initials = (displayName || 'SR')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  async function handleSaveCustomization(e: FormEvent) {
    e.preventDefault();
    if (displayName.trim().length < 2) {
      setErrorMsg('Display name must be at least 2 characters.');
      return;
    }
    setSaving(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      await saveProfileCustomization({
        displayName,
        headlineTag,
        schoolOrFocus,
        bio,
        accentColor,
        paperTone,
        avatarIcon,
        frameStyle,
        backdropStyle,
        cohortLabel,
        personalMotto,
      });
      setStatusMsg(
        'Your press card, paper stock, emblem, and consistent background theme have been saved across all tabs.'
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save profile customization.');
    } finally {
      setSaving(false);
    }
  }

  function handleResetDefaults() {
    setHeadlineTag('Curious Explorer');
    setAccentColor('vermilion');
    setPaperTone('ivory');
    setAvatarIcon('initials');
    setFrameStyle('classic');
    setBackdropStyle('airplanes-notes');
    setStatusMsg('Loaded classic Gazette defaults below. Click Save Profile Customization to apply.');
    setErrorMsg(null);
  }

  async function handleSignOut() {
    await signOut();
    navigate('/');
  }

  async function handleCreateNewReader(e: FormEvent) {
    e.preventDefault();
    const trimmed = newReaderName.trim();
    if (trimmed.length < 2) {
      setErrorMsg('New reader name must be at least 2 characters.');
      return;
    }
    setSwitchingReader(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      await createNewLocalReader(trimmed);
      setNewReaderName('');
      setStatusMsg(`Switched to new persistent reader edition for ${trimmed}.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to create reader profile.');
    } finally {
      setSwitchingReader(false);
    }
  }

  async function handleSwitchReader(targetUid: string) {
    setSwitchingReader(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      await switchLocalReader(targetUid);
      setStatusMsg('Switched reader profile from local database.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to switch reader profile.');
    } finally {
      setSwitchingReader(false);
    }
  }

  const previewBackdropLabel =
    BACKDROP_STYLE_OPTIONS.find((b) => b.id === backdropStyle)?.label || 'Airplanes & Tip Notes';
  const previewPaperLabel =
    PAPER_TONE_OPTIONS.find((p) => p.id === paperTone)?.label || 'Warm Ivory';

  return (
    <GazetteLayout
      editionSection="Student Profile & Customization"
      backgroundSlot={<DashboardBackdrop backdropStyle={backdropStyle} accentColor={accentColor} />}
    >
      <PageTransition>
        <div className="space-y-6 sm:space-y-8">
          {/* Top Reader Masthead & Live Press Card */}
          <section className="broadsheet-sheet p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
              <div className="flex items-start gap-4 sm:gap-5">
                <ProfileSealBadge
                  displayName={displayName || 'Student Reader'}
                  avatarIcon={avatarIcon}
                  frameStyle={frameStyle}
                  accentColor={accentColor}
                  size="lg"
                />
                <div className="min-w-0">
                  <p
                    className="text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] mb-1"
                    style={{ color: headlineAccentHex }}
                  >
                    {headlineTag || 'Curious Explorer'}
                    {cohortLabel ? ` · ${cohortLabel}` : ''}
                  </p>
                  <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#151412] dark:text-[#F4EFE6] leading-tight break-words">
                    {displayName || 'Student Reader'}
                  </h1>
                  <p className="text-xs sm:text-sm text-[#5C574E] dark:text-[#A89F91] mt-1 break-all sm:break-normal">
                    {schoolOrFocus ? `${schoolOrFocus} · ` : ''}
                    {user?.email || 'Saved in Local Reader Database'}
                  </p>
                  {personalMotto && (
                    <p className="mt-2.5 py-1.5 border-y border-[#EAE2D2] dark:border-[#2E2924] font-serif italic text-sm text-[#151412] dark:text-[#F4EFE6] max-w-xl">
                      “{personalMotto}”
                    </p>
                  )}
                  {bio && (
                    <p className="text-sm text-[#3F3D39] dark:text-[#D5CEC2] mt-2.5 max-w-xl leading-relaxed">
                      {bio}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 self-start md:self-center shrink-0">
                {user ? (
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-xs font-bold uppercase tracking-[0.12em] text-[#151412] dark:text-[#F4EFE6] hover:bg-[#151412] hover:text-white dark:hover:bg-[#F4EFE6] dark:hover:text-[#151412] transition-colors whitespace-nowrap"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out Google
                  </button>
                ) : (
                  <Link
                    to="/login?next=/profile"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#C53A13] text-white text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#A9300E] transition-colors whitespace-nowrap"
                  >
                    Sync with Google
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>

            {/* Persistent Multi-User Local Database Bar */}
            <div className="mt-6 pt-5 border-t border-[#D6CFC1] dark:border-[#38322B]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91]">
                  <Database className="w-3.5 h-3.5 text-[#C53A13] dark:text-[#EB6842]" />
                  {isLocalAccount
                    ? 'Multi-User Local Database Active (Progress Saved Across Browser Restarts)'
                    : 'Cloud + Local Database Synced'}
                </p>
                <span className="text-[11px] font-mono text-[#5C574E] dark:text-[#A89F91] tabular-nums">
                  {localReaders.length} local {localReaders.length === 1 ? 'edition' : 'editions'} stored
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                <div className="lg:col-span-7 flex flex-wrap gap-2">
                  {localReaders.map((reader) => {
                    const isCurrent = reader.uid === activeUid && !user;
                    return (
                      <button
                        key={reader.uid}
                        type="button"
                        disabled={switchingReader || isCurrent}
                        onClick={() => void handleSwitchReader(reader.uid)}
                        className={`min-h-[40px] px-3 py-2 border text-left text-xs transition-colors inline-flex items-center gap-2 ${
                          isCurrent
                            ? 'border-[#C53A13] dark:border-[#EB6842] bg-[#FFF5F2] dark:bg-[#2E1813] font-bold text-[#151412] dark:text-[#F4EFE6]'
                            : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#221E1A] text-[#3F3D39] dark:text-[#D5CEC2] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                        }`}
                      >
                        {isCurrent ? (
                          <UserCheck className="w-3.5 h-3.5 text-[#C53A13] dark:text-[#EB6842] shrink-0" />
                        ) : (
                          <Users className="w-3.5 h-3.5 text-[#5C574E] dark:text-[#A89F91] shrink-0" />
                        )}
                        <span>{reader.displayName}</span>
                        <span className="text-[11px] text-[#5C574E] dark:text-[#A89F91]">
                          {reader.surveyCompleted ? '· Ready' : '· New'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <form onSubmit={handleCreateNewReader} className="lg:col-span-5 flex gap-2">
                  <label htmlFor="new-reader-name" className="sr-only">
                    New local reader name
                  </label>
                  <input
                    id="new-reader-name"
                    type="text"
                    value={newReaderName}
                    onChange={(e) => setNewReaderName(e.target.value)}
                    placeholder="Add another student profile..."
                    maxLength={80}
                    className="flex-1 min-w-0 min-h-[40px] px-3 py-1.5 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-sm sm:text-xs text-[#151412] dark:text-[#F4EFE6] placeholder:text-[#8B8376]"
                  />
                  <button
                    type="submit"
                    disabled={switchingReader || newReaderName.trim().length < 2}
                    className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#151412] dark:bg-[#F4EFE6] text-white dark:text-[#151412] text-xs font-bold uppercase tracking-[0.1em] hover:bg-[#C53A13] dark:hover:bg-[#E0532B] dark:hover:text-white disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Reader
                  </button>
                </form>
              </div>
            </div>
          </section>

          {/* 3D Page-Flip Section Tabs */}
          <div
            role="tablist"
            aria-label="Profile sections"
            className="grid grid-cols-1 sm:grid-cols-3 border border-[#151412] dark:border-[#DED6C8] bg-[#FBF8F1] dark:bg-[#1C1916]"
          >
            {[
              { id: 'customize' as const, label: '01. Customize Studio' },
              { id: 'survey' as const, label: '02. Survey Answers' },
              { id: 'archive' as const, label: '03. Saved & Roadmaps' },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[44px] py-3 px-4 text-xs font-bold uppercase tracking-[0.12em] border-b last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 border-[#151412] dark:border-[#DED6C8] transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#151412] text-white dark:bg-[#F4EFE6] dark:text-[#151412]'
                      : 'text-[#151412] dark:text-[#D5CEC2] hover:bg-[#EAE2D2] dark:hover:bg-[#2A251F]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {statusMsg && (
            <div
              role="status"
              className="border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#221E1A] px-4 py-3 flex items-center gap-2 text-xs font-medium text-[#151412] dark:text-[#F4EFE6]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#C53A13] dark:text-[#EB6842] shrink-0" />
              <span>{statusMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="border border-[#C53A13] dark:border-[#E0532B] bg-[#FFF5F2] dark:bg-[#2E1813] px-4 py-3 text-xs text-[#8E2508] dark:text-[#FCA58B]"
            >
              {errorMsg}
            </div>
          )}

          {/* Tab Body with 3D Page-Flip Transition */}
          <PageFlipBlock flipKey={activeTab}>
            {activeTab === 'customize' && (
              <section className="broadsheet-card p-4 sm:p-6 lg:p-8 space-y-7">
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D6CFC1] dark:border-[#38322B] pb-4">
                  <div>
                    <p
                      className="text-xs font-semibold uppercase tracking-[0.14em] mb-1"
                      style={{ color: headlineAccentHex }}
                    >
                      Edition Personalization Studio
                    </p>
                    <h2 className="font-serif text-xl sm:text-3xl font-bold text-[#151412] dark:text-[#F4EFE6]">
                      Design Your Press Card, Emblem, Ink &amp; Consistent Background Theme
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetDefaults}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#1C1916] text-xs font-semibold text-[#5C574E] dark:text-[#A89F91] hover:border-[#151412] hover:text-[#151412] dark:hover:border-[#DED6C8] dark:hover:text-[#F4EFE6] transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset to Classic Defaults
                  </button>
                </div>

                {/* Live Theme Preview Strip + Instant Reading Appearance Mode */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div
                    className={`lg:col-span-7 border border-[#151412] dark:border-[#DED6C8] ${getPaperBgClass(
                      paperTone
                    )} paper-texture p-4 sm:p-5 flex flex-col justify-between gap-3`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91]">
                      <span className="inline-flex items-center gap-1.5 font-bold text-[#151412] dark:text-[#F4EFE6]">
                        <Sparkles className="w-3 h-3" style={{ color: headlineAccentHex }} />
                        Live Edition Stock &amp; Seal Preview
                      </span>
                      <span>
                        {previewPaperLabel} · {previewBackdropLabel}
                      </span>
                    </div>

                    <div className="border border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8]/95 dark:bg-[#1C1916]/95 p-3.5 flex items-center gap-3.5">
                      <ProfileSealBadge
                        displayName={displayName || 'Student Reader'}
                        avatarIcon={avatarIcon}
                        frameStyle={frameStyle}
                        accentColor={accentColor}
                        size="sm"
                      />
                      <div className="min-w-0 flex-1">
                        <p
                          className="text-[10px] font-bold uppercase tracking-[0.14em] truncate"
                          style={{ color: headlineAccentHex }}
                        >
                          {headlineTag || 'Curious Explorer'}
                          {cohortLabel ? ` · ${cohortLabel}` : ''}
                        </p>
                        <p className="font-serif text-base font-bold text-[#151412] dark:text-[#F4EFE6] truncate">
                          {displayName || 'Student Reader'}
                        </p>
                        <p className="text-[11px] text-[#5C574E] dark:text-[#A89F91] truncate">
                          {personalMotto
                            ? `“${personalMotto}”`
                            : schoolOrFocus || 'Personal Career Gazette Edition'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 border border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#1C1916] p-4 sm:p-5 flex flex-col justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91]">
                        Reading Appearance Mode
                      </p>
                      <p className="text-xs text-[#5C574E] dark:text-[#A89F91] mt-0.5">
                        Applies immediately across every page and tab.
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setTheme('light')}
                        aria-pressed={theme === 'light'}
                        className={`min-h-[44px] px-3 py-2 border flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.1em] transition-colors ${
                          theme === 'light'
                            ? 'border-[#C53A13] bg-[#FFFDF8] text-[#151412] shadow-[2px_2px_0px_#C53A13]'
                            : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#F6F1E7] dark:bg-[#181512] text-[#3F3D39] dark:text-[#D5CEC2] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                        }`}
                      >
                        <Sun className="w-4 h-4 text-[#C53A13] shrink-0" />
                        Light Paper
                      </button>
                      <button
                        type="button"
                        onClick={() => setTheme('dark')}
                        aria-pressed={theme === 'dark'}
                        className={`min-h-[44px] px-3 py-2 border flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.1em] transition-colors ${
                          theme === 'dark'
                            ? 'border-[#EB6842] bg-[#141210] text-[#F4EFE6] shadow-[2px_2px_0px_#EB6842]'
                            : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#181512] text-[#3F3D39] dark:text-[#D5CEC2] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                        }`}
                      >
                        <Moon className="w-4 h-4 text-[#EB6842] shrink-0" />
                        Dark Ink
                      </button>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSaveCustomization} className="space-y-7">
                  {/* Identity, Cohort, Byline & Motto */}
                  <div className="space-y-4">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#5C574E] dark:text-[#A89F91]">
                      01 · Identity, Cohort &amp; Editorial Byline
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label
                          htmlFor="profile-display-name"
                          className="block text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] mb-1.5"
                        >
                          Display Name
                        </label>
                        <input
                          id="profile-display-name"
                          type="text"
                          maxLength={120}
                          value={displayName}
                          onChange={(e) => setDisplayName(e.target.value)}
                          className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-base sm:text-sm text-[#151412] dark:text-[#F4EFE6]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="profile-cohort-label"
                          className="block text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] mb-1.5"
                        >
                          Class Year / Cohort Badge ({cohortLabel.length}/40)
                        </label>
                        <input
                          id="profile-cohort-label"
                          type="text"
                          maxLength={40}
                          value={cohortLabel}
                          onChange={(e) => setCohortLabel(e.target.value)}
                          placeholder="e.g., Class of 2027 · Spring Term"
                          className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-base sm:text-sm text-[#151412] dark:text-[#F4EFE6] placeholder:text-[#8B8376] dark:placeholder:text-[#787064]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="profile-headline-tag"
                          className="block text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] mb-1.5"
                        >
                          Editorial Byline Tag
                        </label>
                        <input
                          id="profile-headline-tag"
                          type="text"
                          maxLength={80}
                          value={headlineTag}
                          onChange={(e) => setHeadlineTag(e.target.value)}
                          placeholder="e.g., Aspiring Product Builder"
                          className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-base sm:text-sm text-[#151412] dark:text-[#F4EFE6] placeholder:text-[#8B8376] dark:placeholder:text-[#787064]"
                        />
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {BYLINE_PRESETS.map((preset) => {
                            const selected = headlineTag === preset;
                            return (
                              <button
                                key={preset}
                                type="button"
                                onClick={() => setHeadlineTag(preset)}
                                className={`px-2 py-1 border text-[11px] font-medium transition-colors ${
                                  selected
                                    ? 'border-[#151412] bg-[#151412] text-white dark:border-[#F4EFE6] dark:bg-[#F4EFE6] dark:text-[#151412]'
                                    : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#1C1916] text-[#5C574E] dark:text-[#A89F91] hover:border-[#151412] hover:text-[#151412] dark:hover:border-[#DED6C8] dark:hover:text-[#F4EFE6]'
                                }`}
                              >
                                {preset}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="profile-school-focus"
                          className="block text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] mb-1.5"
                        >
                          School, Grade, or Current Focus
                        </label>
                        <input
                          id="profile-school-focus"
                          type="text"
                          maxLength={100}
                          value={schoolOrFocus}
                          onChange={(e) => setSchoolOrFocus(e.target.value)}
                          placeholder="e.g., High School Senior · B.Sc. Computer Science"
                          className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-base sm:text-sm text-[#151412] dark:text-[#F4EFE6] placeholder:text-[#8B8376] dark:placeholder:text-[#787064]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="profile-motto"
                        className="block text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] mb-1.5"
                      >
                        Personal North-Star Motto ({personalMotto.length}/140)
                      </label>
                      <input
                        id="profile-motto"
                        type="text"
                        maxLength={140}
                        value={personalMotto}
                        onChange={(e) => setPersonalMotto(e.target.value)}
                        placeholder="e.g., Build small things every week until curiosity turns into craft."
                        className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-base sm:text-sm text-[#151412] dark:text-[#F4EFE6] placeholder:text-[#8B8376] dark:placeholder:text-[#787064]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="profile-bio"
                        className="block text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] mb-1.5"
                      >
                        Short Editorial Bio ({bio.length}/320)
                      </label>
                      <textarea
                        id="profile-bio"
                        rows={3}
                        maxLength={320}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder="Write a brief note about what you enjoy learning or hope to build..."
                        className="w-full px-3.5 py-2.5 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-base sm:text-sm text-[#151412] dark:text-[#F4EFE6] placeholder:text-[#8B8376] dark:placeholder:text-[#787064]"
                      />
                    </div>
                  </div>

                  {/* Press Emblem & Seal Frame Style */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border-t border-[#D6CFC1] dark:border-[#38322B] pt-6">
                    <div className="lg:col-span-7">
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] mb-3">
                        02 · Press Card Emblem
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {AVATAR_EMBLEM_OPTIONS.map((emblem) => {
                          const active = avatarIcon === emblem.id;
                          return (
                            <button
                              key={emblem.id}
                              type="button"
                              onClick={() => setAvatarIcon(emblem.id)}
                              aria-pressed={active}
                              className={`min-h-[64px] p-2.5 border text-left transition-colors flex flex-col justify-between ${
                                active
                                  ? 'border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#2A251F] shadow-[2px_2px_0px_#151412] dark:shadow-[2px_2px_0px_#DED6C8]'
                                  : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#1C1916] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                              }`}
                            >
                              <span
                                className="inline-flex items-center justify-center w-6 h-6 border border-[#151412]/30 dark:border-[#DED6C8]/30 text-[#151412] dark:text-[#F4EFE6]"
                                style={
                                  active
                                    ? {
                                        backgroundColor: headlineAccentHex,
                                        color: isDark && accentColor === 'charcoal' ? '#151412' : '#FFFFFF',
                                      }
                                    : undefined
                                }
                              >
                                <EmblemPreviewIcon id={emblem.id} initials={initials} />
                              </span>
                              <div className="mt-1.5">
                                <p className="text-xs font-bold text-[#151412] dark:text-[#F4EFE6] leading-tight">
                                  {emblem.label}
                                </p>
                                <p className="text-[10px] text-[#5C574E] dark:text-[#A89F91] leading-tight">
                                  {emblem.caption}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="lg:col-span-5">
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] mb-3">
                        03 · Seal Frame Style
                      </p>
                      <div className="grid grid-cols-2 gap-2.5">
                        {FRAME_STYLE_OPTIONS.map((frame) => {
                          const active = frameStyle === frame.id;
                          return (
                            <button
                              key={frame.id}
                              type="button"
                              onClick={() => setFrameStyle(frame.id)}
                              aria-pressed={active}
                              className={`min-h-[64px] p-3 border text-left transition-colors ${
                                active
                                  ? 'border-[#C53A13] dark:border-[#EB6842] bg-[#FFFDF8] dark:bg-[#2A251F] shadow-[2px_2px_0px_#C53A13]'
                                  : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#1C1916] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                              }`}
                            >
                              <p className="text-xs font-bold text-[#151412] dark:text-[#F4EFE6]">
                                {frame.label}
                              </p>
                              <p className="text-[11px] text-[#5C574E] dark:text-[#A89F91] mt-0.5 leading-snug">
                                {frame.description}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Ink Seal Palette & Newsprint Paper Stock */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 border-t border-[#D6CFC1] dark:border-[#38322B] pt-6">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] mb-3">
                        04 · Accent Ink Seal
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {ACCENT_OPTIONS.map((opt) => {
                          const active = accentColor === opt.id;
                          const displaySwatch = isDark ? opt.darkHex : opt.hex;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setAccentColor(opt.id)}
                              aria-pressed={active}
                              className={`min-h-[56px] p-2.5 border text-left transition-colors ${
                                active
                                  ? 'border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#2A251F] shadow-[2px_2px_0px_#151412] dark:shadow-[2px_2px_0px_#DED6C8]'
                                  : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#1C1916] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <span
                                  className="w-4 h-4 shrink-0 border border-[#151412] dark:border-[#DED6C8]"
                                  style={{ backgroundColor: displaySwatch }}
                                />
                                <span className="text-xs font-bold text-[#151412] dark:text-[#F4EFE6] truncate">
                                  {opt.label}
                                </span>
                              </div>
                              <p className="text-[10px] text-[#5C574E] dark:text-[#A89F91] mt-1 leading-tight">
                                {opt.note}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-3">
                        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91]">
                          05 · Paper Stock Across All Tabs
                        </p>
                        {isDark && (
                          <span className="text-[11px] text-[#5C574E] dark:text-[#A89F91]">
                            Full stock warmth visible in Light Paper mode
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {PAPER_TONE_OPTIONS.map((tone) => {
                          const active = paperTone === tone.id;
                          return (
                            <button
                              key={tone.id}
                              type="button"
                              onClick={() => setPaperTone(tone.id)}
                              aria-pressed={active}
                              className={`min-h-[56px] p-2.5 border text-left transition-colors ${
                                active
                                  ? 'border-[#C53A13] dark:border-[#EB6842] bg-[#FFFDF8] dark:bg-[#2A251F] shadow-[2px_2px_0px_#C53A13]'
                                  : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#1C1916] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                              }`}
                            >
                              <div className="flex items-center gap-2 mb-1">
                                <span
                                  className="w-4 h-4 border border-[#151412] dark:border-[#DED6C8] shrink-0"
                                  style={{ backgroundColor: tone.swatch }}
                                />
                                <span className="text-xs font-bold text-[#151412] dark:text-[#F4EFE6]">
                                  {tone.label}
                                </span>
                              </div>
                              <p className="text-[10px] text-[#5C574E] dark:text-[#A89F91] leading-tight">
                                {tone.description}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Consistent Animated Background Theme */}
                  <div className="border-t border-[#D6CFC1] dark:border-[#38322B] pt-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                      <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91]">
                        <Layers className="w-3.5 h-3.5 text-[#C53A13] dark:text-[#EB6842]" />
                        06 · Background Theme Across All Tabs
                      </p>
                      <span className="text-[11px] text-[#5C574E] dark:text-[#A89F91]">
                        Shared consistently on Dashboard, Interests, Career Paths, Roadmap &amp; Survey
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                      {BACKDROP_STYLE_OPTIONS.map((opt) => {
                        const active = backdropStyle === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setBackdropStyle(opt.id)}
                            aria-pressed={active}
                            className={`min-h-[72px] p-3 border text-left transition-colors ${
                              active
                                ? 'border-[#C53A13] dark:border-[#EB6842] bg-[#FFF5F2] dark:bg-[#2E1813] shadow-[2px_2px_0px_#C53A13]'
                                : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#1C1916] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                            }`}
                          >
                            <p className="text-xs font-bold text-[#151412] dark:text-[#F4EFE6]">
                              {opt.label}
                            </p>
                            <p className="text-[11px] text-[#5C574E] dark:text-[#A89F91] mt-1 leading-snug">
                              {opt.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      disabled={saving}
                      className="w-full sm:w-auto min-h-[44px] px-6 py-3 bg-[#C53A13] text-white text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#A9300E] disabled:opacity-60 transition-colors"
                    >
                      {saving ? 'Saving Customization...' : 'Save Profile Customization'}
                    </button>
                    <span className="text-xs text-[#5C574E] dark:text-[#A89F91]">
                      Updates sync to your database and apply consistently across every tab.
                    </span>
                  </div>
                </form>
              </section>
            )}

            {activeTab === 'survey' && (
              <section className="broadsheet-card p-4 sm:p-6 lg:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D6CFC1] dark:border-[#38322B] pb-4 mb-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C53A13] dark:text-[#EB6842] mb-1">
                      Discovery Profile
                    </p>
                    <h2 className="font-serif text-2xl font-bold text-[#151412] dark:text-[#F4EFE6]">
                      Your Survey Responses
                    </h2>
                  </div>
                  <Link
                    to="/survey"
                    className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#151412] dark:text-[#F4EFE6] hover:text-[#C53A13] dark:hover:text-[#EB6842]"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit Survey
                  </Link>
                </div>

                {survey ? (
                  <dl className="divide-y divide-[#EAE2D2] dark:divide-[#2E2924] text-sm">
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <dt className="font-semibold text-[#5C574E] dark:text-[#A89F91]">Interests</dt>
                      <dd className="sm:col-span-2 text-[#151412] dark:text-[#F4EFE6]">
                        {survey.interests.join(' · ')}
                      </dd>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <dt className="font-semibold text-[#5C574E] dark:text-[#A89F91]">Hobbies</dt>
                      <dd className="sm:col-span-2 text-[#151412] dark:text-[#F4EFE6]">
                        {survey.hobbies.join(' · ')}
                      </dd>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <dt className="font-semibold text-[#5C574E] dark:text-[#A89F91]">Favourite Subjects</dt>
                      <dd className="sm:col-span-2 text-[#151412] dark:text-[#F4EFE6]">
                        {survey.subjects.join(' · ')}
                      </dd>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <dt className="font-semibold text-[#5C574E] dark:text-[#A89F91]">Current Skills</dt>
                      <dd className="sm:col-span-2 text-[#151412] dark:text-[#F4EFE6]">
                        {survey.skills.length > 0 ? survey.skills.join(' · ') : 'Starting from scratch'} (
                        {survey.experienceLevel})
                      </dd>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <dt className="font-semibold text-[#5C574E] dark:text-[#A89F91]">Dream Career</dt>
                      <dd className="sm:col-span-2 text-[#151412] dark:text-[#F4EFE6]">
                        {survey.dreamCareer || 'Open to discovery'}
                      </dd>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <dt className="font-semibold text-[#5C574E] dark:text-[#A89F91]">Work Preferences</dt>
                      <dd className="sm:col-span-2 text-[#151412] dark:text-[#F4EFE6]">
                        {survey.workPreferences.join(' · ')}
                      </dd>
                    </div>
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <dt className="font-semibold text-[#5C574E] dark:text-[#A89F91]">Learning Schedule</dt>
                      <dd className="sm:col-span-2 text-[#151412] dark:text-[#F4EFE6] font-mono tabular-nums">
                        {survey.weeklyHours} hrs/week · {survey.learningStyle}
                      </dd>
                    </div>
                  </dl>
                ) : (
                  <div className="py-6">
                    <p className="text-sm text-[#3F3D39] dark:text-[#D5CEC2] mb-4">
                      You have not completed the 7-step career discovery survey yet.
                    </p>
                    <Link
                      to="/survey"
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#C53A13] text-white text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#A9300E] transition-colors"
                    >
                      Start Discovery Survey
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </section>
            )}

            {activeTab === 'archive' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <section className="broadsheet-card p-6">
                  <h2 className="font-serif text-2xl font-bold text-[#151412] dark:text-[#F4EFE6] border-b border-[#D6CFC1] dark:border-[#38322B] pb-3 mb-4">
                    Saved Career Articles
                  </h2>
                  {savedCareers.length > 0 ? (
                    <ul className="divide-y divide-[#EAE2D2] dark:divide-[#2E2924]">
                      {savedCareers.map((saved) => {
                        const career = CAREER_PATHS.find((c) => c.id === saved.careerId);
                        if (!career) return null;
                        return (
                          <li
                            key={saved.careerId}
                            className="py-3 flex items-center justify-between gap-3"
                          >
                            <Link
                              to={`/careers/${career.id}`}
                              className="font-serif text-base font-bold text-[#151412] dark:text-[#F4EFE6] hover:text-[#C53A13] dark:hover:text-[#EB6842]"
                            >
                              {career.title}
                            </Link>
                            <button
                              type="button"
                              onClick={() => void toggleBookmark(career.id)}
                              aria-label={`Remove ${career.title} bookmark`}
                              className="min-w-[38px] min-h-[38px] flex items-center justify-center p-1.5 border border-[#D6CFC1] dark:border-[#38322B] text-[#5C574E] dark:text-[#A89F91] hover:border-[#C53A13] hover:text-[#C53A13] dark:hover:border-[#EB6842] dark:hover:text-[#EB6842]"
                            >
                              <Bookmark className="w-3.5 h-3.5" />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <p className="text-sm text-[#5C574E] dark:text-[#A89F91]">
                      No saved articles yet. Bookmark any path in{' '}
                      <Link to="/careers" className="text-[#C53A13] dark:text-[#EB6842] underline">
                        Career Paths
                      </Link>
                      .
                    </p>
                  )}
                </section>

                <section className="broadsheet-card p-6">
                  <h2 className="font-serif text-2xl font-bold text-[#151412] dark:text-[#F4EFE6] border-b border-[#D6CFC1] dark:border-[#38322B] pb-3 mb-4">
                    Active Four-Week Roadmaps
                  </h2>
                  {roadmaps.length > 0 ? (
                    <ul className="divide-y divide-[#EAE2D2] dark:divide-[#2E2924]">
                      {roadmaps.map((rm) => {
                        const career = CAREER_PATHS.find((c) => c.id === rm.careerId);
                        const weeks = career
                          ? buildPersonalizedRoadmapWeeks(career, rm.weeklyHours, rm)
                          : [];
                        const { completedCount, totalTasks } = countCompletedRoadmapTasks(
                          weeks,
                          rm.completedTaskIds
                        );
                        return (
                          <li
                            key={rm.careerId}
                            className="py-3 flex items-center justify-between gap-3"
                          >
                            <div>
                              <Link
                                to={`/roadmap?career=${rm.careerId}`}
                                className="font-serif text-base font-bold text-[#151412] dark:text-[#F4EFE6] hover:text-[#C53A13] dark:hover:text-[#EB6842]"
                              >
                                {rm.careerTitle}
                              </Link>
                              <p className="text-xs font-mono text-[#5C574E] dark:text-[#A89F91] tabular-nums">
                                {completedCount}/{totalTasks} tasks · {rm.weeklyHours} hrs/week
                              </p>
                            </div>
                            <Link
                              to={`/roadmap?career=${rm.careerId}`}
                              className="text-xs font-bold uppercase tracking-[0.12em] text-[#C53A13] dark:text-[#EB6842]"
                            >
                              Open
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <p className="text-sm text-[#5C574E] dark:text-[#A89F91]">
                      Start a four-week roadmap from any{' '}
                      <Link to="/careers" className="text-[#C53A13] dark:text-[#EB6842] underline">
                        career dossier
                      </Link>
                      .
                    </p>
                  )}
                </section>
              </div>
            )}
          </PageFlipBlock>
        </div>
      </PageTransition>
    </GazetteLayout>
  );
}

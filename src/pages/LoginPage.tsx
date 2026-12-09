import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, Database, ExternalLink, Plus, ShieldCheck, Users } from 'lucide-react';
import { DashboardBackdrop } from '../components/DashboardBackdrop';
import { PageTransition } from '../components/PageTransition';
import { GazetteLogo } from '../components/GazetteLogo';
import { ThemeToggle } from '../components/ThemeToggle';
import { getPaperBgClass } from '../data/profileTheme';
import { getUserProfile, signInWithGoogle } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import firebaseConfig from '../../firebase-applet-config.json';

const FIREBASE_PROVIDERS_URL =
  `https://console.firebase.google.com/project/${firebaseConfig.projectId}/authentication/providers`;

function GoogleMark() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function mapGoogleAuthError(error: unknown): { message: string; showConsoleLink: boolean } {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code: unknown }).code)
      : '';

  switch (code) {
    case 'auth/operation-not-allowed':
      return {
        message:
          'Google sign-in is disabled in Firebase Console right now. Enable Google under Authentication → Sign-in method.',
        showConsoleLink: true,
      };
    case 'auth/unauthorized-domain':
      return {
        message:
          'This domain is not authorized in Firebase Console yet. Add the current hostname under Authentication → Settings → Authorized domains.',
        showConsoleLink: true,
      };
    case 'auth/popup-closed-by-user':
      return {
        message: 'The Google sign-in window was closed before completing authentication. Please try again.',
        showConsoleLink: false,
      };
    case 'auth/popup-blocked':
      return {
        message:
          'Your browser blocked the Google sign-in pop-up window. Allow pop-ups for this site and click Continue with Google again.',
        showConsoleLink: false,
      };
    case 'auth/too-many-requests':
      return {
        message: 'Too many sign-in attempts in a short period. Please wait a moment and try again.',
        showConsoleLink: false,
      };
    default:
      return {
        message:
          error instanceof Error
            ? error.message
            : 'Unable to complete Google sign-in right now. Please try again.',
        showConsoleLink: false,
      };
  }
}

export function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const nextOverride = searchParams.get('next');
  const { profile, localReaders, switchLocalReader, createNewLocalReader } = useAuth();
  const paperClass = getPaperBgClass(profile?.paperTone);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showConsoleLink, setShowConsoleLink] = useState(false);
  const [readerName, setReaderName] = useState('');

  async function routeAfterAuth(uid: string, isNewAccount: boolean) {
    if (nextOverride) {
      navigate(nextOverride, { replace: true });
      return;
    }
    if (isNewAccount) {
      navigate('/survey', { replace: true });
      return;
    }
    try {
      const profile = await getUserProfile(uid);
      navigate(profile?.surveyCompleted ? '/dashboard' : '/survey', { replace: true });
    } catch {
      navigate('/survey', { replace: true });
    }
  }

  async function handleGoogleAuth() {
    setSubmitting(true);
    setErrorMsg(null);
    setShowConsoleLink(false);
    try {
      const user = await signInWithGoogle();
      const profile = await getUserProfile(user.uid);
      await routeAfterAuth(user.uid, !profile?.surveyCompleted);
    } catch (err) {
      const mapped = mapGoogleAuthError(err);
      setErrorMsg(mapped.message);
      setShowConsoleLink(mapped.showConsoleLink);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCreateReaderProfile(e: FormEvent) {
    e.preventDefault();
    const clean = readerName.trim();
    if (clean.length < 2) {
      setErrorMsg('Please enter a reader name (at least 2 characters).');
      return;
    }
    setSubmitting(true);
    setErrorMsg(null);
    try {
      await createNewLocalReader(clean);
      navigate(nextOverride || '/survey', { replace: true });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to create local reader edition.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleOpenLocalReader(uid: string, surveyCompleted: boolean) {
    setSubmitting(true);
    setErrorMsg(null);
    try {
      await switchLocalReader(uid);
      navigate(nextOverride || (surveyCompleted ? '/dashboard' : '/survey'), { replace: true });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load local reader edition.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className={`relative min-h-screen ${paperClass} paper-texture flex flex-col overflow-x-clip transition-colors duration-300`}>
      <DashboardBackdrop />
      <header className="relative z-20 border-b border-[#151412] dark:border-[#DED6C8] bg-[#FBF8F1]/95 dark:bg-[#1C1916]/95">
        <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-[#151412] dark:text-[#F4EFE6] whitespace-nowrap shrink-0"
          >
            <GazetteLogo size="sm" />
            <span className="font-title text-xl sm:text-2xl tracking-[0.02em]">
              THE CAREER GAZETTE
            </span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle compact />
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] hover:text-[#151412] dark:hover:text-[#F4EFE6] whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                Back<span className="hidden sm:inline"> to Cover</span>
              </span>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center px-3 sm:px-6 lg:px-8 py-5 sm:py-10">
        <PageTransition className="w-full max-w-[1100px]">
          <div className="lg:hidden mb-5 broadsheet-card p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C53A13] dark:text-[#EB6842] mb-1.5">
              Reader Press Pass · Google Sign-In
            </p>
            <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#151412] dark:text-[#F4EFE6] leading-tight text-balance">
              EVERY GREAT CAREER STARTS WITH A STORY.
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="order-2 lg:order-1 lg:col-span-6 broadsheet-card p-5 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="hidden lg:block">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C53A13] dark:text-[#EB6842] mb-3">
                    Reader Press Pass · Google Sign-In
                  </p>
                  <h1 className="font-serif text-4xl xl:text-5xl font-bold text-[#151412] dark:text-[#F4EFE6] leading-[1.08] text-balance mb-5">
                    EVERY GREAT CAREER STARTS WITH A STORY.
                  </h1>
                  <p className="text-base text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed mb-6">
                    Sign in seamlessly with your Google account to create or restore your personal Career Gazette edition, save your discovery survey, and track your four-week study roadmap.
                  </p>
                </div>

                <div className="border-t border-[#D6CFC1] dark:border-[#38322B] pt-5 space-y-4 text-sm text-[#3F3D39] dark:text-[#D5CEC2]">
                  <div>
                    <h2 className="font-serif text-lg font-bold text-[#151412] dark:text-[#F4EFE6]">
                      New Readers
                    </h2>
                    <p className="mt-1">
                      Signing in with Google sets up your private reader edition right away. If you already finished the survey as a guest, your answers sync automatically.
                    </p>
                  </div>
                  <div>
                    <h2 className="font-serif text-lg font-bold text-[#151412] dark:text-[#F4EFE6]">
                      Returning Readers
                    </h2>
                    <p className="mt-1">
                      Continue with the same Google account to pick up your saved dossiers, profile theme customization, and weekly roadmap checklist across devices.
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#5C574E] dark:text-[#A89F91] border-t border-[#EAE2D2] dark:border-[#2E2924] pt-4">
                Your answers are stored privately under your verified Google identity and never shared publicly.
              </p>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6 flex items-center">
              <div className="broadsheet-sheet p-5 sm:p-8 lg:p-10 w-full max-w-xl mx-auto lg:mx-0">
                <div className="border-b-2 border-[#151412] dark:border-[#DED6C8] pb-4 mb-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C53A13] dark:text-[#EB6842] mb-1.5">
                    Subscriber Verification
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#151412] dark:text-[#F4EFE6] leading-tight">
                    Sign In with Google
                  </h2>
                  <p className="mt-2 text-sm text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed">
                    One click with Google connects your Career Gazette dashboard, saved paths, and four-week study progress—no extra password to remember.
                  </p>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="mb-5 border border-[#C53A13] dark:border-[#E0532B] bg-[#FFF5F2] dark:bg-[#2E1813] p-3.5 flex items-start gap-2.5 text-xs text-[#8E2508] dark:text-[#FCA58B] leading-relaxed"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#C53A13] dark:text-[#EB6842]" />
                    <div className="space-y-1.5">
                      <p>{errorMsg}</p>
                      {showConsoleLink && (
                        <a
                          href={FIREBASE_PROVIDERS_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-bold underline underline-offset-2 hover:text-[#151412] dark:hover:text-white"
                        >
                          Open Firebase Auth Providers Console
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleGoogleAuth}
                  disabled={submitting}
                  className="w-full min-h-[50px] inline-flex items-center justify-center gap-3 px-6 py-3.5 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-[#151412] dark:text-[#F4EFE6] text-sm font-bold tracking-wide hover:bg-[#151412] hover:text-white dark:hover:bg-[#F4EFE6] dark:hover:text-[#151412] disabled:opacity-60 transition-colors group"
                >
                  <GoogleMark />
                  <span>{submitting ? 'Connecting Google Account...' : 'Continue with Google'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>

                <div className="mt-6 pt-5 border-t border-[#D6CFC1] dark:border-[#38322B] space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91]">
                    <Database className="w-3.5 h-3.5 text-[#C53A13] dark:text-[#EB6842]" />
                    <span>Or Use Persistent Local Reader Profiles</span>
                  </div>

                  <form onSubmit={handleCreateReaderProfile} className="flex flex-col sm:flex-row gap-2">
                    <label htmlFor="login-local-reader-name" className="sr-only">
                      Reader name for local database profile
                    </label>
                    <input
                      id="login-local-reader-name"
                      type="text"
                      value={readerName}
                      onChange={(e) => setReaderName(e.target.value)}
                      placeholder="Enter your name to save locally..."
                      maxLength={80}
                      className="flex-1 min-h-[42px] px-3.5 py-2 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-sm text-[#151412] dark:text-[#F4EFE6] placeholder:text-[#8B8376]"
                    />
                    <button
                      type="submit"
                      disabled={submitting || readerName.trim().length < 2}
                      className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#151412] dark:bg-[#F4EFE6] text-white dark:text-[#151412] text-xs font-bold uppercase tracking-[0.1em] hover:bg-[#C53A13] dark:hover:bg-[#E0532B] dark:hover:text-white disabled:opacity-50 transition-colors whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Create Reader
                    </button>
                  </form>

                  {localReaders.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91]">
                        Resume a Saved Reader Edition
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {localReaders.map((r) => (
                          <button
                            key={r.uid}
                            type="button"
                            disabled={submitting}
                            onClick={() => void handleOpenLocalReader(r.uid, r.surveyCompleted)}
                            className="min-h-[38px] px-3 py-1.5 border border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#221E1A] text-xs font-semibold text-[#151412] dark:text-[#F4EFE6] hover:border-[#C53A13] dark:hover:border-[#EB6842] inline-flex items-center gap-1.5 transition-colors"
                          >
                            <Users className="w-3.5 h-3.5 text-[#C53A13] dark:text-[#EB6842]" />
                            <span>{r.displayName}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-2 border-t border-[#EAE2D2] dark:border-[#2E2924] flex items-start gap-2.5 text-xs text-[#5C574E] dark:text-[#A89F91] leading-relaxed">
                    <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#C53A13] dark:text-[#EB6842]" />
                    <span>
                      Progress is stored in our local database and persists across browser restarts. Want to jump right in?{' '}
                      <Link
                        to="/survey"
                        className="font-semibold text-[#151412] dark:text-[#F4EFE6] underline underline-offset-2 hover:text-[#C53A13] dark:hover:text-[#EB6842]"
                      >
                        Start the 7-step survey
                      </Link>
                      .
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </PageTransition>
      </main>
    </div>
  );
}

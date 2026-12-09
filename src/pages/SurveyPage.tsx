import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react';
import { DashboardBackdrop } from '../components/DashboardBackdrop';
import { GazetteLogo } from '../components/GazetteLogo';
import { PageTransition } from '../components/PageTransition';
import { ProgressIndicator } from '../components/ProgressIndicator';
import { SurveyStep } from '../components/SurveyStep';
import { ThemeToggle } from '../components/ThemeToggle';
import {
  DREAM_CAREER_SUGGESTIONS,
  EXPERIENCE_LEVELS,
  HOBBY_OPTIONS,
  INTEREST_OPTIONS,
  LEARNING_STYLES,
  SKILL_OPTIONS,
  SUBJECT_OPTIONS,
  WORK_PREFERENCE_OPTIONS,
} from '../data/careers';
import { getPaperBgClass } from '../data/profileTheme';
import { useAuth } from '../hooks/useAuth';

const STEP_LABELS = [
  'Interests',
  'Hobbies',
  'Subjects',
  'Skills',
  'Dream Career',
  'Work Style',
  'Availability',
];

const DRAFT_STORAGE_PREFIX = 'career_gazette_survey_draft_';

interface SurveyDraft {
  interests: string[];
  hobbies: string[];
  subjects: string[];
  skills: string[];
  experienceLevel: string;
  dreamCareer: string;
  workPreferences: string[];
  weeklyHours: number;
  learningStyle: string;
}

const DEFAULT_DRAFT: SurveyDraft = {
  interests: [],
  hobbies: [],
  subjects: [],
  skills: [],
  experienceLevel: 'Just Starting',
  dreamCareer: '',
  workPreferences: [],
  weeklyHours: 6,
  learningStyle: 'Hands-on Projects',
};

export function SurveyPage() {
  const navigate = useNavigate();
  const { user, activeUid, profile, survey, submitSurvey } = useAuth();
  const draftKey = `${DRAFT_STORAGE_PREFIX}${activeUid}`;

  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [draft, setDraft] = useState<SurveyDraft>(() => {
    try {
      const raw = localStorage.getItem(draftKey);
      if (raw) {
        return { ...DEFAULT_DRAFT, ...JSON.parse(raw) };
      }
    } catch {
      // ignore storage read error
    }
    return DEFAULT_DRAFT;
  });

  const [validationError, setValidationError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [readyBanner, setReadyBanner] = useState<{ persisted: boolean } | null>(null);

  useEffect(() => {
    if (survey) {
      setDraft({
        interests: survey.interests ?? [],
        hobbies: survey.hobbies ?? [],
        subjects: survey.subjects ?? [],
        skills: survey.skills ?? [],
        experienceLevel: survey.experienceLevel || 'Just Starting',
        dreamCareer: survey.dreamCareer || '',
        workPreferences: survey.workPreferences ?? [],
        weeklyHours: survey.weeklyHours || 6,
        learningStyle: survey.learningStyle || 'Hands-on Projects',
      });
    } else {
      try {
        const raw = localStorage.getItem(draftKey);
        if (raw) {
          setDraft({ ...DEFAULT_DRAFT, ...JSON.parse(raw) });
          return;
        }
      } catch {
        // ignore
      }
      setDraft(DEFAULT_DRAFT);
    }
  }, [survey, draftKey]);

  useEffect(() => {
    try {
      localStorage.setItem(draftKey, JSON.stringify(draft));
    } catch {
      // ignore storage write error
    }
  }, [draft, draftKey]);

  function toggleMulti(
    field: 'interests' | 'hobbies' | 'subjects' | 'skills' | 'workPreferences',
    value: string,
    max: number
  ) {
    setValidationError(null);
    setDraft((prev) => {
      const current = prev[field];
      if (current.includes(value)) {
        return { ...prev, [field]: current.filter((item) => item !== value) };
      }
      if (current.length >= max) {
        return prev;
      }
      return { ...prev, [field]: [...current, value] };
    });
  }

  function validateStep(currentStep: number): string | null {
    switch (currentStep) {
      case 1:
        return draft.interests.length === 0
          ? 'Select at least one area of interest to continue.'
          : null;
      case 2:
        return draft.hobbies.length === 0
          ? 'Select at least one hobby or pastime to continue.'
          : null;
      case 3:
        return draft.subjects.length === 0
          ? 'Select at least one favourite school or study subject.'
          : null;
      case 4:
        return !draft.experienceLevel ? 'Choose your starting experience level.' : null;
      case 5:
        return null;
      case 6:
        return draft.workPreferences.length === 0
          ? 'Select at least one work style preference.'
          : null;
      case 7:
        return !draft.learningStyle || draft.weeklyHours < 1
          ? 'Select your weekly learning hours and preferred learning style.'
          : null;
      default:
        return null;
    }
  }

  function handleNext() {
    const err = validateStep(step);
    if (err) {
      setValidationError(err);
      return;
    }
    setValidationError(null);
    setDirection(1);
    setStep((s) => Math.min(7, s + 1));
  }

  function handleBack() {
    setValidationError(null);
    setDirection(-1);
    setStep((s) => Math.max(1, s - 1));
  }

  function handleSkipDreamCareer() {
    setValidationError(null);
    setDraft((prev) => ({ ...prev, dreamCareer: '' }));
    setDirection(1);
    setStep(6);
  }

  async function handleFinish() {
    const err = validateStep(7);
    if (err) {
      setValidationError(err);
      return;
    }

    setSaving(true);
    setValidationError(null);
    try {
      const result = await submitSurvey(draft);
      try {
        localStorage.removeItem(draftKey);
      } catch {
        // ignore
      }
      setReadyBanner({ persisted: result.persistedToDatabase });
      window.setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (submitErr) {
      setValidationError(
        submitErr instanceof Error
          ? submitErr.message
          : 'Could not save your survey answers. Please verify your connection and try again.'
      );
    } finally {
      setSaving(false);
    }
  }

  const paperClass = getPaperBgClass(profile?.paperTone);

  if (readyBanner) {
    return (
      <div className={`relative min-h-screen ${paperClass} paper-texture flex items-center justify-center px-4 overflow-x-clip`}>
        <DashboardBackdrop />
        <div style={{ perspective: '1500px' }} className="relative z-10 max-w-2xl w-full">
          <motion.div
            initial={{ opacity: 0, rotateY: 22, scale: 0.96 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
            className="broadsheet-sheet p-10 sm:p-14 w-full text-center"
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C53A13] dark:text-[#EB6842] mb-3">
              {readyBanner.persisted ? 'Edition Saved to Database' : 'Personalized Preview Ready'}
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#151412] dark:text-[#F4EFE6] leading-tight text-balance mb-4">
              YOUR CAREER EDITION IS READY
            </h1>
            <p className="text-base text-[#3F3D39] dark:text-[#D5CEC2] leading-relaxed">
              Opening your personalized newspaper dashboard with tailored career dispatches and your four-week exploration roadmap...
            </p>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative min-h-screen ${paperClass} paper-texture flex flex-col overflow-x-clip transition-colors duration-300`}>
      <DashboardBackdrop />
      {/* Focused Discovery Stage Header */}
      <header className="relative z-20 border-b border-[#151412] dark:border-[#DED6C8] bg-[#FBF8F1]/95 dark:bg-[#1C1916]/95">
        <div className="max-w-[1100px] mx-auto px-3 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-2 sm:gap-4">
          <Link
            to={profile?.surveyCompleted ? '/dashboard' : '/'}
            className="inline-flex items-center gap-2.5 text-[#151412] dark:text-[#F4EFE6] whitespace-nowrap shrink-0"
          >
            <GazetteLogo size="sm" />
            <span className="font-title text-xl sm:text-2xl tracking-[0.02em]">
              THE CAREER GAZETTE
            </span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
            <ThemeToggle compact />
            {!user && (
              <Link
                to="/login?next=/survey"
                className="min-h-[40px] inline-flex items-center text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#C53A13] dark:text-[#EB6842] hover:text-[#151412] dark:hover:text-[#F4EFE6] whitespace-nowrap"
              >
                Sign In
              </Link>
            )}
            <Link
              to={profile?.surveyCompleted ? '/dashboard' : '/'}
              className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] hover:text-[#151412] dark:hover:text-[#F4EFE6] whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                Back
                <span className="hidden sm:inline">
                  {profile?.surveyCompleted ? ' to Dashboard' : ' to Cover'}
                </span>
              </span>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center px-3 sm:px-6 lg:px-8 py-5 sm:py-8">
        <PageTransition className="w-full max-w-4xl">
          {/* Persistent Editorial Progress Header */}
          <div className="mb-4 sm:mb-6">
            <ProgressIndicator
              currentStep={step}
              totalSteps={7}
              stepLabels={STEP_LABELS}
              label="Career Discovery Survey"
            />
          </div>

          {/* 3D Animated Newspaper Sheet */}
          <div className="broadsheet-sheet p-4 sm:p-8 lg:p-10 overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              {step === 1 && (
                <SurveyStep
                  stepKey="step-1"
                  stepNumber={1}
                  kicker="Your Interests"
                  headline="What topics naturally spark your curiosity?"
                  instruction="Select the areas you enjoy reading about, watching, or experimenting with (up to 6)."
                  direction={direction}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {INTEREST_OPTIONS.map((opt) => {
                      const active = draft.interests.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => toggleMulti('interests', opt.id, 6)}
                          aria-pressed={active}
                          className={`text-left p-4 border transition-all flex items-start justify-between gap-3 ${
                            active
                              ? 'border-[#C53A13] dark:border-[#E0532B] bg-[#FFF5F2] dark:bg-[#2E1813] shadow-[2px_2px_0px_#C53A13]'
                              : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#221E1A] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                          }`}
                        >
                          <div>
                            <p className="font-serif text-lg font-bold text-[#151412] dark:text-[#F4EFE6]">
                              {opt.label}
                            </p>
                            <p className="text-xs text-[#5C574E] dark:text-[#A89F91] mt-1 leading-relaxed">
                              {opt.description}
                            </p>
                          </div>
                          <span
                            className={`w-5 h-5 border flex items-center justify-center shrink-0 mt-0.5 ${
                              active
                                ? 'border-[#C53A13] bg-[#C53A13] text-white'
                                : 'border-[#D6CFC1] dark:border-[#4A433A] bg-white dark:bg-[#181512]'
                            }`}
                          >
                            {active && <Check className="w-3.5 h-3.5" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </SurveyStep>
              )}

              {step === 2 && (
                <SurveyStep
                  stepKey="step-2"
                  stepNumber={2}
                  kicker="Your Hobbies"
                  headline="How do you spend free time when nobody assigns a grade?"
                  instruction="Pick the pastimes that keep you engaged—hobbies reveal how you naturally like to think and create."
                  direction={direction}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {HOBBY_OPTIONS.map((opt) => {
                      const active = draft.hobbies.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => toggleMulti('hobbies', opt.id, 6)}
                          aria-pressed={active}
                          className={`text-left p-4 border transition-all flex items-start justify-between gap-3 ${
                            active
                              ? 'border-[#C53A13] dark:border-[#E0532B] bg-[#FFF5F2] dark:bg-[#2E1813] shadow-[2px_2px_0px_#C53A13]'
                              : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#221E1A] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                          }`}
                        >
                          <div>
                            <p className="font-serif text-lg font-bold text-[#151412] dark:text-[#F4EFE6]">
                              {opt.label}
                            </p>
                            <p className="text-xs text-[#5C574E] dark:text-[#A89F91] mt-1 leading-relaxed">
                              {opt.description}
                            </p>
                          </div>
                          <span
                            className={`w-5 h-5 border flex items-center justify-center shrink-0 mt-0.5 ${
                              active
                                ? 'border-[#C53A13] bg-[#C53A13] text-white'
                                : 'border-[#D6CFC1] dark:border-[#4A433A] bg-white dark:bg-[#181512]'
                            }`}
                          >
                            {active && <Check className="w-3.5 h-3.5" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </SurveyStep>
              )}

              {step === 3 && (
                <SurveyStep
                  stepKey="step-3"
                  stepNumber={3}
                  kicker="Your Favourite Subjects"
                  headline="Which classes or study areas feel most rewarding?"
                  instruction="Select the subjects where concepts click easily or spark deeper questions."
                  direction={direction}
                >
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                    {SUBJECT_OPTIONS.map((subj) => {
                      const active = draft.subjects.includes(subj);
                      return (
                        <button
                          key={subj}
                          type="button"
                          onClick={() => toggleMulti('subjects', subj, 6)}
                          aria-pressed={active}
                          className={`p-3 sm:p-4 border text-left transition-all flex flex-col justify-between min-h-[76px] sm:min-h-[96px] ${
                            active
                              ? 'border-[#C53A13] bg-[#151412] text-white dark:bg-[#C53A13] dark:text-white'
                              : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#221E1A] text-[#151412] dark:text-[#F4EFE6] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                          }`}
                        >
                          <span className="font-serif text-sm sm:text-base font-bold leading-snug">
                            {subj}
                          </span>
                          <span
                            className={`text-[11px] uppercase tracking-[0.12em] mt-2 sm:mt-3 ${
                              active ? 'text-[#FFD5C6]' : 'text-[#5C574E] dark:text-[#A89F91]'
                            }`}
                          >
                            {active ? 'Selected' : 'Select'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </SurveyStep>
              )}

              {step === 4 && (
                <SurveyStep
                  stepKey="step-4"
                  stepNumber={4}
                  kicker="Your Current Skills"
                  headline="What tools or strengths do you already bring?"
                  instruction="Check any skills you have tried—even at a basic level—and select your current experience stage."
                  direction={direction}
                >
                  <div className="space-y-6">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] mb-3">
                        Starter &amp; Transferable Skills (Optional if brand new)
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {SKILL_OPTIONS.map((skill) => {
                          const active = draft.skills.includes(skill);
                          return (
                            <button
                              key={skill}
                              type="button"
                              onClick={() => toggleMulti('skills', skill, 10)}
                              aria-pressed={active}
                              className={`min-h-[40px] px-3.5 py-2 border text-xs font-semibold transition-colors ${
                                active
                                  ? 'border-[#C53A13] bg-[#C53A13] text-white'
                                  : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#221E1A] text-[#151412] dark:text-[#F4EFE6] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                              }`}
                            >
                              {skill}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="border-t border-[#D6CFC1] dark:border-[#38322B] pt-5">
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] mb-3">
                        Current Experience Stage
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {EXPERIENCE_LEVELS.map((lvl) => {
                          const active = draft.experienceLevel === lvl.id;
                          return (
                            <button
                              key={lvl.id}
                              type="button"
                              onClick={() => {
                                setValidationError(null);
                                setDraft((prev) => ({ ...prev, experienceLevel: lvl.id }));
                              }}
                              aria-pressed={active}
                              className={`p-4 border text-left transition-all ${
                                active
                                  ? 'border-[#C53A13] dark:border-[#E0532B] bg-[#FFF5F2] dark:bg-[#2E1813]'
                                  : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#221E1A] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                              }`}
                            >
                              <p className="font-serif text-base font-bold text-[#151412] dark:text-[#F4EFE6]">
                                {lvl.label}
                              </p>
                              <p className="text-xs text-[#5C574E] dark:text-[#A89F91] mt-1 leading-relaxed">
                                {lvl.detail}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </SurveyStep>
              )}

              {step === 5 && (
                <SurveyStep
                  stepKey="step-5"
                  stepNumber={5}
                  kicker="Your Dream Career"
                  headline="Do you already have a dream role in mind?"
                  instruction="Pick a suggested direction, type your own custom role below, or skip if you are completely undecided."
                  direction={direction}
                >
                  <div className="space-y-5">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3">
                      {DREAM_CAREER_SUGGESTIONS.map((role) => {
                        const active = draft.dreamCareer === role;
                        return (
                          <button
                            key={role}
                            type="button"
                            onClick={() =>
                              setDraft((prev) => ({
                                ...prev,
                                dreamCareer: prev.dreamCareer === role ? '' : role,
                              }))
                            }
                            aria-pressed={active}
                            className={`min-h-[44px] p-3 sm:p-3.5 border text-left text-xs sm:text-sm font-semibold transition-colors flex items-center justify-between gap-2 ${
                              active
                                ? 'border-[#C53A13] bg-[#151412] text-white dark:bg-[#C53A13] dark:text-white'
                                : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#221E1A] text-[#151412] dark:text-[#F4EFE6] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                            }`}
                          >
                            <span className="leading-snug">{role}</span>
                            {active && <Check className="w-4 h-4 text-[#FFD5C6] shrink-0" />}
                          </button>
                        );
                      })}
                    </div>

                    <div>
                      <label
                        htmlFor="custom-dream-career"
                        className="block text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] mb-2"
                      >
                        Or Enter a Custom Career Title
                      </label>
                      <input
                        id="custom-dream-career"
                        type="text"
                        maxLength={120}
                        value={draft.dreamCareer}
                        onChange={(e) =>
                          setDraft((prev) => ({ ...prev, dreamCareer: e.target.value }))
                        }
                        placeholder="e.g., Robotics Software Developer or Climate Data Analyst"
                        className="w-full min-h-[44px] px-4 py-2.5 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-base sm:text-sm text-[#151412] dark:text-[#F4EFE6] placeholder:text-[#8B8376] dark:placeholder:text-[#787064] focus:outline-2 focus:outline-[#C53A13]"
                      />
                    </div>
                  </div>
                </SurveyStep>
              )}

              {step === 6 && (
                <SurveyStep
                  stepKey="step-6"
                  stepNumber={6}
                  kicker="Your Work Preferences"
                  headline="What kind of daily work energizes you most?"
                  instruction="Select up to 3 ways of working that sound most satisfying."
                  direction={direction}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {WORK_PREFERENCE_OPTIONS.map((opt) => {
                      const active = draft.workPreferences.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => toggleMulti('workPreferences', opt.id, 3)}
                          aria-pressed={active}
                          className={`text-left p-4 border transition-all flex items-start justify-between gap-3 ${
                            active
                              ? 'border-[#C53A13] dark:border-[#E0532B] bg-[#FFF5F2] dark:bg-[#2E1813] shadow-[2px_2px_0px_#C53A13]'
                              : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#221E1A] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                          }`}
                        >
                          <div>
                            <p className="font-serif text-lg font-bold text-[#151412] dark:text-[#F4EFE6]">
                              {opt.label}
                            </p>
                            <p className="text-xs text-[#5C574E] dark:text-[#A89F91] mt-1 leading-relaxed">
                              {opt.detail}
                            </p>
                          </div>
                          <span
                            className={`w-5 h-5 border flex items-center justify-center shrink-0 mt-0.5 ${
                              active
                                ? 'border-[#C53A13] bg-[#C53A13] text-white'
                                : 'border-[#D6CFC1] dark:border-[#4A433A] bg-white dark:bg-[#181512]'
                            }`}
                          >
                            {active && <Check className="w-3.5 h-3.5" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </SurveyStep>
              )}

              {step === 7 && (
                <SurveyStep
                  stepKey="step-7"
                  stepNumber={7}
                  kicker="Your Learning Availability"
                  headline="How much time can you dedicate each week?"
                  instruction="We will pace your four-week exploration roadmap around your real schedule and preferred study style."
                  direction={direction}
                >
                  <div className="space-y-6">
                    <div className="border border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#221E1A] p-5">
                      <div className="flex items-baseline justify-between gap-4 mb-3">
                        <label
                          htmlFor="weekly-hours-range"
                          className="text-xs font-bold uppercase tracking-[0.12em] text-[#151412] dark:text-[#F4EFE6]"
                        >
                          Weekly Exploration Hours
                        </label>
                        <span className="font-mono text-xl font-bold text-[#C53A13] dark:text-[#EB6842] tabular-nums">
                          {draft.weeklyHours} hrs / week
                        </span>
                      </div>
                      <input
                        id="weekly-hours-range"
                        type="range"
                        min={2}
                        max={20}
                        step={1}
                        value={draft.weeklyHours}
                        onChange={(e) =>
                          setDraft((prev) => ({ ...prev, weeklyHours: Number(e.target.value) }))
                        }
                        className="w-full accent-[#C53A13]"
                      />
                      <div className="flex justify-between text-[11px] font-mono text-[#5C574E] dark:text-[#A89F91] mt-1.5 tabular-nums">
                        <span>2 hrs (Light)</span>
                        <span>6–10 hrs (Steady)</span>
                        <span>20 hrs (Intensive)</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] mb-3">
                        Preferred Learning Style
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {LEARNING_STYLES.map((style) => {
                          const active = draft.learningStyle === style.id;
                          return (
                            <button
                              key={style.id}
                              type="button"
                              onClick={() =>
                                setDraft((prev) => ({ ...prev, learningStyle: style.id }))
                              }
                              aria-pressed={active}
                              className={`p-4 border text-left transition-all ${
                                active
                                  ? 'border-[#C53A13] dark:border-[#E0532B] bg-[#FFF5F2] dark:bg-[#2E1813]'
                                  : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#221E1A] hover:border-[#151412] dark:hover:border-[#DED6C8]'
                              }`}
                            >
                              <p className="font-serif text-base font-bold text-[#151412] dark:text-[#F4EFE6]">
                                {style.label}
                              </p>
                              <p className="text-xs text-[#5C574E] dark:text-[#A89F91] mt-1 leading-relaxed">
                                {style.detail}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </SurveyStep>
              )}
            </AnimatePresence>

            {validationError && (
              <div
                role="alert"
                className="mt-6 border border-[#C53A13] dark:border-[#E0532B] bg-[#FFF5F2] dark:bg-[#2E1813] px-4 py-3 text-xs text-[#8E2508] dark:text-[#FCA58B]"
              >
                {validationError}
              </div>
            )}

            {/* Survey Footer Controls */}
            <div className="mt-7 sm:mt-8 pt-5 sm:pt-6 border-t border-[#D6CFC1] dark:border-[#38322B] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleBack}
                disabled={step === 1 || saving}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#D6CFC1] dark:border-[#38322B] bg-[#FFFDF8] dark:bg-[#221E1A] text-sm font-semibold text-[#151412] dark:text-[#F4EFE6] hover:border-[#151412] dark:hover:border-[#DED6C8] disabled:opacity-40 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              <div className="flex flex-wrap items-center justify-end gap-2.5 sm:gap-3">
                {step === 5 && (
                  <button
                    type="button"
                    onClick={handleSkipDreamCareer}
                    className="min-h-[44px] px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#5C574E] dark:text-[#A89F91] hover:text-[#151412] dark:hover:text-[#F4EFE6] underline underline-offset-4 whitespace-nowrap"
                  >
                    Skip for now
                  </button>
                )}

                {step < 7 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 bg-[#C53A13] text-white text-sm font-bold hover:bg-[#A9300E] transition-colors whitespace-nowrap"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinish}
                    disabled={saving}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 bg-[#151412] dark:bg-[#F4EFE6] text-white dark:text-[#151412] text-sm font-bold hover:bg-[#C53A13] dark:hover:bg-[#E0532B] dark:hover:text-white disabled:opacity-60 transition-colors whitespace-nowrap"
                  >
                    <Sparkles className="w-4 h-4" />
                    {saving ? 'Compiling...' : 'Publish My Career Edition'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </PageTransition>
      </main>
    </div>
  );
}

import { useState, type FormEvent } from 'react';
import { ExternalLink, Globe, MessageSquare, RotateCcw, Send } from 'lucide-react';
import { askCareerAssistant } from '../services/api';
import type { AssistantMessage, CareerRecommendation, CareerSurvey, RoadmapRecord } from '../types/gazette';

interface CareerAssistantPanelProps {
  displayName?: string;
  survey: CareerSurvey | null;
  recommendations: CareerRecommendation[];
  activeRoadmap: RoadmapRecord | null;
  totalRoadmapTasks: number;
}

const SUGGESTED_QUESTIONS = [
  'Which starter project fits my current skills best?',
  'How should I split my weekly hours across Week 1?',
  'Explain why my top career path fits my interests.',
];

export function CareerAssistantPanel({
  displayName,
  survey,
  recommendations,
  activeRoadmap,
  totalRoadmapTasks,
}: CareerAssistantPanelProps) {
  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Welcome to the Editorial Guidance Desk. Ask me about your recommended career paths, starter skills, or how to pace your four-week exploration plan.',
      timestamp: 'Editorial Desk',
    },
  ]);
  const [input, setInput] = useState('');
  const [useWebSearch, setUseWebSearch] = useState(false);
  const [conversationId, setConversationId] = useState<string | undefined>(undefined);
  const [lastFailedQuestion, setLastFailedQuestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function sendQuestion(questionText: string, isRetry = false) {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    let nextMessages = messages;
    if (!isRetry) {
      const userMsg: AssistantMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        text: trimmed,
        timestamp: 'You',
      };
      nextMessages = [...messages, userMsg];
      setMessages(nextMessages);
      setInput('');
    }

    setErrorMsg(null);
    setLastFailedQuestion(null);
    setLoading(true);

    try {
      const result = await askCareerAssistant({
        message: trimmed,
        useWebSearch,
        conversationId,
        history: nextMessages
          .filter((m) => m.id !== 'welcome')
          .map((m) => ({ role: m.role, text: m.text })),
        studentContext: {
          displayName,
          interests: survey?.interests ?? [],
          hobbies: survey?.hobbies ?? [],
          subjects: survey?.subjects ?? [],
          skills: survey?.skills ?? [],
          experienceLevel: survey?.experienceLevel,
          dreamCareer: survey?.dreamCareer,
          workPreferences: survey?.workPreferences ?? [],
          weeklyHours: survey?.weeklyHours,
          learningStyle: survey?.learningStyle,
          recommendedCareers: recommendations.slice(0, 3).map((rec) => ({
            title: rec.career.title,
            reasons: rec.reasons,
          })),
          activeRoadmap: activeRoadmap
            ? {
                careerTitle: activeRoadmap.careerTitle,
                completedCount: activeRoadmap.completedTaskIds.length,
                totalTasks: totalRoadmapTasks,
              }
            : null,
        },
      });

      if (result.conversationId) {
        setConversationId(result.conversationId);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: result.reply,
          timestamp: result.usedWebSearch ? 'Editorial Desk · Live Web Cited' : 'Editorial Desk',
          citations: result.citations,
          usedWebSearch: result.usedWebSearch,
        },
      ]);
    } catch (err) {
      setLastFailedQuestion(trimmed);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to reach the Editorial Guidance Desk right now.'
      );
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void sendQuestion(input);
  }

  return (
    <section
      aria-labelledby="assistant-heading"
      className="broadsheet-card p-4 sm:p-6 lg:p-8 flex flex-col gap-4 sm:gap-5"
    >
      <div className="border-b border-[#D6CFC1] dark:border-[#38322B] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C53A13] dark:text-[#EB6842] mb-1">
            Letters to the Editor
          </p>
          <h2 id="assistant-heading" className="font-serif text-2xl sm:text-3xl font-bold text-[#151412] dark:text-[#F4EFE6]">
            AI Career Guidance Desk
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#5C574E] dark:text-[#A89F91]">
          <button
            type="button"
            onClick={() => setUseWebSearch((w) => !w)}
            aria-pressed={useWebSearch}
            className={`min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 border text-xs font-semibold transition-colors ${
              useWebSearch
                ? 'border-[#C53A13] bg-[#C53A13] text-white'
                : 'border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#1C1916] text-[#151412] dark:text-[#F4EFE6] hover:border-[#151412] dark:hover:border-[#DED6C8]'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            {useWebSearch ? 'Web Search: On' : 'Web Search: Off'}
          </button>
          <div className="flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-[#C53A13] dark:text-[#EB6842] shrink-0" />
            <span>Grounded in your survey &amp; roadmap</span>
          </div>
        </div>
      </div>

      {/* Quick Editorial Prompts */}
      <div className="flex flex-wrap gap-2">
        {SUGGESTED_QUESTIONS.map((q) => (
          <button
            key={q}
            type="button"
            disabled={loading}
            onClick={() => void sendQuestion(q)}
            className="text-left min-h-[40px] px-3 py-2 border border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#1C1916] text-xs font-medium text-[#151412] dark:text-[#F4EFE6] hover:border-[#C53A13] hover:text-[#C53A13] dark:hover:border-[#EB6842] dark:hover:text-[#EB6842] transition-colors disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Conversation Transcript */}
      <div
        className="border border-[#D6CFC1] dark:border-[#38322B] bg-[#FBF8F1] dark:bg-[#181512] p-3 sm:p-4 max-h-96 overflow-y-auto space-y-3 sm:space-y-4"
        aria-live="polite"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`p-3 sm:p-3.5 border ${
              msg.role === 'user'
                ? 'bg-[#FFFDF8] dark:bg-[#2A241E] border-[#151412] dark:border-[#DED6C8] ml-3 sm:ml-10'
                : 'bg-[#F6F1E7] dark:bg-[#221E1A] border-[#D6CFC1] dark:border-[#38322B] mr-3 sm:mr-10'
            }`}
          >
            <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] mb-1">
              {msg.timestamp}
            </p>
            <p className="text-sm text-[#151412] dark:text-[#F4EFE6] leading-relaxed whitespace-pre-line">
              {msg.text}
            </p>
            {msg.citations && msg.citations.length > 0 && (
              <div className="mt-3 pt-2.5 border-t border-[#D6CFC1] dark:border-[#38322B]">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] mb-1.5">
                  Retrieved Citations
                </p>
                <ul className="space-y-1">
                  {msg.citations.map((cite) => (
                    <li key={cite.url}>
                      <a
                        href={cite.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#C53A13] dark:text-[#EB6842] hover:underline break-all"
                      >
                        <span>{cite.title || cite.url}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="p-3 sm:p-3.5 border border-[#D6CFC1] dark:border-[#38322B] bg-[#F6F1E7] dark:bg-[#221E1A] mr-3 sm:mr-10">
            <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#5C574E] dark:text-[#A89F91] mb-1">
              Editorial Desk
            </p>
            <p className="text-sm text-[#5C574E] dark:text-[#A89F91] italic">
              {useWebSearch ? 'Searching verified sources & drafting reply...' : 'Drafting a tailored response...'}
            </p>
          </div>
        )}
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="border border-[#C53A13] dark:border-[#E0532B] bg-[#FFF5F2] dark:bg-[#2E1813] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#8E2508] dark:text-[#FCA58B]"
        >
          <span>{errorMsg}</span>
          {lastFailedQuestion && (
            <button
              type="button"
              onClick={() => void sendQuestion(lastFailedQuestion, true)}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#C53A13] dark:border-[#EB6842] font-bold uppercase tracking-[0.1em] hover:bg-[#C53A13] hover:text-white transition-colors shrink-0 self-start sm:self-center"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retry
            </button>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5 sm:gap-3">
        <label htmlFor="assistant-question" className="sr-only">
          Ask the AI Career Assistant
        </label>
        <input
          id="assistant-question"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about a career path, project, or study plan..."
          maxLength={1500}
          className="flex-1 min-h-[44px] px-4 py-2.5 border border-[#151412] dark:border-[#DED6C8] bg-[#FFFDF8] dark:bg-[#181512] text-base sm:text-sm text-[#151412] dark:text-[#F4EFE6] placeholder:text-[#787268] dark:placeholder:text-[#787064] focus:outline-2 focus:outline-[#C53A13]"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#C53A13] text-white text-sm font-semibold hover:bg-[#A9300E] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
        >
          <Send className="w-4 h-4" />
          Ask Desk
        </button>
      </form>
    </section>
  );
}

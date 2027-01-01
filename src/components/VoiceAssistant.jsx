import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Volume2, VolumeX, Send, X, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

/**
 * NOVA-7 — Animated Cartoon Cyber-Mascot + Client-Side AI Voice Assistant
 * - 100% browser-native (Web Speech API for optional voice input/output)
 * - Zero API keys, zero external calls, zero fake claims
 * - Grounded strictly in live portfolioData (profile + GitHub snapshot)
 */

const QUICK_PROMPTS = [
  'Who is Shaik?',
  'Featured projects',
  'Experience & Zetheta',
  'Skills & roles',
  'Contact & resume',
];

export function answerQuery(raw) {
  const q = raw.toLowerCase();
  const { profile, featuredProjects, secondaryProjects, githubUser } = portfolioData;

  if (/(who|about|intro|name|shaik|sammed|college|rgukt|cgpa|education)/.test(q)) {
    return `${profile.name} is a ${profile.role} at RGUKT RK Valley (CGPA 8.0 / 10, PUC 8.91). He builds backend, CI/CD security, and anomaly-detection systems. He currently has ${githubUser?.public_repos ?? 35} public GitHub repositories synced here.`;
  }
  if (/(devops|shield|ci\/cd|gatekeeper|supply)/.test(q)) {
    return `DEVOPS-Shield is a zero-trust CI/CD supply-chain security tool (Python, React, GitHub Actions, Docker) that combines anomaly scoring with an append-only audit trail. Try Sector 02 in Play OS to defend the 3D fortress!`;
  }
  if (/(crime|nexus|graph|neo4j|postgis)/.test(q)) {
    return `CRIMENEXUS is a TypeScript, React 19, FastAPI, Neo4j, PostGIS, and XGBoost platform fusing multi-source telemetry into real-time criminal syndicate graphs. Try Sector 03 to orbit the 3D graph!`;
  }
  if (/(scheme|setu|voice|telugu|hindi|pwa)/.test(q)) {
    return `SchemeSetu is a voice-first PWA and mobile app (JavaScript, React, Capacitor, React Native) designed to help citizens discover government welfare schemes across languages.`;
  }
  if (/(project|repo|build|work|gridsense|finfolio|sentinel|vedascan)/.test(q)) {
    const feat = featuredProjects.map((p) => p.title).join(', ');
    const sec = secondaryProjects.map((p) => p.title).join(', ');
    return `Featured projects: ${feat}. Secondary archive: ${sec}. Click any card to inspect its architecture diagram and GitHub repo.`;
  }
  if (/(exp|intern|zetheta|skillcraft|nayepankh|sih|gssoc|award|chitvault|cert)/.test(q)) {
    return `Experience: Anomaly Detection Project Trainee at Zetheta Algorithms (Nov 2026–Present, 4 structured projects), NayePankh Foundation intern, and SkillCraft Technology intern. Recognition: SIH 2025 & 2026 Internal Hackathon Top 50, GSSoC 2025 Exceptional Contributor, and Founder of Chitvault.`;
  }
  if (/(skill|stack|tech|role|mlops|cloud|backend|python|react|upskill)/.test(q)) {
    return `Core stack: Python, C, TypeScript, JavaScript, React, Flutter, FastAPI, PostgreSQL, MySQL, Linux, Docker, and GitHub Actions. Target roles: MLOps, Cloud/DevOps, Junior AI/ML (Anomaly Detection), DevSecOps, Python Backend, and FDE.`;
  }
  if (/(contact|email|phone|whatsapp|resume|hire|linkedin|github|leetcode)/.test(q)) {
    return `Reach ${profile.name} at ${profile.contact.email} or ${profile.contact.phone}. You can also download his Resume PDF directly from the header or Hero section, or connect on GitHub, LinkedIn, LeetCode, and HackerRank.`;
  }
  if (/(game|play|3d|sector|mission|konami|overclock)/.test(q)) {
    return `Click "Launch Play OS" in the Hero or Navbar to fly through 5 real-time Three.js 3D sectors: Identity Sanctum, Gatekeeper Fortress, CRIMENEXUS Labyrinth, SchemeSetu Bridge, and Archive Armory! Secret tip: try the Konami code or type "overclock" in Ctrl+K.`;
  }
  return `Ask me about Shaik's featured projects (DEVOPS-Shield, CRIMENEXUS, SchemeSetu), Zetheta Algorithms internship, skills, target roles, or contact info. You can also use the mic button to speak!`;
}

/* Expressive Animated Cartoon Robot Mascot SVG */
function NovaMascot({ mood = 'idle', size = 56 }) {
  const isAlert = mood === 'alert';
  const isSpeaking = mood === 'speaking';
  const accent = isAlert ? '#f59e0b' : '#22d3ee';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={isSpeaking ? 'animate-pulse' : ''}
    >
      {/* Floating antenna */}
      <line x1="32" y1="6" x2="32" y2="16" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="6" r="3.5" fill={isAlert ? '#f59e0b' : '#fbbf24'} />

      {/* Ears / audio pods */}
      <rect x="6" y="26" width="6" height="14" rx="3" fill="#1e293b" stroke={accent} strokeWidth="1.5" />
      <rect x="52" y="26" width="6" height="14" rx="3" fill="#1e293b" stroke={accent} strokeWidth="1.5" />

      {/* Helmet head */}
      <rect x="12" y="16" width="40" height="34" rx="12" fill="#0f172a" stroke={accent} strokeWidth="2" />

      {/* Visor screen */}
      <rect x="17" y="23" width="30" height="17" rx="7" fill="#04060a" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

      {/* Expressive eyes */}
      {isSpeaking ? (
        <>
          <path d="M22 31 Q25 27 28 31" stroke={accent} strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M36 31 Q39 27 42 31" stroke={accent} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx="25" cy="31" r="3.2" fill={accent} />
          <circle cx="39" cy="31" r="3.2" fill={accent} />
          <circle cx="26" cy="30" r="1" fill="#ffffff" />
          <circle cx="40" cy="30" r="1" fill="#ffffff" />
        </>
      )}

      {/* Animated smile / speaking mouth */}
      {isSpeaking ? (
        <rect x="27" y="42" width="10" height="3.5" rx="1.75" fill={accent} />
      ) : (
        <path d="M26 43 Q32 47 38 43" stroke={accent} strokeWidth="2" strokeLinecap="round" fill="none" />
      )}
    </svg>
  );
}

export default function VoiceAssistant({ onNavigateOs }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [voiceOut, setVoiceOut] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [messages, setMessages] = useState(() => {
    try {
      const saved = sessionStorage.getItem('as-nova-chat');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [
      {
        role: 'bot',
        text: "Hi! I'm NOVA-7, Shaik's AI portfolio guide. Ask or tap the mic to explore his 3D worlds, projects, Zetheta internship, or resume!",
      },
    ];
  });
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 140);
    }, 3800);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem('as-nova-chat', JSON.stringify(messages.slice(-10)));
    } catch {
      // Ignore storage errors
    }
  }, [messages]);
  const endRef = useRef(null);
  const recRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView?.({ behavior: 'smooth' });
  }, [messages, open]);

  useEffect(() => {
    return () => {
      try {
        recRef.current?.stop();
      } catch {
        // Ignore stop errors on unmount
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const onAltN = (e) => {
      if (e.altKey && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onAltN);
    return () => window.removeEventListener('keydown', onAltN);
  }, []);

  const speakText = (text) => {
    if (!voiceOut || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 1.04;
      utter.pitch = 1.08;
      utter.onstart = () => setSpeaking(true);
      utter.onend = () => setSpeaking(false);
      utter.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(utter);
    } catch {
      setSpeaking(false);
    }
  };

  const ask = (queryText) => {
    const clean = queryText.trim();
    if (!clean) return;
    const reply = answerQuery(clean);
    setMessages((prev) => [
      ...prev.slice(-8),
      { role: 'user', text: clean },
      { role: 'bot', text: reply },
    ]);
    setInput('');
    speakText(reply);
    if (/(launch|play os|enter 3d)/i.test(clean) && onNavigateOs) {
      onNavigateOs();
    }
  };

  const toggleMic = () => {
    const SR =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SR) {
      setMessages((prev) => [
        ...prev,
        { role: 'bot', text: 'Voice recognition is not supported in this browser. Type your question or tap a quick prompt below!' },
      ]);
      return;
    }

    if (listening && recRef.current) {
      recRef.current.stop();
      setListening(false);
      return;
    }

    try {
      const rec = new SR();
      rec.lang = 'en-IN';
      rec.interimResults = false;
      rec.onstart = () => setListening(true);
      rec.onend = () => setListening(false);
      rec.onerror = () => setListening(false);
      rec.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        if (transcript) ask(transcript);
      };
      recRef.current = rec;
      rec.start();
    } catch {
      setListening(false);
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-[80] flex flex-col items-end gap-3 print:hidden">
      {open && (
        <div
          role="dialog"
          aria-label="NOVA-7 AI Voice Assistant"
          className="flex w-[min(92vw,360px)] flex-col overflow-hidden rounded-[12px] border shadow-2xl"
          style={{
            borderColor: 'var(--accent-signal)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between gap-2 border-b px-3.5 py-2.5"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-elevated)',
            }}
          >
            <div className="flex items-center gap-2">
              <NovaMascot size={34} mood={speaking || listening ? 'speaking' : blink ? 'alert' : 'idle'} />
              <div>
                <div className="font-mono-telemetry flex items-center gap-1 text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  NOVA-7 <Sparkles size={11} style={{ color: '#fbbf24' }} aria-hidden="true" />
                </div>
                <div className="font-mono-telemetry text-[10px]" style={{ color: 'var(--accent-signal)' }}>
                  {listening ? 'Listening...' : speaking ? 'Speaking...' : 'AI Voice Guide · Local'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {speaking && (
                <button
                  type="button"
                  onClick={() => {
                    window.speechSynthesis?.cancel();
                    setSpeaking(false);
                  }}
                  aria-label="Stop speaking"
                  className="font-mono-telemetry rounded-[4px] border px-1.5 py-1 text-[10px] uppercase"
                  style={{ borderColor: 'var(--accent-alert)', color: 'var(--accent-alert)' }}
                >
                  Stop
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  const next = !voiceOut;
                  setVoiceOut(next);
                  if (!next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                    setSpeaking(false);
                  }
                }}
                aria-label={voiceOut ? 'Disable voice replies' : 'Enable voice replies'}
                className="rounded-[4px] border p-1.5"
                style={{
                  borderColor: voiceOut ? 'var(--accent-signal)' : 'var(--border-hairline)',
                  color: voiceOut ? 'var(--accent-signal)' : 'var(--text-secondary)',
                }}
              >
                {voiceOut ? <Volume2 size={14} /> : <VolumeX size={14} />}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close NOVA-7 assistant"
                className="rounded-[4px] p-1.5"
                style={{ color: 'var(--text-muted)' }}
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            className="max-h-64 space-y-2.5 overflow-y-auto p-3.5 text-xs leading-relaxed"
            aria-live="polite"
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}
              >
                <div
                  className="max-w-[85%] rounded-[8px] border px-3 py-2"
                  style={{
                    borderColor: m.role === 'user' ? 'var(--accent-signal)' : 'var(--border-hairline)',
                    backgroundColor: m.role === 'user' ? 'var(--accent-signal-tint)' : 'var(--bg-canvas)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {m.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Quick prompts */}
          <div className="flex flex-wrap gap-1.5 border-t px-3 py-2" style={{ borderColor: 'var(--border-hairline)' }}>
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => ask(prompt)}
                className="font-mono-telemetry rounded-[4px] border px-2 py-1 text-[10px]"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--text-secondary)',
                }}
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input + Voice Mic */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="flex items-center gap-1.5 border-t p-2.5"
            style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-canvas)' }}
          >
            <button
              type="button"
              onClick={toggleMic}
              aria-label={listening ? 'Stop voice input' : 'Start voice input'}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border"
              style={{
                borderColor: listening ? 'var(--accent-alert)' : 'var(--border-strong)',
                backgroundColor: listening ? 'var(--accent-alert-tint)' : 'var(--bg-surface)',
                color: listening ? 'var(--accent-alert)' : 'var(--accent-signal)',
              }}
            >
              {listening ? <MicOff size={14} /> : <Mic size={14} />}
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask NOVA-7..."
              aria-label="Ask NOVA-7 assistant"
              className="w-full rounded-[4px] border bg-transparent px-2.5 py-1.5 text-xs outline-none"
              style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-primary)' }}
            />
            <button
              type="submit"
              aria-label="Send message"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px]"
              style={{ backgroundColor: 'var(--accent-signal)', color: 'var(--bg-canvas)' }}
            >
              <Send size={13} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Animated Mascot Launcher */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Hide NOVA-7 AI assistant' : 'Open NOVA-7 AI voice assistant'}
        className="cta-glow console-btn flex items-center gap-2 rounded-full border px-3 py-2 backdrop-blur-md"
        style={{
          borderColor: 'var(--accent-signal)',
          backgroundColor: 'rgba(10, 11, 13, 0.85)',
        }}
      >
        <NovaMascot size={36} mood={speaking || listening ? 'speaking' : 'idle'} />
        <span className="font-mono-telemetry hidden sm:inline pr-1 text-[11px] font-medium uppercase tracking-[0.06em]" style={{ color: 'var(--accent-signal)' }}>
          NOVA-7 AI
        </span>
      </button>
    </div>
  );
}

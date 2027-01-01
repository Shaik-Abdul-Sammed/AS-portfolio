import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertTriangle, RotateCcw } from 'lucide-react';
import { repoUrl } from '../../data/portfolioData';
import { playBlip } from '../../utils/synthAudio';

/**
 * Mission 04: SchemeSetu // Multilingual Eligibility Router
 * Fast interactive decision-tree simulation tied to the SchemeSetu repo.
 * Shows how voice/language input maps cleanly to deterministic scheme routes.
 */

const CASES = [
  {
    id: 'farmer-te',
    language: 'Telugu',
    transcript: '"Naaku 2 acres polam undi, crop insurance / input sahayam kavali."',
    englishGloss: 'Smallholder farmer (2 acres) seeking seasonal crop-input support.',
    options: [
      { id: 'agri-support', label: 'PM-KISAN / State Farmer Input Support' },
      { id: 'student-grant', label: 'Post-Matric Scholarship Portal' },
      { id: 'msme-loan', label: 'MUDRA Micro-Enterprise Loan' },
    ],
    correctId: 'agri-support',
    explanation: 'Intent "crop input + 2 acres" routes directly to smallholder agricultural support and regional Rythu/PM-KISAN workflows.',
  },
  {
    id: 'student-en',
    language: 'English',
    transcript: '"First-year engineering student from a low-income family asking about tuition reimbursement."',
    englishGloss: 'Undergraduate student seeking tuition aid / scholarship eligibility.',
    options: [
      { id: 'housing-aid', label: 'Rural Housing Assistance Scheme' },
      { id: 'student-grant', label: 'National / State Post-Matric Scholarship' },
      { id: 'health-card', label: 'Universal Health Coverage Card' },
    ],
    correctId: 'student-grant',
    explanation: 'Role "student" + need "tuition reimbursement" matches verified Post-Matric Scholarship document checklists.',
  },
  {
    id: 'vendor-hi',
    language: 'Hindi',
    transcript: '"Main sadak kinare dukaan chalata hoon, chhota working-capital loan chahiye."',
    englishGloss: 'Street vendor looking for a small working-capital micro-loan.',
    options: [
      { id: 'msme-loan', label: 'PM SVANidhi / MUDRA Micro-Loan' },
      { id: 'agri-support', label: 'Crop Insurance Portal' },
      { id: 'pension', label: 'Senior Citizen Pension' },
    ],
    correctId: 'msme-loan',
    explanation: 'Entity "street vendor" + intent "working capital" routes to collateral-free PM SVANidhi / MUDRA micro-credit.',
  },
];

export default function SchemeSetuMission({ onComplete, audioEnabled = false }) {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [done, setDone] = useState(false);

  const current = CASES[step];

  const choose = (optionId) => {
    if (feedback || done) return;
    const isCorrect = optionId === current.correctId;
    const nextScore = isCorrect ? score + 100 : score;
    const nextCorrect = isCorrect ? correctCount + 1 : correctCount;

    playBlip(isCorrect ? 'success' : 'alert', audioEnabled);
    setScore(nextScore);
    setCorrectCount(nextCorrect);
    setFeedback({
      correct: isCorrect,
      detail: current.explanation,
      finalScore: nextScore,
    });
  };

  const next = () => {
    if (step + 1 >= CASES.length) {
      setDone(true);
      setFeedback(null);
      if (onComplete) {
        onComplete(score);
      }
      return;
    }
    setStep((s) => s + 1);
    setFeedback(null);
  };

  const reset = () => {
    setStep(0);
    setScore(0);
    setCorrectCount(0);
    setFeedback(null);
    setDone(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono-telemetry mb-1 text-[11px] uppercase tracking-[0.08em]" style={{ color: 'var(--accent-signal)' }}>
            Mission 04 // Multilingual Router
          </p>
          <h3 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
            SchemeSetu — Voice Intent to Scheme Routing
          </h3>
          <p className="mt-1 max-w-[60ch] text-sm" style={{ color: 'var(--text-secondary)' }}>
            Route three citizen queries across Telugu, English, and Hindi to the right welfare program workflow.
          </p>
        </div>

        <a
          href={repoUrl('SchemeSetu')}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono-telemetry inline-flex items-center gap-1 text-xs underline-offset-4 hover:underline"
          style={{ color: 'var(--accent-signal)' }}
        >
          SchemeSetu repo
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>

      {done ? (
        <div
          className="rounded-[8px] border p-6 text-center"
          style={{
            borderColor: 'var(--accent-signal)',
            backgroundColor: 'var(--accent-signal-tint)',
          }}
        >
          <p className="font-mono-telemetry mb-1 text-xs uppercase tracking-[0.08em]" style={{ color: 'var(--accent-signal)' }}>
            Routing Shift Complete
          </p>
          <h4 className="mb-2 text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
            {correctCount} / {CASES.length} Matched · {score} pts
          </h4>
          <p className="mb-5 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Deterministic routing reduces linguistic friction for citizens before any form is filed.
          </p>
          <button
            type="button"
            onClick={reset}
            className="font-mono-telemetry inline-flex items-center gap-1.5 rounded-[4px] border px-4 py-2 text-xs uppercase"
            style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
          >
            <RotateCcw size={13} aria-hidden="true" />
            Run Again
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-[8px] border p-5" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-canvas)' }}>
            <div className="font-mono-telemetry mb-2 flex items-center justify-between text-[11px]" style={{ color: 'var(--text-muted)' }}>
              <span>QUERY {step + 1} / {CASES.length}</span>
              <span style={{ color: 'var(--accent-signal)' }}>LANG: {current.language}</span>
            </div>
            <p className="mb-2 text-base font-medium" style={{ color: 'var(--text-primary)' }}>
              {current.transcript}
            </p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Gloss: {current.englishGloss}
            </p>
          </div>

          <div className="grid gap-2.5">
            {current.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => choose(opt.id)}
                disabled={Boolean(feedback)}
                className="rounded-[6px] border px-4 py-3 text-left text-sm transition-colors disabled:opacity-75"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {feedback && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-[6px] border p-4"
              style={{
                borderColor: feedback.correct ? 'var(--accent-signal)' : 'var(--accent-alert)',
                backgroundColor: feedback.correct ? 'var(--accent-signal-tint)' : 'var(--accent-alert-tint)',
              }}
            >
              <div className="font-mono-telemetry mb-1 flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.06em]" style={{ color: feedback.correct ? 'var(--accent-signal)' : 'var(--accent-alert)' }}>
                {feedback.correct ? <CheckCircle2 size={15} aria-hidden="true" /> : <AlertTriangle size={15} aria-hidden="true" />}
                {feedback.correct ? 'Correct Route (+100 pts)' : 'Mismatch'}
              </div>
              <p className="mb-3 text-sm" style={{ color: 'var(--text-primary)' }}>{feedback.detail}</p>
              <button
                type="button"
                onClick={next}
                className="font-mono-telemetry rounded-[4px] px-3.5 py-2 text-xs font-medium uppercase"
                style={{ backgroundColor: 'var(--text-primary)', color: 'var(--bg-canvas)' }}
              >
                {step + 1 >= CASES.length ? 'Finish Mission' : 'Next Query'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

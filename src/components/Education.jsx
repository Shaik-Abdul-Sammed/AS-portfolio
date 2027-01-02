import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];
const COURSEWORK = ['DSA', 'OS', 'DBMS', 'Computer Networks', 'AI / ML', 'Security'];

function GpaRing({ cgpa = '8.1' }) {
  const num = Number(cgpa) || 0;
  const r = 18;
  const c = 2 * Math.PI * r;
  const pct = Math.min(1, Math.max(0, num / 10));
  return (
    <div className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center" aria-label={`CGPA ${cgpa} out of 10`}>
      <svg width="48" height="48" viewBox="0 0 48 48" className="-rotate-90">
        <circle cx="24" cy="24" r={r} fill="none" stroke="var(--border-hairline)" strokeWidth="3" />
        <motion.circle
          cx="24"
          cy="24"
          r={r}
          fill="none"
          stroke="var(--accent-signal)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: c * (1 - pct) }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE }}
        />
      </svg>
      <span className="font-mono-telemetry absolute text-[11px] font-semibold" style={{ color: 'var(--accent-signal)' }}>
        {cgpa}
      </span>
    </div>
  );
}

export default function Education() {
  const { profile } = portfolioData;

  return (
    <section id="education" className="section-rule py-16 sm:py-24">
      <div className="container-console">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="mb-10"
        >
          <p
            className="font-mono-telemetry mb-2 text-[11px] uppercase tracking-[0.08em]"
            style={{ color: 'var(--accent-signal)' }}
          >
            04 / Education
          </p>
          <h2
            className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-tight tracking-[-0.025em]"
            style={{ color: 'var(--text-primary)' }}
          >
            Academic Background
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {profile.education.map((edu, idx) => (
            <motion.article
              key={edu.degree}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1, ease: EASE }}
              className="console-card rounded-[8px] border p-6"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border"
                    style={{
                      borderColor: 'var(--accent-signal)',
                      backgroundColor: 'var(--accent-signal-tint)',
                      color: 'var(--accent-signal)',
                    }}
                  >
                    <GraduationCap size={18} aria-hidden="true" />
                  </div>
                  <span
                    className="font-mono-telemetry rounded-[4px] border px-2 py-0.5 text-[11px]"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {edu.detail}
                  </span>
                </div>
                {edu.cgpa && <GpaRing cgpa={edu.cgpa} />}
              </div>

              <h3 className="text-lg font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
                {edu.degree}
              </h3>
              <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                {edu.institution}
              </p>
              <p className="font-mono-telemetry mt-2 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                {edu.duration}
              </p>
              {edu.highlights && (
                <p
                  className="mt-4 border-t pt-3 text-xs leading-relaxed"
                  style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
                >
                  {edu.highlights}
                </p>
              )}
              {idx === 0 && (
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {COURSEWORK.map((c) => (
                    <li
                      key={c}
                      className="font-mono-telemetry rounded-[3px] border px-2 py-0.5 text-[10px]"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

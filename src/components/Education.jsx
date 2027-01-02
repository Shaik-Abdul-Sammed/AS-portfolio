import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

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
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1, ease: EASE }}
              className="console-card rounded-[8px] border p-6"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <div className="mb-4 flex items-start justify-between gap-3">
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
                  className="font-mono-telemetry rounded-[4px] border px-2.5 py-1 text-[11px] font-medium"
                  style={{
                    borderColor: 'var(--accent-signal)',
                    color: 'var(--accent-signal)',
                    backgroundColor: 'var(--accent-signal-tint)',
                  }}
                >
                  {edu.detail}
                </span>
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
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

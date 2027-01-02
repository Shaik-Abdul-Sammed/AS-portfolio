import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  const { profile } = portfolioData;

  return (
    <section id="experience" className="section-rule py-16 sm:py-24">
      <div className="container-console">
        <div className="mb-10">
          <p
            className="font-mono-telemetry mb-2 text-[11px] uppercase tracking-[0.08em]"
            style={{ color: 'var(--accent-signal)' }}
          >
            03 / Experience &amp; Skills
          </p>
          <h2
            className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-tight tracking-[-0.025em]"
            style={{ color: 'var(--text-primary)' }}
          >
            Experience, Education &amp; Stack
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-10">
            {/* Internships */}
            <div>
              <h3
                className="font-mono-telemetry mb-4 text-xs uppercase tracking-[0.08em]"
                style={{ color: 'var(--text-muted)' }}
              >
                Internships &amp; Training
              </h3>
              <div className="divide-y rounded-[8px] border" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-surface)' }}>
                {profile.experience.map((item) => (
                  <div key={item.company} className="p-5" style={{ borderColor: 'var(--border-hairline)' }}>
                    <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {item.role} · {item.company}
                      </h4>
                      <span className="font-mono-telemetry text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {item.duration}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {item.detail}
                    </p>
                    {item.company.includes('Zetheta') && (
                      <div className="mt-3 grid grid-cols-2 gap-2 font-mono-telemetry text-[10px] sm:grid-cols-4">
                        {['Project 01', 'Project 02', 'Project 03', 'Project 04'].map((mod) => (
                          <div
                            key={mod}
                            className="rounded-[4px] border px-2 py-1 text-center"
                            style={{
                              borderColor: 'var(--accent-signal)',
                              backgroundColor: 'var(--accent-signal-tint)',
                              color: 'var(--accent-signal)',
                            }}
                          >
                            {mod} · ~15d
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h3
                className="font-mono-telemetry mb-4 text-xs uppercase tracking-[0.08em]"
                style={{ color: 'var(--text-muted)' }}
              >
                Recognition
              </h3>
              <div className="divide-y rounded-[8px] border" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-surface)' }}>
                {profile.achievements.map((item) => (
                  <div key={item.title} className="p-5" style={{ borderColor: 'var(--border-hairline)' }}>
                    <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {item.title}
                      </h4>
                      <span className="font-mono-telemetry text-[11px]" style={{ color: 'var(--accent-signal)' }}>
                        {item.org}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h3
                className="font-mono-telemetry mb-4 text-xs uppercase tracking-[0.08em]"
                style={{ color: 'var(--text-muted)' }}
              >
                Education
              </h3>
              <div className="divide-y rounded-[8px] border" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-surface)' }}>
                {profile.education.map((edu) => (
                  <div key={edu.institution} className="p-5" style={{ borderColor: 'var(--border-hairline)' }}>
                    <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {edu.degree}
                      </h4>
                      <span className="font-mono-telemetry text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {edu.duration}
                      </span>
                    </div>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {edu.institution}
                    </p>
                    <p className="mt-1 text-xs font-mono-telemetry" style={{ color: 'var(--text-muted)' }}>
                      {edu.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Skills ledger — no arbitrary percentage bars */}
          <div>
            <h3
              className="font-mono-telemetry mb-4 text-xs uppercase tracking-[0.08em]"
              style={{ color: 'var(--text-muted)' }}
            >
              Technical Stack
            </h3>
            <div
              className="divide-y rounded-[8px] border"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              {profile.skillGroups.map((group) => (
                <div key={group.category} className="p-5" style={{ borderColor: 'var(--border-hairline)' }}>
                  <h4
                    className="font-mono-telemetry mb-3 text-[11px] uppercase tracking-[0.08em]"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {group.category}
                  </h4>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="font-mono-telemetry rounded-[4px] border px-2.5 py-1 text-[11px]"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications */}
        {profile.certifications?.length > 0 && (
          <div className="mt-8">
            <h3
              className="font-mono-telemetry mb-4 text-xs uppercase tracking-[0.08em]"
              style={{ color: 'var(--text-muted)' }}
            >
              Certifications
            </h3>
            <ul
              className="divide-y rounded-[8px] border"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              {profile.certifications.map((cert) => (
                <li
                  key={cert.name}
                  className="flex items-center justify-between gap-3 px-5 py-3.5 text-sm"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <span style={{ color: 'var(--text-primary)' }}>{cert.name}</span>
                  <span className="font-mono-telemetry text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Currently Upskilling / Next */}
        {profile.upskilling?.length > 0 && (
          <div className="mt-8 rounded-[8px] border p-5" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-surface)' }}>
            <h3 className="font-mono-telemetry mb-2 text-[11px] uppercase tracking-[0.08em]" style={{ color: 'var(--text-muted)' }}>
              Currently Upskilling / Next
            </h3>
            <p className="mb-3 text-xs" style={{ color: 'var(--text-secondary)' }}>
              Listed separately from verified repo proof — actively building fluency next:
            </p>
            <ul className="flex flex-wrap gap-1.5">
              {profile.upskilling.map((item) => (
                <li
                  key={item}
                  className="font-mono-telemetry rounded-[4px] border border-dashed px-2.5 py-1 text-[11px]"
                  style={{ borderColor: 'var(--border-strong)', color: 'var(--text-muted)' }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

          </div>
        </div>
      </div>

      {/* Target Roles / Capability Matrix */}
      {profile.targetRoles?.length > 0 && (
        <div className="container-console mt-12">
          <h3 className="font-mono-telemetry mb-4 text-xs uppercase tracking-[0.08em]" style={{ color: 'var(--text-muted)' }}>
            Target Roles &amp; Capability Matrix
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {profile.targetRoles.map((item) => (
              <div
                key={item.role}
                className="console-card rounded-[6px] border p-4"
                style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-surface)' }}
              >
                <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {item.role}
                </div>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {item.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

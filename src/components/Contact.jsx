import { useState } from 'react';
import { Copy, Check, Mail, Phone, MessageSquare, ArrowUpRight, FileText, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { profile, resumeUrl } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [subjectTag, setSubjectTag] = useState('Internship');
  const [status, setStatus] = useState({ type: '', text: '' });
  const subjects = ['Internship', 'Full-Time', 'Collaboration', 'Other'];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const downloadVCard = () => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${profile.name}`,
      `TITLE:${profile.role}`,
      `EMAIL:${profile.contact.email}`,
      `TEL:${profile.contact.phone}`,
      'URL:https://shaik-abdul-sammed.github.io/AS-portfolio/',
      'END:VCARD',
    ].join('\n');
    const blob = new Blob([vcard], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Shaik-Abdul-Sammed.vcf';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    if (!form.name.trim()) {
      setStatus({ type: 'error', text: 'Please enter your name.' });
      return;
    }
    if (!emailOk) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (form.message.trim().length < 10) {
      setStatus({ type: 'error', text: 'Please write a short message (10+ characters).' });
      return;
    }
    const subject = encodeURIComponent(`[${subjectTag}] Portfolio Inquiry — ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `${profile.contact.emailHref}?subject=${subject}&body=${body}`;
    setStatus({ type: 'success', text: 'Opening your email client with this message prefilled.' });
    setForm({ name: '', email: '', message: '' });
  };

  const channels = [
    {
      label: 'Email',
      value: profile.contact.email,
      href: profile.contact.emailHref,
      icon: Mail,
    },
    {
      label: 'Phone',
      value: profile.contact.phone,
      href: profile.contact.phoneHref,
      icon: Phone,
    },
    {
      label: 'WhatsApp',
      value: 'Chat on WhatsApp',
      href: profile.contact.whatsappHref,
      icon: MessageSquare,
      external: true,
    },
  ];

  const profiles = [
    { label: 'GitHub', href: profile.social.github },
    { label: 'LinkedIn', href: profile.social.linkedin },
    { label: 'LeetCode', href: profile.social.leetcode },
    { label: 'HackerRank', href: profile.social.hackerrank },
  ];

  return (
    <section id="contact" className="section-rule py-16 sm:py-24">
      <div className="container-console">
        <div className="mb-10 max-w-2xl">
          <p
            className="font-mono-telemetry mb-2 text-[11px] uppercase tracking-[0.08em]"
            style={{ color: 'var(--accent-signal)' }}
          >
            04 / Contact
          </p>
          <h2
            className="mb-3 text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-tight tracking-[-0.025em]"
            style={{ color: 'var(--text-primary)' }}
          >
            Get In Touch
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Open to SDE, backend, ML, and security engineering internships or open-source collaboration. I reply fastest via email.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <div
              className="divide-y rounded-[8px] border"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              {channels.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 p-4 sm:p-5"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon size={16} style={{ color: 'var(--accent-signal)' }} aria-hidden="true" />
                      <div className="min-w-0">
                        <div className="font-mono-telemetry text-[10px] uppercase tracking-[0.08em]" style={{ color: 'var(--text-muted)' }}>
                          {item.label}
                        </div>
                        <a
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noopener noreferrer' : undefined}
                          className="block truncate text-sm font-medium hover:underline"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>

                    {item.label === 'Email' && (
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="font-mono-telemetry inline-flex shrink-0 items-center gap-1 rounded-[4px] border px-2.5 py-1 text-[11px]"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          backgroundColor: 'var(--bg-elevated)',
                          color: copied ? 'var(--accent-signal)' : 'var(--text-secondary)',
                        }}
                        aria-label="Copy email address"
                      >
                        {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                        {copied ? 'Copied' : 'Copy'}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2">
              {profiles.map((p) => (
                <a
                  key={p.label}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-telemetry inline-flex items-center gap-1 rounded-[4px] border px-3 py-2 text-xs transition-colors hover:opacity-90"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {p.label}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}

              {resumeUrl && (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-telemetry inline-flex items-center gap-1.5 rounded-[4px] border px-3 py-2 text-xs"
                  style={{
                    borderColor: 'var(--accent-signal)',
                    backgroundColor: 'var(--accent-signal-tint)',
                    color: 'var(--accent-signal)',
                  }}
                >
                  <FileText size={13} aria-hidden="true" />
                  Resume (PDF)
                </a>
              )}
              <button
                type="button"
                onClick={downloadVCard}
                className="font-mono-telemetry inline-flex items-center gap-1.5 rounded-[4px] border px-3 py-2 text-xs"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              >
                <Download size={13} aria-hidden="true" />
                Save Contact (.vcf)
              </button>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-[8px] border p-5 sm:p-6"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
            }}
            noValidate
          >
            <div>
              <span
                className="font-mono-telemetry mb-1.5 block text-[11px] uppercase tracking-[0.08em]"
                style={{ color: 'var(--text-muted)' }}
              >
                Topic
              </span>
              <div className="flex flex-wrap gap-1.5">
                {subjects.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSubjectTag(tag)}
                    aria-pressed={subjectTag === tag}
                    className="font-mono-telemetry rounded-[4px] border px-2.5 py-1 text-[11px]"
                    style={{
                      borderColor: subjectTag === tag ? 'var(--accent-signal)' : 'var(--border-hairline)',
                      backgroundColor: subjectTag === tag ? 'var(--accent-signal-tint)' : 'var(--bg-canvas)',
                      color: subjectTag === tag ? 'var(--accent-signal)' : 'var(--text-secondary)',
                    }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label
                htmlFor="contact-name"
                className="font-mono-telemetry mb-1.5 block text-[11px] uppercase tracking-[0.08em]"
                style={{ color: 'var(--text-muted)' }}
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-[4px] border px-3 py-2 text-sm"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--text-primary)',
                }}
                placeholder="Your name"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="font-mono-telemetry mb-1.5 block text-[11px] uppercase tracking-[0.08em]"
                style={{ color: 'var(--text-muted)' }}
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-[4px] border px-3 py-2 text-sm"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--text-primary)',
                }}
                placeholder="you@company.com"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="contact-message"
                  className="font-mono-telemetry block text-[11px] uppercase tracking-[0.08em]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Message
                </label>
                <span className="font-mono-telemetry text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  {form.message.length} chars
                </span>
              </div>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full resize-y rounded-[4px] border px-3 py-2 text-sm"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--text-primary)',
                }}
                placeholder="Role, team, or project details..."
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-[4px] px-4 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent-signal)',
                color: 'var(--bg-canvas)',
              }}
            >
              Compose Email
            </button>

            {status.text && (
              <p
                role="status"
                aria-live="polite"
                className="font-mono-telemetry text-[11px]"
                style={{
                  color: status.type === 'error' ? 'var(--accent-alert)' : 'var(--accent-signal)',
                }}
              >
                {status.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

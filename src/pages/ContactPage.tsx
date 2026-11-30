import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  Radio,
  Send,
} from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { usePortfolio } from '../context/PortfolioContext';
import { downloadPortfolioResume } from '../utils/resumeGenerator';

export const ContactPage: React.FC = () => {
  const { data } = usePortfolio();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('Engineering Opportunity');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{ ok: boolean; text: string } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Please enter your name (minimum 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (subject.trim().length < 3) next.subject = 'Please add a concise subject line.';
    if (message.trim().length < 15) next.message = 'Message must be at least 15 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitResult(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          category,
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setSubmitResult({
          ok: true,
          text: json.message || 'Transmission received! Thank you for reaching out.',
        });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } else {
        setSubmitResult({
          ok: false,
          text: json.message || 'Validation failed. Please double-check your inputs.',
        });
      }
    } catch {
      // Fallback for static offline deployment: store locally & offer direct mailto launch
      const localQueue = JSON.parse(localStorage.getItem('nebula_contact_outbox') || '[]');
      localQueue.unshift({ name, email, category, subject, message, date: new Date().toISOString() });
      localStorage.setItem('nebula_contact_outbox', JSON.stringify(localQueue));
      setSubmitResult({
        ok: true,
        text: `Message saved locally in static mode. Click your email client link (${data.socials.email}) to dispatch directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.socials.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  return (
    <PageShell
      title="Contact — Subspace Uplink"
      description={`Connect with ${data.profile.name} for AI engineering, cybersecurity research, software collaborations, or resume requests.`}
    >
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-lavender">
          ORB-06 // PULSAR SUBSPACE UPLINK
        </span>
        <h1 className="mt-2 font-display text-4xl font-bold text-stardust sm:text-5xl">
          Initiate Direct Transmission
        </h1>
        <p className="mt-3 max-w-2xl text-base text-muted">
          Available for research collaborations, AI &amp; cybersecurity engineering roles, speaking invitations, and
          high-impact software architecture.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left: Validated Cosmic Contact Form */}
        <form onSubmit={handleSubmit} noValidate className="holo-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-lavender">
            <Radio className="h-4 w-4 animate-pulse" />
            <span>Encrypted Channel Ready</span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-muted">
                Your Name *
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Dr. Elena Rostova"
                className="mt-1.5 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3.5 py-2.5 text-sm text-stardust focus:border-lavender focus:outline-none"
              />
              {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-muted">
                Email Address *
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="elena@research-lab.org"
                className="mt-1.5 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3.5 py-2.5 text-sm text-stardust focus:border-lavender focus:outline-none"
              />
              {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-category" className="block text-xs font-medium text-muted">
                Transmission Category
              </label>
              <select
                id="contact-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3.5 py-2.5 text-sm text-stardust focus:border-lavender focus:outline-none"
              >
                <option value="Engineering Opportunity">Engineering Opportunity</option>
                <option value="AI / Security Research">AI / Security Research</option>
                <option value="Project Collaboration">Project Collaboration</option>
                <option value="Speaking / Workshop">Speaking / Workshop</option>
                <option value="General Inquiry">General Inquiry</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-medium text-muted">
                Subject *
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Agentic AI Systems Role"
                className="mt-1.5 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3.5 py-2.5 text-sm text-stardust focus:border-lavender focus:outline-none"
              />
              {errors.subject && <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>}
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="contact-message" className="block text-xs font-medium text-muted">
              Message Payload *
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share context about your team, research challenge, or project timeline..."
              className="mt-1.5 w-full rounded-xl border border-borderglow/30 bg-space/75 px-3.5 py-2.5 text-sm text-stardust focus:border-lavender focus:outline-none"
            />
            {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
          </div>

          {submitResult && (
            <div
              role="status"
              className={`mt-4 rounded-2xl border p-3.5 text-xs ${
                submitResult.ok
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                  : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
              }`}
            >
              {submitResult.text}
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] text-muted">
              Validated client &amp; server transmission via /api/contact
            </span>
            <button type="submit" disabled={submitting} className="btn-primary-cosmic text-sm disabled:opacity-60">
              <Send className="h-4 w-4" />
              <span>{submitting ? 'Transmitting...' : 'Send Transmission'}</span>
            </button>
          </div>
        </form>

        {/* Right: Direct Uplinks, Social Channels & Resume Download */}
        <div className="space-y-5 lg:col-span-5">
          <div className="holo-panel rounded-3xl p-6">
            <h2 className="font-display text-lg font-bold text-stardust">Direct Coordinates</h2>
            <p className="mt-1 text-xs text-muted">Prefer direct email or professional networks? Reach out anytime.</p>

            <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl border border-borderglow/25 bg-space/70 px-4 py-3">
              <div className="flex items-center gap-2.5 overflow-hidden">
                <Mail className="h-4 w-4 shrink-0 text-lavender" />
                <a
                  href={`mailto:${data.socials.email}`}
                  className="truncate font-mono text-xs text-stardust hover:underline"
                >
                  {data.socials.email}
                </a>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-borderglow/30 px-2.5 py-1 text-[11px] text-muted hover:text-stardust"
              >
                {copiedEmail ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              {[
                { label: 'GitHub Profile', href: data.socials.github, icon: Github },
                { label: 'LinkedIn Network', href: data.socials.linkedin, icon: Linkedin },
                { label: 'Hugging Face Hub', href: data.socials.huggingface, icon: Globe },
                { label: 'X / Twitter', href: data.socials.twitter, icon: ExternalLink },
                { label: 'Google Scholar', href: data.socials.scholar, icon: Globe },
              ].map((soc) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-borderglow/20 bg-space/55 px-4 py-3 text-sm text-stardust transition hover:border-lavender/50"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-cosmic" />
                      <span>{soc.label}</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-muted" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="holo-panel rounded-3xl p-6">
            <h2 className="font-display text-lg font-bold text-stardust">Curriculum Vitae</h2>
            <p className="mt-1 text-xs text-muted">
              Download an up-to-date resume synchronized with all portfolio sections.
            </p>
            <button
              type="button"
              onClick={() => downloadPortfolioResume(data)}
              className="btn-primary-cosmic mt-4 w-full text-sm"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>
      </div>
    </PageShell>
  );
};

export default ContactPage;

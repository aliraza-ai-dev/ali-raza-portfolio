import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Github, Linkedin, Mail, Database } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Section } from '../components/Section';
import { GlassCard } from '../components/GlassCard';
import { PillButton } from '../components/PillButton';

const SOCIAL_ICONS = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Kaggle: Database,
  Email: Mail
};

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please provide at least 10 characters describing your project.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch(PROFILE.contact.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: PROFILE.contact.web3formsAccessKey,
          subject: `Portfolio Inquiry from ${form.name}`,
          from_name: form.name,
          email: form.email,
          message: form.message
        })
      });

      const data = await res.json();
      if (res.ok && data.success !== false) {
        setStatus('success');
        setFeedback('Message transmitted. I will respond shortly.');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
        setFeedback(
          'Form endpoint needs configuration in src/data/profile.js (Web3Forms / Formspree).'
        );
      }
    } catch {
      setStatus('error');
      setFeedback(
        'Network error or unconfigured form endpoint. Check src/data/profile.js.'
      );
    }
  };

  return (
    <Section
      id="contact"
      eyebrow={PROFILE.contact.eyebrow}
      title={PROFILE.contact.title}
      subtitle={PROFILE.contact.subtitle}
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <GlassCard className="p-6 sm:p-8 lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-600"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jane Doe"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none"
              />
              {errors.name && (
                <p className="mt-1.5 font-mono text-xs text-sky-700">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-600"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="jane@company.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1.5 font-mono text-xs text-sky-700">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-600"
              >
                Project Brief
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share your goals, data sources, timeline, or role details..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none"
              />
              {errors.message && (
                <p className="mt-1.5 font-mono text-xs text-sky-700">{errors.message}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <PillButton
                type="submit"
                variant="primary"
                icon={Send}
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </PillButton>

              {status === 'success' && (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-700">
                  <CheckCircle2 className="h-4 w-4" />
                  {feedback}
                </span>
              )}
              {status === 'error' && (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-blue-700">
                  <AlertCircle className="h-4 w-4" />
                  {feedback}
                </span>
              )}
            </div>
          </form>
        </GlassCard>

        <div className="space-y-4 lg:col-span-5">
          <GlassCard className="p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-700">
              DIRECT CHANNELS
            </div>
            <div className="mt-4 space-y-3">
              {PROFILE.socials.map((s) => {
                const Icon = SOCIAL_ICONS[s.label] || Mail;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 text-sm transition hover:border-sky-300 hover:bg-sky-50/60"
                  >
                    <span className="flex items-center gap-3 font-medium text-slate-900">
                      <Icon className="h-4 w-4 text-sky-600" />
                      {s.label}
                    </span>
                    <span className="font-mono text-xs text-slate-500">{s.handle}</span>
                  </a>
                );
              })}
            </div>
          </GlassCard>

          <GlassCard className="p-5 font-mono text-xs leading-relaxed text-slate-600">
            <strong className="text-sky-700">Form Setup Note:</strong> Get a free access key at{' '}
            <span className="font-medium text-slate-900">web3forms.com</span> (or swap{' '}
            <span className="font-medium text-slate-900">formEndpoint</span> to your Formspree URL) inside{' '}
            <span className="font-medium text-slate-900">src/data/profile.js</span>.
          </GlassCard>
        </div>
      </div>
    </Section>
  );
}
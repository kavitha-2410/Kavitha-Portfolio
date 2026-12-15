import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; message: string }
  | { status: 'needs_config'; message: string; mailtoHref: string }
  | { status: 'error'; message: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const Contact: React.FC = () => {
  const { contact } = portfolioData;
  const mountedAtRef = useRef<number>(Date.now());

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const isFormspreeConfigured = useMemo(() => {
    const endpoint = contact.formspreeEndpoint.trim();
    return Boolean(endpoint && !endpoint.includes('YOUR_FORM_ID') && endpoint.startsWith('https://'));
  }, [contact.formspreeEndpoint]);

  const copyValue = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (trimmedMessage.length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const buildMailtoLink = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    return `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (honeypot.trim() !== '') {
      setSubmitState({
        status: 'error',
        message: 'Submission blocked by spam protection.',
      });
      return;
    }

    if (Date.now() - mountedAtRef.current < 800) {
      setSubmitState({
        status: 'error',
        message: 'Please take a moment before submitting the form.',
      });
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!isFormspreeConfigured) {
      setSubmitState({
        status: 'needs_config',
        message:
          'Formspree endpoint is not yet configured. Add your Formspree endpoint URL in src/data/portfolioData.ts (or VITE_FORMSPREE_ENDPOINT) to enable direct in-page submissions, or send your message immediately via your email client below.',
        mailtoHref: buildMailtoLink(),
      });
      return;
    }

    setSubmitState({ status: 'submitting' });

    try {
      const response = await fetch(contact.formspreeEndpoint.trim(), {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        const apiError =
          payload?.errors?.map((err: { message?: string }) => err.message).filter(Boolean).join(', ') ||
          'Unable to submit the form right now. Please try emailing directly.';
        setSubmitState({ status: 'error', message: apiError });
        return;
      }

      setName('');
      setEmail('');
      setMessage('');
      setErrors({});
      setSubmitState({
        status: 'success',
        message: 'Your message has been delivered successfully. Thank you for reaching out.',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'Network error while reaching the form service. Please verify your connection or use the direct email address.',
      });
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#F6F7FC]/80 py-16 sm:py-20 dark:bg-[#070A19]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-violet-700 dark:text-cyan-300">Contact</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl dark:text-white">
              Get in touch for internships &amp; developer opportunities
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Available for Frontend Developer internships, entry-level Full Stack Developer roles,
              and collaborative web projects.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Direct Contact Channels */}
            <div className="space-y-4 lg:col-span-5">
              <div className="glass-surface rounded-2xl border border-indigo-200/80 p-6 shadow-sm dark:border-indigo-400/20">
                <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                  Direct Channels
                </h3>

                <div className="mt-5 space-y-4">
                  {/* Email */}
                  <div className="flex items-start justify-between gap-3 rounded-xl border border-indigo-100 bg-white/75 p-4 transition-colors hover:border-violet-300 dark:border-indigo-400/15 dark:bg-[#0D1430]/75 dark:hover:border-cyan-400/40">
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-xs font-medium text-violet-700 dark:text-cyan-300">
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Email</span>
                      </p>
                      <a
                        href={`mailto:${contact.email}`}
                        className="mt-1 block truncate text-sm font-semibold text-slate-950 hover:text-violet-700 dark:text-white dark:hover:text-cyan-300"
                      >
                        {contact.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyValue(contact.email, 'email')}
                      aria-label="Copy email address"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-indigo-200 bg-white text-slate-600 transition-colors hover:border-violet-400 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-indigo-400/25 dark:bg-[#11193D] dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                    >
                      {copiedField === 'email' ? (
                        <Check className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start justify-between gap-3 rounded-xl border border-indigo-100 bg-white/75 p-4 transition-colors hover:border-violet-300 dark:border-indigo-400/15 dark:bg-[#0D1430]/75 dark:hover:border-cyan-400/40">
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-xs font-medium text-violet-700 dark:text-cyan-300">
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Phone</span>
                      </p>
                      <a
                        href={contact.phoneHref}
                        className="mt-1 block text-sm font-semibold text-slate-950 tabular-nums hover:text-violet-700 dark:text-white dark:hover:text-cyan-300"
                      >
                        {contact.phone}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyValue(contact.phone, 'phone')}
                      aria-label="Copy phone number"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-indigo-200 bg-white text-slate-600 transition-colors hover:border-violet-400 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-indigo-400/25 dark:bg-[#11193D] dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {/* Social Links */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                    <a
                      href={contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-indigo-100 bg-white/75 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400 dark:border-indigo-400/15 dark:bg-[#0D1430]/75 dark:hover:border-violet-400/60"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Github className="h-4 w-4 shrink-0 text-violet-700 transition-transform duration-200 group-hover:scale-110 dark:text-violet-300" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-slate-500 dark:text-indigo-200/70">
                            GitHub
                          </p>
                          <p className="truncate text-sm font-semibold text-slate-950 dark:text-white">
                            {contact.githubDisplay}
                          </p>
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>

                    <a
                      href={contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-indigo-100 bg-white/75 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400 dark:border-indigo-400/15 dark:bg-[#0D1430]/75 dark:hover:border-cyan-400/60"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Linkedin className="h-4 w-4 shrink-0 text-blue-600 transition-transform duration-200 group-hover:scale-110 dark:text-cyan-300" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-slate-500 dark:text-indigo-200/70">
                            LinkedIn
                          </p>
                          <p className="truncate text-sm font-semibold text-slate-950 dark:text-white">
                            {contact.linkedinDisplay}
                          </p>
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Validated Formspree Contact Form */}
            <div className="lg:col-span-7">
              <form
                noValidate
                onSubmit={handleSubmit}
                className="glass-surface rounded-2xl border border-indigo-200/80 p-6 shadow-sm sm:p-8 dark:border-indigo-400/20"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                    Send a Message
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-indigo-200/70">
                    {isFormspreeConfigured
                      ? 'Formspree endpoint active'
                      : 'Formspree setup required for direct send'}
                  </span>
                </div>

                {/* Honeypot Spam Field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-company-website">Leave this field empty</label>
                  <input
                    id="contact-company-website"
                    type="text"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-200"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Recruiter or hiring manager name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className="mt-1.5 block w-full rounded-xl border border-indigo-200 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/25 dark:border-indigo-400/25 dark:bg-[#0B112B] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-200"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className="mt-1.5 block w-full rounded-xl border border-indigo-200 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/25 dark:border-indigo-400/25 dark:bg-[#0B112B] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-200"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Share details about the internship, role, or project..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="mt-1.5 block w-full rounded-xl border border-indigo-200 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/25 dark:border-indigo-400/25 dark:bg-[#0B112B] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Status Banners */}
                {submitState.status === 'success' && (
                  <div
                    role="status"
                    className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{submitState.message}</span>
                  </div>
                )}

                {submitState.status === 'error' && (
                  <div
                    role="alert"
                    className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800 dark:border-rose-800/60 dark:bg-rose-950/50 dark:text-rose-300"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{submitState.message}</span>
                  </div>
                )}

                {submitState.status === 'needs_config' && (
                  <div
                    role="alert"
                    className="mt-5 space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-700/50 dark:bg-amber-950/40 dark:text-amber-200"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <p>{submitState.message}</p>
                    </div>
                    <a
                      href={submitState.mailtoHref}
                      className="accent-gradient-bg inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-95"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open in Email Client ({contact.email})</span>
                    </a>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="accent-gradient-bg group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_25px_-8px_rgba(99,102,241,0.55)] transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 dark:focus-visible:ring-offset-[#070A19]"
                  >
                    <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    <span>{submitState.status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                  </button>

                  {!isFormspreeConfigured && (
                    <p className="text-xs text-slate-500 dark:text-indigo-200/70">
                      Configure <code className="font-mono">VITE_FORMSPREE_ENDPOINT</code> to enable live form delivery.
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

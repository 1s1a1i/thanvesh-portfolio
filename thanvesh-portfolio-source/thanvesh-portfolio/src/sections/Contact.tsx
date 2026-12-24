import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Loader2, Mail, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { BrandIcon } from '../components/BrandIcon';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { personal } from '../data/personal';

// Configure a Formspree form (or another form endpoint that accepts JSON POSTs).
// Set VITE_FORMSPREE_ENDPOINT in .env.local or in Vercel's environment variables.
const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;

type FormValues = { name: string; email: string; subject: string; message: string };
type FormErrors = Partial<Record<keyof FormValues, string>>;
type Status = 'idle' | 'sending' | 'success' | 'error';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name (at least 2 characters).';
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject (at least 3 characters).';
  if (values.message.trim().length < 10) errors.message = 'Please write a message (at least 10 characters).';
  return errors;
}

const fieldClass =
  'w-full min-h-12 rounded-xl border border-white/10 bg-bg/70 px-4 py-3 text-white placeholder:text-white/30 focus:border-violet/70 focus:outline-none focus:shadow-[0_0_0_3px_rgba(155,92,255,0.25)] transition-all';

export function Contact() {
  const [values, setValues] = useState<FormValues>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const update = (key: keyof FormValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }));
  };

  // Fallback: open the visitor's email app with the message filled in. Nothing is claimed as sent.
  const openMailto = () => {
    const body = `${values.message}\n\n— ${values.name} (${values.email})`;
    const href = `mailto:${personal.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    if (!endpoint) {
      openMailto();
      return;
    }

    setStatus('sending');
    setServerMessage('');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });
      if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      setStatus('success');
      setValues({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
      setServerMessage('Your message could not be sent. Please try again, or email me directly.');
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let’s Build Something Extraordinary."
          subtitle="Have an interesting idea, collaboration opportunity or technology challenge? Let’s connect."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          {/* Contact details */}
          <Reveal className="lg:col-span-4 flex flex-col gap-4">
            <a
              href={`mailto:${personal.email}`}
              className="glass glow-border group flex items-center gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-purple/15 text-violet">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-[0.18em] text-muted">Email</span>
                <span className="block truncate text-white break-all">{personal.email}</span>
              </span>
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass glow-border group flex items-center gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-purple/15 text-violet">
                <BrandIcon name="siGithub" className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-[0.18em] text-muted">GitHub</span>
                <span className="block text-white">github.com/1s1a1i</span>
              </span>
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass glow-border group flex items-center gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-purple/15 text-sm font-bold text-violet">
                in
              </span>
              <span>
                <span className="block text-xs uppercase tracking-[0.18em] text-muted">LinkedIn</span>
                <span className="block text-white">linkedin.com/in/ysaithanvesh</span>
              </span>
            </a>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-8">
            <form onSubmit={onSubmit} noValidate className="glass glow-border flex flex-col gap-5 rounded-3xl p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Name" error={errors.name}>
                  <input id="name" name="name" autoComplete="name" value={values.name} onChange={update('name')} className={fieldClass} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />
                </Field>
                <Field id="email" label="Email" error={errors.email}>
                  <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={update('email')} className={fieldClass} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} />
                </Field>
              </div>
              <Field id="subject" label="Subject" error={errors.subject}>
                <input id="subject" name="subject" value={values.subject} onChange={update('subject')} className={fieldClass} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? 'subject-error' : undefined} />
              </Field>
              <Field id="message" label="Message" error={errors.message}>
                <textarea id="message" name="message" rows={6} value={values.message} onChange={update('message')} className={`${fieldClass} min-h-40 resize-y`} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} />
              </Field>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted">
                  {endpoint
                    ? 'Your message is sent directly to my inbox.'
                    : 'Form delivery is not configured yet, so this opens your email app with your message ready to send.'}
                </p>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-purple px-7 text-sm font-semibold text-white shadow-[0_0_30px_-8px_rgba(155,92,255,0.9)] transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" /> {endpoint ? 'Send message' : 'Open email app'}
                    </>
                  )}
                </button>
              </div>

              <div role="status" aria-live="polite" className="min-h-0">
                <AnimatePresence>
                  {status === 'success' && (
                    <motion.p
                      key="ok"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 rounded-xl border border-violet/40 bg-purple/15 px-4 py-3 text-sm text-white"
                    >
                      <CheckCircle2 className="h-4 w-4 text-violet" aria-hidden="true" />
                      Thanks, your message has been sent. I will reply soon.
                    </motion.p>
                  )}
                  {status === 'error' && (
                    <motion.p
                      key="err"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-100"
                    >
                      <AlertTriangle className="h-4 w-4 text-red-300" aria-hidden="true" />
                      {serverMessage}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-white/90">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

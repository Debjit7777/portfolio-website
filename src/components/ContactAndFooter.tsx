import {
  ArrowUp,
  Check,
  Copy,
  Github,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { NAV_ITEMS, PORTFOLIO_PROFILE } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/usePortfolioMotion';

interface ContactSectionProps {
  reducedMotion: boolean;
}

export function ContactAndFooter({ reducedMotion }: ContactSectionProps) {
  const { ref, visible } = useScrollReveal<HTMLElement>(reducedMotion);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedWhatsapp, setCopiedWhatsapp] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyWhatsapp = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.whatsappNumber);
      setCopiedWhatsapp(true);
      window.setTimeout(() => setCopiedWhatsapp(false), 2200);
    } catch {
      setCopiedWhatsapp(false);
    }
  };

  const handleCopyDraft = async () => {
    const draftText = `To: ${PORTFOLIO_PROFILE.email}\nFrom: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(draftText);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg('Please fill in your name, email address, and message.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${trimmedName}`
    );
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`
    );
    const mailtoHref = `mailto:${PORTFOLIO_PROFILE.email}?subject=${subject}&body=${body}`;

    setPreparedMailto(mailtoHref);
    window.location.href = mailtoHref;
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      <section
        id="contact"
        ref={ref}
        data-visible={visible}
        className="reveal-section border-t border-slate-800/70 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Contact Info */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-blue-400 uppercase">
                Contact
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Let&apos;s connect about software &amp; frontend roles.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Open to entry-level software developer, frontend web developer, and
                internship opportunities. Reach out directly via email or GitHub.
              </p>

              <dl className="mt-8 space-y-4 border-t border-slate-800/80 pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-slate-400">Location</dt>
                    <dd className="mt-0.5 font-medium text-white">
                      {PORTFOLIO_PROFILE.location}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <dt className="text-xs text-slate-400">Email</dt>
                    <dd className="mt-0.5 flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${PORTFOLIO_PROFILE.email}`}
                        className="font-medium text-white hover:text-blue-400 break-all"
                      >
                        {PORTFOLIO_PROFILE.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-[#0B1120] px-2 py-1 text-xs text-slate-300 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3 w-3 text-blue-400" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <dt className="text-xs text-slate-400">WhatsApp</dt>
                    <dd className="mt-0.5 flex flex-wrap items-center gap-2">
                      <a
                        href={PORTFOLIO_PROFILE.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-white hover:text-blue-400 tabular-nums"
                      >
                        {PORTFOLIO_PROFILE.whatsappNumber}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyWhatsapp}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-[#0B1120] px-2 py-1 text-xs text-slate-300 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
                      >
                        {copiedWhatsapp ? (
                          <>
                            <Check className="h-3 w-3 text-blue-400" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Github
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-slate-400">GitHub</dt>
                    <dd className="mt-0.5">
                      <a
                        href={PORTFOLIO_PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-white hover:text-blue-400 break-all"
                      >
                        {PORTFOLIO_PROFILE.githubUrl}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Me</span>
                </a>
                <a
                  href={PORTFOLIO_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-[#0B1120] px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-blue-500/60 hover:text-white whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-[#0B1120] px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub Profile</span>
                </a>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-slate-800/90 bg-[#0B1120] p-6 sm:p-8"
              >
                <h3 className="text-lg font-semibold text-white">
                  Compose an Email Message
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Submitting opens your default email client pre-addressed to{' '}
                  <span className="text-slate-200">{PORTFOLIO_PROFILE.email}</span>.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter or Hiring Manager"
                      className="mt-2 w-full rounded-lg border border-slate-800 bg-[#050814] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-2 w-full rounded-lg border border-slate-800 bg-[#050814] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, interview availability, or project questions..."
                    className="mt-2 w-full resize-y rounded-lg border border-slate-800 bg-[#050814] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="mt-4 rounded-lg border border-rose-500/30 bg-rose-950/30 px-4 py-2.5 text-xs text-rose-200"
                  >
                    {errorMsg}
                  </p>
                )}

                {preparedMailto && (
                  <div
                    role="status"
                    className="mt-4 rounded-lg border border-blue-500/30 bg-blue-950/30 p-4 text-xs leading-relaxed text-blue-100"
                  >
                    <p>
                      Your email draft has been opened in your default mail client. Because
                      this portfolio runs without a backend mail server, messages are sent
                      through your email application.
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <a
                        href={preparedMailto}
                        className="font-semibold text-blue-300 underline underline-offset-4 hover:text-white"
                      >
                        Open Email Client Again
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="inline-flex items-center gap-1.5 rounded-md border border-blue-500/40 px-3 py-1.5 font-medium text-blue-200 transition-colors hover:bg-blue-900/40 cursor-pointer"
                      >
                        {copiedDraft ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Message Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex items-center justify-end">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 active:bg-blue-700 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="border-t border-slate-800/80 bg-[#040610] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-sm font-semibold text-white">
              {PORTFOLIO_PROFILE.name}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              &copy; {new Date().getFullYear()} {PORTFOLIO_PROFILE.name} ·{' '}
              {PORTFOLIO_PROFILE.location}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400"
          >
            {NAV_ITEMS.slice(0, 6).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              GitHub
            </a>
          </nav>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed right-5 bottom-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-[#0B1120]/95 text-slate-200 shadow-lg backdrop-blur-sm transition-all duration-150 hover:border-blue-500 hover:bg-blue-600 hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
    </>
  );
}

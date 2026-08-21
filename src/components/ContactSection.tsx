import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  Send,
  Check,
  Copy,
  Clock,
  MapPin,
  ExternalLink,
  Sparkles,
  Terminal,
  Code2,
  Layers,
  Rocket,
  Zap,
} from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import { playClickSound, playSuccessSound, playPopSound } from '../utils/audio';
import { KineticHeading, ScrambleText } from './TextAnimations';
import { TPXLogo } from './TPXLogo';

interface ContactSectionProps {
  isDarkMode: boolean;
  prefilledScope?: string;
}

export default function ContactSection({ isDarkMode, prefilledScope }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [commissionType, setCommissionType] = useState('Full-Stack Web App');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Full-Stack Web App Inquiry',
    message: prefilledScope || '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedStatus, setSubmittedStatus] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledScope) {
      setFormData((prev) => ({
        ...prev,
        message: prefilledScope,
        subject: 'Custom Idea-to-Launch Commission',
      }));
      setCommissionType('Idea to Launch Scope');
    }
  }, [prefilledScope]);

  // Live IST clock
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setCurrentTime(new Intl.DateTimeFormat([], options).format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(STUDIO_INFO.email);
    setCopiedEmail(true);
    playSuccessSound();
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleTypeSelect = (type: string) => {
    playClickSound();
    setCommissionType(type);
    setFormData((prev) => ({ ...prev, subject: `${type} Inquiry` }));
  };

  const TARGET_EMAIL = 'captainbl1z3.in@gmail.com';

  const generateGmailComposeUrl = () => {
    const subject = encodeURIComponent(`[Commission] ${formData.subject || commissionType} - ${formData.name || 'Client'}`);
    const body = encodeURIComponent(
      `Hello TP x STUDIO,\n\n` +
      `Client Name: ${formData.name || 'Not specified'}\n` +
      `Contact Email: ${formData.email || 'Not specified'}\n` +
      `Commission Type: ${commissionType}\n\n` +
      `Project Scope:\n${formData.message || 'I would like to discuss a project commission.'}\n\n` +
      `Sent via TP x STUDIO Portfolio Dispatch`
    );
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${TARGET_EMAIL}&su=${subject}&body=${body}`;
  };

  const generateMailtoUrl = () => {
    const subject = encodeURIComponent(`[Commission] ${formData.subject || commissionType} - ${formData.name || 'Client'}`);
    const body = encodeURIComponent(
      `Hello TP x STUDIO,\n\n` +
      `Client Name: ${formData.name || 'Not specified'}\n` +
      `Contact Email: ${formData.email || 'Not specified'}\n` +
      `Commission Type: ${commissionType}\n\n` +
      `Project Scope:\n${formData.message || 'I would like to discuss a project commission.'}\n\n` +
      `Sent via TP x STUDIO Portfolio Dispatch`
    );
    return `mailto:${TARGET_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    playClickSound();

    let serverLogged = false;

    // 1. Server backend logging & relay
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          commissionType,
          targetRecipient: TARGET_EMAIL,
        }),
      });

      if (res.ok) {
        serverLogged = true;
      }
    } catch (err) {
      console.warn('Server contact API notice:', err);
    }

    // 2. Direct Web API Relay to FormSubmit
    try {
      await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          _subject: `⚡ TP x STUDIO Commission: ${formData.subject} from ${formData.name}`,
          _replyto: formData.email,
          name: formData.name,
          email: formData.email,
          commissionType: commissionType,
          message: formData.message,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (err) {
      console.warn('FormSubmit notice:', err);
    }

    // 3. Automatically launch the prefilled Gmail draft in a new tab for 100% guaranteed delivery
    const gmailUrl = generateGmailComposeUrl();
    window.open(gmailUrl, '_blank');

    setIsSubmitting(false);
    playSuccessSound();
    setSubmittedStatus(
      `✓ Transmission initialized for ${TARGET_EMAIL}! A direct pre-filled Gmail draft has been opened so you can instantly verify and send directly to your inbox.`
    );
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative font-mono select-none">
      {/* Header */}
      <KineticHeading
        badgeCode="10"
        badgeLabel="DIRECT DISPATCH & COMMISSIONS"
        title="Commission TP x STUDIO"
        subtitle="Ready to build a production web application, craft a high-converting Figma UI/UX design system, or launch an MVP end-to-end? Dispatch below."
        badgeColor="rose"
        isDarkMode={isDarkMode}
      />

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Info & Discord Priority - Span 5 */}
        <div className="lg:col-span-5 space-y-4">
          {/* Official Discord Priority Card */}
          <div
            className={`p-6 sm:p-7 rounded-2xl border ${
              isDarkMode
                ? 'bg-gradient-to-br from-indigo-950/80 via-zinc-950 to-zinc-950 border-indigo-500/40 shadow-2xl'
                : 'bg-white border-zinc-300 shadow-lg'
            }`}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800 text-xs">
              <div className="flex items-center gap-2">
                <TPXLogo size="xs" showText={false} glow={true} animated={false} />
                <span className="text-indigo-400 font-bold">// FASTEST_RESPONSE_CHANNEL</span>
              </div>
              <span className="flex items-center gap-1 text-emerald-400 text-[11px] font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                STAFF ONLINE
              </span>
            </div>

            <h3 className="text-2xl font-black font-heading text-white mb-2">TP x STUDIO Discord</h3>
            <p className="text-xs text-zinc-400 mb-6 font-sans leading-relaxed">
              Open an automated commission ticket, review design prototypes in real-time, test sandbox builds, and chat directly with lead engineers.
            </p>

            <a
              id="discord-dispatch-btn"
              href="https://discord.gg/tpxstudio"
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClickSound}
              className="w-full py-3 rounded-xl font-bold text-xs bg-indigo-600 hover:bg-indigo-500 text-white shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <span>OPEN TICKET ON DISCORD</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Studio Telemetry & Email Card */}
          <div
            className={`p-6 rounded-2xl border ${
              isDarkMode
                ? 'bg-zinc-950/80 border-zinc-800 text-zinc-300'
                : 'bg-white border-zinc-300 text-zinc-800 shadow-md'
            }`}
          >
            <div className="space-y-4 text-xs">
              {/* Studio Status */}
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
                <span className="text-zinc-500 font-bold">STUDIO STATUS</span>
                <span className="text-cyan-400 font-bold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  ACCEPTING COMMISSIONS
                </span>
              </div>

              {/* Timezone */}
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
                <span className="text-zinc-500 font-bold">STUDIO TIME (IST)</span>
                <span className="text-white font-bold">{currentTime || 'UTC+5:30'}</span>
              </div>

              {/* Copy Direct Email */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-zinc-500 font-bold">EMAIL TRANSMISSION</span>
                <button
                  onClick={handleCopyEmail}
                  className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 font-bold flex items-center gap-1.5 cursor-pointer text-[11px]"
                >
                  {copiedEmail ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedEmail ? 'COPIED' : 'COPY EMAIL'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Web Transmission Form - Span 7 */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className={`p-6 sm:p-8 rounded-2xl border ${
              isDarkMode
                ? 'bg-zinc-950/90 border-zinc-800 text-zinc-200 shadow-2xl'
                : 'bg-white border-zinc-300 text-zinc-900 shadow-xl'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-6 border-b border-zinc-800 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-indigo-400 font-bold">// SECURE_COMMISSION_DISPATCH</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-bold">
                <Mail className="w-3 h-3 text-emerald-400" />
                <span>INBOX: {TARGET_EMAIL}</span>
              </div>
            </div>

            {/* Service Category Buttons */}
            <div className="mb-6">
              <label className="text-[11px] font-bold text-zinc-400 block mb-2">SELECT COMMISSION TYPE:</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  'Full-Stack Web App',
                  'UI/UX Design System',
                  'Idea to Launch Scope',
                  'Real-Time & WebSockets',
                  'Performance Audit',
                  'Custom SaaS Engine',
                ].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => handleTypeSelect(type)}
                    className={`p-2 rounded-xl text-[10px] font-bold border transition-colors cursor-pointer text-left ${
                      commissionType === type
                        ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-[11px] font-bold text-zinc-400 block mb-1.5">CLIENT NAME / COMPANY:</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Alex Rivera / Stratos Labs"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-zinc-400 block mb-1.5">CONTACT EMAIL / DISCORD:</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="client@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="text-[11px] font-bold text-zinc-400 block mb-1.5">PROJECT SPECIFICATIONS & SCOPE:</label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Describe your requirements (e.g. SaaS web app in Next.js 15, Figma component library with design tokens, Stripe billing integration, or full idea-to-launch)..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs focus:border-indigo-500 focus:outline-none resize-none font-sans"
              />
            </div>

            {/* Status Alert */}
            {submittedStatus && (
              <div className="mb-5 p-4 rounded-xl bg-emerald-950/70 border border-emerald-500/50 text-emerald-300 text-xs font-sans space-y-2">
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="flex-1 font-medium">{submittedStatus}</div>
                </div>
                <div className="pt-2 flex flex-wrap items-center gap-2">
                  <a
                    href={generateGmailComposeUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClickSound}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center gap-1.5 shadow-md cursor-pointer transition-all"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>OPEN DIRECT DRAFT IN GMAIL</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedStatus(null);
                      setFormData({ name: '', email: '', subject: 'Commission Inquiry', message: '' });
                    }}
                    className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[11px] font-bold cursor-pointer"
                  >
                    Send Another Dispatch
                  </button>
                </div>
              </div>
            )}

            {/* Direct Gmail Compose & Dispatch Action */}
            <div className="space-y-3">
              <a
                href={generateGmailComposeUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClickSound}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-xs bg-gradient-to-r from-red-600 via-indigo-600 to-cyan-500 hover:from-red-500 hover:to-cyan-400 text-white shadow-xl shadow-red-600/25 flex items-center justify-center gap-2 cursor-pointer transition-all text-center"
                title="Directly launch Gmail Compose prefilled to captainbl1z3.in@gmail.com"
              >
                <Mail className="w-4 h-4 text-white" />
                <span>OPEN & SEND DIRECTLY IN GMAIL (CAPTAINBL1Z3.IN@GMAIL.COM)</span>
                <ExternalLink className="w-3.5 h-3.5 text-white/80" />
              </a>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-zinc-400">
                <a
                  href={generateMailtoUrl()}
                  onClick={playClickSound}
                  className="text-cyan-400 hover:underline flex items-center gap-1 font-mono"
                >
                  <span>&gt; Use Desktop Mail App (Mailto)</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
                <span className="text-zinc-500 text-[10px]">
                  Direct Destination: <strong className="text-zinc-300">{TARGET_EMAIL}</strong>
                </span>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

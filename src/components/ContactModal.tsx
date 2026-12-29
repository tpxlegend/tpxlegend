import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle2, Copy, Check } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import FoldSend from './react-bits/FoldSend';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleFoldSend = () => {
    if (formRef.current && !formRef.current.reportValidity()) {
      return Promise.reject(new Error('Form validation failed'));
    }
    if (!name.trim() || !email.trim() || !message.trim()) {
      return Promise.reject(new Error('Please fill in all fields'));
    }
    return new Promise<void>((resolve) => {
      window.setTimeout(resolve, 260);
    });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Let's Talk"
    >
      <div
        className="w-full max-w-lg bg-white dark:bg-[#141417] rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100 dark:border-zinc-800">
          <div>
            <h3 className="font-display text-lg font-bold text-[#141414] dark:text-[#F4F4F5]">
              Let&apos;s build something creative <span className="text-[#F26722]">together.</span>
            </h3>
            <p className="text-xs text-[#52525B] dark:text-zinc-400">
              Share your vision and let&apos;s bring it to life.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-[#141414] dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#FAF6F3] dark:bg-zinc-800 text-[#F26722] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-display text-lg font-bold text-[#141414] dark:text-[#F4F4F5]">Message received!</h4>
                <p className="text-sm text-[#52525B] dark:text-zinc-400 max-w-sm mx-auto">
                  Thanks for reaching out, {name}. Tayan will reply to {email} shortly.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-5 py-2.5 rounded-lg bg-[#141414] dark:bg-[#F26722] text-white text-sm font-medium hover:bg-[#27272A] dark:hover:bg-[#DC5816] transition-colors cursor-pointer"
              >
                Back to Portfolio
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-[#141414] dark:text-[#F4F4F5] mb-1.5">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#1B1B20] text-sm text-[#141414] dark:text-[#F4F4F5] placeholder:text-zinc-400 focus:border-[#F26722] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-[#141414] dark:text-[#F4F4F5] mb-1.5">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#1B1B20] text-sm text-[#141414] dark:text-[#F4F4F5] placeholder:text-zinc-400 focus:border-[#F26722] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#141414] dark:text-[#F4F4F5] mb-1.5">
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about what you want to build..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#1B1B20] text-sm text-[#141414] dark:text-[#F4F4F5] placeholder:text-zinc-400 focus:border-[#F26722] focus:outline-none resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52525B] dark:text-zinc-400 hover:text-[#141414] dark:hover:text-white cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#F26722]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Email copied!' : CONTACT_INFO.email}</span>
                </button>

                <FoldSend
                  onSend={handleFoldSend}
                  onSuccess={() => setSubmitted(true)}
                  label="Send Message"
                  pendingLabel="Folding..."
                  successLabel="Sent!"
                  retryLabel="Check fields"
                  background="#F26722"
                  color="#FFFFFF"
                  successColor="#16A34A"
                  errorColor="#DC2626"
                  width={168}
                  height={42}
                  radius={10}
                  foldDuration={420}
                  flightDuration={500}
                  resetDelay={650}
                  className="cursor-pointer text-sm font-medium"
                />
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

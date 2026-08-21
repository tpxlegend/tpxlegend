import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Send, Sparkles, User, Heart, Terminal, Radio } from 'lucide-react';
import confetti from 'canvas-confetti';
import { GuestbookEntry } from '../types';
import { playClickSound, playSuccessSound } from '../utils/audio';
import { KineticHeading, ScrambleText } from './TextAnimations';

interface GuestbookSectionProps {
  isDarkMode: boolean;
}

export default function GuestbookSection({ isDarkMode }: GuestbookSectionProps) {
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successNote, setSuccessNote] = useState(false);

  useEffect(() => {
    fetch('/api/guestbook')
      .then((res) => res.json())
      .then((data) => {
        if (data.entries) setEntries(data.entries);
      })
      .catch((err) => console.error('Guestbook fetch error:', err));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setIsSubmitting(true);
    playClickSound();

    try {
      const res = await fetch('/api/guestbook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, role, message }),
      });

      if (res.ok) {
        const data = await res.json();
        setEntries((prev) => [data.entry, ...prev]);
        setName('');
        setRole('');
        setMessage('');
        setSuccessNote(true);
        playSuccessSound();

        // Trigger celebratory confetti
        confetti({
          particleCount: 75,
          spread: 60,
          origin: { y: 0.7 },
        });

        setTimeout(() => setSuccessNote(false), 3500);
      }
    } catch (err) {
      console.error('Failed to post guestbook entry:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="guestbook" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative font-mono">
      {/* Header */}
      <KineticHeading
        badgeCode="10"
        badgeLabel="TRANSMISSION LOGS & PEER ENDORSEMENTS"
        title="Developer Wall of Transmission"
        subtitle="Leave an endorsement, code review feedback, or broadcast a transmission packet to the permanent log."
        badgeColor="indigo"
        isDarkMode={isDarkMode}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6"
      >
        {/* Form Card (Span 5) */}
        <div
          className={`lg:col-span-5 p-6 sm:p-7 rounded-2xl border h-fit ${
            isDarkMode
              ? 'bg-zinc-950/85 border-zinc-800 text-zinc-100 shadow-2xl'
              : 'bg-white border-zinc-300 text-zinc-900 shadow-lg'
          }`}
        >
          <div className="flex items-center justify-between pb-3 mb-5 border-b border-zinc-800 text-xs">
            <div className="flex items-center gap-2 text-violet-400 font-bold">
              <Radio className="w-4 h-4" />
              <span>// DISPATCH_NEW_PACKET</span>
            </div>
            <span className="text-[10px] text-emerald-400">STATUS: READY</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-zinc-400 mb-1.5">
                DISPATCHER_NAME *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Linus T."
                className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-violet-500 font-mono text-xs"
              />
            </div>

            <div>
              <label className="block font-bold text-zinc-400 mb-1.5">
                DESIGNATION / ORG (OPTIONAL)
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Staff Engineer @ TechCorp"
                className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-violet-500 font-mono text-xs"
              />
            </div>

            <div>
              <label className="block font-bold text-zinc-400 mb-1.5">
                PAYLOAD_MESSAGE *
              </label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your transmission payload..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-violet-500 resize-none font-mono text-xs"
              />
            </div>

            <button
              id="submit-guestbook-btn"
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs shadow-lg shadow-violet-600/30 transition-all cursor-pointer disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSubmitting ? 'TRANSMITTING...' : 'BROADCAST_PAYLOAD'}</span>
            </button>

            {successNote && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-2.5 rounded-lg bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs text-center flex items-center justify-center gap-2"
              >
                <Heart className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400" />
                <span>PACKET_COMMITTED_TO_STORE</span>
              </motion.div>
            )}
          </form>
        </div>

        {/* Entries List (Span 7) */}
        <div className="lg:col-span-7 space-y-3 max-h-[520px] overflow-y-auto pr-1 scrollbar-thin">
          {entries.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className={`p-4 rounded-xl border transition-all ${
                isDarkMode
                  ? 'bg-zinc-950/80 hover:bg-zinc-900/80 border-zinc-800'
                  : 'bg-white hover:bg-zinc-50 border-zinc-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-zinc-800/80 text-[11px]">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-6 h-6 rounded-md bg-gradient-to-tr ${entry.avatarColor} flex items-center justify-center text-white font-bold text-[10px]`}
                  >
                    {entry.name[0]?.toUpperCase() || 'U'}
                  </div>
                  <div>
                    <h4 className={`text-xs font-bold ${isDarkMode ? 'text-zinc-100' : 'text-zinc-900'}`}>
                      {entry.name}
                    </h4>
                    <span className="text-[10px] text-indigo-400">[{entry.role}]</span>
                  </div>
                </div>
                <span className="text-[10px] text-zinc-500">{entry.timestamp}</span>
              </div>

              <p className={`text-xs leading-relaxed font-sans ${isDarkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
                "{entry.message}"
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

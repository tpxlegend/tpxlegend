import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { OrangeUnderline } from './Illustrations';
import { FaqItem } from '../data/portfolioData';

interface FaqSectionProps {
  items: FaqItem[];
  onOpenContact: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function FaqSection({ items, onOpenContact }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-white pt-10 pb-20 sm:pt-14 sm:pb-24 border-t border-zinc-100">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="lg:col-span-5 space-y-5 lg:sticky lg:top-28"
        >
          <div className="inline-block">
            <h2 className="font-display text-2xl sm:text-[26px] font-bold text-[#141414] tracking-tight">
              Frequently Asked Questions
            </h2>
            <OrangeUnderline className="w-11 h-2 mt-1" />
          </div>

          <p className="text-[14px] sm:text-[15px] leading-[1.7] text-[#52525B] max-w-[400px]">
            Common answers about collaborating with <span className="font-semibold text-[#141414]">TP x STUDIO</span>
            —from scope, timelines, and pricing to revisions and post-launch support.
          </p>

          <div className="pt-1">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FAF6F3] hover:bg-[#FFF0E5] border border-zinc-200/80 hover:border-[#F26722]/40 text-sm font-semibold text-[#141414] transition-colors cursor-pointer group"
            >
              <span>Have a specific question? Let&apos;s talk</span>
              <ArrowRight className="w-4 h-4 text-[#F26722] transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>
          </div>
        </motion.div>

        {/* Right Accordion Stack */}
        <div className="lg:col-span-7 space-y-3">
          {items.map((item, idx) => {
            const isOpen = openId === item.id;
            const buttonId = `${item.id}-trigger`;
            const panelId = `${item.id}-panel`;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE_OUT_EXPO }}
                className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-[#FAF6F3] border-[#F26722]/35'
                    : 'bg-white border-zinc-200/80 hover:border-zinc-300'
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => handleToggle(item.id)}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span
                    className={`font-display text-[15px] sm:text-[16px] font-bold leading-snug transition-colors ${
                      isOpen ? 'text-[#141414]' : 'text-[#141414] hover:text-[#F26722]'
                    }`}
                  >
                    {item.question}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                      isOpen
                        ? 'bg-[#F26722] text-white'
                        : 'bg-[#FAF6F3] text-[#141414]'
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-250 ease-out ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-0.5 text-[13.5px] sm:text-[14px] leading-[1.7] text-[#52525B]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

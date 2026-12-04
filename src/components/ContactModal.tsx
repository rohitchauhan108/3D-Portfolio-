import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Send, X } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('3D Modeling');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@mina3d.studio');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={resetAndClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            className="w-full max-w-xl rounded-[32px] border-2 border-[#D7E2EA]/30 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA]"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1">
                  Start a collaboration
                </p>
                <h3
                  id="contact-modal-title"
                  className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight leading-none"
                >
                  Let&apos;s Talk
                </h3>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close contact dialog"
                className="w-10 h-10 rounded-full border border-[#D7E2EA]/30 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full border-2 border-[#D7E2EA] flex items-center justify-center">
                  <Check className="w-6 h-6 text-[#D7E2EA]" />
                </div>
                <h4 className="text-2xl font-bold uppercase tracking-wide">
                  Inquiry Received
                </h4>
                <p className="text-sm sm:text-base font-light text-[#D7E2EA]/80 max-w-sm">
                  Thanks {name}. Mina will review your {scope.toLowerCase()} brief and respond to {email} shortly.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-2 rounded-full border-2 border-[#D7E2EA] px-8 py-2.5 text-sm font-medium uppercase tracking-widest hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5 text-xs uppercase tracking-widest text-[#D7E2EA]/70">
                    Name
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="rounded-2xl border border-[#D7E2EA]/25 bg-white/5 px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/30 focus:outline-none focus:border-[#D7E2EA]"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5 text-xs uppercase tracking-widest text-[#D7E2EA]/70">
                    Email
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@studio.com"
                      className="rounded-2xl border border-[#D7E2EA]/25 bg-white/5 px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/30 focus:outline-none focus:border-[#D7E2EA]"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5 text-xs uppercase tracking-widest text-[#D7E2EA]/70">
                  Discipline
                  <select
                    value={scope}
                    onChange={(e) => setScope(e.target.value)}
                    className="rounded-2xl border border-[#D7E2EA]/25 bg-[#151515] px-4 py-3 text-sm text-[#D7E2EA] focus:outline-none focus:border-[#D7E2EA]"
                  >
                    <option value="3D Modeling">01 · 3D Modeling</option>
                    <option value="Rendering">02 · Rendering</option>
                    <option value="Motion Design">03 · Motion Design</option>
                    <option value="Branding">04 · Branding</option>
                    <option value="Web Design">05 · Web Design</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5 text-xs uppercase tracking-widest text-[#D7E2EA]/70">
                  Project Brief
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your timeline, visual direction, and goals..."
                    className="rounded-2xl border border-[#D7E2EA]/25 bg-white/5 px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/30 focus:outline-none focus:border-[#D7E2EA] resize-none"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/75 hover:text-[#D7E2EA] transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied hello@mina3d.studio' : 'hello@mina3d.studio'}
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-xs sm:text-sm font-medium uppercase tracking-widest text-white cursor-pointer transition-transform duration-200 hover:scale-[1.03]"
                    style={{
                      background:
                        'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                      outline: '2px solid #FFFFFF',
                      outlineOffset: '-3px',
                    }}
                  >
                    <Send className="w-4 h-4" />
                    Send Brief
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

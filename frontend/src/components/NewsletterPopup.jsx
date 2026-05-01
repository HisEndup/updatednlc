import React, { useEffect, useState } from 'react';
import { X, Mail } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

export default function NewsletterPopup() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    const seen = sessionStorage.getItem('nlc_newsletter_seen');
    if (seen) return;
    const t = setTimeout(() => setOpen(true), 7000);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    sessionStorage.setItem('nlc_newsletter_seen', '1');
    setOpen(false);
  };

  const submit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      toast({ title: 'Enter a valid email' });
      return;
    }
    toast({ title: 'Welcome to the family!', description: 'You are subscribed to New Life Church updates.' });
    close();
    setEmail('');
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={close} />
      <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#0f0f12] p-7 shadow-2xl">
        <button
          onClick={close}
          aria-label="Close"
          className="absolute top-3 right-3 h-9 w-9 rounded-full bg-white/5 text-white/70 hover:bg-white/10 hover:text-white flex items-center justify-center"
        >
          <X size={16} />
        </button>
        <div className="h-11 w-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80">
          <Mail size={18} />
        </div>
        <h3 className="mt-4 font-serif-display text-2xl text-white">Stay Connected</h3>
        <p className="mt-2 text-white/60 text-sm">
          Get the latest sermons, events, prayer requests & mission updates from New Life Church — straight to your inbox.
        </p>
        <form onSubmit={submit} className="mt-5 flex items-center bg-white/5 border border-white/10 rounded-full overflow-hidden focus-within:border-white/30">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder-white/40 outline-none"
          />
          <button
            type="submit"
            className="mr-1 px-5 py-2 text-sm rounded-full bg-white text-black hover:bg-white/90 transition-colors"
          >
            Subscribe
          </button>
        </form>
        <p className="mt-3 text-[11px] text-white/40">No spam. Unsubscribe anytime.</p>
      </div>
    </div>
  );
}

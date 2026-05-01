import React, { useState } from 'react';
import { Mail, MapPin, Facebook, Youtube, Instagram, Send } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { siteInfo } from '../mock';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [subscribe, setSubscribe] = useState(true);
  const { toast } = useToast();

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email.includes('@') || !form.message) {
      toast({ title: 'Please complete the form', description: 'Name, email, and message are required.' });
      return;
    }
    const saved = JSON.parse(localStorage.getItem('nlc_messages') || '[]');
    saved.push({ ...form, subscribe, at: new Date().toISOString() });
    localStorage.setItem('nlc_messages', JSON.stringify(saved));
    toast({ title: 'Message sent!', description: 'Thanks for reaching out. We\u2019ll be in touch soon.' });
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div>
      <section className="pt-36 md:pt-44 px-4 md:px-8 pb-12">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-6">Contact</div>
          <h1 className="font-serif-display text-5xl md:text-7xl text-white leading-[1.02]">Let’s Connect</h1>
          <p className="mt-6 max-w-2xl text-white/70 text-lg leading-relaxed">
            Questions, prayer requests, or ready to plan a visit? We’d love to hear from you.
          </p>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-24">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-5 gap-5">
          <div className="md:col-span-2 rounded-[22px] border border-white/10 bg-[#0d0d10] p-8 md:p-10">
            <h3 className="font-serif-display text-2xl md:text-3xl text-white">Reach us directly</h3>
            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80"><MapPin size={16} /></div>
                <div>
                  <div className="text-white/50 text-xs uppercase tracking-wider">Address</div>
                  <div className="text-white mt-1">{siteInfo.address}</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80"><Mail size={16} /></div>
                <div>
                  <div className="text-white/50 text-xs uppercase tracking-wider">Email</div>
                  <a href={`mailto:${siteInfo.email}`} className="text-white mt-1 hover:text-white/70 block">{siteInfo.email}</a>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <div className="text-white/50 text-xs uppercase tracking-wider">Follow Us</div>
              <div className="mt-3 flex items-center gap-3">
                {[
                  { icon: Facebook, href: siteInfo.socials.facebook },
                  { icon: Youtube, href: siteInfo.socials.youtube },
                  { icon: Instagram, href: siteInfo.socials.instagram },
                ].map(({ icon: Icon, href }, i) => (
                  <a key={i} href={href} target="_blank" rel="noreferrer" className="h-10 w-10 rounded-full border border-white/10 text-white/80 flex items-center justify-center hover:bg-white/5 hover:text-white transition-colors">
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={submit} className="md:col-span-3 rounded-[22px] border border-white/10 bg-[#0d0d10] p-8 md:p-10">
            <h3 className="font-serif-display text-2xl md:text-3xl text-white">Send us a message</h3>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-white/50 text-xs uppercase tracking-wider">Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 outline-none focus:border-white/30" placeholder="Your name" />
              </div>
              <div>
                <label className="text-white/50 text-xs uppercase tracking-wider">Email</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 outline-none focus:border-white/30" placeholder="you@example.com" />
              </div>
            </div>
            <div className="mt-4">
              <label className="text-white/50 text-xs uppercase tracking-wider">Subject</label>
              <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 outline-none focus:border-white/30" placeholder="How can we help?" />
            </div>
            <div className="mt-4">
              <label className="text-white/50 text-xs uppercase tracking-wider">Message</label>
              <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={5} className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 outline-none focus:border-white/30 resize-none" placeholder="Write your message…" />
            </div>
            <label className="mt-4 inline-flex items-center gap-2 text-white/70 text-sm select-none cursor-pointer">
              <input type="checkbox" checked={subscribe} onChange={(e) => setSubscribe(e.target.checked)} className="accent-white" />
              Subscribe me to the newsletter
            </label>
            <div className="mt-6">
              <button type="submit" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90">
                <Send size={14} /> Send Message
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

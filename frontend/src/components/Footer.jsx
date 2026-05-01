import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Youtube, Instagram, ArrowRight } from 'lucide-react';
import { siteInfo } from '../mock';
import { useToast } from '../hooks/use-toast';

const columns = [
  { title: 'Groups', to: '/about' },
  { title: 'Sermons', to: '/sermons' },
  { title: 'Ministries', to: '/about' },
  { title: 'Watch', to: '/sermons' },
  { title: 'Plan A Visit', to: '/visit' },
  { title: 'About', to: '/about' },
  { title: 'Leadership', to: '/leadership' },
  { title: 'Give', to: '/give' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const submit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      toast({ title: 'Enter a valid email', description: 'Please provide a valid email address.' });
      return;
    }
    toast({ title: 'Subscribed!', description: 'You are now on our newsletter. Welcome to the family.' });
    setEmail('');
  };

  return (
    <footer className="relative mt-24 border-t border-white/5 bg-[#08080a]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <img src={siteInfo.logoWhite} alt="New Life Church" className="h-14 w-auto logo-white" />
            <p className="mt-6 text-white/60 leading-relaxed max-w-sm">
              A Christ-centered, Spirit-empowered church where lives are transformed, families are restored, and communities are renewed.
            </p>
            <div className="mt-6 text-sm text-white/70">
              <div>{siteInfo.address}</div>
              <a href={`mailto:${siteInfo.email}`} className="hover:text-white">{siteInfo.email}</a>
            </div>
            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: Facebook, href: siteInfo.socials.facebook },
                { icon: Youtube, href: siteInfo.socials.youtube },
                { icon: Instagram, href: siteInfo.socials.instagram },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="h-10 w-10 rounded-full border border-white/10 text-white/80 flex items-center justify-center hover:bg-white/5 hover:text-white transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 grid grid-cols-2 gap-y-3 gap-x-8">
            {columns.map((c) => (
              <Link
                key={c.title}
                to={c.to}
                className="text-white/70 hover:text-white font-medium uppercase tracking-wider text-xs"
              >
                {c.title}
              </Link>
            ))}
          </div>

          <div className="md:col-span-3">
            <h5 className="text-white/50 text-xs uppercase tracking-[0.22em]">Newsletter</h5>
            <p className="mt-3 text-white/70 text-sm">Church announcements, sermons, events, mission updates & prayer requests.</p>
            <form onSubmit={submit} className="mt-4 flex items-center bg-white/5 border border-white/10 rounded-full overflow-hidden focus-within:border-white/30">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder-white/40 outline-none"
              />
              <button
                type="submit"
                className="h-10 w-10 mr-1 rounded-full bg-white text-black flex items-center justify-center hover:bg-white/90 transition-colors"
                aria-label="Subscribe"
              >
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <div>© {new Date().getFullYear()} New Life Church. All rights reserved.</div>
          <div className="flex items-center gap-5">
            <Link to="/contact" className="hover:text-white/80">Contact</Link>
            <a href="#" className="hover:text-white/80">Privacy</a>
            <a href="#" className="hover:text-white/80">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

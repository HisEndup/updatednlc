import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Youtube, Instagram, Mail } from 'lucide-react';
import { siteInfo } from '../mock';
import { useToast } from '../hooks/use-toast';

const columns = [
  { title: 'Home', to: '/' },
  { title: 'About', to: '/about' },
  { title: 'Team', to: '/leadership' },
  { title: 'Ministries', to: '/about' },
  { title: 'Visit', to: '/visit' },
  { title: 'Give', to: '/give' },
  { title: 'Blog', to: '/sermons' },
  { title: 'Contact', to: '/contact' },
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
    <footer className="relative mt-24 px-4 md:px-6 pb-6">
      <div className="mx-auto max-w-[1500px] rounded-[28px] overflow-hidden" style={{ background: '#5a1620' }}>
        <div className="px-6 md:px-14 pt-14 pb-10">
          <div className="grid md:grid-cols-12 gap-10">
            {/* Brand */}
            <div className="md:col-span-4">
              <div className="flex items-center gap-3">
                <img src={siteInfo.logoWhite} alt="New Life Church" className="h-14 w-14 rounded-md object-cover" />
                <div className="leading-tight">
                  <div className="text-white font-display text-2xl tracking-tight">NEW LIFE</div>
                  <div className="text-white/70 text-xs tracking-[0.32em] mt-1">CHURCH</div>
                </div>
              </div>
              <p className="mt-7 text-white/75 leading-relaxed max-w-sm">
                A Christ-centered, Spirit-empowered church where lives are transformed, families are restored, and communities are renewed.
              </p>
              <div className="mt-7 flex items-center gap-3">
                {[
                  { icon: Facebook, href: siteInfo.socials.facebook, label: 'Facebook' },
                  { icon: Youtube, href: siteInfo.socials.youtube, label: 'YouTube' },
                  { icon: Instagram, href: siteInfo.socials.instagram, label: 'Instagram' },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="h-11 w-11 rounded-full bg-white/10 border border-white/15 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Explore */}
            <div className="md:col-span-3">
              <h5 className="text-white/70 text-[11px] uppercase tracking-[0.32em]">Explore</h5>
              <ul className="mt-6 space-y-4">
                {columns.map((c) => (
                  <li key={c.title}>
                    <Link to={c.to} className="text-white/85 hover:text-white text-[15px]">
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter + contact */}
            <div className="md:col-span-5">
              <h5 className="text-white/70 text-[11px] uppercase tracking-[0.32em]">Newsletter</h5>
              <p className="mt-5 text-white/75 text-[15px] leading-relaxed max-w-md">
                Church announcements, sermons, events, mission updates and prayer requests.
              </p>
              <form
                onSubmit={submit}
                className="mt-5 flex items-center bg-white/5 border border-white/15 rounded-full overflow-hidden focus-within:border-white/40 max-w-md"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="flex-1 bg-transparent px-5 py-3.5 text-[15px] text-white placeholder-white/50 outline-none"
                />
                <button
                  type="submit"
                  className="m-1 px-5 py-2.5 rounded-full bg-white text-[#5a1620] text-sm font-medium hover:bg-white/90 transition-colors inline-flex items-center gap-2"
                >
                  <Mail size={14} /> Subscribe
                </button>
              </form>

              <div className="mt-8 text-white/85 text-[15px] leading-7">
                <div>530 Big Spring Rd</div>
                <div>New Cumberland, PA 17070, USA</div>
                <a href={`mailto:${siteInfo.email}`} className="block mt-3 hover:text-white">
                  {siteInfo.email}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14 border-t border-white/15 pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-[13px] text-white/70">
            <div>© {new Date().getFullYear()} New Life Church. All rights reserved.</div>
            <div className="flex items-center gap-6">
              <span>Christ-centered. Spirit-empowered.</span>
            </div>
          </div>

          <div className="mt-3 text-[12px] text-white/60">
            Website developed by{' '}
            <a
              href="https://elevatetech.bt/"
              target="_blank"
              rel="noreferrer"
              className="text-white/90 hover:text-white underline-offset-4 hover:underline"
            >
              Elevate Tech
            </a>
            .
          </div>
        </div>
      </div>
    </footer>
  );
}

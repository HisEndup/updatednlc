import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteInfo } from '../mock';

const primaryLinks = [
  { label: 'Sermons', to: '/sermons' },
  { label: 'Give', to: '/give' },
  { label: 'Visit', to: '/visit' },
  { label: 'About', to: '/about' },
];

const drawerSections = [
  {
    title: 'Get Connected',
    items: [
      { label: 'Plan Your Visit', to: '/visit', hint: 'What to expect on Sunday.' },
      { label: 'Ministries', to: '/about', hint: 'Find the ministry made for you.' },
      { label: 'Sermons', to: '/sermons', hint: 'Catch up anytime you want.' },
      { label: 'Contact', to: '/contact', hint: "Let's start a conversation." },
    ],
  },
  {
    title: 'Discover',
    items: [
      { label: 'About New Life Church', to: '/about', hint: 'See who we are and why.' },
      { label: 'Leadership Team', to: '/leadership', hint: 'Meet our pastors & team.' },
      { label: 'Give', to: '/give', hint: 'Support the mission.' },
    ],
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 px-4 md:px-8 pt-4 md:pt-6 transition-all duration-500 ${
          scrolled ? 'pt-3 md:pt-4' : ''
        }`}
      >
        <div className="mx-auto max-w-[1400px] flex items-center justify-between">
          {/* Left: Menu button + Logo */}
          <div className="flex items-center gap-4">
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="h-11 w-11 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 text-white/90 flex items-center justify-center hover:bg-black/60 hover:border-white/20 transition-colors"
            >
              <Menu size={18} />
            </button>
            <Link to="/" className="flex items-center gap-2">
              <img
                src={siteInfo.logoWhite}
                alt="New Life Church"
                className="h-10 md:h-12 w-auto logo-white"
              />
            </Link>
          </div>

          {/* Right: Pill nav */}
          <nav className="hidden md:flex items-center gap-1 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 px-2 py-1.5">
            {primaryLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`nav-link px-4 py-2 text-[13.5px] tracking-wide text-white/85 hover:text-white rounded-full transition-colors ${
                  pathname === l.to ? 'text-white bg-white/5' : ''
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Fullscreen Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-500 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
          onClick={() => setOpen(false)}
        />
        <div
          className={`relative h-full w-full overflow-y-auto transition-transform duration-500 ${
            open ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-8">
            <div className="flex items-center justify-between">
              <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-2">
                <img src={siteInfo.logoWhite} alt="New Life Church" className="h-12 w-auto logo-white" />
              </Link>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="h-11 w-11 rounded-full bg-white/5 border border-white/10 text-white flex items-center justify-center hover:bg-white/10"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-14 grid md:grid-cols-2 gap-12 md:gap-20">
              {drawerSections.map((section) => (
                <div key={section.title}>
                  <h4 className="text-white/50 text-xs uppercase tracking-[0.22em] mb-6">
                    {section.title}
                  </h4>
                  <ul className="space-y-5">
                    {section.items.map((it) => (
                      <li key={it.label}>
                        <Link
                          to={it.to}
                          onClick={() => setOpen(false)}
                          className="group inline-block"
                        >
                          <div className="font-serif-display text-3xl md:text-4xl text-white group-hover:text-white/70 transition-colors">
                            {it.label}
                          </div>
                          <div className="text-white/50 text-sm mt-1">{it.hint}</div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-16 border-t border-white/10 pt-8 grid md:grid-cols-2 gap-8 text-sm text-white/60">
              <div>
                <div className="text-white/80">{siteInfo.address}</div>
                <a className="hover:text-white" href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
              </div>
              <div className="flex md:justify-end gap-5">
                <a href={siteInfo.socials.facebook} className="hover:text-white" target="_blank" rel="noreferrer">Facebook</a>
                <a href={siteInfo.socials.youtube} className="hover:text-white" target="_blank" rel="noreferrer">YouTube</a>
                <a href={siteInfo.socials.instagram} className="hover:text-white" target="_blank" rel="noreferrer">Instagram</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

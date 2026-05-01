import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Heart, Sparkles, Users, Phone, ArrowRight } from 'lucide-react';
import { siteInfo } from '../mock';

const expectItems = [
  { icon: Sparkles, title: 'Biblical Preaching', text: "Clear, Christ-centered teaching from God's Word." },
  { icon: Heart, title: 'Spirit-Filled Worship', text: 'A worship experience that invites the presence of God.' },
  { icon: Users, title: 'Friendly Church Family', text: "You'll be welcomed by real people who love Jesus." },
  { icon: Clock, title: 'Prayer Support', text: 'Our team is ready to stand with you in prayer.' },
];

export default function Visit() {
  return (
    <div>
      <section className="pt-36 md:pt-44 px-4 md:px-8 pb-12">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-6">Plan Your Visit</div>
          <h1 className="font-serif-display text-5xl md:text-7xl text-white leading-[1.02]">Visit New Life Church</h1>
          <p className="mt-6 max-w-2xl text-white/70 text-lg leading-relaxed">
            We would be honored to have you join us this Sunday. Here’s everything you need to know before you come.
          </p>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-16">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 gap-5">
          <div className="rounded-[22px] border border-white/10 bg-[#0d0d10] p-8 md:p-10">
            <div className="flex items-center gap-3 text-white/60 text-xs uppercase tracking-[0.22em]">
              <MapPin size={14} /> Location
            </div>
            <div className="mt-3 font-serif-display text-2xl md:text-3xl text-white leading-snug">{siteInfo.address}</div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={siteInfo.mapLink}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90"
              >
                Get Directions
              </a>
              <Link to="/contact" className="px-5 py-2.5 rounded-full border border-white/20 text-white text-sm hover:bg-white/5 inline-flex items-center gap-2">
                Contact Us <ArrowRight size={14} />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="text-white/50 text-xs uppercase tracking-wider">Sunday Service</div>
                <div className="text-white mt-1 text-lg font-serif-display">10:30 AM</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="text-white/50 text-xs uppercase tracking-wider">Midweek</div>
                <div className="text-white mt-1 text-lg font-serif-display">Wed · 7:00 PM</div>
              </div>
            </div>
          </div>

          <div className="rounded-[22px] border border-white/10 bg-[#0d0d10] overflow-hidden">
            <iframe
              title="Church Location"
              src={`https://www.google.com/maps?q=${encodeURIComponent(siteInfo.address)}&output=embed`}
              className="w-full h-full min-h-[360px]"
              style={{ border: 0, filter: 'grayscale(1) invert(0.92) contrast(0.85)' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-24">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-4">What to Expect</div>
          <h2 className="font-serif-display text-3xl md:text-5xl text-white leading-[1.05] max-w-2xl">A real, welcoming, Christ-centered service.</h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {expectItems.map(({ icon: Icon, title, text }) => (
              <div key={title} className="nlc-card rounded-2xl p-6 border border-white/10 bg-[#0d0d10]">
                <div className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80">
                  <Icon size={16} />
                </div>
                <h3 className="mt-5 font-serif-display text-xl text-white">{title}</h3>
                <p className="mt-2 text-sm text-white/60 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-20">
        <div className="max-w-[1200px] mx-auto rounded-[22px] border border-white/10 bg-[#0d0d10] p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-serif-display text-3xl md:text-4xl text-white">Questions before you come?</h3>
            <p className="mt-3 text-white/60 max-w-md">We’d love to help you plan your first visit. Reach out any time.</p>
          </div>
          <div className="flex items-center gap-3">
            <a href={`mailto:${siteInfo.email}`} className="px-5 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90">Email Us</a>
            <Link to="/contact" className="px-5 py-3 rounded-full border border-white/20 text-white text-sm hover:bg-white/5 inline-flex items-center gap-2">
              <Phone size={14} /> Contact
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

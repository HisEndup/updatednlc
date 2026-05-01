import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Users, Heart, Globe2 } from 'lucide-react';
import { ministries, galleryImages } from '../mock';

const pillars = [
  { icon: BookOpen, title: 'Preach', text: "Preaching God's Word with truth and clarity." },
  { icon: Users, title: 'Equip', text: 'Equipping believers to grow in faith and community.' },
  { icon: Heart, title: 'Love', text: "Caring for one another through Christ's love." },
  { icon: Globe2, title: 'Reach', text: 'Impacting our city and nations through outreach.' },
];

export default function About() {
  return (
    <div>
      <section className="pt-36 md:pt-44 px-4 md:px-8 pb-16 relative overflow-hidden">
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          <div className="polaroid absolute floaty" style={{ top: '12%', right: '4%', width: 230, height: 170, transform: 'rotate(5deg)' }}>
            <img src={galleryImages[0]} alt="" />
          </div>
          <div className="polaroid absolute floaty-2" style={{ bottom: '10%', right: '18%', width: 200, height: 260, transform: 'rotate(-6deg)' }}>
            <img src={galleryImages[2]} alt="" />
          </div>
        </div>
        <div className="relative max-w-[1200px] mx-auto">
          <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-6">About</div>
          <h1 className="font-serif-display text-5xl md:text-7xl text-white leading-[0.95]">About New Life Church</h1>
          <p className="mt-6 max-w-2xl text-white/70 text-lg leading-relaxed">
            New Life Church exists to connect people to God through His Word — transforming lives in Harrisburg, impacting Nepal, and reaching the world through media ministry, Bible training, and discipleship. We are more than a church building; we are a movement of believers committed to sharing the hope of Christ locally and globally.
          </p>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-20">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.slice(0, 4).map((src, i) => (
            <div key={i} className={`overflow-hidden rounded-2xl border border-white/10 ${i === 1 ? 'md:-translate-y-6' : ''} ${i === 3 ? 'md:translate-y-6' : ''}`}>
              <img src={src} alt="" className="w-full h-full aspect-[4/5] object-cover hover:scale-[1.05] transition-transform duration-700" />
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 md:px-8 pb-20">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 gap-5">
          <div className="rounded-[22px] border border-white/10 bg-[#0d0d10] p-8 md:p-12">
            <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-4">Vision</div>
            <h2 className="font-serif-display text-3xl md:text-4xl text-white leading-[1.1]">A Christ-centered, Spirit-empowered church.</h2>
            <p className="mt-5 text-white/70 leading-relaxed">
              To see lives transformed, families restored, and communities renewed through the gospel of Jesus Christ — raising up disciples who live with purpose, walk in truth, and impact the world for God’s glory.
            </p>
          </div>
          <div className="rounded-[22px] border border-white/10 bg-[#0d0d10] p-8 md:p-12">
            <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-4">Mission</div>
            <h2 className="font-serif-display text-3xl md:text-4xl text-white leading-[1.1]">Leading people into a life-changing relationship with Jesus Christ.</h2>
            <ul className="mt-5 space-y-3 text-white/70">
              {[
                "Preaching God’s Word with truth and clarity",
                'Equipping believers to grow in faith',
                'Building a strong, loving, and authentic community',
                'Reaching the lost with hope and salvation',
                'Making disciples who follow Jesus wholeheartedly',
                'Developing leaders who serve with humility and integrity',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/60" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 py-20">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-6">Our History</div>
          <h2 className="font-serif-display text-3xl md:text-5xl text-white leading-[1.05] max-w-3xl">
            From Harrisburg to Nepal — a story of faith, truth, and expanding reach.
          </h2>
          <p className="mt-6 text-white/70 max-w-3xl leading-relaxed">
            New Life Church was established to connect people to God through His Word and to proclaim the life-changing gospel of Jesus Christ. Through local ministry and global missions, we are committed to equipping believers and spreading the truth of Scripture worldwide.
          </p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {pillars.map(({ icon: Icon, title, text }) => (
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

      <section className="px-4 md:px-8 py-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-3">Ministries</div>
              <h2 className="font-serif-display text-3xl md:text-5xl text-white">A ministry for every season of life.</h2>
            </div>
            <Link to="/leadership" className="hidden md:inline-flex items-center gap-2 text-white/70 hover:text-white text-sm">Meet the team <ArrowRight size={14} /></Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ministries.map((m) => (
              <div key={m.id} className="nlc-card rounded-2xl border border-white/10 bg-[#0d0d10] overflow-hidden p-3">
                <div className="aspect-[16/11] rounded-xl overflow-hidden">
                  <img src={m.image} alt={m.title} className="w-full h-full object-cover hover:scale-[1.05] transition-transform duration-700" />
                </div>
                <div className="p-4 pt-5">
                  <h3 className="font-serif-display text-2xl text-white">{m.title}</h3>
                  <p className="mt-2 text-white/60 text-sm leading-relaxed">{m.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-20">
        <div className="max-w-[1200px] mx-auto rounded-[22px] border border-white/10 bg-[#0d0d10] p-10 md:p-16 text-center">
          <h3 className="font-serif-display text-3xl md:text-5xl text-white">Ready to take the next step?</h3>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">Whether you’re exploring faith or ready to get plugged in, we’d love to walk with you.</p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <Link to="/visit" className="px-6 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90">Plan Your Visit</Link>
            <Link to="/contact" className="px-6 py-3 rounded-full border border-white/20 text-white text-sm hover:bg-white/5">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

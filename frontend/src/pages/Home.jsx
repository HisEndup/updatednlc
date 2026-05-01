import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight, Calendar, MapPin, Clock } from 'lucide-react';
import { heroSlides, ministries, upcomingEvents, siteInfo, galleryImages } from '../mock';

function HeroSlider() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % heroSlides.length), 7000);
    return () => clearInterval(t);
  }, []);
  const slide = heroSlides[i];
  return (
    <section className="relative pt-28 md:pt-32 px-4 md:px-8">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[22px] h-[78vh] min-h-[560px]">
        {heroSlides.map((s, idx) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${idx === i ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={s.image} alt={s.title} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/30" />
          </div>
        ))}

        <div className="relative z-10 h-full flex items-end md:items-center">
          <div className="p-8 md:p-16 max-w-2xl">
            <div className="text-white/70 text-sm uppercase tracking-[0.25em] mb-4">{slide.subtitle}</div>
            <h1 className="font-serif-display text-4xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.02]">
              {slide.title}
            </h1>
            <p className="mt-5 text-white/80 text-base md:text-lg leading-relaxed max-w-xl">
              {slide.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to={slide.primaryCta.href}
                className="px-6 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors"
              >
                {slide.primaryCta.label}
              </Link>
              <Link
                to={slide.secondaryCta.href}
                className="px-6 py-3 rounded-full border border-white/30 text-white text-sm font-medium hover:bg-white/10 transition-colors inline-flex items-center gap-2"
              >
                {slide.secondaryCta.label} <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        <button
          onClick={() => setI((p) => (p - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full bg-black/40 border border-white/20 text-white flex items-center justify-center hover:bg-black/60"
          aria-label="Previous"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => setI((p) => (p + 1) % heroSlides.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full bg-black/40 border border-white/20 text-white flex items-center justify-center hover:bg-black/60"
          aria-label="Next"
        >
          <ChevronRight size={18} />
        </button>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${idx === i ? 'w-8 bg-white' : 'w-3 bg-white/40'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function WordReveal({ text }) {
  const ref = useRef(null);
  const [lit, setLit] = useState(0);
  const words = text.split(' ');
  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height * 0.6)));
      setLit(Math.floor(progress * words.length));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [words.length]);
  return (
    <p ref={ref} className="word-reveal font-serif-display text-3xl md:text-5xl lg:text-6xl leading-[1.15] text-white/30">
      {words.map((w, idx) => (
        <span key={idx} className={idx < lit ? 'lit' : ''}>{w}</span>
      ))}
    </p>
  );
}

function MissionSection() {
  const imgs = [
    { src: 'https://customer-assets.emergentagent.com/job_nlc-worship/artifacts/eho5qv2n_645512344_1355560749949334_146063201305502999_n.jpg', cls: 'floaty', style: { top: '6%', left: '2%', width: 220, height: 150, transform: 'rotate(-7deg)' } },
    { src: 'https://customer-assets.emergentagent.com/job_nlc-worship/artifacts/37zuevix_652997270_1366646235507452_3283104014089573213_n.jpg', cls: 'floaty-2', style: { top: '4%', right: '3%', width: 260, height: 170, transform: 'rotate(6deg)' } },
    { src: 'https://customer-assets.emergentagent.com/job_nlc-worship/artifacts/pwfl952g_645935931_1355560959949313_5665676378930649808_n.jpg', cls: 'floaty-3', style: { bottom: '8%', left: '4%', width: 200, height: 260, transform: 'rotate(-4deg)' } },
    { src: 'https://customer-assets.emergentagent.com/job_nlc-worship/artifacts/2vcr1ozv_651071813_1366645995507476_8304784722812669326_n.jpg', cls: 'floaty', style: { bottom: '2%', right: '2%', width: 230, height: 180, transform: 'rotate(5deg)' } },
  ];
  return (
    <section className="relative px-4 md:px-8 py-28 md:py-40 overflow-hidden">
      <div className="hidden md:block absolute inset-0 pointer-events-none">
        {imgs.map((im, i) => (
          <div key={i} className={`polaroid absolute ${im.cls}`} style={im.style}>
            <img src={im.src} alt="community" />
          </div>
        ))}
      </div>
      <div className="relative max-w-[1200px] mx-auto">
        <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-8 text-center">Our Mission</div>
        <div className="md:px-24 lg:px-40">
          <WordReveal text="We exist to share Christ with those who don't know Him and lead those who do into a growing relationship with Him." />
        </div>
        <div className="mt-10 flex flex-wrap gap-3 justify-center">
          <Link to="/about" className="px-6 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors">Learn More</Link>
          <Link to="/contact" className="px-6 py-3 rounded-full border border-white/20 text-white text-sm hover:bg-white/5 transition-colors inline-flex items-center gap-2">Get Connected <ArrowRight size={14} /></Link>
        </div>
      </div>
    </section>
  );
}

function JoinSundaySection() {
  return (
    <section className="px-4 md:px-8">
      <div className="max-w-[1400px] mx-auto rounded-[22px] bg-[#0d0d10] border border-white/5 p-8 md:p-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-4">Join Us Sunday</div>
          <h2 className="font-serif-display text-4xl md:text-5xl text-white leading-[1.05]">Experience New Life this Sunday</h2>
          <p className="mt-5 text-white/70 leading-relaxed max-w-lg">
            Join us for biblical preaching, Spirit-filled worship, and a friendly church family. Nepali translation available during our services.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/visit" className="px-5 py-2.5 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90">10:30 AM Service</Link>
            <Link to="/visit" className="px-5 py-2.5 rounded-full border border-white/20 text-white text-sm hover:bg-white/5">Plan Your Visit</Link>
          </div>
        </div>
        <div className="space-y-3">
          {[
            { icon: Clock, label: 'Sunday Service', value: '10:30 AM' },
            { icon: MapPin, label: 'Location', value: siteInfo.address },
            { icon: Calendar, label: 'Midweek Bible Study', value: 'Wednesdays · 7:00 PM' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-4 p-5 rounded-2xl border border-white/5 bg-white/[0.02]">
              <div className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80">
                <Icon size={16} />
              </div>
              <div>
                <div className="text-white/50 text-xs uppercase tracking-wider">{label}</div>
                <div className="text-white mt-1">{value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MinistriesSection() {
  return (
    <section className="px-4 md:px-8 py-24">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-3">Ministries</div>
            <h2 className="font-serif-display text-3xl md:text-5xl text-white">Find your place</h2>
          </div>
          <Link to="/about" className="hidden md:inline-flex items-center gap-2 text-white/70 hover:text-white text-sm">See all ministries <ArrowRight size={14} /></Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ministries.map((m) => (
            <div key={m.id} className="nlc-card rounded-2xl border border-white/10 bg-[#0d0d10] overflow-hidden p-3">
              <div className="aspect-[16/11] rounded-xl overflow-hidden">
                <img src={m.image} alt={m.title} className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-700" />
              </div>
              <div className="p-4 pt-5">
                <h3 className="font-serif-display text-2xl text-white">{m.title}</h3>
                <p className="mt-2 text-white/60 text-sm leading-relaxed">{m.description}</p>
                <button className="mt-4 px-4 py-2 rounded-full text-xs uppercase tracking-wider border border-white/15 text-white hover:bg-white/5">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ComingUpSection() {
  return (
    <section className="px-4 md:px-8 pb-24">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-3">Events</div>
            <h2 className="font-serif-display text-3xl md:text-5xl text-white">What's Coming Up</h2>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {upcomingEvents.map((e) => (
            <div key={e.id} className="nlc-card rounded-2xl overflow-hidden border border-white/10 bg-[#0d0d10]">
              <div className="aspect-square overflow-hidden">
                <img src={e.image} alt={e.title} className="w-full h-full object-cover hover:scale-[1.05] transition-transform duration-700" />
              </div>
              <div className="p-5">
                <div className="text-white/50 text-xs uppercase tracking-wider">{e.date}</div>
                <h3 className="mt-2 text-white text-lg font-medium">{e.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section className="px-4 md:px-8 pb-24">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-3">Life at New Life</div>
            <h2 className="font-serif-display text-3xl md:text-5xl text-white">Moments from our family.</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.map((src, i) => (
            <div key={i} className={`overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d10] ${i % 3 === 0 ? 'row-span-2 aspect-[3/4]' : 'aspect-square'}`}>
              <img src={src} alt="life" className="w-full h-full object-cover hover:scale-[1.05] transition-transform duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div>
      <HeroSlider />
      <MissionSection />
      <JoinSundaySection />
      <MinistriesSection />
      <GallerySection />
      <ComingUpSection />
    </div>
  );
}

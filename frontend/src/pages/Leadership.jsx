import React, { useMemo, useRef } from 'react';
import { ChevronLeft, ChevronRight, User } from 'lucide-react';
import { leadPastor, teamGroups, galleryImages } from '../mock';

function PortraitCard({ name, role, photo, bio }) {
  if (!photo) {
    const initials = name
      .replace(/Pastor|Mr\.|Ps\.|Elder|Evangelist/gi, '')
      .trim()
      .split(' ')
      .map((w) => w[0])
      .slice(0, 2)
      .join('');
    return (
      <div className="snap-start shrink-0 w-[72vw] sm:w-[44vw] md:w-[300px] lg:w-[320px] aspect-[3/5] rounded-3xl overflow-hidden relative border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02]">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3 text-white/30">
            <User size={48} strokeWidth={1.2} />
            <div className="font-serif-display text-3xl text-white/50 tracking-wider">{initials}</div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
          <div className="text-white text-xl font-semibold leading-tight">{name}</div>
          <div className="text-white/70 text-sm mt-1">{role}</div>
          {bio && <div className="text-white/60 text-xs mt-2 leading-relaxed line-clamp-2">{bio}</div>}
        </div>
      </div>
    );
  }
  return (
    <div className="snap-start shrink-0 w-[72vw] sm:w-[44vw] md:w-[300px] lg:w-[320px] aspect-[3/5] rounded-3xl overflow-hidden relative border border-white/10 bg-[#0d0d10] group">
      <img
        src={photo}
        alt={name}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <div className="text-white text-xl md:text-2xl font-semibold leading-tight">{name}</div>
        <div className="text-white/80 text-sm mt-1">{role}</div>
        {bio && <div className="text-white/70 text-xs mt-2 leading-relaxed line-clamp-3">{bio}</div>}
      </div>
    </div>
  );
}

function TeamCarousel({ members }) {
  const scrollerRef = useRef(null);
  const scrollBy = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector('[data-card]');
    const step = card ? card.getBoundingClientRect().width + 20 : 320;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };
  return (
    <div className="relative">
      <div
        ref={scrollerRef}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 px-4 md:px-8"
        style={{ scrollbarWidth: 'none' }}
      >
        <style>{`.team-scroll::-webkit-scrollbar{display:none}`}</style>
        {members.map((m, i) => (
          <div data-card key={`${m.name}-${i}`}>
            <PortraitCard {...m} />
          </div>
        ))}
        <div className="shrink-0 w-4" />
      </div>

      <button
        aria-label="Previous"
        onClick={() => scrollBy(-1)}
        className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/70 border border-white/15 text-white items-center justify-center hover:bg-black/90 backdrop-blur"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        aria-label="Next"
        onClick={() => scrollBy(1)}
        className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/70 border border-white/15 text-white items-center justify-center hover:bg-black/90 backdrop-blur"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}

export default function Leadership() {
  const allMembers = useMemo(() => {
    const lead = [{ name: leadPastor.name, role: leadPastor.role, photo: leadPastor.photo }];
    const rest = teamGroups.flatMap((g) => g.members);
    return [...lead, ...rest];
  }, []);

  return (
    <div>
      <section className="pt-36 md:pt-44 px-4 md:px-8 pb-16 relative overflow-hidden">
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          <div className="polaroid absolute floaty" style={{ top: '14%', right: '6%', width: 220, height: 170, transform: 'rotate(6deg)' }}>
            <img src={galleryImages[1]} alt="" />
          </div>
          <div className="polaroid absolute floaty-3" style={{ bottom: '8%', right: '22%', width: 190, height: 240, transform: 'rotate(-5deg)' }}>
            <img src={galleryImages[3]} alt="" />
          </div>
        </div>
        <div className="relative max-w-[1200px] mx-auto">
          <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-6">Leadership</div>
          <h1 className="font-serif-display text-5xl md:text-7xl text-white leading-[0.95]">Meet Our Team</h1>
          <p className="mt-6 max-w-2xl text-white/70 text-lg leading-relaxed">
            The pastors, elders, and leaders who shepherd, serve, and equip New Life Church.
          </p>
        </div>
      </section>

      {/* Lead Pastor highlight */}
      <section className="px-4 md:px-8 pb-20">
        <div className="max-w-[1200px] mx-auto rounded-[22px] border border-white/10 bg-[#0d0d10] overflow-hidden">
          <div className="grid md:grid-cols-5 gap-0">
            <div className="md:col-span-2 p-6 md:p-8">
              <div className="max-w-sm">
                <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0c]">
                  <img src={leadPastor.photo} alt={leadPastor.name} className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            <div className="md:col-span-3 p-8 md:p-12 border-t md:border-t-0 md:border-l border-white/10">
              <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-3">{leadPastor.role}</div>
              <h2 className="font-serif-display text-3xl md:text-5xl text-white leading-[1.05]">{leadPastor.name}</h2>
              <p className="mt-5 text-white/70 leading-relaxed">{leadPastor.bio}</p>
              {leadPastor.globalMission && (
                <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <div className="text-white/50 text-xs uppercase tracking-[0.22em] mb-2">Global Mission</div>
                  <p className="text-white/80 leading-relaxed">{leadPastor.globalMission}</p>
                </div>
              )}
              <div className="mt-6">
                <div className="text-white/50 text-xs uppercase tracking-[0.22em] mb-3">Deeply committed to</div>
                <ul className="grid sm:grid-cols-2 gap-2 text-white/80 text-sm">
                  {leadPastor.commitments.map((c) => (
                    <li key={c} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-white/60" /> {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal scroll team carousel */}
      <section className="pb-24">
        <div className="max-w-[1500px] mx-auto px-4 md:px-8 mb-8">
          <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-3">Leadership & Ministry Team</div>
          <h2 className="font-serif-display text-3xl md:text-5xl text-white max-w-3xl">
            Faithful servants leading worship, discipleship, care, and ministry.
          </h2>
          <p className="mt-4 text-white/60 max-w-2xl">
            Scroll through the team — pastors, advisors, elders, evangelists, and ministry leaders serving across New Life Church.
          </p>
        </div>
        <TeamCarousel members={allMembers} />
      </section>

      {/* Categories list (text-only, for clarity) */}
      <section className="px-4 md:px-8 pb-24">
        <div className="max-w-[1200px] mx-auto rounded-[22px] border border-white/10 bg-[#0d0d10] p-8 md:p-12">
          <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-6">By Department</div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-6">
            {teamGroups.map((g) => (
              <div key={g.category}>
                <div className="text-white text-sm font-semibold tracking-wide">{g.category}</div>
                <ul className="mt-2 space-y-1">
                  {g.members.map((m) => (
                    <li key={m.name} className="text-white/65 text-sm">
                      {m.name} <span className="text-white/40">— {m.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

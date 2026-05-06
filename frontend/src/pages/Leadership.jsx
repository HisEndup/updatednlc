import React from 'react';
import { User } from 'lucide-react';
import { leadPastor, teamGroups, galleryImages } from '../mock';

function Avatar({ name, photo }) {
  const initials = name
    .replace(/Pastor|Mr\.|Ps\.|Elder|Evangelist/gi, '')
    .trim()
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('');
  if (photo) {
    return (
      <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0c]">
        <img src={photo} alt={name} className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-700" />
      </div>
    );
  }
  return (
    <div className="aspect-[4/5] w-full rounded-2xl bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/10 flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-40" style={{background:'radial-gradient(circle at 50% 30%, rgba(255,255,255,0.08), transparent 60%)'}} />
      <div className="flex flex-col items-center gap-3 text-white/30">
        <User size={40} strokeWidth={1.2} />
        <div className="font-serif-display text-2xl text-white/50 tracking-wider">{initials}</div>
      </div>
    </div>
  );
}

export default function Leadership() {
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
            Our leaders are committed to sound doctrine, faithful preaching, and loving service — shepherding the church with humility and integrity.
          </p>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-20">
        <div className="max-w-[1200px] mx-auto rounded-[22px] border border-white/10 bg-[#0d0d10] overflow-hidden">
          <div className="grid md:grid-cols-5 gap-0">
            <div className="md:col-span-2 p-6 md:p-8">
              <div className="max-w-sm">
                <Avatar name={leadPastor.name} photo={leadPastor.photo} />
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

      <section className="px-4 md:px-8 pb-24">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-3">Leadership & Ministry Team</div>
              <h2 className="font-serif-display text-3xl md:text-5xl text-white">Serving with purpose.</h2>
            </div>
          </div>

          <div className="space-y-14">
            {teamGroups.map((group) => (
              <div key={group.category}>
                <div className="flex items-center gap-4 mb-6">
                  <h3 className="font-serif-display text-2xl md:text-3xl text-white">{group.category}</h3>
                  <div className="h-px flex-1 bg-white/10" />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                  {group.members.map((m) => (
                    <div key={m.name} className="nlc-card rounded-2xl border border-white/10 bg-[#0d0d10] p-3">
                      <Avatar name={m.name} photo={m.photo} />
                      <div className="px-2 pt-4 pb-2">
                        <div className="text-white font-medium text-base leading-tight">{m.name}</div>
                        <div className="text-white/50 text-xs mt-1">{m.role}</div>
                        {m.bio && (
                          <p className="mt-3 text-white/60 text-xs leading-relaxed">{m.bio}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

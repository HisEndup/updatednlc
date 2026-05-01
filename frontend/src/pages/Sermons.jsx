import React, { useState } from 'react';
import { sermons, sermonCategories } from '../mock';
import { Play, Search } from 'lucide-react';

export default function Sermons() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const filtered = sermons.filter(
    (s) => (cat === 'All' || s.category === cat) && (s.title + s.speaker + s.excerpt).toLowerCase().includes(q.toLowerCase())
  );
  return (
    <div>
      <section className="pt-36 md:pt-44 px-4 md:px-8 pb-12">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-6">Sermons & Blog</div>
          <h1 className="font-serif-display text-5xl md:text-7xl text-white leading-[1.02]">Latest Sermons & Resources</h1>
          <p className="mt-6 max-w-2xl text-white/70 text-lg leading-relaxed">
            Catch up on Sunday sermons, Bible teachings, leadership training, devotionals and updates from the mission field.
          </p>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-6">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {sermonCategories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider border transition-colors ${
                  cat === c ? 'bg-white text-black border-white' : 'border-white/15 text-white/70 hover:bg-white/5'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 w-full lg:w-auto">
            <Search size={14} className="text-white/50" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search sermons…"
              className="bg-transparent outline-none text-sm text-white placeholder-white/40 w-full lg:w-72"
            />
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-24">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
          {filtered.map((s) => (
            <article key={s.id} className="nlc-card rounded-2xl border border-white/10 bg-[#0d0d10] overflow-hidden">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={s.image} alt={s.title} className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <button className="absolute bottom-4 left-4 h-11 w-11 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform">
                  <Play size={16} fill="currentColor" />
                </button>
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur text-[10px] uppercase tracking-wider border border-white/15 text-white">
                  {s.category}
                </span>
              </div>
              <div className="p-5">
                <div className="text-white/50 text-xs uppercase tracking-wider">{s.date} · {s.speaker}</div>
                <h3 className="mt-2 font-serif-display text-2xl text-white leading-snug">{s.title}</h3>
                <p className="mt-3 text-white/60 text-sm leading-relaxed">{s.excerpt}</p>
                <button className="mt-4 text-white text-sm hover:text-white/70">Read more →</button>
              </div>
            </article>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full py-20 text-center text-white/50">No sermons match your search.</div>
          )}
        </div>
      </section>
    </div>
  );
}

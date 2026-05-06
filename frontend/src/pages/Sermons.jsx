import React, { useState } from 'react';
import { sermons, sermonCategories, youtubeChannel, youtubeVideos } from '../mock';
import { Play, Search, ExternalLink, Youtube, X } from 'lucide-react';

function VideoModal({ videoId, onClose }) {
  if (!videoId) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-4xl">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-12 right-0 h-10 w-10 rounded-full bg-white/10 border border-white/15 text-white flex items-center justify-center hover:bg-white/20"
        >
          <X size={16} />
        </button>
        <div className="aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black">
          <iframe
            title="Bachan TV"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}

function thumbFor(id) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export default function Sermons() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const [active, setActive] = useState(null);

  const filtered = sermons.filter(
    (s) => (cat === 'All' || s.category === cat) && (s.title + s.speaker + s.excerpt).toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div>
      <section className="pt-36 md:pt-44 px-4 md:px-8 pb-12">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-6">Sermons & Resources</div>
          <h1 className="font-serif-display text-5xl md:text-7xl text-white leading-[0.95]">Latest Sermons & Resources</h1>
          <p className="mt-6 max-w-2xl text-white/70 text-lg leading-relaxed">
            Catch up on Sunday sermons, Bible teachings, and powerful messages from the Bachan TV ministry led by Pastor Ramesh Gajmer.
          </p>
        </div>
      </section>

      {/* Featured Bachan TV section */}
      <section className="px-4 md:px-8 pb-16">
        <div className="max-w-[1400px] mx-auto rounded-[22px] border border-white/10 bg-[#0d0d10] overflow-hidden">
          <div className="grid lg:grid-cols-5 gap-0">
            <div className="lg:col-span-3 relative">
              <button
                onClick={() => setActive(youtubeChannel.featured)}
                className="group block w-full aspect-video relative overflow-hidden bg-black"
              >
                <img
                  src={thumbFor(youtubeChannel.featured)}
                  alt="Featured Bachan TV"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-20 w-20 rounded-full bg-white text-black flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <Play size={28} fill="currentColor" />
                  </div>
                </div>
              </button>
            </div>
            <div className="lg:col-span-2 p-8 md:p-10 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-white/60 text-xs uppercase tracking-[0.22em] mb-4">
                <Youtube size={14} /> Featured · Bachan TV
              </div>
              <h2 className="font-serif-display text-3xl md:text-4xl text-white leading-tight">
                Watch the latest message from Pastor Ramesh Gajmer.
              </h2>
              <p className="mt-4 text-white/60 leading-relaxed">
                Bachan TV is the official media ministry of Pastor Ramesh Gajmer — broadcasting biblical preaching, Nepali Christian songs, testimonies and more to believers worldwide.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => setActive(youtubeChannel.featured)}
                  className="px-5 py-2.5 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90 inline-flex items-center gap-2"
                >
                  <Play size={14} fill="currentColor" /> Watch Now
                </button>
                <a
                  href={youtubeChannel.url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-full border border-white/20 text-white text-sm hover:bg-white/5 inline-flex items-center gap-2"
                >
                  Visit Channel <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bachan TV Videos Grid */}
      <section className="px-4 md:px-8 pb-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-end justify-between mb-8 gap-4 flex-wrap">
            <div>
              <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-3">From Bachan TV</div>
              <h2 className="font-serif-display text-3xl md:text-5xl text-white">Recent videos & playlists</h2>
            </div>
            <a
              href={youtubeChannel.videosUrl}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-full border border-white/20 text-white text-sm hover:bg-white/5 inline-flex items-center gap-2"
            >
              Watch More on YouTube <ExternalLink size={14} />
            </a>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {youtubeVideos.map((v) => {
              const isPlayable = !v.linkOnly;
              const Wrap = isPlayable ? 'button' : 'a';
              const wrapProps = isPlayable
                ? { onClick: () => setActive(v.id), type: 'button' }
                : { href: youtubeChannel.url, target: '_blank', rel: 'noreferrer' };
              return (
                <Wrap
                  key={v.id}
                  {...wrapProps}
                  className="nlc-card group text-left rounded-2xl border border-white/10 bg-[#0d0d10] overflow-hidden block"
                >
                  <div className="relative aspect-video overflow-hidden bg-black">
                    {isPlayable ? (
                      <img src={thumbFor(v.id)} alt={v.title} className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#1a1a1f] to-[#0d0d10] flex items-center justify-center">
                        <Youtube size={42} className="text-white/30" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-3 left-3 h-10 w-10 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play size={14} fill="currentColor" />
                    </div>
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur text-[10px] uppercase tracking-wider border border-white/15 text-white inline-flex items-center gap-1.5">
                      <Youtube size={11} /> {v.date}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-white text-base font-medium leading-snug line-clamp-2">{v.title}</h3>
                    <div className="mt-3 text-white/50 text-xs">Bachan TV · Pastor Ramesh Gajmer</div>
                  </div>
                </Wrap>
              );
            })}
          </div>
        </div>
      </section>

      {/* Blog/Sermons Section */}
      <section className="px-4 md:px-8 pb-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-3">Blog & Resources</div>
          <h2 className="font-serif-display text-3xl md:text-5xl text-white mb-8">Read & reflect</h2>
        </div>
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

      <VideoModal videoId={active} onClose={() => setActive(null)} />
    </div>
  );
}

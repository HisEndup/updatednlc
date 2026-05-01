import React, { useState } from 'react';
import { Copy, Check, Heart, BookOpen, Globe2, Users, Building2, Radio } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const impactAreas = [
  { icon: Heart, label: 'Preaching the gospel' },
  { icon: Users, label: 'Reaching the lost' },
  { icon: Globe2, label: 'Supporting missions in Nepal' },
  { icon: BookOpen, label: 'Bible education & training' },
  { icon: Building2, label: 'Serving local communities' },
  { icon: Radio, label: 'Expanding media outreach' },
];

const donationDetails = [
  { label: 'Bank', value: 'Wells Fargo' },
  { label: 'Account Name', value: 'Ramesh Gajmer' },
  { label: 'Account Number', value: '3578485298' },
  { label: 'Routing Number', value: '031000503' },
  { label: 'Email', value: 'rameshgajmer70@gmail.com' },
];

export default function Give() {
  const [copied, setCopied] = useState(null);
  const { toast } = useToast();

  const copy = async (v, key) => {
    try {
      await navigator.clipboard.writeText(v);
      setCopied(key);
      toast({ title: 'Copied to clipboard' });
      setTimeout(() => setCopied(null), 1600);
    } catch (e) {
      toast({ title: 'Unable to copy', description: 'Please copy manually.' });
    }
  };

  return (
    <div>
      <section className="pt-36 md:pt-44 px-4 md:px-8 pb-12">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-6">Give</div>
          <h1 className="font-serif-display text-5xl md:text-7xl text-white leading-[1.02]">Support the Mission</h1>
          <p className="mt-6 max-w-2xl text-white/70 text-lg leading-relaxed">
            Every gift helps transform lives, strengthen families, and advance God’s Kingdom locally and globally. Thank you for partnering with us.
          </p>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {impactAreas.map(({ icon: Icon, label }) => (
              <div key={label} className="nlc-card rounded-2xl border border-white/10 bg-[#0d0d10] p-6 flex items-start gap-4">
                <div className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80">
                  <Icon size={16} />
                </div>
                <div className="text-white leading-snug">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-24">
        <div className="max-w-[1000px] mx-auto rounded-[22px] border border-white/10 bg-[#0d0d10] p-8 md:p-12">
          <div className="text-white/50 text-xs uppercase tracking-[0.25em] mb-3">Donation Information</div>
          <h2 className="font-serif-display text-3xl md:text-4xl text-white leading-snug">Bank transfer details</h2>
          <div className="mt-8 divide-y divide-white/5 border border-white/10 rounded-2xl overflow-hidden">
            {donationDetails.map((d) => (
              <div key={d.label} className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-white/[0.02]">
                <div>
                  <div className="text-white/50 text-xs uppercase tracking-wider">{d.label}</div>
                  <div className="text-white mt-1 break-all">{d.value}</div>
                </div>
                <button
                  onClick={() => copy(d.value, d.label)}
                  className="shrink-0 h-9 w-9 rounded-full bg-white/5 border border-white/10 text-white/80 hover:bg-white/10 flex items-center justify-center"
                  aria-label={`Copy ${d.label}`}
                >
                  {copied === d.label ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
            ))}
          </div>
          <p className="mt-6 text-white/50 text-sm">
            For questions about giving, please reach out directly via email. New Life Church deeply appreciates your generosity.
          </p>
        </div>
      </section>
    </div>
  );
}

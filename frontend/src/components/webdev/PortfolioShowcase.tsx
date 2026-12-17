'use client';

import React from 'react';
import Link from 'next/link';
import { trackGA4Event } from '@/lib/analytics';
import { ExternalLink, CheckCircle2, Globe, Calendar } from 'lucide-react';
import { Locale } from '@/lib/types';

interface PortfolioShowcaseProps {
  locale: Locale;
}

export const PortfolioShowcase: React.FC<PortfolioShowcaseProps> = ({ locale }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-6 sm:p-8 rounded-3xl bg-white border-2 border-[#BFDBFE] shadow-sm">
      <div className="lg:col-span-7 space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#EFF6FF] text-[#1246A0] text-xs font-black border border-[#BFDBFE]">
          <Calendar className="w-3.5 h-3.5" />
          <span>நேரடித் திட்டம் (Live Production Platform)</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-[#0A2E6E]">
          நம்ம தமிழ் காலண்டர் (Namma Tamil Calendar — nammatamilcalendar.in)
        </h3>
        <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
          நீங்கள் தற்போது பயன்படுத்திக்கொண்டிருக்கும் இந்த <strong>nammatamilcalendar.in</strong> இணையதளமே எங்கள் தொழில்நுட்பத் திறனுக்கு நேரடிச் சான்று! Next.js, React, Python Django, PostgreSQL மற்றும் நவீன SEO கட்டமைப்பில் உருவாக்கப்பட்ட அதிவேக இருமொழி (தமிழ் &amp; ஆங்கிலம்) இணையதளம்.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-bold text-[#0F172A]">
          {[
            'அதிவேக மொபைல் & டெஸ்க்டாப் செயல்திறன்',
            'தமிழ் & ஆங்கிலம் இருமொழி ஆதரவு',
            'தினசரி பஞ்சாங்கம் & ஊடாடும் கருவிகள்',
            'PWA ஆஃப்லைன் வசதி & SEO கட்டமைப்பு',
          ].map((feat) => (
            <div key={feat} className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
              <span>{feat}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href={`/${locale}`}
            onClick={() =>
              trackGA4Event('portfolio_visit', {
                project_name: 'Namma Tamil Calendar',
                url: 'https://nammatamilcalendar.in',
              })
            }
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#1246A0] hover:bg-[#0A2E6E] text-white font-black text-xs shadow-md transition-all"
          >
            <Globe className="w-4 h-4" />
            <span>நேரடித் தளத்தைப் பார்க்க</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <div className="lg:col-span-5 p-5 rounded-2xl bg-gradient-to-br from-[#0A2E6E] to-[#1246A0] text-white space-y-3 shadow-lg">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#BAE6FD] block">
          பயன்படுத்தப்பட்ட தொழில்நுட்பங்கள்
        </span>
        <div className="flex flex-wrap gap-2">
          {['Next.js', 'React', 'TypeScript', 'Python', 'Django', 'PostgreSQL', 'Tailwind CSS', 'PWA'].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-lg bg-white/15 border border-white/20 text-xs font-bold text-white"
            >
              {tech}
            </span>
          ))}
        </div>
        <p className="text-xs text-[#E0F2FE] leading-relaxed pt-1">
          இதேபோன்ற உயர்தர செயல்திறனுடனும் நவீன வடிவமைப்புடனும் உங்கள் வணிக இணையதளம் அல்லது மென்பொருளை உருவாக்கித் தருகிறோம்.
        </p>
      </div>
    </div>
  );
};

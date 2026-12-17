'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Locale } from '@/lib/types';
import { trackGA4Event } from '@/lib/analytics';
import {
  Globe,
  ShoppingCart,
  Code2,
  Smartphone,
  Briefcase,
  LayoutDashboard,
  CheckCircle2,
  Phone,
  MessageCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface WebDevAdProps {
  locale: Locale;
}

const SERVICES = [
  { key: 'business-website', label: 'தொழில் நிறுவனங்களுக்கான இணையதளம்', icon: Globe },
  { key: 'ecommerce-website', label: 'ஆன்லைன் விற்பனை இணையதளம்', icon: ShoppingCart },
  { key: 'custom-software', label: 'தனிப்பயன் மென்பொருள் உருவாக்கம்', icon: Code2 },
  { key: 'mobile-application', label: 'மொபைல் செயலிகள் உருவாக்கம்', icon: Smartphone },
  { key: 'web-application', label: 'வணிக மேலாண்மை மென்பொருள்', icon: Briefcase },
  { key: 'admin-dashboard', label: 'நிர்வாகக் கட்டுப்பாட்டுத் தளம்', icon: LayoutDashboard },
];

const BENEFITS = [
  'தரமான வடிவமைப்பு',
  'நவீன தொழில்நுட்பம்',
  'மொபைலுக்கு ஏற்ற வடிவமைப்பு',
];

const MAIN_WHATSAPP_URL =
  'https://wa.me/918072409162?text=%E0%AE%B5%E0%AE%A3%E0%AE%95%E0%AF%8D%E0%AE%95%E0%AE%AE%E0%AF%8D,%20%E0%AE%8E%E0%AE%A9%E0%AE%A4%E0%AF%81%20%E0%AE%A4%E0%AF%8A%E0%AE%B4%E0%AE%BF%E0%AE%B2%E0%AF%81%E0%AE%95%E0%AF%8D%E0%AE%95%E0%AF%81%20%E0%AE%87%E0%AE%A3%E0%AF%88%E0%AE%AF%E0%AE%A4%E0%AE%B3%E0%AE%AE%E0%AF%8D%20%E0%AE%89%E0%AE%B0%E0%AF%81%E0%AE%B5%E0%AE%BE%E0%AE%95%E0%AF%8D%E0%AE%95%20%E0%AE%B5%E0%AF%87%E0%AE%A3%E0%AF%8D%E0%AE%9F%E0%AF%81%E0%AE%AE%E0%AF%8D.';

export const WebDevelopmentAdBanner: React.FC<WebDevAdProps> = ({ locale }) => {
  const bannerRef = useRef<HTMLElement | null>(null);
  const impressionTracked = useRef(false);

  useEffect(() => {
    const el = bannerRef.current;
    if (!el || impressionTracked.current) return;

    if (typeof IntersectionObserver === 'undefined') {
      impressionTracked.current = true;
      trackGA4Event('ad_impression', { ad_name: 'web_development_banner', placement: 'homepage_below_calendar' });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !impressionTracked.current) {
          impressionTracked.current = true;
          trackGA4Event('ad_impression', { ad_name: 'web_development_banner', placement: 'homepage_below_calendar' });
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={bannerRef}
      aria-label="தமிழ் இணையதள உருவாக்க சேவை விளம்பரம்"
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0A2E6E] via-[#1246A0] to-[#0B63CE] text-white shadow-xl border-2 border-[#38BDF8]/40 animate-in fade-in duration-500"
    >
      {/* Subtle Decorative Glow */}
      <div className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#38BDF8]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-white/10 blur-3xl" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 p-5 sm:p-8 lg:p-10 items-center">
        {/* Left Column: Tamil Promotional Content */}
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-extrabold text-[#BAE6FD]">
            <Sparkles className="w-3.5 h-3.5 text-[#FDE047] shrink-0" />
            <span>நம்ம தமிழ் காலண்டர் — டிஜிட்டல் தொழில்நுட்ப சேவை</span>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white leading-snug">
              உங்கள் தொழிலுக்கு இணையதளம் தேவையா?
            </h2>
            <p className="text-sm sm:text-base font-bold text-[#E0F2FE]">
              உங்கள் வணிகத்தை அடுத்த கட்டத்திற்கு எடுத்துச் செல்லுங்கள்!
            </p>
          </div>

          {/* 6 Services Grid (Clickable to pre-select service on /web-development) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {SERVICES.map((srv) => {
              const Icon = srv.icon;
              return (
                <Link
                  key={srv.key}
                  href={`/${locale}/web-development?service=${srv.key}#enquiry`}
                  onClick={() =>
                    trackGA4Event('ad_click', {
                      ad_name: 'web_development_banner',
                      service_category: srv.key,
                      placement: 'service_chip',
                    })
                  }
                  className="flex items-center space-x-2.5 p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white text-[#1246A0] flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-white leading-snug">
                    {srv.label}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* 3 Benefits */}
          <div className="flex flex-wrap gap-2 sm:gap-3 pt-1">
            {BENEFITS.map((b) => (
              <span
                key={b}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-white text-[#0A2E6E] text-xs font-extrabold shadow-xs"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                <span>{b}</span>
              </span>
            ))}
          </div>

          {/* Contact Phone + 2 High-Conversion CTA Buttons */}
          <div className="pt-2 space-y-3">
            <div className="inline-flex items-center space-x-2.5 px-4 py-2 rounded-2xl bg-[#071F4A]/80 border border-[#38BDF8]/40">
              <Phone className="w-4 h-4 text-[#FDE047] shrink-0" />
              <span className="text-xs font-bold text-[#BAE6FD]">தொடர்புக்கு:</span>
              <a
                href="tel:+918072409162"
                onClick={() => trackGA4Event('ad_click', { ad_name: 'web_development_banner', cta_text: 'phone_call' })}
                className="text-base sm:text-lg font-black text-[#FDE047] tracking-wide hover:underline"
              >
                80724 09162
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {/* BUTTON 1: Free Consultation via WhatsApp */}
              <a
                href={MAIN_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackGA4Event('ad_click', { ad_name: 'web_development_banner', cta_text: 'free_consultation_whatsapp' });
                  trackGA4Event('whatsapp_lead_click', { service_category: 'general_website', source: 'homepage_banner' });
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-black text-xs sm:text-sm shadow-lg hover:scale-[1.02] transition-all border border-white/20"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>இலவச ஆலோசனை பெறுங்கள்</span>
              </a>

              {/* BUTTON 2: View Our Services */}
              <Link
                href={`/${locale}/web-development`}
                onClick={() =>
                  trackGA4Event('ad_click', {
                    ad_name: 'web_development_banner',
                    cta_text: 'view_services',
                    destination: `/${locale}/web-development`,
                  })
                }
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-white text-[#0A2E6E] hover:bg-[#E0F2FE] font-black text-xs sm:text-sm shadow-lg hover:scale-[1.02] transition-all"
              >
                <span>எங்கள் சேவைகளைப் பாருங்கள்</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: Responsive Promotional Image */}
        <div className="lg:col-span-5">
          <div className="relative rounded-2xl overflow-hidden bg-white p-1.5 shadow-2xl border-2 border-white/50">
            <Image
              src="/images/web-development-ad.png"
              alt="உங்கள் தொழிலுக்கு இணையதளம் தேவையா? - இணையதளம், ஆன்லைன் விற்பனை, மொபைல் செயலி மற்றும் வணிக மென்பொருள் உருவாக்க சேவைகள்"
              width={1200}
              height={800}
              sizes="(max-width: 1024px) 100vw, 480px"
              quality={80}
              loading="lazy"
              className="w-full h-auto rounded-xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export const WebDevelopmentFooterCard: React.FC<WebDevAdProps> = ({ locale }) => {
  return (
    <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#0A2E6E] via-[#1246A0] to-[#0B63CE] text-white border border-[#38BDF8]/40 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div className="space-y-1">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#BAE6FD] block">
          வணிக இணையதளம் &amp; மென்பொருள் சேவை
        </span>
        <p className="text-sm sm:text-base font-black text-white">
          உங்கள் தொழிலுக்கு இணையதளம் தேவையா? — தொடர்புக்கு:{' '}
          <a
            href="tel:+918072409162"
            onClick={() => trackGA4Event('ad_click', { ad_name: 'footer_promo_card', cta_text: 'phone_call' })}
            className="text-[#FDE047] hover:underline"
          >
            80724 09162
          </a>
        </p>
      </div>

      <div className="flex flex-col sm:flex-row w-full md:w-auto gap-2.5 shrink-0">
        <a
          href={MAIN_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            trackGA4Event('whatsapp_lead_click', { service_category: 'general_website', source: 'footer_card' });
          }}
          className="inline-flex items-center justify-center space-x-1.5 px-4 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-black text-xs transition-all"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>இலவச ஆலோசனை பெறுங்கள்</span>
        </a>
        <Link
          href={`/${locale}/web-development`}
          onClick={() =>
            trackGA4Event('ad_click', {
              ad_name: 'footer_promo_card',
              cta_text: 'view_services',
              destination: `/${locale}/web-development`,
            })
          }
          className="inline-flex items-center justify-center space-x-1.5 px-4 py-2 rounded-xl bg-white text-[#0A2E6E] hover:bg-[#E0F2FE] font-black text-xs transition-all"
        >
          <span>எங்கள் சேவைகளைப் பாருங்கள்</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};

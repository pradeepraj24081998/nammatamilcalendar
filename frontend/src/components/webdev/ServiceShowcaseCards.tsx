'use client';

import React, { useState } from 'react';
import { trackGA4Event, SERVICE_WHATSAPP_MESSAGES, buildWhatsAppUrl } from '@/lib/analytics';
import {
  Globe,
  ShoppingCart,
  Code2,
  Smartphone,
  Briefcase,
  LayoutDashboard,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';

const SERVICE_LIST = [
  {
    key: 'business-website',
    title: 'தொழில் நிறுவனங்களுக்கான இணையதளம்',
    subtitle: 'Business Website Development',
    desc: 'உங்கள் நிறுவனத்தின் நம்பகத்தன்மையை உயர்த்தும் வகையில் நவீன வடிவமைப்பு, வேகமான செயல்பாடு மற்றும் கூகுள் தேடலுக்கு ஏற்ற (SEO) தொழில்முறை இணையதளங்கள்.',
    icon: Globe,
  },
  {
    key: 'ecommerce-website',
    title: 'ஆன்லைன் விற்பனை இணையதளம்',
    subtitle: 'E-Commerce Website',
    desc: 'பொருட்களை ஆன்லைனில் விற்பனை செய்ய பாதுகாப்பான பேமெண்ட் வசதி, ஆர்டர் மேலாண்மை மற்றும் வாடிக்கையாளர் கண்காணிப்பு வசதிகளுடன் கூடிய முழுமையான ஈ-காமர்ஸ் தளம்.',
    icon: ShoppingCart,
  },
  {
    key: 'web-application',
    title: 'வணிக மேலாண்மை மென்பொருள் & இணைய செயலி',
    subtitle: 'Web Application Development',
    desc: 'பில்லிங், சரக்கு மேலாண்மை (Inventory), வாடிக்கையாளர் விவரம் (CRM) மற்றும் கணக்குகளை எளிமையாக நிர்வகிக்கும் ஒருங்கிணைந்த கிளவுட் இணைய செயலி.',
    icon: Briefcase,
  },
  {
    key: 'custom-software',
    title: 'தனிப்பயன் மென்பொருள் உருவாக்கம்',
    subtitle: 'Custom Software Development',
    desc: 'உங்கள் வணிகத்தின் தனிப்பட்ட தேவைகளுக்கும் செயல்முறைகளுக்கும் ஏற்ப பிரத்யேகமாக வடிவமைக்கப்படும் பாதுகாப்பான மற்றும் அளவிடக்கூடிய மென்பொருள் தீர்வுகள்.',
    icon: Code2,
  },
  {
    key: 'mobile-application',
    title: 'மொபைல் செயலிகள் உருவாக்கம்',
    subtitle: 'Mobile App Development (Android & iOS)',
    desc: 'வாடிக்கையாளர்கள் எளிதாகப் பயன்படுத்தும் வகையில் Android மற்றும் iOS சாதனங்களுக்கான வேகமான, கவர்ச்சிகரமான மொபைல் செயலிகள்.',
    icon: Smartphone,
  },
  {
    key: 'admin-dashboard',
    title: 'நிர்வாகக் கட்டுப்பாட்டுத் தளம்',
    subtitle: 'Admin Dashboard & Analytics Portal',
    desc: 'விற்பனை அறிக்கைகள், ஊழியர் செயல்பாடுகள் மற்றும் அன்றாட வணிகத் தரவுகளை ஒரே திரையில் துல்லியமாகக் கண்காணிக்கும் நிர்வாகக் கட்டுப்பாட்டுத் தளம்.',
    icon: LayoutDashboard,
  },
];

export const ServiceShowcaseCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {SERVICE_LIST.map((card) => {
        const Icon = card.icon;
        const waUrl = buildWhatsAppUrl(card.key);
        const categoryName = SERVICE_WHATSAPP_MESSAGES[card.key]?.labelEn || card.key;

        return (
          <div
            key={card.key}
            className="p-6 rounded-3xl bg-white border-2 border-[#DBEAFE] hover:border-[#1246A0] shadow-xs hover:shadow-xl transition-all flex flex-col justify-between space-y-4 group"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] text-[#1246A0] group-hover:bg-[#1246A0] group-hover:text-white flex items-center justify-center transition-colors shadow-xs">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-[#0A2E6E]">{card.title}</h3>
                <span className="text-[11px] font-bold text-[#3B82F6] block mt-0.5">{card.subtitle}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{card.desc}</p>
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackGA4Event('whatsapp_lead_click', {
                  service_category: categoryName,
                  source: 'service_card',
                });
              }}
              className="inline-flex items-center justify-center space-x-2 w-full px-4 py-2.5 rounded-xl bg-[#EFF6FF] hover:bg-[#16A34A] text-[#0A2E6E] hover:text-white border border-[#BFDBFE] hover:border-[#16A34A] font-black text-xs transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>WhatsApp-ல் விவரம் கேட்க</span>
              <ExternalLink className="w-3 h-3 opacity-70 shrink-0" />
            </a>
          </div>
        );
      })}
    </div>
  );
};

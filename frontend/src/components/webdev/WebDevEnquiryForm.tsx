'use client';

import React, { useState, useEffect } from 'react';
import { trackGA4Event, SERVICE_WHATSAPP_MESSAGES } from '@/lib/analytics';
import { Send, MessageCircle, CheckCircle2, AlertTriangle, Phone, ShieldCheck } from 'lucide-react';

interface WebDevEnquiryFormProps {
  initialService?: string;
}

const SERVICE_OPTIONS = [
  { value: 'business-website', label: 'தொழில் நிறுவனங்களுக்கான இணையதளம் (Business Website)' },
  { value: 'ecommerce-website', label: 'ஆன்லைன் விற்பனை இணையதளம் (E-Commerce Website)' },
  { value: 'web-application', label: 'வணிக மேலாண்மை மென்பொருள் / இணைய செயலி (Web Application)' },
  { value: 'custom-software', label: 'தனிப்பயன் மென்பொருள் உருவாக்கம் (Custom Software)' },
  { value: 'mobile-application', label: 'மொபைல் செயலிகள் உருவாக்கம் (Mobile App)' },
  { value: 'admin-dashboard', label: 'நிர்வாகக் கட்டுப்பாட்டுத் தளம் (Admin Dashboard)' },
];

const WEB3FORMS_ACCESS_KEY = '9a83f790-8279-49e5-ba0a-972106081451';
const WHATSAPP_NUMBER = '918072409162';

export const WebDevEnquiryForm: React.FC<WebDevEnquiryFormProps> = ({ initialService }) => {
  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [requiredService, setRequiredService] = useState(
    initialService && SERVICE_OPTIONS.some((o) => o.value === initialService)
      ? initialService
      : 'business-website'
  );
  const [projectDescription, setProjectDescription] = useState('');
  // Honeypot field for spam protection
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [statusMessage, setStatusMessage] = useState<{
    type: 'email' | 'whatsapp';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (initialService && SERVICE_OPTIONS.some((o) => o.value === initialService)) {
      setRequiredService(initialService);
    }
  }, [initialService]);

  const validateForm = (): boolean => {
    if (honeypot.trim() !== '') {
      // Bot detected silently
      return false;
    }
    if (!customerName.trim() || customerName.trim().length < 2) {
      setErrorMsg('தயவுசெய்து உங்கள் பெயரைச் சரியாக உள்ளிடவும்.');
      return false;
    }
    const digitsOnly = mobileNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      setErrorMsg('தயவுசெய்து சரியான 10 இலக்க மொபைல் எண்ணை உள்ளிடவும் (எ.கா: 80724 09162).');
      return false;
    }
    if (!projectDescription.trim() || projectDescription.trim().length < 10) {
      setErrorMsg('உங்கள் தொழில் மற்றும் திட்டத் தேவையைக் குறைந்தது 10 எழுத்துகளில் சுருக்கமாக விளக்கவும்.');
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const buildWhatsAppPayload = () => {
    const srvLabel = SERVICE_WHATSAPP_MESSAGES[requiredService]?.labelTa || requiredService;
    return [
      'வணக்கம், நம்ம தமிழ் காலண்டர் இணையதளம் வழியாகப் புதிய வணிகத் தேவை:',
      `• பெயர்: ${customerName.trim()}`,
      `• மொபைல் எண்: ${mobileNumber.trim()}`,
      `• நிறுவனத்தின் பெயர்: ${businessName.trim() || 'குறிப்பிடப்படவில்லை'}`,
      `• தேவையான சேவை: ${srvLabel}`,
      `• திட்ட விவரம்: ${projectDescription.trim()}`,
    ].join('\n');
  };

  const openWhatsAppFallback = () => {
    const text = buildWhatsAppPayload();
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
    trackGA4Event('whatsapp_lead_click', {
      service_category: SERVICE_WHATSAPP_MESSAGES[requiredService]?.labelEn || requiredService,
      source: 'enquiry_form_whatsapp',
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!validateForm()) return;

    setSubmitting(true);
    const serviceCategory = SERVICE_WHATSAPP_MESSAGES[requiredService]?.labelEn || requiredService;

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Web Development Enquiry: ${serviceCategory} - ${customerName.trim()}`,
          from_name: customerName.trim(),
          name: customerName.trim(),
          phone: mobileNumber.trim(),
          business_name: businessName.trim() || 'Not specified',
          service: serviceCategory,
          message: projectDescription.trim(),
        }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        trackGA4Event('enquiry_form_submit', {
          service_category: serviceCategory,
          submission_method: 'web3forms_email',
        });
        setStatusMessage({
          type: 'email',
          text: 'உங்கள் விவரங்கள் எங்கள் தொழில்நுட்பக் குழுவிற்கு வெற்றிகரமாக அனுப்பப்பட்டுள்ளன! விரைவில் 80724 09162 எண்ணிலிருந்து உங்களைத் தொடர்பு கொள்வோம்.',
        });
        setCustomerName('');
        setMobileNumber('');
        setBusinessName('');
        setProjectDescription('');
      } else {
        // Real fallback to WhatsApp if backend email service returns an error
        trackGA4Event('enquiry_form_submit', {
          service_category: serviceCategory,
          submission_method: 'whatsapp_fallback',
        });
        openWhatsAppFallback();
        setStatusMessage({
          type: 'whatsapp',
          text: 'உடனடிப் பதிலுக்காக உங்கள் விவரங்கள் WhatsApp-க்கு மாற்றப்பட்டுள்ளன. WhatsApp சாளரத்தில் Send என்பதை அழுத்தவும்.',
        });
      }
    } catch {
      // Network/offline fallback to WhatsApp
      trackGA4Event('enquiry_form_submit', {
        service_category: serviceCategory,
        submission_method: 'whatsapp_fallback',
      });
      openWhatsAppFallback();
      setStatusMessage({
        type: 'whatsapp',
        text: 'மின்னஞ்சல் சேவை இணைப்பு கிடைக்காததால், உங்கள் விவரங்கள் நேரடியாக WhatsApp-க்கு மாற்றப்பட்டுள்ளன.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border-2 border-[#BFDBFE] rounded-3xl p-6 sm:p-8 shadow-md space-y-5"
    >
      {/* Honeypot anti-spam trap (hidden from real users) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_url">Website</label>
        <input
          id="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="space-y-1 border-b border-[#DBEAFE] pb-4">
        <h3 className="text-xl sm:text-2xl font-black text-[#0A2E6E]">
          உங்கள் திட்ட விவரங்களைப் பகிருங்கள்
        </h3>
        <p className="text-xs sm:text-sm text-[#475569]">
          கீழே உள்ள விவரங்களைப் பூர்த்தி செய்யுங்கள் அல்லது நேரடியாக{' '}
          <a href="tel:+918072409162" className="font-black text-[#1246A0] hover:underline">
            80724 09162
          </a>{' '}
          எண்ணிற்கு அழைக்கவும்.
        </p>
      </div>

      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-start space-x-2 text-xs sm:text-sm font-bold text-rose-800">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      {statusMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 flex items-start space-x-2.5 text-xs sm:text-sm font-bold text-emerald-900">
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600" />
          <span>{statusMessage.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Customer Name */}
        <div className="space-y-1.5">
          <label htmlFor="customerName" className="block text-xs font-black text-[#0A2E6E]">
            உங்கள் பெயர் (Customer Name) <span className="text-rose-600">*</span>
          </label>
          <input
            id="customerName"
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="எ.கா: கார்த்திக் / சுந்தர்"
            className="w-full px-4 py-3 rounded-xl border-2 border-[#DBEAFE] bg-[#F8FAFC] text-sm font-semibold text-[#0F172A] focus:border-[#1246A0] focus:bg-white focus:outline-none"
          />
        </div>

        {/* Mobile Number */}
        <div className="space-y-1.5">
          <label htmlFor="mobileNumber" className="block text-xs font-black text-[#0A2E6E]">
            மொபைல் எண் (Mobile Number) <span className="text-rose-600">*</span>
          </label>
          <input
            id="mobileNumber"
            type="tel"
            required
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            placeholder="எ.கா: 80724 09162"
            className="w-full px-4 py-3 rounded-xl border-2 border-[#DBEAFE] bg-[#F8FAFC] text-sm font-semibold text-[#0F172A] focus:border-[#1246A0] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Business Name */}
        <div className="space-y-1.5">
          <label htmlFor="businessName" className="block text-xs font-black text-[#0A2E6E]">
            நிறுவனத்தின் பெயர் (Business Name)
          </label>
          <input
            id="businessName"
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="எ.கா: ஸ்ரீ முருகன் டெக்ஸ்டைல்ஸ்"
            className="w-full px-4 py-3 rounded-xl border-2 border-[#DBEAFE] bg-[#F8FAFC] text-sm font-semibold text-[#0F172A] focus:border-[#1246A0] focus:bg-white focus:outline-none"
          />
        </div>

        {/* Required Service */}
        <div className="space-y-1.5">
          <label htmlFor="requiredService" className="block text-xs font-black text-[#0A2E6E]">
            தேவையான சேவை (Required Service) <span className="text-rose-600">*</span>
          </label>
          <select
            id="requiredService"
            value={requiredService}
            onChange={(e) => setRequiredService(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-[#DBEAFE] bg-[#F8FAFC] text-sm font-semibold text-[#0F172A] focus:border-[#1246A0] focus:bg-white focus:outline-none"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Project Description */}
      <div className="space-y-1.5">
        <label htmlFor="projectDescription" className="block text-xs font-black text-[#0A2E6E]">
          திட்ட விவரம் (Project Description) <span className="text-rose-600">*</span>
        </label>
        <textarea
          id="projectDescription"
          rows={4}
          required
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          placeholder="உங்கள் வணிகத்திற்கு எந்த மாதிரியான இணையதளம், செயலி அல்லது மென்பொருள் தேவை என்பதைச் சுருக்கமாக எழுதவும்..."
          className="w-full px-4 py-3 rounded-xl border-2 border-[#DBEAFE] bg-[#F8FAFC] text-sm font-semibold text-[#0F172A] focus:border-[#1246A0] focus:bg-white focus:outline-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-[#1246A0] hover:bg-[#0A2E6E] disabled:opacity-60 text-white font-black text-sm shadow-lg transition-all cursor-pointer"
        >
          <Send className="w-4 h-4 shrink-0" />
          <span>{submitting ? 'அனுப்பப்படுகிறது...' : 'எனது தேவையைத் தெரிவிக்கிறேன்'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (validateForm()) {
              openWhatsAppFallback();
            }
          }}
          className="inline-flex items-center justify-center space-x-2 px-5 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-black text-sm shadow-md transition-all cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>WhatsApp-ல் அனுப்ப</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-[11px] text-[#64748B] font-semibold">
        <span className="inline-flex items-center space-x-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
          <span>உங்கள் தகவல்கள் பாதுகாப்பாக வைக்கப்படும்.</span>
        </span>
        <span className="inline-flex items-center space-x-1">
          <Phone className="w-3.5 h-3.5 text-[#1246A0]" />
          <span>நேரடி உதவி: 80724 09162</span>
        </span>
      </div>
    </form>
  );
};

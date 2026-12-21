import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Send,
  CheckCircle2,
  Globe,
  ExternalLink,
  FileDown,
} from 'lucide-react';

export type StudioLang = 'en' | 'ne' | 'mai' | 'hi';

interface ContactSectionProps {
  onLanguageChange?: (lang: StudioLang) => void;
  currentLang?: StudioLang;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onLanguageChange,
  currentLang = 'en',
}) => {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formSubject, setFormSubject] = useState('New Project Commission');
  const [formMessage, setFormMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formMessage.trim()) {
      setErrorMsg('Please fill in required fields (Name, Email, Message).');
      return;
    }

    setSending(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/contact-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formName,
          email: formEmail,
          phone: formPhone,
          subject: formSubject,
          message: formMessage,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to send message');
      }

      setSentSuccess(true);
      setFormName('');
      setFormEmail('');
      setFormPhone('');
      setFormMessage('');
    } catch (err) {
      setErrorMsg(
        'Unable to dispatch message. Please reach us via WhatsApp or direct phone.'
      );
    } finally {
      setSending(false);
    }
  };

  const translations: Record<
    StudioLang,
    {
      tag: string;
      title: string;
      subtitle: string;
      addressTitle: string;
      addressDetail: string;
      phone: string;
      email: string;
      hours: string;
      formTitle: string;
      sendBtn: string;
      whatsAppPrompt: string;
    }
  > = {
    en: {
      tag: 'Begin a Conversation · Janakpurdham Atelier',
      title: 'Let’s build something lasting.',
      subtitle:
        'Whether commissioning a private family residence, residential colony, healthcare facility, or bespoke commercial interior, SAAM Architect brings creative distinction and technical accountability to every square foot.',
      addressTitle: 'SAAM Architect Pvt. Ltd.',
      addressDetail: 'Pidari Chowk, Janakpurdham 45600, Madhesh Province, Nepal',
      phone: '+977 9851213911',
      email: 'architectsaam@gmail.com',
      hours: 'Sun – Fri: 09:30 AM – 06:00 PM NPT (Closed Saturday)',
      formTitle: 'Direct Studio Inquiry',
      sendBtn: 'Transmit Direct Message',
      whatsAppPrompt: 'Direct WhatsApp Architectural Desk',
    },
    ne: {
      tag: 'मुख्य स्टुडियो तथा कार्यालय · जनकपुरधाम',
      title: 'दिगो र कालजयी संरचना निर्माण गरौँ।',
      subtitle:
        'निजी आवास, आवासीय कोलोनी, अस्पताल, विद्यालय वा व्यावसायिक भित्री डिजाइन—SAAM Architect ले हरेक वर्गफिटमा रचनात्मक उत्कृष्टता र प्राविधिक उत्तरदायित्व प्रदान गर्दछ।',
      addressTitle: 'SAAM Architect Pvt. Ltd.',
      addressDetail: 'पिडारी चोक, जनकपुरधाम ४५६००, मधेश प्रदेश, नेपाल',
      phone: '+९७७ ९८५१२१३९११',
      email: 'architectsaam@gmail.com',
      hours: 'आइतबार – शुक्रबार: बिहान ०९:३० – साँझ ०६:०० (शनिबार बन्द)',
      formTitle: 'प्रत्यक्ष स्टुडियो सन्देश',
      sendBtn: 'सन्देश पठाउनुहोस्',
      whatsAppPrompt: 'ह्वाट्सएप मार्फत प्रत्यक्ष परामर्श',
    },
    mai: {
      tag: 'प्रमुख स्टुडियो आ कार्यालय · जनकपुरधाम',
      title: 'अमर आ सुदृढ़ वास्तुशिल्प निर्माण करी।',
      subtitle:
        'पारिवारिक निवास, आवासीय कोलोनी, अस्पताल वा व्यावसायिक इन्टिरियर—SAAM Architect मिथिलाक परम्परा आ आधुनिक प्रविधिक संगम सँ हर परियोजना केँ साकार करैत अछि।',
      addressTitle: 'SAAM Architect Pvt. Ltd.',
      addressDetail: 'पिडारी चौक, जनकपुरधाम ४५६००, मधेश प्रदेश, नेपाल',
      phone: '+९७७ ९८५१२१३९११',
      email: 'architectsaam@gmail.com',
      hours: 'रविदिन – शुक्रदिन: भोर ०९:३० – साँझ ०६:०० (शनिदिन बन्द)',
      formTitle: 'प्रत्यक्ष स्टुडियो सन्देश',
      sendBtn: 'सन्देश पठाउ',
      whatsAppPrompt: 'ह्वाट्सएप सँ सीधा संवाद',
    },
    hi: {
      tag: 'प्रमुख स्टूडियो एवं मुख्यालय · जनकपुरधाम',
      title: 'आइए कुछ चिरस्थायी निर्माण करें।',
      subtitle:
        'निजी पारिवारिक निवास, आवासीय कॉलोनी, स्वास्थ्य संस्थान या विशिष्ट कमर्शियल इंटीरियर—SAAM Architect हर वर्ग फुट में रचनात्मक विशिष्टता और तकनीकी सटीकता प्रदान करता है।',
      addressTitle: 'SAAM Architect Pvt. Ltd.',
      addressDetail: 'पिडारी चौक, जनकपुरधाम ४५६००, मधेश प्रदेश, नेपाल',
      phone: '+९७७ ९८५१२१३९११',
      email: 'architectsaam@gmail.com',
      hours: 'रविवार – शुक्रवार: सुबह ०९:३० – शाम ०६:०० (शनिवार बंद)',
      formTitle: 'प्रत्यक्ष स्टूडियो संदेश',
      sendBtn: 'संदेश प्रेषित करें',
      whatsAppPrompt: 'व्हाट्सएप द्वारा त्वरित संवाद',
    },
  };

  const t = translations[currentLang] || translations.en;

  return (
    <section
      id="contact"
      className="py-28 bg-[#141414] text-[#F7F4EF] relative border-t border-[#C9A84C]/15"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header & 4-Language Switcher (English · Nepali · Maithili · Hindi) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-[1.5px] bg-[#C9A84C]" />
              <span className="text-xs uppercase font-sans tracking-[0.24em] text-[#C9A84C]">
                {t.tag}
              </span>
            </div>
            <h2
              className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#F7F4EF]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {t.title}
            </h2>
            <p className="text-sm font-sans tracking-wide text-[#8A8A8A] mt-3 max-w-2xl leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-[#1A1A1A] p-1.5 border border-white/10 rounded-sm self-start md:self-end">
            <Globe className="w-3.5 h-3.5 text-[#C9A84C] ml-1.5 mr-1" />
            {(
              [
                { id: 'en', label: 'English' },
                { id: 'ne', label: 'नेपाली' },
                { id: 'mai', label: 'मैथिली' },
                { id: 'hi', label: 'हिन्दी' },
              ] as const
            ).map((lang) => (
              <button
                key={lang.id}
                onClick={() => onLanguageChange && onLanguageChange(lang.id)}
                className={`px-2.5 py-1 text-[11px] font-sans uppercase tracking-wider rounded-sm transition-colors cursor-pointer ${
                  currentLang === lang.id
                    ? 'bg-[#C9A84C] text-[#111111] font-semibold'
                    : 'text-[#8A8A8A] hover:text-white'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Practice Pillars from Page 20 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 mb-12 border-b border-white/10">
          <div>
            <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#4A6FA5] font-semibold block mb-1">
              Principal-Led
            </span>
            <p className="text-xs font-sans text-[#F7F4EF]/80 leading-relaxed">
              Direct architectural stewardship by Shambhu Yadav from brief to build.
            </p>
          </div>
          <div>
            <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#4A6FA5] font-semibold block mb-1">
              End-to-End
            </span>
            <p className="text-xs font-sans text-[#F7F4EF]/80 leading-relaxed">
              Architecture, interiors, 3D walkthroughs & seismic RCC structural coordination.
            </p>
          </div>
          <div>
            <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#4A6FA5] font-semibold block mb-1">
              Local + Global
            </span>
            <p className="text-xs font-sans text-[#F7F4EF]/80 leading-relaxed">
              Deep Mithila heritage paired with international presentation standards.
            </p>
          </div>
        </div>

        {/* 2-Column Contact & Walkthrough QR Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Left Column: Coordinates, 3D Walkthrough QR Block (Page 20) & Map */}
          <div className="lg:col-span-6 space-y-6">
            {/* Address & Direct Contact */}
            <div className="flex items-start gap-4 p-5 bg-[#181818] border border-white/8">
              <div className="p-3 bg-[#111111] border border-[#C9A84C]/30 text-[#C9A84C] rounded-sm flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-lg text-[#F7F4EF] font-medium">
                  {t.addressTitle}
                </h4>
                <p className="text-xs font-sans text-[#8A8A8A] mt-1 leading-relaxed">
                  {t.addressDetail}
                </p>
                <span className="text-[10px] uppercase font-sans tracking-widest text-[#4A6FA5] mt-1 block">
                  Nepal & India Project Consultations · 26.7271° N, 85.9402° E
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-[#181818] border border-white/8 flex items-start gap-3">
                <div className="p-2.5 bg-[#111111] text-[#4A6FA5] border border-white/10 rounded-sm">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-sans tracking-widest text-[#8A8A8A] block">
                    Direct Studio Line
                  </span>
                  <a
                    href="tel:+9779851213911"
                    className="text-xs font-sans font-semibold text-[#F7F4EF] hover:text-[#C9A84C] transition-colors mt-0.5 block"
                  >
                    {t.phone}
                  </a>
                </div>
              </div>

              <div className="p-5 bg-[#181818] border border-white/8 flex items-start gap-3">
                <div className="p-2.5 bg-[#111111] text-[#C9A84C] border border-white/10 rounded-sm">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-sans tracking-widest text-[#8A8A8A] block">
                    Principal Email
                  </span>
                  <a
                    href="mailto:architectsaam@gmail.com"
                    className="text-xs font-sans font-semibold text-[#F7F4EF] hover:text-[#C9A84C] transition-colors mt-0.5 block"
                  >
                    {t.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#181818] border border-white/8 flex items-center gap-3 text-xs font-sans text-[#8A8A8A]">
              <Clock className="w-4 h-4 text-[#4A6FA5] flex-shrink-0" />
              <span>{t.hours}</span>
            </div>

            {/* 3D Walkthrough Animation QR Card + 2026 Monograph PDF Download (Page 20) */}
            <div className="p-6 bg-[#111111] border border-[#C9A84C]/30 flex flex-col sm:flex-row items-center gap-6">
              <div className="w-32 h-32 bg-white p-2 flex-shrink-0 rounded-sm shadow-md">
                <img
                  src="/assets/portfolio/walkthrough-qr.png"
                  alt="Scan QR code to watch SAAM Architect 3D Walkthrough Animation"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="space-y-2 text-center sm:text-left">
                <span className="text-[10px] uppercase font-sans tracking-[0.22em] text-[#C9A84C] font-semibold block">
                  3D Walkthrough Animation · Scan to Watch
                </span>
                <h4 className="font-serif text-2xl text-[#F7F4EF] leading-snug">
                  Experience space before construction begins.
                </h4>
                <p className="text-xs font-sans text-[#8A8A8A] leading-relaxed">
                  Scan this QR code to view our residential architectural walkthrough animation illustrating scale, sequence, materiality, and daylight atmosphere.
                </p>
                <a
                  href="/assets/aistudio/SAAM_Architect_Portfolio_2026_Print_144fa9e1.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.18em] text-[#C9A84C] hover:text-[#F7F4EF] pt-1 transition-colors font-semibold"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>Download 2026 Monograph (PDF)</span>
                </a>
              </div>
            </div>

            {/* WhatsApp Direct Button */}
            <a
              href="https://wa.me/9779851213911"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-6 bg-[#1f2c20] hover:bg-[#253927] border border-emerald-500/40 text-emerald-300 font-sans text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-between transition-all rounded-sm cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>{t.whatsAppPrompt}</span>
              </div>
              <ExternalLink className="w-4 h-4" />
            </a>

            {/* Dark Styled Map */}
            <div className="relative overflow-hidden aspect-[16/8] border border-white/10 rounded-sm bg-[#121212]">
              <iframe
                title="Saam Architect Studio Location"
                src="https://maps.google.com/maps?q=Pidari+Chowk,+Janakpur,+Nepal&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 filter invert-[90%] hue-rotate-180 contrast-125 opacity-80 hover:opacity-100 transition-opacity"
                loading="lazy"
              />
              <div className="absolute bottom-3 left-3 bg-[#111111]/90 backdrop-blur-md px-3 py-1.5 border border-[#C9A84C]/30 text-[10px] font-sans tracking-widest text-[#F7F4EF] uppercase">
                SAAM Architect Studio · Pidari Chowk, Janakpurdham
              </div>
            </div>
          </div>

          {/* Right Column: Direct Inquiry Form */}
          <div className="lg:col-span-6 bg-[#181818] border border-[#C9A84C]/25 p-8 sm:p-10 rounded-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] uppercase font-sans tracking-[0.24em] text-[#C9A84C] font-semibold">
                  {t.formTitle}
                </span>
                <span className="text-xs font-sans text-[#8A8A8A]">
                  Direct to architectsaam@gmail.com
                </span>
              </div>

              {sentSuccess ? (
                <div className="p-8 text-center space-y-4 bg-[#121212] border border-[#C9A84C]/30 my-8">
                  <CheckCircle2 className="w-10 h-10 text-[#C9A84C] mx-auto" />
                  <h4 className="font-serif text-2xl text-[#F7F4EF]">
                    Inquiry Successfully Relayed
                  </h4>
                  <p className="text-xs font-sans text-[#8A8A8A] max-w-sm mx-auto">
                    Your inquiry has been registered with Principal Architect Shambhu Yadav’s studio at Pidari Chowk. We shall respond within 24 hours.
                  </p>
                  <button
                    onClick={() => setSentSuccess(false)}
                    className="text-xs font-sans uppercase tracking-widest text-[#C9A84C] hover:underline pt-2 cursor-pointer"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitInquiry} className="space-y-6">
                  {errorMsg && (
                    <div className="p-3 bg-red-950/40 border border-red-500/40 text-red-200 text-xs font-sans rounded-sm">
                      {errorMsg}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs uppercase font-sans tracking-[0.18em] text-[#8A8A8A] mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="e.g. Anand Rajgopalan"
                      className="input-luxury"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase font-sans tracking-[0.18em] text-[#8A8A8A] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        placeholder="anand@example.com"
                        className="input-luxury"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase font-sans tracking-[0.18em] text-[#8A8A8A] mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formPhone}
                        onChange={(e) => setFormPhone(e.target.value)}
                        placeholder="+977 / +91 ..."
                        className="input-luxury"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-sans tracking-[0.18em] text-[#8A8A8A] mb-1">
                      Commission Scope
                    </label>
                    <select
                      value={formSubject}
                      onChange={(e) => setFormSubject(e.target.value)}
                      className="input-luxury bg-[#181818]"
                    >
                      <option value="New Project Commission">
                        Private Family Residence / Luxury Villa
                      </option>
                      <option value="Masterplanning & Residential Colony">
                        Masterplanning & Residential Colony
                      </option>
                      <option value="Interior Architecture & Showroom">
                        Interior Architecture / Executive Office / Showroom
                      </option>
                      <option value="Healthcare, School or Sacred Building">
                        Hospital, Academic Campus or Sacred Precinct
                      </option>
                      <option value="3D Visualization & Walkthrough">
                        3D Visualization & Walkthrough Animation
                      </option>
                      <option value="Working Drawings & Nepal Permit Set">
                        Working Drawings & Nepal Municipal Documentation
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-sans tracking-[0.18em] text-[#8A8A8A] mb-1">
                      Project Vision & Site Parameters *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      placeholder="Share your plot size (Kathha / Bigha / sq.ft), city or district, preferred architectural style, and timeline..."
                      className="input-luxury resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-gold-shimmer w-full py-4 bg-[#C9A84C] hover:bg-[#D7B862] text-[#0C0C0B] font-sans font-semibold text-xs uppercase tracking-[0.22em] transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50"
                  >
                    {sending ? (
                      <span>Transmitting Message...</span>
                    ) : (
                      <>
                        <span>{t.sendBtn}</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            <p className="text-[11px] font-sans text-[#8A8A8A] mt-6 border-t border-white/5 pt-4 text-center">
              SAAM Architect Pvt. Ltd. · Founder & Principal Architect: Shambhu Yadav · saamarchitect.com.np
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

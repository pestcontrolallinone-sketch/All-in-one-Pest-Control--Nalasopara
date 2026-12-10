import { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, MessageCircle, RotateCcw, Send, X } from 'lucide-react';
import { BRANCHES, BUSINESS } from '../data/business';

type ChatStep = 'service' | 'area' | 'property' | 'contact' | 'ready';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

interface LeadData {
  service: string;
  area: string;
  propertyType: string;
  customerName: string;
  customerPhone: string;
}

interface WhatsAppChatbotProps {
  currentPath: string;
}

const SERVICE_OPTIONS = [
  'Cockroach Control',
  'Termite / Deemak',
  'Bed Bugs / Khatmal',
  'Rat / Rodent Control',
  'Mosquito / Society',
  'General Pest Control',
];

const AREA_OPTIONS: string[] = [
  'Nalasopara',
  'Vasai',
  'Virar',
  'Naigaon',
  'Mira Road / Mumbai / Thane',
];

const PROPERTY_OPTIONS = [
  '1 RK / 1 BHK Flat',
  '2 BHK / 3 BHK Flat',
  'Shop / Office',
  'Restaurant / Hotel',
  'Society / Warehouse',
];

const NALASOPARA_BRANCH = BRANCHES.nalasopara;

function formatTimeNow(): string {
  try {
    return new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

function mentionsAreaKeyword(text: string): boolean {
  const lower = text.toLowerCase();
  return [
    'vasai',
    'navghar',
    'evershine',
    'sativali',
    'virar',
    'sahakar',
    'global city',
    'arnala',
    'naigaon',
    'rashmi',
    'sunteck',
    'juchandra',
    'nalasopara',
    'nallasopara',
    'yashvant',
    'mira',
    'bhayandar',
    'mumbai',
    'thane',
    'borivali',
    'andheri',
    'palghar',
  ].some((kw) => lower.includes(kw));
}

function extractPhoneDigits(text: string): string | null {
  const digits = text.replace(/\D/g, '');
  if (digits.length >= 10) {
    return digits.slice(-10);
  }
  return null;
}

function initialBotMessages(): ChatMessage[] {
  return [
    {
      id: 'welcome-1',
      sender: 'bot',
      text: `Namaste! Welcome to ${BUSINESS.brandName}. Aapko kaunsi pest control service ke liye inspection ya quote chahiye? Niche option chunein ya apna message likhein.`,
      time: formatTimeNow(),
    },
  ];
}

export default function WhatsAppChatbot({ currentPath }: WhatsAppChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<ChatStep>('service');
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(initialBotMessages);
  const [lead, setLead] = useState<LeadData>({
    service: '',
    area: '',
    propertyType: '',
    customerName: '',
    customerPhone: '',
  });

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, step]);

  const whatsappHref = useMemo(() => {
    const userChatLines = messages
      .filter((m) => m.sender === 'user')
      .map((m) => `- Customer: ${m.text}`)
      .join('\n');

    const lines = [
      `*New Website Chat Lead – ${BUSINESS.brandName}*`,
      `• *WhatsApp Desk:* ${NALASOPARA_BRANCH.name} (${NALASOPARA_BRANCH.phone})`,
      lead.service ? `• *Service:* ${lead.service}` : null,
      lead.area ? `• *Area / Location:* ${lead.area}` : null,
      lead.propertyType ? `• *Property Type:* ${lead.propertyType}` : null,
      lead.customerName ? `• *Customer Name:* ${lead.customerName}` : null,
      lead.customerPhone ? `• *Customer Phone:* ${lead.customerPhone}` : null,
      `• *Website Page:* ${currentPath}`,
      '',
      userChatLines ? `*Customer Chat Transcript:*\n${userChatLines}` : '• *Enquiry:* Customer started live website chat.',
    ].filter((item): item is string => item !== null);

    return `https://wa.me/${NALASOPARA_BRANCH.phoneDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [currentPath, lead, messages]);

  const appendTurn = (userText: string, botReply: string) => {
    const now = formatTimeNow();
    const uid = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setMessages((prev) => [
      ...prev,
      { id: `u-${uid}`, sender: 'user', text: userText, time: now },
      { id: `b-${uid}`, sender: 'bot', text: botReply, time: now },
    ]);
  };

  const handleSelectService = (serviceName: string) => {
    setLead((prev) => ({ ...prev, service: serviceName }));
    setStep('area');
    appendTurn(
      serviceName,
      `${serviceName} ke liye aapka area / locality kaunsa hai? (Nalasopara, Vasai, Virar, Naigaon ya Mumbai/Thane)`
    );
  };

  const handleSelectArea = (areaLabel: string) => {
    setLead((prev) => ({ ...prev, area: areaLabel }));
    setStep('property');
    appendTurn(
      areaLabel,
      `Got it (${areaLabel}) — aapki booking ${NALASOPARA_BRANCH.name} desk (${NALASOPARA_BRANCH.phone}) se handle hogi. Aapki property kaunsi hai?`
    );
  };

  const handleSelectProperty = (propertyType: string) => {
    setLead((prev) => ({ ...prev, propertyType }));
    setStep('contact');
    appendTurn(
      propertyType,
      'Great! Apna Naam aur 10-digit Mobile Number likhein (ya niche "Send Lead on WhatsApp" button dabayein — poori baat direct Nalasopara branch WhatsApp par receive hogi).'
    );
  };

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed) return;
    setInputText('');

    const hasAreaMention = mentionsAreaKeyword(trimmed);
    const detectedPhone = extractPhoneDigits(trimmed);

    if (step === 'service') {
      setLead((prev) => ({
        ...prev,
        service: trimmed,
        ...(hasAreaMention ? { area: trimmed } : {}),
        ...(detectedPhone ? { customerPhone: detectedPhone } : {}),
      }));
      if (hasAreaMention) {
        setStep('property');
        appendTurn(
          trimmed,
          `Aapki enquiry ${NALASOPARA_BRANCH.name} WhatsApp desk ke liye note ho gayi hai. Property type batayein (1 BHK, 2 BHK, Shop, Office ya Society)?`
        );
      } else {
        setStep('area');
        appendTurn(
          trimmed,
          'Samajh gaya! Ab apna area / locality batayein (jaise Nalasopara, Vasai, Virar, Naigaon ya Mumbai)?'
        );
      }
      return;
    }

    if (step === 'area') {
      setLead((prev) => ({
        ...prev,
        area: trimmed,
        ...(detectedPhone ? { customerPhone: detectedPhone } : {}),
      }));
      setStep('property');
      appendTurn(
        trimmed,
        `Thank you! Yeh booking ${NALASOPARA_BRANCH.name} (${NALASOPARA_BRANCH.phone}) par connect hogi. Property type kya hai (Flat, Shop, Restaurant ya Society)?`
      );
      return;
    }

    if (step === 'property') {
      setLead((prev) => ({
        ...prev,
        propertyType: trimmed,
        ...(detectedPhone ? { customerPhone: detectedPhone } : {}),
      }));
      setStep('contact');
      appendTurn(
        trimmed,
        'Ab apna Naam aur Mobile Number type karein, fir niche green WhatsApp button par click karke direct Nalasopara branch se connect karein.'
      );
      return;
    }

    // step === 'contact' or 'ready'
    const cleanedName = detectedPhone
      ? trimmed.replace(/[\d+\-()]/g, '').trim()
      : !lead.customerName
        ? trimmed
        : lead.customerName;

    setLead((prev) => ({
      ...prev,
      ...(detectedPhone ? { customerPhone: detectedPhone } : {}),
      ...(cleanedName ? { customerName: cleanedName } : {}),
    }));
    setStep('ready');
    appendTurn(
      trimmed,
      `Dhanyawad! Aapki poori chat aur booking lead ${NALASOPARA_BRANCH.name} WhatsApp (${NALASOPARA_BRANCH.phone}) ke liye ready hai. Niche green button par click karein taaki aapka message direct WhatsApp par send ho.`
    );
  };

  const handleReset = () => {
    setStep('service');
    setInputText('');
    setLead({
      service: '',
      area: '',
      propertyType: '',
      customerName: '',
      customerPhone: '',
    });
    setMessages(initialBotMessages());
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {isOpen ? (
        <section
          aria-label="WhatsApp Live Lead Assistant"
          className="flex max-h-[82vh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:w-[375px]"
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between gap-3 bg-slate-900 px-4 py-3 text-white">
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-white">
                {BUSINESS.brandName}
              </p>
              <p className="truncate text-[11px] text-emerald-300 tabular-nums">
                WhatsApp Booking · {NALASOPARA_BRANCH.name} ({NALASOPARA_BRANCH.phone})
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                title="Restart chat"
                aria-label="Restart chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Direct Nalasopara Branch Indicator */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3.5 py-2 text-[11px]">
            <span className="font-medium text-slate-600">Booking WhatsApp:</span>
            <span className="font-semibold text-teal-800 tabular-nums">
              {NALASOPARA_BRANCH.name} ({NALASOPARA_BRANCH.phone})
            </span>
          </div>

          {/* Chat Thread */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto bg-slate-50/70 p-3.5"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed shadow-xs ${
                    msg.sender === 'user'
                      ? 'bg-teal-700 text-white'
                      : 'border border-slate-200 bg-white text-slate-800'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="mt-0.5 px-1 text-[10px] text-slate-400 tabular-nums">
                  {msg.time}
                </span>
              </div>
            ))}

            {/* Quick Reply Options by Step */}
            {step === 'service' && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {SERVICE_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelectService(opt)}
                    className="rounded-lg border border-teal-700/30 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-teal-800 transition-colors hover:bg-teal-50"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {step === 'area' && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {AREA_OPTIONS.map((areaLabel) => (
                  <button
                    key={areaLabel}
                    type="button"
                    onClick={() => handleSelectArea(areaLabel)}
                    className="rounded-lg border border-teal-700/30 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-teal-800 transition-colors hover:bg-teal-50"
                  >
                    {areaLabel}
                  </button>
                ))}
              </div>
            )}

            {step === 'property' && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {PROPERTY_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelectProperty(opt)}
                    className="rounded-lg border border-teal-700/30 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-teal-800 transition-colors hover:bg-teal-50"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Direct WhatsApp Lead Action */}
          <div className="border-t border-slate-200 bg-emerald-50/80 px-3.5 py-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>Book on WhatsApp ({NALASOPARA_BRANCH.shortName})</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-85" />
            </a>
          </div>

          {/* Chat Input */}
          <form
            onSubmit={handleSendText}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                step === 'contact'
                  ? 'Type your Name & Phone Number...'
                  : 'Type pest problem, area or message...'
              }
              className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-white transition-colors hover:bg-teal-800"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open WhatsApp Chat"
          className="inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-emerald-700 hover:shadow-xl"
        >
          <MessageCircle className="h-5 w-5 shrink-0" />
          <span>Chat &amp; Book on WhatsApp</span>
        </button>
      )}
    </div>
  );
}

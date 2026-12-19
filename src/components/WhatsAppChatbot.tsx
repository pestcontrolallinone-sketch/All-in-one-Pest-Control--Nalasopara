import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ExternalLink,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { BRANCHES, BUSINESS } from '../data/business';

type BranchId = 'nalasopara' | 'vasai' | 'virar' | 'naigaon';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

interface WhatsAppChatbotProps {
  currentPath: string;
}

const BRANCH_ORDER: BranchId[] = ['nalasopara', 'vasai', 'virar', 'naigaon'];

const QUICK_CHIPS = [
  'Cockroach gel control details',
  'Termite / Deemak treatment',
  'Bed bug treatment',
  'Rat / Rodent control',
  'Mosquito & society fogging',
  'Bird control & netting',
  'Sanitation service',
  'Charges & free inspection',
];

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

function detectBranchFromText(text: string): BranchId | null {
  const lower = text.toLowerCase();
  if (/(vasai|navghar|manikpur|evershine|sativali|ambadi)/.test(lower)) return 'vasai';
  if (/(virar|global city|sahakar|arnala|agashi|bolinj)/.test(lower)) return 'virar';
  if (/(naigaon|rashmi|sunteck|juchandra)/.test(lower)) return 'naigaon';
  if (/(nalasopara|nallasopara|yashvant|laxmi niwas|mira|bhayandar|mumbai|thane|borivali|andheri|palghar|bandra|powai|pune)/.test(lower)) {
    return 'nalasopara';
  }
  return null;
}

function extractPhoneDigits(text: string): string | null {
  const digits = text.replace(/\D/g, '');
  if (digits.length >= 10) {
    return digits.slice(-10);
  }
  return null;
}

function detectServiceFromText(text: string): string | null {
  const lower = text.toLowerCase();
  if (/(cockroach|roach|jhingur)/.test(lower)) return 'Cockroach Pest Control';
  if (/(termite|deemak|dimak|wood)/.test(lower)) return 'Termite Control';
  if (/(bed\s*bug|khatmal)/.test(lower)) return 'Bed Bug Treatment';
  if (/(rat|rodent|mouse|mice|chuha)/.test(lower)) return 'Rat & Rodent Control';
  if (/(mosquito|machhar|machchar|fogging|dengue)/.test(lower)) return 'Mosquito Control';
  if (/(bird|pigeon|kabutar|netting|spike)/.test(lower)) return 'Bird Control Service';
  if (/(sanit|disinfect|cold\s*mist|ulv)/.test(lower)) return 'Sanitation Service';
  if (/(ant|chinti|lizard|chipkali|spider|fly|tick|flea)/.test(lower)) return 'General Pest Control';
  return null;
}

function initialBotMessages(): ChatMessage[] {
  return [
    {
      id: 'welcome-1',
      sender: 'bot',
      text: `Namaste! Welcome to ${BUSINESS.brandName}. Main aapki pest control booking, service details ya branch connect mein madad kar sakta hoon. Kaunsi service aur area chahiye?`,
      time: formatTimeNow(),
    },
  ];
}

export default function WhatsAppChatbot({ currentPath }: WhatsAppChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [branchId, setBranchId] = useState<BranchId>('nalasopara');
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [capturedPhone, setCapturedPhone] = useState('');
  const [capturedService, setCapturedService] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(initialBotMessages);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const activeBranch = BRANCHES[branchId];

  useEffect(() => {
    const detectedFromPath = detectBranchFromText(currentPath);
    if (detectedFromPath) {
      setBranchId(detectedFromPath);
    }
    const serviceFromPath = detectServiceFromText(currentPath);
    if (serviceFromPath) {
      setCapturedService(serviceFromPath);
    }
  }, [currentPath]);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isLoading, errorText]);

  const whatsappHref = useMemo(() => {
    const transcript = messages
      .filter((m) => m.id !== 'welcome-1')
      .slice(-8)
      .map((m) => `${m.sender === 'user' ? 'Customer' : 'Support'}: ${m.text}`)
      .join('\n');

    const lines = [
      `*New Website Chat Enquiry – ${BUSINESS.brandName}*`,
      `• *Branch:* ${activeBranch.name} (${activeBranch.phone})`,
      capturedService ? `• *Service:* ${capturedService}` : null,
      capturedPhone ? `• *Customer Mobile:* ${capturedPhone}` : null,
      `• *Page:* ${currentPath}`,
      '',
      transcript || '• Customer started live chat and wants inspection booking details.',
    ].filter((item): item is string => item !== null);

    return `https://wa.me/${activeBranch.phoneDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [activeBranch, capturedPhone, capturedService, currentPath, messages]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const detectedBranch = detectBranchFromText(trimmed);
    const nextBranchId = detectedBranch || branchId;
    if (detectedBranch) {
      setBranchId(detectedBranch);
    }

    const detectedPhone = extractPhoneDigits(trimmed);
    if (detectedPhone) {
      setCapturedPhone(detectedPhone);
    }
    const detectedService = detectServiceFromText(trimmed);
    if (detectedService) {
      setCapturedService(detectedService);
    }

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'user',
      text: trimmed,
      time: formatTimeNow(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInputText('');
    setErrorText('');
    setIsLoading(true);

    try {
      const apiMessages = nextHistory
        .filter((m) => m.id !== 'welcome-1')
        .slice(-10)
        .map((m) => ({
          role: m.sender === 'user' ? 'user' : 'assistant',
          text: m.text,
        }));

      const resp = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          currentPath,
          branchId: nextBranchId,
        }),
      });

      const data = (await resp.json().catch(() => ({}))) as {
        ok?: boolean;
        reply?: string;
        error?: string;
      };

      if (!resp.ok || !data.ok || !data.reply) {
        setErrorText(
          data.error ||
            'Chat reply nahi mil paaya. Kripya Call Now ya WhatsApp par direct message karein.'
        );
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          sender: 'bot',
          text: data.reply as string,
          time: formatTimeNow(),
        },
      ]);
    } catch {
      setErrorText(
        'Network issue aa raha hai. Turant madad ke liye Call Now ya WhatsApp button dabayein.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(inputText);
  };

  const handleReset = () => {
    setInputText('');
    setErrorText('');
    setCapturedPhone('');
    setCapturedService('');
    setIsLoading(false);
    setMessages(initialBotMessages());
  };

  const showQuickChips = messages.length <= 1 && !isLoading;

  if (isOpen) {
    return (
      <div className="fixed inset-x-3 bottom-3 z-50 sm:inset-x-auto sm:right-6 sm:bottom-6">
        <section
          aria-label="Live Pest Control Chat Assistant"
          className="flex max-h-[80dvh] w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:w-[385px]"
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between gap-3 bg-slate-900 px-4 py-3 text-white">
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-white">
                {BUSINESS.brandName}
              </p>
              <p className="truncate text-[11px] text-emerald-300 tabular-nums">
                24/7 Support · {activeBranch.shortName} ({activeBranch.phone})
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

          {/* 4-Branch Selector */}
          <div className="border-b border-slate-200 bg-slate-50 px-3 py-2">
            <div className="grid grid-cols-4 gap-1" role="group" aria-label="Select nearest branch">
              {BRANCH_ORDER.map((id) => {
                const branch = BRANCHES[id];
                const isSelected = id === branchId;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setBranchId(id)}
                    className={`rounded-md px-1.5 py-1 text-[11px] font-semibold transition-colors ${
                      isSelected
                        ? 'bg-teal-700 text-white'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {branch.shortName}
                  </button>
                );
              })}
            </div>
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
                  className={`max-w-[88%] whitespace-pre-line rounded-xl px-3 py-2 text-xs leading-relaxed shadow-xs ${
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

            {isLoading && (
              <div className="flex items-start">
                <div
                  aria-label="Typing reply"
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-xs"
                >
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-teal-700 [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-teal-700 [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-teal-700" />
                </div>
              </div>
            )}

            {errorText && (
              <div
                role="alert"
                className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900"
              >
                {errorText}
              </div>
            )}

            {showQuickChips && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => void sendMessage(chip)}
                    className="rounded-lg border border-teal-700/30 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-teal-800 transition-colors hover:bg-teal-50"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Direct Call & WhatsApp Actions */}
          <div className="grid grid-cols-2 gap-2 border-t border-slate-200 bg-emerald-50/80 px-3 py-2">
            <a
              href={`tel:${activeBranch.phoneDigits}`}
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-slate-800 whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-teal-300" />
              <span>Call Now</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
              <span>WhatsApp</span>
              <ExternalLink className="h-3 w-3 shrink-0 opacity-85" />
            </a>
          </div>

          {/* Chat Input */}
          <form
            onSubmit={handleFormSubmit}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isLoading}
              maxLength={600}
              placeholder="Apna sawal, area ya number likhein..."
              className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none disabled:bg-slate-100"
            />
            <button
              type="submit"
              disabled={isLoading || !inputText.trim()}
              aria-label="Send message"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-white transition-colors hover:bg-teal-800 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      </div>
    );
  }

  return (
    <>
      {/* Mobile Sticky Bottom Quick-Action Bar (Call | WhatsApp Chat) */}
      <nav
        aria-label="Quick Contact Actions"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-3 py-2 shadow-[0_-4px_20px_rgba(15,23,42,0.12)] backdrop-blur-sm sm:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={`tel:${activeBranch.phoneDigits}`}
            aria-label="Call All In One Pest Control"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-sm font-bold text-white transition-colors active:bg-slate-800"
          >
            <Phone className="h-4 w-4 shrink-0 text-teal-300" />
            <span>Call Now</span>
          </a>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open WhatsApp Chat"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-bold text-white transition-colors active:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>WhatsApp Chat</span>
          </button>
        </div>
      </nav>

      {/* Desktop Floating Action Buttons (Call + Chat / WhatsApp) */}
      <div className="fixed right-6 bottom-6 z-50 hidden items-center gap-2.5 sm:flex">
        <a
          href={`tel:${activeBranch.phoneDigits}`}
          aria-label={`Call ${activeBranch.phone}`}
          className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-slate-800 hover:shadow-xl tabular-nums"
        >
          <Phone className="h-4 w-4 shrink-0 text-teal-300" />
          <span>Call {activeBranch.phone}</span>
        </a>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open WhatsApp Chat"
          className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-emerald-700 hover:shadow-xl"
        >
          <MessageCircle className="h-5 w-5 shrink-0" />
          <span>Chat / WhatsApp</span>
        </button>
      </div>
    </>
  );
}

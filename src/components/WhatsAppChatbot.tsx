import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Building2,
  ExternalLink,
  Home,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { BRANCHES, BUSINESS } from '../data/business';
import {
  AreaChatContext,
  BookingCategory,
  BranchId,
  buildAreaQuickChips,
  buildAreaWelcomeMessage,
  buildAreaWhatsAppUrl,
  buildInstantFallbackReply,
  detectCategoryFromText,
  detectServiceAreaFromText,
  detectServiceFromText,
} from '../data/whatsappAutomation';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

interface WhatsAppChatbotProps {
  currentPath: string;
  areaContext?: AreaChatContext;
}

const BRANCH_ORDER: BranchId[] = ['nalasopara', 'vasai', 'virar', 'naigaon'];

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

function extractPhoneDigits(text: string): string | null {
  const digits = text.replace(/\D/g, '');
  if (digits.length >= 10) {
    return digits.slice(-10);
  }
  return null;
}

function makeWelcomeMessage(params: {
  areaName?: string;
  branchId: BranchId;
  dispatchType?: string;
  serviceName?: string;
  commonPests?: string[];
}): ChatMessage[] {
  return [
    {
      id: 'welcome-1',
      sender: 'bot',
      text: buildAreaWelcomeMessage(params),
      time: formatTimeNow(),
    },
  ];
}

export default function WhatsAppChatbot({ currentPath, areaContext }: WhatsAppChatbotProps) {
  const initialDetectedArea = useMemo(
    () =>
      areaContext?.cityOrArea
        ? {
            areaName: areaContext.cityOrArea,
            branchId: areaContext.primaryBranchId || detectServiceAreaFromText(areaContext.cityOrArea)?.branchId || 'nalasopara',
            dispatchType:
              areaContext.dispatchType ||
              detectServiceAreaFromText(areaContext.cityOrArea)?.dispatchType ||
              'Priority Scheduled Dispatch',
          }
        : detectServiceAreaFromText(currentPath),
    [areaContext?.cityOrArea, areaContext?.dispatchType, areaContext?.primaryBranchId, currentPath]
  );

  const initialService = useMemo(
    () =>
      detectServiceFromText(currentPath) ||
      (areaContext?.pageTitle && /control|treatment|contract|sanitation/i.test(areaContext.pageTitle)
        ? areaContext.pageTitle
        : '') ||
      '',
    [areaContext?.pageTitle, currentPath]
  );

  const initialCategory: BookingCategory = useMemo(
    () => detectCategoryFromText(`${currentPath} ${areaContext?.pageTitle || ''}`) || 'residential',
    [areaContext?.pageTitle, currentPath]
  );

  const [isOpen, setIsOpen] = useState(false);
  const [branchId, setBranchId] = useState<BranchId>(
    areaContext?.primaryBranchId || initialDetectedArea?.branchId || 'nalasopara'
  );
  const [category, setCategory] = useState<BookingCategory>(initialCategory);
  const [capturedArea, setCapturedArea] = useState<string>(initialDetectedArea?.areaName || '');
  const [capturedDispatch, setCapturedDispatch] = useState<string>(
    initialDetectedArea?.dispatchType || ''
  );
  const [capturedPhone, setCapturedPhone] = useState('');
  const [capturedService, setCapturedService] = useState(initialService);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    makeWelcomeMessage({
      areaName: initialDetectedArea?.areaName,
      branchId: areaContext?.primaryBranchId || initialDetectedArea?.branchId || 'nalasopara',
      dispatchType: initialDetectedArea?.dispatchType,
      serviceName: initialService || undefined,
      commonPests: areaContext?.commonPests,
    })
  );

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const activeBranch = BRANCHES[branchId];

  useEffect(() => {
    const nextBranch =
      areaContext?.primaryBranchId || initialDetectedArea?.branchId || 'nalasopara';
    const nextArea = initialDetectedArea?.areaName || '';
    const nextDispatch = initialDetectedArea?.dispatchType || '';
    const nextService = initialService;
    const nextCategory = initialCategory;

    setBranchId(nextBranch);
    setCapturedArea(nextArea);
    setCapturedDispatch(nextDispatch);
    setCapturedService(nextService);
    setCategory(nextCategory);
    setMessages((prev) => {
      const hasUserTalk = prev.some((m) => m.sender === 'user');
      if (hasUserTalk) return prev;
      return makeWelcomeMessage({
        areaName: nextArea || undefined,
        branchId: nextBranch,
        dispatchType: nextDispatch || undefined,
        serviceName: nextService || undefined,
        commonPests: areaContext?.commonPests,
      });
    });
  }, [
    areaContext?.commonPests,
    areaContext?.primaryBranchId,
    initialCategory,
    initialDetectedArea?.areaName,
    initialDetectedArea?.branchId,
    initialDetectedArea?.dispatchType,
    initialService,
  ]);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isLoading]);

  const quickChips = useMemo(
    () =>
      buildAreaQuickChips({
        areaName: capturedArea || undefined,
        category,
      }),
    [capturedArea, category]
  );

  const whatsappHref = useMemo(() => {
    const transcriptLines = messages
      .filter((m) => m.id !== 'welcome-1')
      .slice(-8)
      .map((m) => `${m.sender === 'user' ? 'Customer' : 'Support'}: ${m.text}`)
      .join('\n');

    return buildAreaWhatsAppUrl({
      branchId,
      areaName: capturedArea || undefined,
      dispatchType: capturedDispatch || undefined,
      serviceName: capturedService || undefined,
      category,
      customerPhone: capturedPhone || undefined,
      pagePath: currentPath,
      transcript: transcriptLines || undefined,
    });
  }, [
    branchId,
    capturedArea,
    capturedDispatch,
    capturedPhone,
    capturedService,
    category,
    currentPath,
    messages,
  ]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const detectedArea = detectServiceAreaFromText(trimmed);
    const nextBranchId = detectedArea?.branchId || branchId;
    const nextArea = detectedArea?.areaName || capturedArea;
    const nextDispatch = detectedArea?.dispatchType || capturedDispatch;
    if (detectedArea) {
      setBranchId(detectedArea.branchId);
      setCapturedArea(detectedArea.areaName);
      setCapturedDispatch(detectedArea.dispatchType);
    }

    const detectedPhone = extractPhoneDigits(trimmed);
    if (detectedPhone) {
      setCapturedPhone(detectedPhone);
    }

    const detectedService = detectServiceFromText(trimmed);
    const nextService = detectedService || capturedService;
    if (detectedService) {
      setCapturedService(detectedService);
    }

    const detectedCat = detectCategoryFromText(trimmed);
    const nextCategory = detectedCat || category;
    if (detectedCat) {
      setCategory(detectedCat);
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
    setIsLoading(true);

    const pushFallback = () => {
      const replyText = buildInstantFallbackReply({
        areaName: nextArea || undefined,
        branchId: nextBranchId,
        dispatchType: nextDispatch || undefined,
        serviceName: nextService || undefined,
        category: nextCategory,
      });
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          sender: 'bot',
          text: replyText,
          time: formatTimeNow(),
        },
      ]);
    };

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
          areaName: nextArea || undefined,
          bookingCategory: nextCategory,
        }),
      });

      const data = (await resp.json().catch(() => ({}))) as {
        ok?: boolean;
        reply?: string;
      };

      if (!resp.ok || !data.ok || !data.reply) {
        pushFallback();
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
      pushFallback();
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(inputText);
  };

  const handleReset = () => {
    const resetBranch =
      areaContext?.primaryBranchId || initialDetectedArea?.branchId || 'nalasopara';
    const resetArea = initialDetectedArea?.areaName || '';
    const resetDispatch = initialDetectedArea?.dispatchType || '';
    setInputText('');
    setCapturedPhone('');
    setCapturedService(initialService);
    setCapturedArea(resetArea);
    setCapturedDispatch(resetDispatch);
    setBranchId(resetBranch);
    setCategory(initialCategory);
    setIsLoading(false);
    setMessages(
      makeWelcomeMessage({
        areaName: resetArea || undefined,
        branchId: resetBranch,
        dispatchType: resetDispatch || undefined,
        serviceName: initialService || undefined,
        commonPests: areaContext?.commonPests,
      })
    );
  };

  const showQuickChips = messages.length <= 1 && !isLoading;

  if (isOpen) {
    return (
      <div className="fixed inset-x-3 bottom-3 z-50 sm:inset-x-auto sm:right-6 sm:bottom-6">
        <section
          aria-label="WhatsApp Pest Control Support Chat"
          className="flex max-h-[82dvh] w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:w-[390px]"
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between gap-3 bg-slate-900 px-4 py-3 text-white">
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-white">
                {BUSINESS.brandName}
              </p>
              <p className="truncate text-[11px] text-emerald-300 tabular-nums">
                {capturedArea ? `${capturedArea} · ` : ''}24/7 · {activeBranch.shortName} ({activeBranch.phone})
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                title="Restart chat"
                aria-label="Restart chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 4-Branch Selector + Residential / Commercial Mode */}
          <div className="space-y-2 border-b border-slate-200 bg-slate-50 px-3 py-2">
            <div className="grid grid-cols-4 gap-1" role="group" aria-label="Select nearest branch">
              {BRANCH_ORDER.map((id) => {
                const branch = BRANCHES[id];
                const isSelected = id === branchId;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setBranchId(id)}
                    className={`rounded-md px-1.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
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

            <div className="grid grid-cols-2 gap-1.5" role="group" aria-label="Select booking type">
              <button
                type="button"
                onClick={() => setCategory('residential')}
                className={`inline-flex items-center justify-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  category === 'residential'
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Home className="h-3 w-3 shrink-0" />
                <span>Home / Flat</span>
              </button>
              <button
                type="button"
                onClick={() => setCategory('commercial')}
                className={`inline-flex items-center justify-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  category === 'commercial'
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Building2 className="h-3 w-3 shrink-0" />
                <span>Commercial / AMC</span>
              </button>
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
                  aria-label="Preparing reply"
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-xs"
                >
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-teal-700 [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-teal-700 [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-teal-700" />
                </div>
              </div>
            )}

            {showQuickChips && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {quickChips.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => void sendMessage(chip)}
                    className="rounded-lg border border-teal-700/30 bg-white px-2.5 py-1.5 text-left text-[11px] font-semibold text-teal-800 transition-colors hover:bg-teal-50 cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Direct Call & Prefilled Automated WhatsApp Action */}
          <div className="space-y-1.5 border-t border-slate-200 bg-emerald-50/80 px-3 py-2">
            <p className="truncate text-[10px] font-medium text-emerald-900">
              Auto-filled for {capturedArea || activeBranch.shortName} ·{' '}
              {category === 'commercial' ? 'Commercial / AMC' : 'Home / Flat'}
            </p>
            <div className="grid grid-cols-2 gap-2">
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
                <span>Send WhatsApp</span>
                <ExternalLink className="h-3 w-3 shrink-0 opacity-85" />
              </a>
            </div>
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
              placeholder={
                capturedArea
                  ? `${capturedArea} me kaunsi service chahiye?`
                  : 'Apna area, service ya number likhein...'
              }
              className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none disabled:bg-slate-100"
            />
            <button
              type="submit"
              disabled={isLoading || !inputText.trim()}
              aria-label="Send message"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-white transition-colors hover:bg-teal-800 disabled:opacity-50 cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      </div>
    );
  }

  return (
    <div className="fixed right-4 bottom-20 z-50 sm:right-6 sm:bottom-8">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open WhatsApp Chat"
        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-emerald-700 hover:shadow-xl active:bg-emerald-700 cursor-pointer"
      >
        <MessageCircle className="h-5 w-5 shrink-0" />
        <span>WhatsApp Chat</span>
      </button>
    </div>
  );
}

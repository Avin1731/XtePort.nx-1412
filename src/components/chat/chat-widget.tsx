"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Bot,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Mail,
  MessageCircle,
  Send,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { sendMessage } from "@/actions/message";
import { useLanguage } from "@/components/i18n/language-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface ReferenceLink {
  label: string;
  href: string;
}

type Message = {
  id: string;
  text: string;
  sender: "bot" | "user";
  references?: readonly ReferenceLink[];
  forwardText?: string;
  forwarded?: boolean;
};

interface FaqPreset {
  id: number;
  question: string;
  answer: string;
  references?: readonly ReferenceLink[];
  suggestContact?: boolean;
}

export function ChatWidget() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [forwardingId, setForwardingId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      text: "",
      sender: "bot",
    },
  ]);

  const widgetRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const chipsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const initialScrollY = window.scrollY;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (
        widgetRef.current &&
        !widgetRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleScroll = () => {
      if (Math.abs(window.scrollY - initialScrollY) > 12) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isOpen]);

  const faqs: readonly FaqPreset[] = t.chat.faqs;

  const handleQuestionClick = async (preset: FaqPreset) => {
    const userMsg: Message = {
      id: crypto.randomUUID(),
      text: preset.question,
      sender: "user",
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    await new Promise((resolve) => setTimeout(resolve, 300));

    const botMsg: Message = {
      id: crypto.randomUUID(),
      text: preset.answer,
      sender: "bot",
      references: preset.references,
      forwardText: preset.suggestContact ? preset.question : undefined,
    };
    setMessages((prev) => [...prev, botMsg]);
    setIsTyping(false);
  };

  const handleForwardToAdmin = async (msgId: string, originalText: string) => {
    setForwardingId(msgId);
    try {
      const result = await sendMessage(originalText);
      if (result.success) {
        setMessages((prev) => [
          ...prev.map((m) => (m.id === msgId ? { ...m, forwarded: true } : m)),
          {
            id: crypto.randomUUID(),
            text: t.chat.forwardedReply,
            sender: "bot",
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            text: t.chat.forwardError,
            sender: "bot",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          text: t.chat.forwardConnectionError,
          sender: "bot",
        },
      ]);
    } finally {
      setForwardingId(null);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const recentHistory = messages
      .filter((m) => m.id !== "init")
      .slice(-4)
      .map((m) => ({
        role: m.sender === "user" ? ("user" as const) : ("assistant" as const),
        text: m.text.slice(0, 450),
      }));

    const userMsg: Message = {
      id: crypto.randomUUID(),
      text: trimmed,
      sender: "user",
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: recentHistory,
        }),
      });

      const payload = (await res.json()) as {
        reply?: string;
        references?: ReferenceLink[];
        suggestContact?: boolean;
        error?: string;
      };

      if (res.ok && payload.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            text: payload.reply!,
            sender: "bot",
            references: payload.references,
            forwardText: payload.suggestContact ? trimmed : undefined,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            text: payload.error || t.chat.unavailableError,
            sender: "bot",
            forwardText: trimmed,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          text: t.chat.connectionError,
          sender: "bot",
          forwardText: trimmed,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const scrollChips = (direction: "left" | "right") => {
    if (chipsContainerRef.current) {
      chipsContainerRef.current.scrollBy({
        left: direction === "left" ? -150 : 150,
        behavior: "smooth",
      });
    }
  };

  return (
    <div
      ref={widgetRef}
      className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="origin-bottom-right"
          >
            <div
              role="dialog"
              aria-label={t.chat.title}
              className="flex h-[min(500px,calc(100dvh-6.5rem))] w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border/70 bg-muted/40 px-4 py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="relative shrink-0">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background">
                      <Bot className="h-5 w-5 text-primary" />
                    </div>
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-background bg-emerald-500" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-foreground">
                      {t.chat.title}
                    </h3>
                    <p className="truncate text-xs text-muted-foreground">
                      {t.chat.subtitle}
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={t.chat.closeLabel}
                  className="h-10 w-10 shrink-0 rounded-full text-muted-foreground hover:bg-background hover:text-foreground"
                  onClick={() => setIsOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {/* Message List */}
              <div
                ref={scrollRef}
                className="flex-1 space-y-4 overflow-y-auto scroll-smooth bg-card p-4"
              >
                {messages.map((msg) => (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.16 }}
                    key={msg.id}
                    className={cn(
                      "flex gap-2.5",
                      msg.sender === "user" ? "justify-end" : "justify-start"
                    )}
                  >
                    {msg.sender === "bot" && (
                      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-muted">
                        <Bot className="h-4 w-4 text-muted-foreground" />
                      </div>
                    )}

                    <div className="min-w-0 max-w-[85%] space-y-2">
                      <div
                        className={cn(
                          "break-words p-3 text-sm leading-relaxed",
                          msg.sender === "user"
                            ? "rounded-2xl rounded-br-sm bg-primary text-primary-foreground"
                            : "rounded-2xl rounded-tl-sm border border-border/60 bg-secondary text-secondary-foreground"
                        )}
                      >
                        {msg.id === "init" ? t.chat.greeting : msg.text}
                      </div>

                      {msg.references && msg.references.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {msg.references.map((ref) => (
                            <Link
                              key={ref.href}
                              href={ref.href}
                              className="inline-flex min-h-8 items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                            >
                              {ref.label}
                              <ExternalLink className="h-3 w-3" />
                            </Link>
                          ))}
                        </div>
                      )}

                      {msg.forwardText && !msg.forwarded && (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          disabled={forwardingId === msg.id}
                          onClick={() =>
                            handleForwardToAdmin(msg.id, msg.forwardText!)
                          }
                          className="h-8 gap-1.5 rounded-full text-xs"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          {forwardingId === msg.id
                            ? t.chat.forwarding
                            : t.chat.forwardButton}
                        </Button>
                      )}

                      {msg.forwarded && (
                        <span className="inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {t.chat.forwarded}
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}

                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-2.5"
                  >
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-muted">
                      <Bot className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex h-9 items-center gap-1 rounded-2xl rounded-tl-sm border border-border/60 bg-secondary px-3">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-foreground/40 [animation-delay:-0.3s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-foreground/40 [animation-delay:-0.15s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-foreground/40" />
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-border/70 bg-muted/30 p-3">
                <div className="relative mb-2.5 flex w-full items-center">
                  <button
                    type="button"
                    aria-label={t.chat.scrollLeftLabel}
                    onClick={() => scrollChips("left")}
                    className="absolute left-0 z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-muted-foreground shadow-sm transition-colors hover:bg-accent hover:text-foreground sm:inline-flex"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <div
                    ref={chipsContainerRef}
                    className="no-scrollbar flex w-full touch-pan-x gap-2 overflow-x-auto px-1 sm:px-9"
                    style={{ scrollbarWidth: "none" }}
                  >
                    {faqs.map((item) => (
                      <button
                        type="button"
                        key={item.id}
                        disabled={isTyping}
                        onClick={() => handleQuestionClick(item)}
                        className="min-h-9 shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground disabled:opacity-50"
                      >
                        {item.question}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    aria-label={t.chat.scrollRightLabel}
                    onClick={() => scrollChips("right")}
                    className="absolute right-0 z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-muted-foreground shadow-sm transition-colors hover:bg-accent hover:text-foreground sm:inline-flex"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <form
                  className="relative flex items-center"
                  onSubmit={handleSendMessage}
                >
                  <Input
                    placeholder={t.chat.inputPlaceholder}
                    maxLength={350}
                    className="h-11 flex-1 rounded-full border border-input bg-background pl-4 pr-12 text-sm"
                    disabled={isTyping}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                  />
                  <Button
                    size="icon"
                    type="submit"
                    aria-label={t.chat.sendLabel}
                    disabled={isTyping || !inputValue.trim()}
                    className="absolute right-1 top-1 h-9 w-9 rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        type="button"
        aria-label={t.chat.toggleLabel}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="h-6 w-6" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <MessageCircle className="h-6 w-6" />
            </motion.div>
          )}
        </AnimatePresence>

        {!isOpen && (
          <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full border-2 border-background bg-emerald-500" />
        )}
      </motion.button>
    </div>
  );
}

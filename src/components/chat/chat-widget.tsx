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
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { sendMessage } from "@/actions/message";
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
  references?: ReferenceLink[];
  forwardText?: string;
  forwarded?: boolean;
};

interface FaqPreset {
  id: number;
  question: string;
  answer: string;
  references?: ReferenceLink[];
  suggestContact?: boolean;
}

const FAQ_DATA: FaqPreset[] = [
  {
    id: 1,
    question: "Who are you?",
    answer:
      "I'm Avin, a Fullstack Developer specializing in Next.js, TypeScript, PostgreSQL, and Kotlin.",
    references: [{ label: "About Avin", href: "/about" }],
  },
  {
    id: 2,
    question: "Featured projects?",
    answer:
      "You can explore Avin's curated builds by category (Kampus, Lomba, Eksperimen, Fork), semester timeline, and multi-repository links on the Projects page.",
    references: [{ label: "Explore Projects", href: "/projects" }],
  },
  {
    id: 3,
    question: "Lomba & sertifikat?",
    answer:
      "Avin's competition achievements, certifications, and related project stories are showcased in the Certificates & Awards gallery.",
    references: [
      { label: "Certificates & Awards", href: "/about#certificates" },
      { label: "Blog Stories", href: "/blog" },
    ],
  },
  {
    id: 4,
    question: "Tech stack?",
    answer:
      "Core stack: Next.js 16, React 19, TypeScript, Tailwind CSS v4, Drizzle ORM, PostgreSQL (Neon), Auth.js, and Resend.",
    references: [{ label: "Projects", href: "/projects" }],
  },
  {
    id: 5,
    question: "Open for work?",
    answer:
      "Yes! Avin is open to freelance collaborations, internships, and fullstack opportunities. You can forward a message directly below.",
    suggestContact: true,
  },
];

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [forwardingId, setForwardingId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      text: "Hi there! I'm A-1412's AI assistant. Ask anything about Avin's projects, semesters, certificates, or blog posts.",
      sender: "bot",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const chipsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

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
            text: "Your message has been forwarded directly to Avin! He will receive an alert and follow up soon.",
            sender: "bot",
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            text: "Could not forward message right now. Please try again shortly.",
            sender: "bot",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          text: "Connection error while forwarding message.",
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
            text:
              payload.error ||
              "AI assistant is currently unavailable. Would you like to send this message directly to Avin?",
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
          text: "Connection error. You can still send your message directly to Avin.",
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
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4"
      style={{ position: "fixed", bottom: "24px", right: "24px", zIndex: 9999 }}
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="origin-bottom-right"
          >
            <div className="flex h-[500px] w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-border/50 bg-card/95 shadow-2xl ring-1 ring-white/10 backdrop-blur-xl">
              {/* HEADER */}
              <div className="flex items-center justify-between border-b border-border/50 bg-primary/10 p-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 bg-background shadow-sm">
                      <Bot className="h-6 w-6 text-primary" />
                    </div>
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background bg-green-500" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">
                      A-1412 Assistant
                    </h3>
                    <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Sparkles className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                      Portfolio RAG • Free Tier Safe
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-full text-muted-foreground hover:bg-background/50"
                  onClick={() => setIsOpen(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {/* CHAT AREA */}
              <div
                ref={scrollRef}
                className="flex-1 space-y-4 overflow-y-auto scroll-smooth bg-gradient-to-b from-transparent to-background/5 p-4"
              >
                {messages.map((msg) => (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={msg.id}
                    className={cn(
                      "flex gap-3",
                      msg.sender === "user" ? "justify-end" : "justify-start"
                    )}
                  >
                    {msg.sender === "bot" && (
                      <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-secondary">
                        <Bot className="h-4 w-4 text-muted-foreground" />
                      </div>
                    )}

                    <div className="max-w-[85%] space-y-2">
                      <div
                        className={cn(
                          "p-3.5 text-sm leading-relaxed shadow-sm",
                          msg.sender === "user"
                            ? "rounded-2xl rounded-br-sm bg-primary text-primary-foreground"
                            : "rounded-2xl rounded-tl-sm border border-border/50 bg-secondary/80 text-secondary-foreground backdrop-blur-sm"
                        )}
                      >
                        {msg.text}
                      </div>

                      {msg.references && msg.references.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {msg.references.map((ref) => (
                            <Link
                              key={ref.href}
                              href={ref.href}
                              className="inline-flex items-center gap-1 rounded-full border bg-background px-2.5 py-1 text-[11px] font-medium text-primary transition hover:bg-primary hover:text-primary-foreground"
                            >
                              {ref.label}
                              <ExternalLink className="h-2.5 w-2.5" />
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
                          className="h-7 gap-1.5 rounded-full text-[11px]"
                        >
                          <Mail className="h-3 w-3" />
                          {forwardingId === msg.id
                            ? "Forwarding..."
                            : "Send directly to Avin"}
                        </Button>
                      )}

                      {msg.forwarded && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-green-600 dark:text-green-400">
                          <CheckCircle2 className="h-3 w-3" />
                          Forwarded
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}

                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-3"
                  >
                    <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary">
                      <Bot className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex h-9 items-center gap-1 rounded-2xl rounded-tl-sm border border-border bg-secondary/50 p-3">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-foreground/40 [animation-delay:-0.3s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-foreground/40 [animation-delay:-0.15s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-foreground/40" />
                    </div>
                  </motion.div>
                )}
              </div>

              {/* FOOTER */}
              <div className="border-t border-border/50 bg-background/40 p-4 pt-2 backdrop-blur-md">
                <div className="group relative mb-3 flex w-full items-center">
                  <button
                    type="button"
                    aria-label="Scroll quick questions left"
                    onClick={() => scrollChips("left")}
                    className="absolute left-0 z-10 rounded-full border border-border bg-background/90 p-1.5 shadow-md transition-all hover:bg-primary hover:text-primary-foreground active:scale-95"
                  >
                    <ChevronLeft className="h-3 w-3" />
                  </button>

                  <div
                    ref={chipsContainerRef}
                    className="no-scrollbar flex w-full gap-2 overflow-x-auto px-8"
                    style={{
                      scrollbarWidth: "none",
                      maskImage:
                        "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
                      WebkitMaskImage:
                        "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
                    }}
                  >
                    {FAQ_DATA.map((item) => (
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        key={item.id}
                        disabled={isTyping}
                        onClick={() => handleQuestionClick(item)}
                        className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-border bg-secondary px-3 py-1.5 text-[11px] font-medium text-secondary-foreground shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        {item.question}
                      </motion.button>
                    ))}
                  </div>

                  <button
                    type="button"
                    aria-label="Scroll quick questions right"
                    onClick={() => scrollChips("right")}
                    className="absolute right-0 z-10 rounded-full border border-border bg-background/90 p-1.5 shadow-md transition-all hover:bg-primary hover:text-primary-foreground active:scale-95"
                  >
                    <ChevronRight className="h-3 w-3" />
                  </button>
                </div>

                <form
                  className="relative flex items-center gap-2"
                  onSubmit={handleSendMessage}
                >
                  <Input
                    placeholder="Ask about Avin's work..."
                    maxLength={350}
                    className="h-11 flex-1 rounded-full border-transparent bg-secondary/50 pl-4 pr-10 text-sm transition-all focus:border-primary/30 focus:bg-background"
                    disabled={isTyping}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                  />
                  <Button
                    size="icon"
                    type="submit"
                    aria-label="Send chat message"
                    disabled={isTyping || !inputValue.trim()}
                    className="absolute right-1.5 top-1.5 h-8 w-8 rounded-full bg-primary text-primary-foreground shadow-md transition-all hover:bg-primary/90"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </Button>
                </form>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB ICON */}
      <motion.button
        type="button"
        aria-label="Toggle AI assistant chat"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="group relative flex h-14 w-14 items-center justify-center overflow-visible rounded-full bg-primary text-primary-foreground shadow-xl"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="h-7 w-7" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
            >
              <MessageCircle className="h-7 w-7" />
            </motion.div>
          )}
        </AnimatePresence>

        {!isOpen && (
          <span className="absolute right-0 top-0 flex h-3.5 w-3.5 translate-x-[-2px] translate-y-[2px]">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-background bg-green-500" />
          </span>
        )}
      </motion.button>
    </div>
  );
}

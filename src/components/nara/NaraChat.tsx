"use client";

import React, { useState, useRef, useEffect } from "react";
import { NaraAvatar } from "./NaraAvatar";
import { IconSend, IconMic } from "@/components/icons";
import { getNaraResponse } from "@/lib/dummy-data";

interface ChatMessage {
  id: string;
  sender: "nara" | "user";
  text: string;
  timestamp: string;
}

interface NaraChatProps {
  /** If true, renders as a full-page chat. Otherwise renders inline. */
  fullPage?: boolean;
}

const quickReplies = [
  "Jelaskan ulang",
  "Soal latihan",
  "Semangati aku",
];

function getTimeString(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

export function NaraChat({ fullPage = true }: NaraChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      sender: "nara",
      text: "Hai! Aku NARA, asisten belajarmu. Aku di sini untuk membantu kamu memahami materi. Mau tanya apa hari ini?",
      timestamp: getTimeString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: text.trim(),
      timestamp: getTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate NARA response delay
    setTimeout(() => {
      const response = getNaraResponse(text);
      const naraMsg: ChatMessage = {
        id: `nara-${Date.now()}`,
        sender: "nara",
        text: response,
        timestamp: getTimeString(),
      };
      setMessages((prev) => [...prev, naraMsg]);
      setIsTyping(false);
    }, 800 + Math.random() * 600);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div
      className={`flex flex-col ${fullPage ? "h-full" : "h-[400px]"}`}
      style={{ fontFamily: "var(--font-body)" }}
    >
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-end gap-2 ${
              msg.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {msg.sender === "nara" && <NaraAvatar size={32} />}
            <div
              className="max-w-[75%] rounded-2xl px-4 py-3"
              style={{
                backgroundColor:
                  msg.sender === "nara"
                    ? "var(--color-nara-light)"
                    : "var(--color-primary-700)",
                color: msg.sender === "nara" ? "var(--color-primary-700)" : "#fff",
                borderBottomLeftRadius: msg.sender === "nara" ? "4px" : "16px",
                borderBottomRightRadius: msg.sender === "user" ? "4px" : "16px",
              }}
            >
              <p className="text-sm leading-relaxed" style={{ fontSize: "15px" }}>{msg.text}</p>
              <p
                className="text-xs mt-1 opacity-60"
                style={{ fontSize: "11px" }}
              >
                {msg.timestamp}
              </p>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-end gap-2">
            <NaraAvatar size={32} />
            <div
              className="rounded-2xl px-4 py-3"
              style={{
                backgroundColor: "var(--color-nara-light)",
                borderBottomLeftRadius: "4px",
              }}
            >
              <div className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[var(--color-primary-600)] opacity-60" style={{ animation: "naraPulse 1s ease-in-out infinite" }} />
                <span className="w-2 h-2 rounded-full bg-[var(--color-primary-600)] opacity-60" style={{ animation: "naraPulse 1s ease-in-out 0.2s infinite" }} />
                <span className="w-2 h-2 rounded-full bg-[var(--color-primary-600)] opacity-60" style={{ animation: "naraPulse 1s ease-in-out 0.4s infinite" }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick replies */}
      <div className="px-4 py-2 flex gap-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
        {quickReplies.map((reply) => (
          <button
            key={reply}
            onClick={() => sendMessage(reply)}
            className="btn btn-secondary btn-sm whitespace-nowrap flex-shrink-0"
            style={{ borderRadius: "20px" }}
          >
            {reply}
          </button>
        ))}
      </div>

      {/* Input area */}
      <form
        onSubmit={handleSubmit}
        className="px-4 py-3 border-t flex items-center gap-2"
        style={{ borderColor: "var(--color-neutral-200)" }}
      >
        <button
          type="button"
          className="p-3 rounded-xl hover:bg-[var(--color-neutral-100)] transition-colors"
          aria-label="Input suara"
        >
          <IconMic size={20} color="var(--color-neutral-500)" />
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ketik pesan..."
          className="flex-1 px-4 py-3 rounded-xl border text-sm outline-none transition-colors"
          style={{
            borderColor: "var(--color-neutral-300)",
            fontFamily: "var(--font-body)",
            fontSize: "15px",
          }}
          onFocus={(e) => (e.target.style.borderColor = "var(--color-primary-600)")}
          onBlur={(e) => (e.target.style.borderColor = "var(--color-neutral-300)")}
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="p-3 rounded-xl transition-colors"
          style={{
            backgroundColor: input.trim() ? "var(--color-primary-600)" : "var(--color-neutral-200)",
            color: input.trim() ? "#fff" : "var(--color-neutral-500)",
          }}
          aria-label="Kirim pesan"
        >
          <IconSend size={20} />
        </button>
      </form>
    </div>
  );
}

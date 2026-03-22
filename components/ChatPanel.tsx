"use client";

import { useEffect, useRef } from "react";
import { ChatMessage as ChatMessageType } from "@/lib/types";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";

interface ChatPanelProps {
  messages: ChatMessageType[];
  isLoading: boolean;
  onSend: (text: string) => void;
}

const EXAMPLES = [
  "What is the population of Germany?",
  "Tell me about Japan",
  "What currency does Brazil use?",
  "Capital of France?",
];

export function ChatPanel({ messages, isLoading, onSend }: ChatPanelProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="flex flex-col flex-1 bg-zinc-950">
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-2xl mx-auto space-y-4">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center pt-32">
              <div className="text-5xl mb-4 opacity-40">🌍</div>
              <h2 className="text-lg font-medium text-zinc-400 mb-1">
                Ask me anything about countries
              </h2>
              <p className="text-sm text-zinc-600 mb-6">
                Population, currencies, capitals, languages — I&apos;ll look it up.
              </p>
              <div className="grid grid-cols-2 gap-2 w-full max-w-md">
                {EXAMPLES.map((q) => (
                  <button
                    key={q}
                    onClick={() => onSend(q)}
                    className="text-left text-sm px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400 hover:border-zinc-600 hover:text-zinc-200 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((msg, i) => (
                <ChatMessage key={i} message={msg} />
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1.5">
                    <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce [animation-delay:0ms]" />
                    <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce [animation-delay:150ms]" />
                    <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce [animation-delay:300ms]" />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </>
          )}
        </div>
      </div>

      <div className="max-w-2xl mx-auto w-full">
        <ChatInput onSend={onSend} disabled={isLoading} />
      </div>
    </div>
  );
}

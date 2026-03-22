"use client";

import { useState } from "react";

interface ChatInputProps {
  onSend: (text: string) => void;
  disabled: boolean;
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [text, setText] = useState("");

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setText("");
  };

  return (
    <div className="p-4">
      <div className="flex gap-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Ask about a country..."
          disabled={disabled}
          className="flex-1 px-3 py-2 bg-transparent text-white text-sm outline-none placeholder:text-zinc-500 disabled:opacity-50"
          autoFocus
        />
        <button
          onClick={handleSend}
          disabled={disabled || !text.trim()}
          className="px-4 py-2 bg-white text-black rounded-xl text-sm font-medium hover:bg-zinc-200 disabled:bg-zinc-700 disabled:text-zinc-400 disabled:cursor-not-allowed transition-colors"
        >
          ↑
        </button>
      </div>
    </div>
  );
}

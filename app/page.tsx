"use client";

import { useChat } from "@/hooks/useChat";
import { ChatPanel } from "@/components/ChatPanel";

export default function Home() {
  const { messages, isLoading, advancedContext, setAdvancedContext, sendMessage } = useChat();

  return (
    <div className="flex flex-col h-screen">
      <header className="flex items-center gap-2.5 px-6 py-3 border-b border-zinc-800 bg-zinc-950">
        <span className="text-xl">🌍</span>
        <h1 className="text-sm font-semibold text-white">Country Info Agent</h1>

        <div className="ml-auto flex items-center gap-3">
          {/* Toggle */}
          <button
            onClick={() => setAdvancedContext(!advancedContext)}
            className="flex items-center gap-2 text-xs text-zinc-400 hover:text-zinc-200 transition-colors group"
          >
            <span className="hidden sm:inline">
              {advancedContext ? "V2 — Advanced Context" : "V1 — Classic Context"}
            </span>
            <div
              className={`relative w-9 h-5 rounded-full transition-colors ${
                advancedContext ? "bg-blue-600" : "bg-zinc-700"
              }`}
            >
              <div
                className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
                  advancedContext ? "translate-x-4" : "translate-x-0.5"
                }`}
              />
            </div>
          </button>

          {/* Info tooltip */}
          <div className="relative group">
            <span className="text-zinc-600 hover:text-zinc-400 cursor-help text-xs">ⓘ</span>
            <div className="absolute right-0 top-7 w-72 p-3 bg-zinc-900 border border-zinc-700 rounded-lg text-xs text-zinc-400 leading-relaxed hidden group-hover:block z-50 shadow-xl">
              <p className="font-semibold text-zinc-200 mb-2">Context Modes</p>
              <p className="mb-2">
                <span className="text-blue-400 font-medium">V2 — Advanced</span>: An AI agent rewrites
                your follow-up questions into standalone queries before processing. &quot;What about its
                currency?&quot; becomes &quot;What currency does Germany use?&quot;. Uses one extra LLM call but
                produces cleaner, more accurate results.
              </p>
              <p>
                <span className="text-zinc-300 font-medium">V1 — Classic</span>: Raw chat history is
                passed directly to the AI. Faster (no rewrite step) but the model has to figure out
                references like &quot;its&quot; and &quot;there&quot; on its own from the conversation.
              </p>
            </div>
          </div>
        </div>
      </header>

      <ChatPanel
        messages={messages}
        isLoading={isLoading}
        onSend={sendMessage}
      />
    </div>
  );
}

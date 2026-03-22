"use client";

import { useState, useCallback } from "react";
import { ChatMessage, CountryData } from "@/lib/types";
import { postQuery } from "@/lib/api";

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [countryData, setCountryData] = useState<CountryData | null>(null);
  const [activeCountry, setActiveCountry] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [advancedContext, setAdvancedContext] = useState(true);

  const sendMessage = useCallback(
    async (text: string) => {
      const userMsg: ChatMessage = { role: "user", content: text };
      setMessages((prev) => [...prev, userMsg]);
      setIsLoading(true);

      try {
        const allMessages = [...messages, userMsg];
        const chatHistory = allMessages.slice(-6);

        const response = await postQuery({
          question: text,
          chat_history: chatHistory,
          active_country: activeCountry,
          advanced_context: advancedContext,
        });

        if (response.success && response.answer) {
          const assistantMsg: ChatMessage = {
            role: "assistant",
            content: response.answer,
          };
          setMessages((prev) => [...prev, assistantMsg]);

          if (response.data) {
            setCountryData(response.data);
            setActiveCountry(response.data.name);
          }
        } else {
          const errorMsg: ChatMessage = {
            role: "assistant",
            content: response.error || "Something went wrong.",
          };
          setMessages((prev) => [...prev, errorMsg]);
        }
      } catch {
        const errorMsg: ChatMessage = {
          role: "assistant",
          content: "Failed to connect to the server.",
        };
        setMessages((prev) => [...prev, errorMsg]);
      } finally {
        setIsLoading(false);
      }
    },
    [messages, activeCountry, advancedContext]
  );

  return {
    messages,
    countryData,
    activeCountry,
    isLoading,
    advancedContext,
    setAdvancedContext,
    sendMessage,
  };
}

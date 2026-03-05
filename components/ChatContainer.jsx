"use client";

import { useState, useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";
import Loader from "./Loader";

export default function ChatContainer({ messages, setMessages, userId }) {
  const [loading, setLoading] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async (text) => {
    if (!text.trim() || !userId) return;

    const userMessage = {
      role: "user",
      content: text,
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, message: text }),
      });

      const data = await response.json();

      const aiMessage = {
        role: "assistant",
        content: response.ok ? data.reply : data.error || "Something went wrong.",
        createdAt: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Network error occurred.", createdAt: new Date() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto px-4 sm:px-6">
      <div ref={chatRef} className="flex-1 min-h-0 overflow-y-auto py-6 space-y-4 smooth-scroll">
        {messages.length === 0 && !loading && (
          <div className="text-center mt-20 text-gray-400 text-2xl font-semibold animate-pulse">
            Ask MiniAI anything 🚀
          </div>
        )}

        {messages.map((msg, index) => (
          <MessageBubble key={index} message={msg} />
        ))}

        {loading && <Loader />}
      </div>

      <ChatInput onSend={handleSend} loading={loading} />
    </div>
  );
}

"use client";
import { useState } from "react";

export default function MessageBubble({ message }) {
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    if (!message.content) return;

    if (!navigator.clipboard) {
      console.warn("Clipboard API not available");
      return; 
    }

    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}>
      <div
        className={`max-w-[80%] md:max-w-[85%] px-4 py-3 rounded-2xl text-sm sm:text-base leading-relaxed shadow-sm wrap-break-word whitespace-pre-wrap ${
          isUser
            ? "bg-blue-500 text-white"
            : "bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-gray-100"
        }`}
      >
        <div>{message.content}</div>

        <div className="flex justify-between items-center mt-2 pt-2 border-t border-black/10 dark:border-white/10">
          <div className="text-[11px] sm:text-xs opacity-60">
            {message.createdAt &&
              new Date(message.createdAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
          </div>

          {!isUser && (
            <button
              onClick={copyToClipboard}
              aria-label="Copy message"
              className="
                text-xs
                opacity-60 hover:opacity-100
                transition-opacity
                p-1 rounded
                hover:bg-black/5 dark:hover:bg-white/10
              "
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

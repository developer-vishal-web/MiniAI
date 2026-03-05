"use client";

import { useState } from "react";
import Image from "next/image";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar({ setMessages, userId }) {
  const [isClearing, setIsClearing] = useState(false);

  const handleClearChat = async () => {
    const confirmed = confirm("Are you sure you want to clear the chat?");
    if (!confirmed || !userId) return;

    try {
      setIsClearing(true);
      await fetch(`/api/chat?userId=${userId}`, { method: "DELETE" });

      setMessages([]);
    } catch (error) {
      console.error("Failed to clear chat:", error);
    } finally {
      setIsClearing(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-black/60 border-b border-gray-300 dark:border-gray-800 shadow-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">

        <div className="flex items-center gap-2 sm:gap-3">
          <Image
            src="/logo.svg"
            alt="Logo"
            width={38}
            height={38}
            className="rounded-full object-cover"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-bold text-gray-900 dark:text-white">
              MiniAI
            </span>
            <span className="text-xs text-gray-600 dark:text-gray-400 hidden sm:block">
              AI Assistant
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleClearChat}
            disabled={isClearing}
            className="text-xs sm:text-sm px-2 sm:px-3 py-1 text-red-500 hover:text-red-400 border border-red-400/40 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isClearing ? "Clearing..." : "Clear chat"}
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
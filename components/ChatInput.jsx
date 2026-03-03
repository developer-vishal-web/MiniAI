"use client";
import { useState, useRef } from "react";

export default function ChatInput({ onSend, loading }) {
  const [input, setInput] = useState("");
  const inputRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3 p-3 sm:p-4 border-t bg-gray-50 dark:bg-gray-950 input-border rounded-t-xl"
    >
      <textarea
        ref={inputRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type message..."
        className="flex-1 p-4 bg-gray-300 dark:bg-gray-800 rounded-2xl resize-none min-h-11 max-h-24 focus:outline-none focus:ring-2 ring-blue-500"
        disabled={loading}
        rows={1}
      />
      <button
        type="submit"
        disabled={!input.trim() || loading}
        className="px-6 py-4 min-h-11 rounded-2xl bg-blue-500 hover:bg-blue-600 text-white font-medium disabled:opacity-50 flex items-center justify-center min-w-17.5 sm:min-w-20 transition-colors duration-200"
      >
        {loading ? "..." : "Send"}
      </button>
    </form>
  );
}

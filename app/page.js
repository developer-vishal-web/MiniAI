"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import ChatContainer from "@/components/ChatContainer";

export default function Home() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await fetch("/api/chat?userId=demoUser");
        const data = await response.json();
        setMessages(data.messages || []);
      } catch (error) {
        console.error("Failed to fetch messages:", error);
      }
    };

    fetchMessages();
  }, []);

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-black">
      <Navbar setMessages={setMessages} />
      <div className="flex-1">
        <ChatContainer messages={messages} setMessages={setMessages} />
      </div>
    </div>
  );
}
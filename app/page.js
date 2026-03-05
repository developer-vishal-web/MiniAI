"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import ChatContainer from "@/components/ChatContainer";
import useUserId from "@/hooks/useUserId";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const userId = useUserId();

  useEffect(() => {

    if (!userId) return;  
    const fetchMessages = async () => {
      try {
        const response = await fetch(`/api/chat?userId=${userId}`);
        const data = await response.json();
        setMessages(data.messages || []);
      } catch (error) {
        console.error("Failed to fetch messages:", error);
      }
    };

    fetchMessages();
  }, [userId]);

  return (
    <div className="flex flex-col h-screen ">
      <Navbar setMessages={setMessages} userId={userId} />
      <div className="flex-1 overflow-hidden px-4 sm:px-6">
        <ChatContainer messages={messages} setMessages={setMessages} userId={userId} />
      </div>
    </div>
  );
}
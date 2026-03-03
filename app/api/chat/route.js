export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Chat from "@/models/Chat";
import { generateAIResponse } from "@/lib/gemini";

// POST: send message + store user + assistant, cap history
export async function POST(req) {
  try {
    await connectDB();

    const { userId, message } = await req.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message required" },
        { status: 400 }
      );
    }

    const aiReply = await generateAIResponse(message);

    let chat = await Chat.findOne({ userId });

    if (!chat) {
      chat = await Chat.create({
        userId,
        messages: [],
      });
    }

    // push user + assistant messages
    chat.messages.push(
      { role: "user", content: message },
      { role: "assistant", content: aiReply }
    );

    // keep only last 100 messages
    const LIMIT = 100; // change to 50 if you prefer
    if (chat.messages.length > LIMIT) {
      chat.messages = chat.messages.slice(-LIMIT);
    }

    await chat.save();

    return NextResponse.json({ reply: aiReply });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Server Error" },
      { status: 500 }
    );
  }
}

// GET: fetch history for this user
export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { error: "userId required" },
        { status: 400 }
      );
    }

    const chat = await Chat.findOne({ userId });

    if (!chat) {
      return NextResponse.json({ messages: [] });
    }

    return NextResponse.json({ messages: chat.messages });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Server Error" },
      { status: 500 }
    );
  }
}

// DELETE: clear chat for this user
export async function DELETE(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { error: "userId required" },
        { status: 400 }
      );
    }

    await Chat.deleteOne({ userId });

    return NextResponse.json({ message: "Chat cleared" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Server Error" },
      { status: 500 }
    );
  }
}


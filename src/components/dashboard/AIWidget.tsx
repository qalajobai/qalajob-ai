"use client";

import { useState } from "react";

export default function AIWidget() {
  const [message, setMessage] =
    useState("");

  const [messages, setMessages] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(false);

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage = {
      role: "user",
      content: message,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    const currentMessage =
      message;

    setMessage("");

    setLoading(true);

    try {
      const response =
        await fetch(
          "/api/ai",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              message:
                currentMessage,
            }),
          }
        );

      const data =
        await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.reply ||
            "No response",
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "AI service unavailable",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-3xl border border-cyan-500/20 bg-cyan-500/5 p-6">

      <h3 className="text-2xl font-bold">
        🤖 AI Career Coach
      </h3>

      <p className="text-white/50 mt-2">
        Ask anything about jobs,
        interviews and career
        growth.
      </p>

      <div className="h-80 overflow-y-auto mt-5 mb-4 space-y-3">

        {messages.map(
          (msg, index) => (
            <div
              key={index}
              className={
                msg.role === "user"
                  ? "text-right"
                  : "text-left"
              }
            >
              <div
                className={`inline-block max-w-[90%] p-3 rounded-2xl ${
                  msg.role === "user"
                    ? "bg-cyan-500 text-black"
                    : "bg-white/10 text-white"
                }`}
              >
                {msg.content}
              </div>
            </div>
          )
        )}

      </div>

      <input
        value={message}
        onChange={(e) =>
          setMessage(
            e.target.value
          )
        }
        onKeyDown={(e) =>
          e.key === "Enter" &&
          handleSend()
        }
        placeholder="Ask AI..."
        className="w-full h-14 rounded-2xl bg-white/5 border border-white/10 px-4"
      />

      <button
        onClick={handleSend}
        disabled={loading}
        className="w-full mt-4 h-12 rounded-2xl bg-cyan-500 text-black font-bold hover:bg-cyan-400 transition"
      >
        {loading
          ? "Thinking..."
          : "Send"}
      </button>

    </div>
  );
}
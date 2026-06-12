"use client";

import {
  useState,
  useEffect,
} from "react";

import { auth } from "@/firebase/config";
import { db } from "@/firebase/firestore";

import {
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";

import Sidebar from "@/components/dashboard/Sidebar";

export default function AIPage() {
  const [question, setQuestion] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [messages, setMessages] =
    useState<any[]>([]);

    const [aiUsed, setAiUsed] =
  useState(0);

const [subscription, setSubscription] =
  useState("free");

  useEffect(() => {

  const loadUserData =
    async () => {

      const user =
        auth.currentUser;

      if (!user) return;

      const snap =
        await getDoc(
          doc(
            db,
            "users",
            user.uid
          )
        );

      if (!snap.exists())
        return;

      const data =
        snap.data();

      setSubscription(
        data.subscription ||
          "free"
      );

      setAiUsed(
        data.aiUsedToday ||
          0
      );

    };

  loadUserData();

}, []);

  const handleAsk = async () => {

    console.log("SUB:", subscription);
console.log("USED:", aiUsed);
    if (!question.trim()) return;

    if (
  subscription === "free" &&
  aiUsed >= 10
) {

  alert(
    "Free plan allows only 10 AI requests per day. Upgrade to Pro."
  );

  return;

}

    const userQuestion = question;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userQuestion,
      },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          message: userQuestion,
        }),
      });

      const data =
        await res.json();

const user =
  auth.currentUser;

if (user) {

  await updateDoc(
    doc(
      db,
      "users",
      user.uid
    ),
    {
      aiUsedToday:
        aiUsed + 1,
    }
  );

  setAiUsed(
    aiUsed + 1
  );

}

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
            "AI Error ❌",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#030712] text-white flex">

      <Sidebar />

      <div className="flex-1 p-10">

        <h1 className="text-5xl font-black">
          AI Career Coach
        </h1>

        <p className="text-white/50 mt-3">
          Ask anything about career,
          interviews, resume and jobs
        </p>

        <div className="mt-10 rounded-3xl border border-white/10 p-6 h-[500px] overflow-y-auto">

          {messages.length === 0 ? (
            <p className="text-white/40">
              Start conversation...
            </p>
          ) : (
            messages.map(
              (msg, index) => (
                <div
                  key={index}
                  className={`mb-4 p-4 rounded-2xl ${
                    msg.role === "user"
                      ? "bg-cyan-500/10 text-cyan-300 ml-auto max-w-[70%]"
                      : "bg-white/5 max-w-[70%]"
                  }`}
                >
                  {msg.content}
                </div>
              )
            )
          )}

          {loading && (
            <div className="bg-white/5 p-4 rounded-2xl max-w-[70%]">
              Thinking...
            </div>
          )}

        </div>

        <div className="flex gap-4 mt-6">

          <input
            value={question}
            onChange={(e) =>
              setQuestion(
                e.target.value
              )
            }
            placeholder="Ask AI..."
            className="flex-1 p-4 rounded-2xl bg-white/5 border border-white/10"
            onKeyDown={(e) => {
              if (
                e.key === "Enter"
              ) {
                handleAsk();
              }
            }}
          />

          <button
            onClick={handleAsk}
            disabled={loading}
            className="px-8 rounded-2xl bg-cyan-500 text-black font-bold disabled:opacity-50"
          >
            {loading
              ? "..."
              : "Send"}
          </button>

        </div>

      </div>

    </main>
  );
}
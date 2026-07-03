"use client";

import { useState, useEffect } from "react";
import { aiCareerCoach, getMe } from "@/lib/api";
import Sidebar from "@/app/components/dashboard/Sidebar";
import { useTranslations } from "@/hooks/useTranslations";

export default function AIPage() {
  const { t } = useTranslations();

  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<
    {
      role: "user" | "assistant";
      content: string;
    }[]
  >([]);

  const [aiUsed, setAiUsed] = useState(0);

  const [subscription, setSubscription] = useState<string>("free");

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const user = await getMe();
        setSubscription(user.subscription || "free");
      } catch (error) {
        console.error(error);
      }
    };

    loadUserData();
  }, []);

  const handleAsk = async () => {
    if (!question.trim()) return;

    if (subscription === "free" && aiUsed >= 10) {
      alert(t("aiPage.freeLimitAlert"));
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
      const data = await aiCareerCoach(userQuestion);

      setAiUsed((prev) => prev + 1);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply || t("aiPage.noResponse"),
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: t("aiPage.aiError"),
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
        <h1 className="text-5xl font-black">{t("aiPage.title")}</h1>

        <p className="text-white/50 mt-3">{t("aiPage.description")}</p>

        <div className="mt-10 rounded-3xl border border-white/10 p-6 h-[500px] overflow-y-auto">
          {messages.length === 0 ? (
            <p className="text-white/40">{t("aiPage.startConversation")}</p>
          ) : (
            messages.map((msg, index) => (
              <div
                key={`${msg.content}-${index}`}
                className={`mb-4 p-4 rounded-2xl ${
                  msg.role === "user"
                    ? "bg-cyan-500/10 text-cyan-300 ml-auto max-w-[70%]"
                    : "bg-white/5 max-w-[70%]"
                }`}
              >
                {msg.content}
              </div>
            ))
          )}

          {loading && (
            <div className="bg-white/5 p-4 rounded-2xl max-w-[70%]">
              {t("aiPage.thinking")}
            </div>
          )}
        </div>

        <div className="flex gap-4 mt-6">
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={t("aiPage.placeholder")}
            className="flex-1 p-4 rounded-2xl bg-white/5 border border-white/10"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleAsk();
              }
            }}
          />

          <button
            onClick={handleAsk}
            disabled={loading}
            className="px-8 rounded-2xl bg-cyan-500 text-black font-bold disabled:opacity-50"
          >
            {loading ? "..." : t("aiPage.send")}
          </button>
        </div>
      </div>
    </main>
  );
}

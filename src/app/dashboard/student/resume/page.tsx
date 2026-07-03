"use client";

import jsPDF from "jspdf";
import { useEffect, useMemo, useState } from "react";
import Sidebar from "@/app/components/dashboard/Sidebar";
import { getAccessToken } from "@/lib/session";
import { useTranslations } from "@/hooks/useTranslations";
import { API_BASE } from "@/lib/api";

export default function ResumePage() {
  const { t } = useTranslations();

  const [resume, setResume] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [resumeAiUsed, setResumeAiUsed] = useState(0);

  const [resumeScore, setResumeScore] = useState(0);

  useEffect(() => {
    const loadResumeData = async () => {
      try {
        const token = getAccessToken();

        if (!token) {
          setLoading(false);
          return;
        }

        const response = await fetch(
          `${API_BASE}/resumes/me/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (data?.data?.content) {
          setResume(data.data.content);
          calculateResumeScore(data.data.content);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadResumeData();
  }, []);

  const previewText = useMemo(() => {
    const trimmed = resume.trim();
    if (!trimmed) return "";
    return trimmed.length > 240 ? `${trimmed.slice(0, 240)}…` : trimmed;
  }, [resume]);

  const handleEnhanceResume = async () => {
    if (!resume.trim()) {
      alert(t("resumePage.writeFirst"));
      return;
    }

    try {
      const res = await fetch("/api/resume-enhance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: resume,
        }),
      });

      const data = await res.json();

      if (data.enhancedResume) {
        setResume(data.enhancedResume);
        setResumeAiUsed((prev) => prev + 1);
      }
    } catch (error) {
      console.error(error);
      alert(t("resumePage.enhanceError"));
    }
  };

  const calculateResumeScore = (text: string) => {
    let score = 0;

    if (text.length > 200) score += 20;
    if (text.length > 500) score += 20;
    if (text.toLowerCase().includes("react")) score += 10;
    if (text.toLowerCase().includes("typescript")) score += 10;
    if (text.toLowerCase().includes("django")) score += 10;
    if (text.toLowerCase().includes("project")) score += 10;
    if (text.toLowerCase().includes("skill")) score += 10;
    if (text.toLowerCase().includes("education")) score += 10;

    if (score > 100) score = 100;

    setResumeScore(score);
  };

  const handleDownloadPDF = () => {
    if (!resume.trim()) {
      alert(t("resumePage.empty"));
      return;
    }

    const pdf = new jsPDF();
    const lines = pdf.splitTextToSize(resume, 180);
    pdf.setFontSize(12);
    pdf.text(lines, 15, 20);
    pdf.save("resume.pdf");
  };

  const handleSave = async () => {
    try {
      const token = getAccessToken();

      if (!token) {
        alert(t("resumePage.loginFirst"));
        return;
      }

      setSaving(true);

      const response = await fetch(
        `${API_BASE}/resumes/me/`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            content: resume,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to save");
      }

      alert(t("resumePage.saveSuccess"));
    } catch (error) {
      console.error(error);
      alert(t("resumePage.saveError"));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030712] text-white flex">
        <Sidebar />
        <div className="flex-1 p-6 md:p-10">
          <div className="max-w-5xl mx-auto rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-8">
            <div className="flex items-center gap-4 animate-pulse">
              <div className="w-10 h-10 rounded-full border-4 border-cyan-500/40 border-t-transparent" />
              <div>
                <p className="text-xl font-bold">{t("resumePage.loading")}</p>
                <p className="text-white/50 text-sm mt-1">{t("resumePage.loadingWait")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#030712] text-white flex">
      <Sidebar />

      <div className="flex-1 p-6 md:p-10">
        <div className="max-w-5xl mx-auto w-full">
          {/* Header */}
          <header className="mb-6 md:mb-8">
            <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-blue-400 text-transparent bg-clip-text">
              {t("resumePage.title")}
            </h1>
            <p className="text-white/60 text-base md:text-lg max-w-2xl leading-relaxed mt-3">
              {t("resumePage.description")}
            </p>
          </header>

          {/* Top cards */}
          <div className="grid md:grid-cols-3 gap-4 mb-6 md:mb-8">
            <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-blue-500/10 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white/95 flex items-center gap-2">
                    <span>📊</span> {t("resumePage.score")}
                  </h3>
                  <div className="mt-4 flex items-end gap-3">
                    <span className="text-5xl font-black text-cyan-400 tracking-tight">
                      {resumeScore}%
                    </span>
                    <p className="text-white/55 pb-1">
                      {resumeScore < 30
                        ? t("resumePage.scoreWeak")
                        : resumeScore < 60
                          ? t("resumePage.scoreAverage")
                          : resumeScore < 80
                            ? t("resumePage.scoreGood")
                            : t("resumePage.scoreStrong")}
                    </p>
                  </div>
                </div>
                <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                  <span className="text-cyan-300 text-2xl">✦</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10 p-6">
              <h3 className="text-xl font-bold text-white/95 flex items-center gap-2">
                <span>🤖</span> {t("resumePage.aiSuggestions")}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-0.5">✓</span>
                  {t("resumePage.tipAddMore")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-0.5">✓</span>
                  {t("resumePage.tipGoodStart")}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-0.5">✓</span>
                  {t("resumePage.tipLooksStrong")}
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 via-indigo-500/10 to-purple-500/10 p-6">
              <h3 className="text-xl font-bold text-white/95 flex items-center gap-2">
                <span>👁️</span> {t("resumePage.livePreview")}
              </h3>
              <div className="mt-4 h-56 md:h-48 rounded-2xl bg-gradient-to-br from-gray-800/60 to-black/20 border border-blue-500/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.18),transparent_45%)]" />
                <div className="relative p-4">
                  <p className="text-white/40 text-xs font-medium tracking-wider uppercase">
                    {t("resumePage.previewMode")}
                  </p>
                  <div className="mt-3 text-sm leading-relaxed text-white/80 whitespace-pre-wrap">
                    {previewText ? previewText : t("resumePage.previewEmpty")}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main */}
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-5 md:p-8">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 mb-5">
              <div className="max-w-xl">
                <h2 className="text-3xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-blue-400 text-transparent bg-clip-text flex items-center gap-3">
                  🚀 {t("resumePage.aiBuilder")}
                </h2>
                <p className="text-white/60 mt-2 leading-relaxed">
                  {t("resumePage.aiBuilderDesc")}
                </p>
              </div>

              <button
                type="button"
                onClick={handleEnhanceResume}
                className="
                  px-6
                  py-3
                  rounded-2xl
                  bg-gradient-to-r
                  from-cyan-500
                  via-purple-500
                  to-blue-500
                  font-bold
                  hover:scale-105
                  transition-all
                "
              >
                <span>✨</span> {t("resumePage.aiEnhance")}
              </button>
            </div>

            {/* Editor */}
            <div className="grid lg:grid-cols-5 gap-5">
              <div className="lg:col-span-3">
                <textarea
                  value={resume}
                  onChange={(e) => {
                    setResume(e.target.value);
                    calculateResumeScore(e.target.value);
                  }}
                  placeholder={t("resumePage.placeholder")}
                  className="w-full h-[420px] md:h-[460px] rounded-3xl border border-white/10 bg-black/30 p-5 md:p-6 text-lg leading-relaxed outline-none focus:border-cyan-500 transition-all duration-300 resize-none placeholder:text-white/30"
                />

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {[
                    t("resumePage.sectionEducation"),
                    t("resumePage.sectionSkills"),
                    t("resumePage.sectionProjects"),
                    t("resumePage.sectionExperience"),
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-5 py-2 rounded-full bg-gradient-to-r from-cyan-500/15 via-purple-500/15 to-blue-500/15 text-white/70 border border-white/5 hover:border-cyan-400/30 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-2">
                <div className="rounded-3xl border border-white/10 bg-black/20 p-5 md:p-6">
                  <p className="text-sm font-bold text-white/90 flex items-center gap-2">
                    <span className="text-cyan-400">⚡</span> {t("resumePage.quickTips")}
                  </p>
                  <ul className="mt-3 space-y-3 text-sm text-white/65">
                    <li className="flex items-start gap-2">
                      <span className="text-green-400 mt-0.5">✓</span>
                      {t("resumePage.tipAddMore")}
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400 mt-0.5">✓</span>
                      {t("resumePage.tipGoodStart")}
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400 mt-0.5">✓</span>
                      {t("resumePage.tipLooksStrong")}
                    </li>
                  </ul>

                  <div className="mt-5 rounded-2xl bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-blue-500/10 border border-white/10 p-4">
                    <p className="text-xs font-semibold text-white/60 uppercase tracking-wider">
                      {t("resumePage.characterCount")}
                    </p>
                    <div className="mt-2 flex items-end justify-between gap-4">
                      <div className="text-3xl font-black text-cyan-300">
                        {resume.trim().length}
                      </div>

                      <p className="text-xs text-white/50 mt-3">
                        {t("resumePage.resumeAiUsed")}: {resumeAiUsed}/3
                      </p>

                      <div className="text-sm text-white/60">
                        {resume.trim().length < 50
                          ? t("resumePage.tipAddMore")
                          : resume.trim().length < 250
                            ? t("resumePage.tipGoodStart")
                            : t("resumePage.tipLooksStrong")}
                      </div>
                    </div>
                  </div>

                  {/* Centered Save */}
                  <div className="mt-6 flex flex-col gap-4 items-center">
                    <button
                      type="button"
                      onClick={handleDownloadPDF}
                      className="
                        w-full
                        max-w-[320px]
                        mb-4
                        px-10
                        py-4
                        rounded-2xl
                        font-black
                        text-lg
                        bg-white/10
                        border
                        border-white/10
                        hover:bg-white/15
                        transition-all
                      "
                    >
                      📄 {t("resumePage.downloadPdf")}
                    </button>

                    <button
                      type="button"
                      onClick={handleSave}
                      disabled={saving || !resume.trim()}
                      className={`w-full max-w-[320px] px-10 py-4 rounded-2xl font-black text-lg transition-all duration-300 flex items-center justify-center gap-3 ${
                        saving
                          ? "bg-gradient-to-r from-cyan-500/70 to-purple-500/70 cursor-not-allowed"
                          : !resume.trim()
                            ? "bg-gray-800 text-white/40 cursor-not-allowed"
                            : "bg-gradient-to-r from-cyan-500 via-purple-500 to-blue-500 shadow-lg hover:shadow-cyan-500/30 hover:scale-[1.02] active:scale-[0.98]"
                      }`}
                    >
                      {saving ? t("resumePage.saving") : t("resumePage.save")}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="pt-6 mt-2 border-t border-white/5 text-center">
              <p className="text-white/30 text-sm">
                © 2026 AI Resume Builder. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

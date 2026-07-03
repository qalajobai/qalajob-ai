"use client";

import { useEffect, useState } from "react";

import { useTranslations } from "@/hooks/useTranslations";


import {
  getCurrentSubscription,
  subscribe,
  cancelSubscription,
} from "@/lib/api";

export default function SubscriptionPage() {
  const { t } = useTranslations();
  const [plan, setPlan] =
    useState("free");

  const [loading, setLoading] =
    useState(false);

  const [pageLoading, setPageLoading] =
    useState(true);

  useEffect(() => {
  const loadPlan = async () => {
    try {
      const currentSubscription: any =
  await getCurrentSubscription();

setPlan(
  currentSubscription?.plan ||
  "free"
);
    } catch (error) {
      console.error(error);
    } finally {
      setPageLoading(false);
    }
  };

  loadPlan();
}, []);

  const handleSelectPlan =
    async (
      selectedPlan: string
    ) => {
      try {
        setLoading(true);

        await subscribe(
  selectedPlan,
  "monthly"
);

setPlan(selectedPlan);

        alert(
          t("employerSubscription.activated", { plan: selectedPlan.toUpperCase() })
        );
      } catch (error) {
        console.error(
          error
        );

        alert(
          t("employerSubscription.updateFailed")
        );
      } finally {
        setLoading(false);
      }
    };

  const handleCancel =
    async () => {
      try {
        

          const confirmCancel =
            confirm(
              t("employerSubscription.cancelConfirm")
            );

        if (
          !confirmCancel
        )
          return;

        setLoading(true);

        await cancelSubscription();

        setPlan(
          "free"
        );

        alert(
          t("employerSubscription.cancelled")
        );
      } catch (error) {
        console.error(
          error
        );

        alert(
          t("employerSubscription.cancelFailed")
        );
      } finally {
        setLoading(false);
      }
    };

  if (pageLoading) {
    return (
      <div className="min-h-screen bg-[#030712] text-white flex items-center justify-center">
        {t("common.loading")}
      </div>
    );
  }

  return (
    <div className="p-10 text-white">

        <h1 className="text-5xl font-black">
          {t("employerSubscription.title")}
        </h1>

        <p className="text-white/50 mt-2">
          {t("employerSubscription.subtitle")}
        </p>

        <div className="mt-8 rounded-3xl border border-cyan-500/20 bg-cyan-500/10 p-6">

          <h3 className="text-xl font-bold">
            {t("employerSubscription.currentPlan")}
          </h3>

          <p className="text-cyan-400 text-4xl font-black mt-3 uppercase">
            {plan}
          </p>

          {plan !==
            "free" && (
            <button
              onClick={
                handleCancel
              }
              disabled={
                loading
              }
              className="mt-5 px-6 py-3 rounded-2xl bg-red-600 font-bold hover:bg-red-500 transition"
            >
              {t("employerSubscription.cancelSubscription")}
            </button>
          )}

        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-10">

          {/* FREE */}

          <div
  className={`rounded-3xl p-8 border ${
    plan === "free"
      ? "border-cyan-500 bg-cyan-500/10"
      : "border-white/10 bg-white/5"
  }`}
>

            <h2 className="text-3xl font-bold">
              Free
            </h2>

            <p className="text-cyan-400 text-5xl font-black mt-5">
              0 ₸
            </p>

            <div className="mt-6 space-y-3 text-white/70">

              <p>
  ✅ Up to 3 Vacancies
</p>

<p>
  👥 Receive Applications
</p>

<p>
  🏢 Company Profile
</p>

<p>
  📊 Basic Dashboard
</p>

<p>
  📄 Vacancy Management
</p>

<p>
  📧 Email Notifications
</p>

            </div>

            <button
              onClick={() =>
                handleSelectPlan(
                  "free"
                )
              }
              disabled={
                plan ===
                  "free" ||
                loading
              }
              className={`w-full mt-8 py-4 rounded-2xl font-bold disabled:opacity-50 ${
  plan === "free"
    ? "bg-cyan-500 text-black"
    : "bg-white/10 border border-white/10"
}`}
            >
              {plan ===
              "free"
                ? t("employerSubscription.currentPlanBtn")
                : t("employerSubscription.selectPlan") + " Free"}
            </button>

          </div>

          {/* BUSINESS */}

          <div
  className={`rounded-3xl p-8 border ${
    plan === "business"
      ? "border-cyan-500 bg-cyan-500/10"
      : "border-white/10 bg-white/5"
  }`}
>

            <h2 className="text-3xl font-bold">
              Business
            </h2>

            <p className="text-cyan-400 text-5xl font-black mt-5">
              9 990 ₸
            </p>

            <div className="mt-6 space-y-3 text-white/70">

              <p>
  ♾️ Unlimited Vacancies
</p>

<p>
  🤖 AI Vacancy Generator
</p>

<p>
  🧠 AI Candidate Ranking
</p>

<p>
  ⭐ Priority Listings
</p>

<p>
  📊 Advanced Analytics
</p>

<p>
  💼 HR Management Tools
</p>

            </div>

            <button
              onClick={() =>
                handleSelectPlan(
                  "business"
                )
              }
              disabled={
                loading ||
                plan ===
                  "business"
              }
              className={`w-full mt-8 py-4 rounded-2xl font-bold disabled:opacity-50 ${
  plan === "business"
    ? "bg-cyan-500 text-black"
    : "bg-white/10 border border-white/10 text-white"
}`}
            >
              {plan ===
              "business"
                ? t("employerSubscription.currentPlanBtn")
                : t("employerSubscription.selectPlan") + " Business"}
            </button>

          </div>

          {/* ENTERPRISE */}

          <div
  className={`rounded-3xl p-8 border ${
    plan === "enterprise"
      ? "border-cyan-500 bg-cyan-500/10"
      : "border-white/10 bg-white/5"
  }`}
>

            <h2 className="text-3xl font-bold">
              Enterprise
            </h2>

            <p className="text-cyan-400 text-5xl font-black mt-5">
              Custom
            </p>

            <div className="mt-6 space-y-3 text-white/70">

              <p>
  🚀 Unlimited Everything
</p>

<p>
  🤖 Full AI Recruiting Assistant
</p>

<p>
  🎯 AI Hiring Predictions
</p>

<p>
  👨‍💼 Dedicated Manager
</p>

<p>
  🔌 API Access
</p>

<p>
  🛟 Premium Support
</p>

            </div>

            <button
              onClick={() =>
                handleSelectPlan(
                  "enterprise"
                )
              }
              disabled={
                loading ||
                plan ===
                  "enterprise"
              }
              className={`w-full mt-8 py-4 rounded-2xl font-bold disabled:opacity-50 ${
  plan === "enterprise"
    ? "bg-cyan-500 text-black"
    : "bg-white/10 border border-white/10 text-white"
}`}
            >
              {plan ===
              "enterprise"
                ? t("employerSubscription.currentPlanBtn")
                : t("employerSubscription.selectPlan") + " Enterprise"}
            </button>

          </div>

        </div>

      </div>
  );
}
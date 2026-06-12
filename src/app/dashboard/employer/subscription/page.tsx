"use client";

import { useEffect, useState } from "react";

import { auth } from "@/firebase/config";

import {
  getSubscription,
  changeSubscription,
  cancelSubscription,
} from "@/lib/subscription";

export default function SubscriptionPage() {
  const [plan, setPlan] =
    useState("free");

  const [loading, setLoading] =
    useState(false);

  const [pageLoading, setPageLoading] =
    useState(true);

  useEffect(() => {
    const loadPlan =
      async () => {
        try {
          const user =
            auth.currentUser;

          if (!user) {
            setPageLoading(
              false
            );
            return;
          }

          const currentPlan =
            await getSubscription(
              user.uid
            );

          setPlan(
            currentPlan
          );
        } catch (error) {
          console.error(
            error
          );
        } finally {
          setPageLoading(
            false
          );
        }
      };

    const unsubscribe =
      auth.onAuthStateChanged(
        () => {
          loadPlan();
        }
      );

    return () =>
      unsubscribe();
  }, []);

  const handleSelectPlan =
    async (
      selectedPlan: string
    ) => {
      try {
        setLoading(true);

        const user =
          auth.currentUser;

        if (!user) {
          alert(
            "Please login first"
          );
          return;
        }

        await changeSubscription(
          user.uid,
          selectedPlan
        );

        setPlan(
          selectedPlan
        );

        alert(
          `${selectedPlan.toUpperCase()} plan activated successfully`
        );
      } catch (error) {
        console.error(
          error
        );

        alert(
          "Subscription update failed"
        );
      } finally {
        setLoading(false);
      }
    };

  const handleCancel =
    async () => {
      try {
        const user =
          auth.currentUser;

        if (!user) return;

        const confirmCancel =
          confirm(
            "Are you sure you want to cancel your subscription?"
          );

        if (
          !confirmCancel
        )
          return;

        setLoading(true);

        await cancelSubscription(
          user.uid
        );

        setPlan(
          "free"
        );

        alert(
          "Subscription cancelled successfully"
        );
      } catch (error) {
        console.error(
          error
        );

        alert(
          "Cancel failed"
        );
      } finally {
        setLoading(false);
      }
    };

  if (pageLoading) {
    return (
      <div className="min-h-screen bg-[#030712] text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="p-10 text-white">

        <h1 className="text-5xl font-black">
          Subscription
        </h1>

        <p className="text-white/50 mt-2">
          Choose the best plan for your company
        </p>

        <div className="mt-8 rounded-3xl border border-cyan-500/20 bg-cyan-500/10 p-6">

          <h3 className="text-xl font-bold">
            Current Plan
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
              Cancel Subscription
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
                ? "Current Plan"
                : "Select Free"}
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
                ? "Current Plan"
                : "Select Business"}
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
                ? "Current Plan"
                : "Select Enterprise"}
            </button>

          </div>

        </div>

      </div>
  );
}
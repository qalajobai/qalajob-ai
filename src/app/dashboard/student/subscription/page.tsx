"use client";

import { useEffect, useState } from "react";

import Sidebar from "@/components/dashboard/Sidebar";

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

  useEffect(() => {
    const loadPlan = async () => {
      const user =
        auth.currentUser;

      if (!user) return;

      const currentPlan =
        await getSubscription(
          user.uid
        );

      setPlan(currentPlan);
    };

    loadPlan();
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

        setPlan(selectedPlan);

        alert(
          `${selectedPlan.toUpperCase()} activated`
        );
      } catch (error) {
        console.error(error);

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

        await cancelSubscription(
          user.uid
        );

        setPlan("free");

        alert(
          "Subscription cancelled"
        );
      } catch (error) {
        console.error(error);
      }
    };

  return (
    <main className="min-h-screen bg-[#030712] text-white flex">

      <Sidebar />

      <div className="flex-1 p-10">

        <h1 className="text-5xl font-black">
          💎 Subscription
        </h1>

        <p className="text-white/50 mt-2">
          Choose the best plan for your career
        </p>

        <div className="mt-6 rounded-3xl border border-cyan-500/20 bg-cyan-500/10 p-6">

          <h3 className="text-xl font-bold">
            Current Plan
          </h3>

          <p className="text-cyan-400 text-4xl font-black mt-2 uppercase">
            {plan}
          </p>

          {plan !== "free" && (
            <button
              onClick={handleCancel}
              className="mt-5 px-6 py-3 rounded-2xl bg-red-600 font-bold"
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
              <p>✅ Apply Jobs</p>
              <p>✅ AI Recommendations</p>
              <p>✅ Saved Jobs</p>
              <p>✅ Student Profile</p>
            </div>

            <button
              onClick={() =>
                handleSelectPlan(
                  "free"
                )
              }
              disabled={
                plan === "free"
              }
              className={`w-full mt-8 py-4 rounded-2xl font-bold disabled:opacity-50 ${
  plan === "free"
    ? "bg-cyan-500 text-black"
    : "bg-white/10 border border-white/10 text-white"
}`}
            >
              {plan === "free"
                ? "Current Plan"
                : "Select Free"}
            </button>

          </div>

          {/* PRO */}

          <div
  className={`rounded-3xl p-8 border ${
    plan === "pro"
      ? "border-cyan-500 bg-cyan-500/10"
      : "border-white/10 bg-white/5"
  }`}
>

            <h2 className="text-3xl font-bold">
              Pro
            </h2>

            <p className="text-cyan-400 text-5xl font-black mt-5">
              2 990 ₸
            </p>

            <div className="mt-6 space-y-3 text-white/70">
              <p>💎 AI Career Analyzer</p>
              <p>💎 CV Analysis</p>
              <p>💎 Premium Jobs</p>
              <p>💎 Priority Apply</p>
              <p>💎 Advanced Analytics</p>
            </div>

            <button
              onClick={() =>
                handleSelectPlan(
                  "pro"
                )
              }
              disabled={
                loading ||
                plan === "pro"
              }
              className={`w-full mt-8 py-4 rounded-2xl font-bold disabled:opacity-50 ${
  plan === "pro"
    ? "bg-cyan-500 text-black"
    : "bg-white/10 border border-white/10 text-white"
}`}
            >
              {plan === "pro"
                ? "Current Plan"
                : "Select Pro"}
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
              <p>🏢 Unlimited Vacancies</p>
              <p>🏢 AI Ranking</p>
              <p>🏢 Premium Listings</p>
              <p>🏢 HR Dashboard</p>
              <p>🏢 Applicant Management</p>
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

        </div>

      </div>

    </main>
  );
}
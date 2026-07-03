"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "@/hooks/useTranslations";

import Sidebar from "@/app/components/dashboard/Sidebar";

import {
  getSubscription,
  changeSubscription,
  cancelSubscription,
} from "@/lib/subscription";

export default function SubscriptionPage() {
  const { t } = useTranslations();
  const [plan, setPlan] = useState("free");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadPlan = async () => {
      try {
        const currentPlan = await getSubscription();

        if (currentPlan) {
          setPlan(currentPlan);
        }
      } catch (error) {
        console.error(error);
      }
    };

    void loadPlan();
  }, []);

  const handleSelectPlan = async (
    selectedPlan: string
  ) => {
    try {
      setLoading(true);

      await changeSubscription(
        selectedPlan
      );

      setPlan(selectedPlan);

      alert(
        `${selectedPlan.toUpperCase()} ${t("studentSubscription.activated")}`
      );
    } catch (error) {
      console.error(error);

      alert(
        t("studentSubscription.updateFailed")
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async () => {
    try {
      await cancelSubscription();

      setPlan("free");

      alert(
        t("studentSubscription.cancelled")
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
          💎 {t("studentSubscription.title")}
        </h1>

        <p className="text-white/50 mt-2">
          {t("studentSubscription.subtitle")}
        </p>

        <div className="mt-6 rounded-3xl border border-cyan-500/20 bg-cyan-500/10 p-6">
          <h3 className="text-xl font-bold">
            {t("studentSubscription.currentPlan")}
          </h3>

          <p className="text-cyan-400 text-4xl font-black mt-2 uppercase">
            {plan}
          </p>

          {plan !== "free" && (
            <button
              onClick={handleCancel}
              className="mt-5 px-6 py-3 rounded-2xl bg-red-600 font-bold"
            >
              {t("studentSubscription.cancelSubscription")}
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
              {t("studentSubscription.free")}
            </h2>

            <p className="text-cyan-400 text-5xl font-black mt-5">
              0 ₸
            </p>

            <div className="mt-6 space-y-3 text-white/70">
              <p>✅ {t("studentSubscription.featureApplyJobs")}</p>
              <p>✅ {t("studentSubscription.featureAIRecommendations")}</p>
              <p>✅ {t("studentSubscription.featureSavedJobs")}</p>
              <p>✅ {t("studentSubscription.featureStudentProfile")}</p>
            </div>

            <button
              onClick={() => handleSelectPlan("free")}
              disabled={plan === "free"}
              className={`w-full mt-8 py-4 rounded-2xl font-bold disabled:opacity-50 ${
                plan === "free"
                  ? "bg-cyan-500 text-black"
                  : "bg-white/10 border border-white/10 text-white"
              }`}
            >
              {plan === "free"
                ? t("studentSubscription.currentPlanBtn")
                : t("studentSubscription.selectFree")}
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
              {t("studentSubscription.pro")}
            </h2>

            <p className="text-cyan-400 text-5xl font-black mt-5">
              2 990 ₸
            </p>

            <div className="mt-6 space-y-3 text-white/70">
              <p>💎 {t("studentSubscription.featureAICareerAnalyzer")}</p>
              <p>💎 {t("studentSubscription.featureCVAnalysis")}</p>
              <p>💎 {t("studentSubscription.featurePremiumJobs")}</p>
              <p>💎 {t("studentSubscription.featurePriorityApply")}</p>
              <p>💎 {t("studentSubscription.featureAdvancedAnalytics")}</p>
            </div>

            <button
              onClick={() => handleSelectPlan("pro")}
              disabled={loading || plan === "pro"}
              className={`w-full mt-8 py-4 rounded-2xl font-bold disabled:opacity-50 ${
                plan === "pro"
                  ? "bg-cyan-500 text-black"
                  : "bg-white/10 border border-white/10 text-white"
              }`}
            >
              {plan === "pro"
                ? t("studentSubscription.currentPlanBtn")
                : t("studentSubscription.selectPro")}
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
              {t("studentSubscription.business")}
            </h2>

            <p className="text-cyan-400 text-5xl font-black mt-5">
              9 990 ₸
            </p>

            <div className="mt-6 space-y-3 text-white/70">
              <p>🏢 {t("studentSubscription.featureUnlimitedVacancies")}</p>
              <p>🏢 {t("studentSubscription.featureAIRanking")}</p>
              <p>🏢 {t("studentSubscription.featurePremiumListings")}</p>
              <p>🏢 {t("studentSubscription.featureHRDashboard")}</p>
              <p>🏢 {t("studentSubscription.featureApplicantManagement")}</p>
            </div>

            <button
              onClick={() => handleSelectPlan("business")}
              disabled={loading || plan === "business"}
              className={`w-full mt-8 py-4 rounded-2xl font-bold disabled:opacity-50 ${
                plan === "business"
                  ? "bg-cyan-500 text-black"
                  : "bg-white/10 border border-white/10 text-white"
              }`}
            >
              {plan === "business"
                ? t("studentSubscription.currentPlanBtn")
                : t("studentSubscription.selectBusiness")}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
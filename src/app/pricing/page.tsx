"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "@/hooks/useTranslations";

export default function PricingPage() {
  const router = useRouter();
  const { t } = useTranslations();

  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const plans = [
    {
      id: "free",
      name: t("pricing.free"),
      desc: t("pricing.forStudents"),
      price: "0 ₸",
      features: [
        `${t("common.yes")} ${t("common.submit")}`,
        t("dashboard.searchJobs"),
        `${t("common.submit")} ${t("applications.title")}`,
        t("dashboard.aiScore"),
        t("student.menu.dashboard"),
      ],
      modalTitle: `${t("pricing.free")} ${t("pricing.title")}`,
      buttonLabel: t("pricing.learnMore"),
    },
    {
      id: "pro",
      name: t("pricing.pro"),
      desc: t("student.subscription.selectPro"),
      price: billing === "monthly" ? "2 990 ₸" : "29 900 ₸",
      per: billing === "monthly" ? t("pricing.perMonth") : t("pricing.perYear"),
      features: [
        `${t("common.yes")} ${t("student.subscription.title")}`,
        `${t("common.yes")} ${t("student.resume.analysis")}`,
        `${t("common.yes")} ${t("pricing.title")}`,
        `${t("common.yes")} ${t("student.applications.title")}`,
        `${t("common.yes")} ${t("admin.analytics.title")}`,
      ],
      modalTitle: `${t("pricing.pro")} ${t("pricing.title")}`,
      buttonLabel: t("pricing.viewBenefits"),
      popular: true,
    },
    {
      id: "business",
      name: t("pricing.business"),
      desc: t("pricing.forEmployers"),
      price: billing === "monthly" ? "9 990 ₸" : "99 900 ₸",
      per: billing === "monthly" ? t("pricing.perMonth") : t("pricing.perYear"),
      features: [
        `${t("common.yes")} ${t("employer.create.title")}`,
        `${t("common.yes")} ${t("employer.vacancies.title")}`,
        `${t("common.yes")} ${t("employer.dashboard")}`,
        `${t("common.yes")} ${t("employer.applications.title")}`,
        `${t("common.yes")} ${t("admin.analytics.title")}`,
      ],
      modalTitle: `${t("pricing.business")} ${t("pricing.title")}`,
      buttonLabel: t("pricing.viewFeatures"),
    },
  ];

  const freePlan = plans[0];
  const proPlan = plans[1];
  const businessPlan = plans[2];

  return (
    <main className="min-h-screen bg-[#030712] text-white">
      <section className="max-w-7xl mx-auto px-6 py-20">

        <button
          onClick={() => router.back()}
          className="mb-10 px-5 py-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
        >
          ← {t("errors.goBack")}
        </button>

        <div className="text-center">
          <h1 className="text-6xl font-black">{t("pricing.title")}</h1>
          <p className="mt-4 text-white/60 text-xl">{t("pricing.subtitle")}</p>

          <div className="flex justify-center mt-10">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-2 flex gap-2">
              <button
                onClick={() => setBilling("monthly")}
                className={`px-6 py-3 rounded-xl font-medium transition ${
                  billing === "monthly" ? "bg-cyan-500 text-black" : "text-white/70"
                }`}
              >
                {t("pricing.monthly")}
              </button>
              <button
                onClick={() => setBilling("yearly")}
                className={`px-6 py-3 rounded-xl font-medium transition ${
                  billing === "yearly" ? "bg-cyan-500 text-black" : "text-white/70"
                }`}
              >
                {t("pricing.yearly")}
              </button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-20">
          {[freePlan, proPlan, businessPlan].map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl p-8 relative ${
                plan.popular
                  ? "border border-cyan-500 bg-cyan-500/10"
                  : "bg-white/5 border border-white/10"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-5 right-5 px-3 py-1 bg-cyan-500 text-black rounded-full text-sm font-bold">
                  {t("pricing.popular")}
                </div>
              )}
              <h2 className="text-3xl font-bold">{plan.name}</h2>
              <p className="mt-2 text-white/60">{plan.desc}</p>
              <h3 className="mt-6 text-5xl font-black text-cyan-400">{plan.price}</h3>
              {plan.per && <p className="mt-2 text-white/50">{plan.per}</p>}
              <ul className="mt-8 space-y-4 text-white/70">
                {plan.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
              <button
                onClick={() => setSelectedPlan(plan.id)}
                className={`w-full mt-10 py-4 rounded-2xl font-bold transition ${
                  plan.popular
                    ? "bg-cyan-500 text-black hover:bg-cyan-400"
                    : "bg-white/10 border border-white/10 hover:bg-white/20"
                }`}
              >
                {plan.buttonLabel}
              </button>
            </div>
          ))}
        </div>

      </section>

      {selectedPlan && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-6">
          <div className="w-full max-w-xl rounded-3xl bg-[#07101f] border border-white/10 p-8">
            <h2 className="text-3xl font-bold">{selectedPlan === "free" ? t("pricing.free") : t("pricing.pro")} {t("pricing.title")}</h2>
            <div className="flex gap-4 mt-10">
              <button
                onClick={() => router.push("/register")}
                className="flex-1 py-4 rounded-2xl bg-cyan-500 text-black font-bold hover:bg-cyan-400 transition"
              >
                {t("pricing.registerNow")}
              </button>
              <button
                onClick={() => setSelectedPlan(null)}
                className="flex-1 py-4 rounded-2xl bg-white/10 border border-white/10"
              >
                {t("pricing.close")}
              </button>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}
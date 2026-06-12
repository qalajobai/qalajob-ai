"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PricingPage() {
  const router = useRouter();

  const [billing, setBilling] = useState<
    "monthly" | "yearly"
  >("monthly");

  const [selectedPlan, setSelectedPlan] =
    useState<string | null>(null);

  return (
    <main className="min-h-screen bg-[#030712] text-white">

      <section className="max-w-7xl mx-auto px-6 py-20">

        <button
          onClick={() => router.back()}
          className="mb-10 px-5 py-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
        >
          ← Back
        </button>

        <div className="text-center">

          <h1 className="text-6xl font-black">
            Pricing Plans
          </h1>

          <p className="mt-4 text-white/60 text-xl">
            Choose the perfect plan for your career
          </p>

          <div className="flex justify-center mt-10">

            <div className="bg-white/5 border border-white/10 rounded-2xl p-2 flex gap-2">

              <button
                onClick={() =>
                  setBilling("monthly")
                }
                className={`px-6 py-3 rounded-xl font-medium transition ${
                  billing === "monthly"
                    ? "bg-cyan-500 text-black"
                    : "text-white/70"
                }`}
              >
                Monthly
              </button>

              <button
                onClick={() =>
                  setBilling("yearly")
                }
                className={`px-6 py-3 rounded-xl font-medium transition ${
                  billing === "yearly"
                    ? "bg-cyan-500 text-black"
                    : "text-white/70"
                }`}
              >
                Yearly
              </button>

            </div>

          </div>

        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-20">

          {/* FREE */}

          <div className="rounded-3xl bg-white/5 border border-white/10 p-8">

            <h2 className="text-3xl font-bold">
              Free
            </h2>

            <p className="mt-2 text-white/60">
              For Students
            </p>

            <h3 className="mt-6 text-5xl font-black text-cyan-400">
              0 ₸
            </h3>

            <ul className="mt-8 space-y-4 text-white/70">
              <li>✅ Registration</li>
              <li>✅ Job Search</li>
              <li>✅ Apply To Jobs</li>
              <li>✅ AI Recommendations</li>
              <li>✅ Student Profile</li>
            </ul>

            <button
              onClick={() =>
                setSelectedPlan("free")
              }
              className="w-full mt-10 py-4 rounded-2xl bg-cyan-500 text-black font-bold"
            >
              Learn More
            </button>

          </div>

          {/* PRO */}

          <div className="rounded-3xl border border-cyan-500 bg-cyan-500/10 p-8 relative">

            <div className="absolute top-5 right-5 px-3 py-1 bg-cyan-500 text-black rounded-full text-sm font-bold">
              Popular
            </div>

            <h2 className="text-3xl font-bold">
              Pro
            </h2>

            <p className="mt-2 text-white/60">
              Advanced Student Plan
            </p>

            <h3 className="mt-6 text-5xl font-black text-cyan-400">
              {billing === "monthly"
                ? "2 990 ₸"
                : "29 900 ₸"}
            </h3>

            <p className="mt-2 text-white/50">
              {billing === "monthly"
                ? "/ month"
                : "/ year"}
            </p>

            <ul className="mt-8 space-y-4 text-white/70">
              <li>💎 AI Career Analyzer</li>
              <li>💎 CV Analysis</li>
              <li>💎 Premium Vacancies</li>
              <li>💎 Priority Apply</li>
              <li>💎 Advanced Analytics</li>
            </ul>

            <button
              onClick={() =>
                setSelectedPlan("pro")
              }
              className="w-full mt-10 py-4 rounded-2xl bg-cyan-500 text-black font-bold hover:bg-cyan-400 transition"
            >
              View Benefits
            </button>

          </div>

          {/* BUSINESS */}

          <div className="rounded-3xl bg-white/5 border border-white/10 p-8">

            <h2 className="text-3xl font-bold">
              Business
            </h2>

            <p className="mt-2 text-white/60">
              For Employers
            </p>

            <h3 className="mt-6 text-5xl font-black text-cyan-400">
              {billing === "monthly"
                ? "9 990 ₸"
                : "99 900 ₸"}
            </h3>

            <p className="mt-2 text-white/50">
              {billing === "monthly"
                ? "/ month"
                : "/ year"}
            </p>

            <ul className="mt-8 space-y-4 text-white/70">
              <li>🏢 Unlimited Vacancies</li>
              <li>🏢 Premium Listings</li>
              <li>🏢 AI Candidate Ranking</li>
              <li>🏢 HR Dashboard</li>
              <li>🏢 Applicant Management</li>
            </ul>

            <button
              onClick={() =>
                setSelectedPlan("business")
              }
              className="w-full mt-10 py-4 rounded-2xl bg-white/10 border border-white/10 font-bold hover:bg-white/20 transition"
            >
              View Features
            </button>

          </div>

        </div>

      </section>

      {/* MODAL */}

      {selectedPlan && (

        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-6">

          <div className="w-full max-w-xl rounded-3xl bg-[#07101f] border border-white/10 p-8">

            {selectedPlan === "free" && (
              <>
                <h2 className="text-3xl font-bold">
                  Free Plan
                </h2>

                <div className="mt-6 space-y-3 text-white/70">
                  <p>✅ Registration</p>
                  <p>✅ Job Search</p>
                  <p>✅ Apply To Jobs</p>
                  <p>✅ AI Recommendations</p>
                  <p>✅ Student Profile</p>

                  <div className="pt-4 border-t border-white/10">
                    <p>❌ CV Analyzer</p>
                    <p>❌ AI Interview Coach</p>
                    <p>❌ Priority Apply</p>
                  </div>
                </div>
              </>
            )}

            {selectedPlan === "pro" && (
              <>
                <h2 className="text-3xl font-bold text-cyan-400">
                  Pro Plan
                </h2>

                <div className="mt-6 space-y-3 text-white/70">
                  <p>💎 AI Career Analyzer</p>
                  <p>💎 CV Analysis</p>
                  <p>💎 Premium Vacancies</p>
                  <p>💎 Priority Apply</p>
                  <p>💎 Advanced Analytics</p>
                  <p>💎 AI Interview Preparation</p>
                </div>
              </>
            )}

            {selectedPlan === "business" && (
              <>
                <h2 className="text-3xl font-bold text-cyan-400">
                  Business Plan
                </h2>

                <div className="mt-6 space-y-3 text-white/70">
                  <p>🏢 Unlimited Vacancies</p>
                  <p>🏢 Premium Listings</p>
                  <p>🏢 AI Candidate Ranking</p>
                  <p>🏢 HR Dashboard</p>
                  <p>🏢 Applicant Management</p>
                  <p>🏢 Advanced Analytics</p>
                </div>
              </>
            )}

            <div className="flex gap-4 mt-10">

              <button
                onClick={() =>
                  router.push("/register")
                }
                className="flex-1 py-4 rounded-2xl bg-cyan-500 text-black font-bold hover:bg-cyan-400 transition"
              >
                Register Now
              </button>

              <button
                onClick={() =>
                  setSelectedPlan(null)
                }
                className="flex-1 py-4 rounded-2xl bg-white/10 border border-white/10"
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </main>
  );
}
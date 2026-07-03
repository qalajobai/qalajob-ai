"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { subscribe } from "@/lib/api";
import { useTranslations } from "@/hooks/useTranslations";

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useTranslations();

  const plan =
    searchParams.get("plan") || "pro";

  const billing =
    searchParams.get("billing") ||
    "monthly";

  const prices: Record<string, { monthly: number; yearly: number }> = {
    free: { monthly: 0, yearly: 0 },
    pro: { monthly: 2990, yearly: 29900 },
    business: { monthly: 9990, yearly: 99900 },
  };
  const price = prices[plan]?.[billing === "yearly" ? "yearly" : "monthly"] ?? 0;

  const handlePayment = async () => {
    try {
      await subscribe(
        plan,
        billing
      );

      alert(
        t("checkout.success", {
          plan: plan.toUpperCase(),
        })
      );

      router.push("/dashboard");
    } catch (error) {
      console.error(error);

      alert(
        t("checkout.failed")
      );
    }
  };

  return (
    <main
      className="
      min-h-screen
      bg-[#030712]
      text-white
      flex
      items-center
      justify-center
      p-6
    "
    >
      <div
        className="
        w-full
        max-w-2xl
        rounded-3xl
        bg-white/5
        border
        border-white/10
        p-10
      "
      >
        <button
          onClick={() =>
            router.back()
          }
          className="
          mb-8
          px-4
          py-2
          rounded-xl
          bg-white/5
          border
          border-white/10
          hover:bg-white/10
          transition
        "
        >
          ← {t("common.back")}
        </button>

        <h1 className="text-5xl font-black text-center">
          {t("checkout.title")}
        </h1>

        <div className="mt-10 space-y-6">
          <div
            className="
            rounded-2xl
            bg-white/5
            p-5
            border
            border-white/10
          "
          >
            <p className="text-white/50">
              {t("checkout.plan")}
            </p>

            <h2
              className="
              text-3xl
              font-bold
              capitalize
              text-cyan-400
            "
            >
              {plan}
            </h2>
          </div>

          <div
            className="
            rounded-2xl
            bg-white/5
            p-5
            border
            border-white/10
          "
          >
            <p className="text-white/50">
              {t("checkout.billing")}
            </p>

            <h2 className="text-3xl font-bold capitalize">
              {billing}
            </h2>
          </div>

          <div
            className="
            rounded-2xl
            bg-cyan-500/10
            border
            border-cyan-500/20
            p-5
          "
          >
            <p className="text-white/50">
              {t("checkout.totalPrice")}
            </p>

            <h2
              className="
              text-5xl
              font-black
              text-cyan-400
            "
            >
              {price.toLocaleString()} ₸
            </h2>
          </div>

          <button
            onClick={handlePayment}
            className="
            w-full
            py-5
            rounded-2xl
            bg-cyan-500
            text-black
            font-bold
            text-xl
            hover:bg-cyan-400
            transition
          "
          >
            {t("checkout.payNow")}
          </button>
        </div>
      </div>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div
          className="
          min-h-screen
          bg-[#030712]
          text-white
          flex
          items-center
          justify-center
        "
        >
          Loading...
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
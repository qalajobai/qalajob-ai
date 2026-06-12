"use client";

import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

import { auth } from "@/firebase/config";
import { db } from "@/firebase/firestore";

import {
  addDoc,
  collection,
  serverTimestamp,
  doc,
  updateDoc,
} from "firebase/firestore";

export default function CheckoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const plan =
    searchParams.get("plan") || "pro";

  const billing =
    searchParams.get("billing") ||
    "monthly";

  const price =
    plan === "pro"
      ? billing === "monthly"
        ? 2990
        : 29900
      : billing === "monthly"
      ? 9990
      : 99900;

  const handlePayment = async () => {
    try {
      const user = auth.currentUser;

      if (!user) {
        router.push("/login");
        return;
      }

      // subscriptions тарихына сақтау
      await addDoc(
        collection(db, "subscriptions"),
        {
          userId: user.uid,
          email: user.email,

          plan,
          billing,
          price,

          status: "active",

          createdAt:
            serverTimestamp(),
        }
      );

      // users коллекциясында тарифті жаңарту
      await updateDoc(
        doc(db, "users", user.uid),
        {
          plan,
          subscriptionStatus:
            "active",

          subscriptionBilling:
            billing,

          subscriptionPrice:
            price,

          updatedAt:
            serverTimestamp(),
        }
      );

      alert(
        `Subscription ${plan.toUpperCase()} activated successfully!`
      );

      router.push("/dashboard");

    } catch (error) {
      console.error(error);

      alert(
        "Failed To Activate Subscription"
      );
    }
  };

  return (
    <main className="min-h-screen bg-[#030712] text-white flex items-center justify-center p-6">
      <div className="w-full max-w-2xl rounded-3xl bg-white/5 border border-white/10 p-10">

        <button
          onClick={() => router.back()}
          className="mb-8 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
        >
          ← Back
        </button>

        <h1 className="text-5xl font-black text-center">
          Checkout
        </h1>

        <div className="mt-10 space-y-6">

          <div className="rounded-2xl bg-white/5 p-5 border border-white/10">
            <p className="text-white/50">
              Plan
            </p>

            <h2 className="text-3xl font-bold capitalize text-cyan-400">
              {plan}
            </h2>
          </div>

          <div className="rounded-2xl bg-white/5 p-5 border border-white/10">
            <p className="text-white/50">
              Billing
            </p>

            <h2 className="text-3xl font-bold capitalize">
              {billing}
            </h2>
          </div>

          <div className="rounded-2xl bg-cyan-500/10 border border-cyan-500/20 p-5">
            <p className="text-white/50">
              Total Price
            </p>

            <h2 className="text-5xl font-black text-cyan-400">
              {price.toLocaleString()} ₸
            </h2>
          </div>

          <button
            onClick={handlePayment}
            className="w-full py-5 rounded-2xl bg-cyan-500 text-black font-bold text-xl hover:bg-cyan-400 transition"
          >
            Pay Now
          </button>

        </div>
      </div>
    </main>
  );
}
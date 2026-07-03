"use client";
import { useEffect, useState } from "react";
import {
  getSubscriptions,
  updateSubscriptionStatus,
} from "@/lib/api";
import { useTranslations } from "@/hooks/useTranslations";

interface Subscription {
  id: string;
  userId: string;
  plan: string;
  status: string;
  price: number;
}

export default function AdminSubscriptionsPage() {
  const { t } = useTranslations();
  const [subscriptions, setSubscriptions] =
    useState<Subscription[]>([]);

  const [loading, setLoading] =
    useState(true);

  async function loadSubscriptions() {
  try {
    const data =
      await getSubscriptions();

    setSubscriptions(
      data as Subscription[]
    );
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
}

  useEffect(() => {
    void loadSubscriptions();
  }, []);

  const updateStatus = async (
  id: string,
  status: string
) => {
  try {
    await updateSubscriptionStatus(
      id,
      status
    );

    setSubscriptions(
  (
    prev: Subscription[]
  ) =>
      prev.map(
  (
    sub: Subscription
  ) =>
        sub.id === id
          ? {
              ...sub,
              status,
            }
          : sub
      )
    );

    alert(
      t("adminSubscriptions.updated")
    );
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div className="p-8 text-white">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-black">
          {t("adminSubscriptions.title")}
        </h1>

        <div className="px-4 py-2 rounded-xl bg-cyan-500/20 text-cyan-400">
          {t("adminSubscriptions.total")}: {subscriptions.length}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20">
          {t("adminSubscriptions.loading")}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-white/10">
          <table className="w-full">
            <thead>
              <tr className="bg-white/5">
                <th className="p-4 text-left">
                  {t("adminSubscriptions.user")}
                </th>

                <th className="p-4 text-left">
                  {t("adminSubscriptions.plan")}
                </th>

                <th className="p-4 text-left">
                  {t("adminSubscriptions.billing")}
                </th>

                <th className="p-4 text-left">
                  {t("adminSubscriptions.status")}
                </th>

                <th className="p-4 text-left">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {subscriptions.map((sub) => (
                <tr
                  key={sub.id}
                  className="border-t border-white/10"
                >
                  <td className="p-4">
                    {sub.userId}
                  </td>

                  <td className="p-4">
                    {sub.plan}
                  </td>

                  <td className="p-4">
                    {sub.price || 0} ₸
                  </td>

                  <td className="p-4">
                    <span className="px-3 py-1 rounded-xl bg-cyan-500/20 text-cyan-400">
                      {sub.status}
                    </span>
                  </td>

                  <td className="p-4 flex gap-2">
                    <button
                      onClick={() =>
                        updateStatus(
                          sub.id,
                          "active"
                        )
                      }
                      className="px-4 py-2 rounded-xl bg-green-600"
                    >
                      {t("adminSubscriptions.activate")}
                    </button>

                    <button
                      onClick={() =>
                        updateStatus(
                          sub.id,
                          "expired"
                        )
                      }
                      className="px-4 py-2 rounded-xl bg-red-600"
                    >
                      {t("adminSubscriptions.expire")}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
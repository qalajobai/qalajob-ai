"use client";

import { useEffect, useState } from "react";
import { fetchStudentApplications } from "@/lib/vacancies";
import { useTranslations } from "@/hooks/useTranslations";

import Sidebar from "@/app/components/dashboard/Sidebar";

export default function ApplicationsPage() {
  const [applications, setApplications] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  const { t } = useTranslations();

  useEffect(() => {
    const loadApplications = async () => {
      try {
        const data =
  await fetchStudentApplications();

        setApplications(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadApplications();
  }, []);

  const approvedCount =
    applications.filter(
      (app) => app.status === "accepted"
    ).length;

  const pendingCount =
    applications.filter(
      (app) => app.status === "pending"
    ).length;

  const rejectedCount =
    applications.filter(
      (app) => app.status === "rejected"
    ).length;

  return (
    <main className="min-h-screen bg-[#030712] text-white flex">
      <Sidebar />

      <div className="flex-1 p-10">

        <h1 className="text-5xl font-black">
          {t("studentApplications.title")}
        </h1>

        <p className="mt-2 text-white/50">
          {t("studentApplications.subtitle")}
        </p>

        {/* STATS */}

        <div className="grid md:grid-cols-4 gap-5 mt-10">

          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6">
            <p className="text-white/50">
              {t("studentApplications.totalApplications")}
            </p>

            <h2 className="text-4xl font-black mt-2">
              {applications.length}
            </h2>
          </div>

          <div className="rounded-3xl border border-green-500/20 bg-green-500/5 p-6">
            <p className="text-green-400">
              {t("studentApplications.approved")}
            </p>

            <h2 className="text-4xl font-black mt-2">
              {approvedCount}
            </h2>
          </div>

          <div className="rounded-3xl border border-yellow-500/20 bg-yellow-500/5 p-6">
            <p className="text-yellow-400">
              {t("studentApplications.pending")}
            </p>

            <h2 className="text-4xl font-black mt-2">
              {pendingCount}
            </h2>
          </div>

          <div className="rounded-3xl border border-red-500/20 bg-red-500/5 p-6">
            <p className="text-red-400">
              {t("studentApplications.rejected")}
            </p>

            <h2 className="text-4xl font-black mt-2">
              {rejectedCount}
            </h2>
          </div>

        </div>

        {loading ? (
          <div className="mt-10">
            {t("studentApplications.loading")}
          </div>
        ) : applications.length === 0 ? (
          <div className="mt-10 text-white/50">
            {t("studentApplications.noApplications")}
          </div>
        ) : (
          <div className="mt-10 space-y-5">

            {applications.map((app) => (
              <div
                key={app.id}
                className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 hover:border-cyan-500/30 transition"
              >

                <div className="flex justify-between items-center">

                  <div>

                    <h2 className="text-2xl font-bold">
                      {app.vacancyTitle}
                    </h2>

                    <p className="text-cyan-400 mt-1">
                      {app.company}
                    </p>

                    <p className="text-white/40 mt-2">
                      {t("studentApplications.applied")}{" "}
                      {app.createdAt?.seconds
                        ? new Date(
                            app.createdAt.seconds *
                              1000
                          ).toLocaleDateString()
                        : t("studentApplications.unknown")}
                    </p>

                  </div>

                  <span
                    className={`px-4 py-2 rounded-xl font-bold ${
                      app.status ===
                      "accepted"
                        ? "bg-green-500/20 text-green-400"
                        : app.status ===
                          "rejected"
                        ? "bg-red-500/20 text-red-400"
                        : "bg-yellow-500/20 text-yellow-400"
                    }`}
                  >
                    {app.status ===
                    "accepted"
                      ? t("studentApplications.statusApproved")
                      : app.status ===
                        "rejected"
                      ? t("studentApplications.statusRejected")
                      : t("studentApplications.statusPending")}
                  </span>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </main>
  );
}
"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/app/components/dashboard/Sidebar";
import { fetchSavedJobs } from "@/lib/savedJobs";
import { useTranslations } from "@/hooks/useTranslations";
import type { ApiVacancy } from "@/lib/api";

export default function SavedJobsPage() {
  const { t } = useTranslations();
  const [jobs, setJobs] = useState<ApiVacancy[]>([]);
  const [loading, setLoading] = useState(true);

 async function loadJobs() {
  try {
    const savedJobs = await fetchSavedJobs();
const jobsArray = Array.isArray(savedJobs)
  ? savedJobs
  : [];

    setJobs(
      jobsArray
        .map((item: any) => item.vacancy)
        .filter(Boolean)
    );
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
}

  useEffect(() => {
    void loadJobs();
  }, []);

  return (
    <main className="min-h-screen bg-[#030712] text-white flex">
      <Sidebar />
      <div className="flex-1 p-8">
        <h1 className="text-4xl font-black mb-8">{t("student.savedJobs.title")}</h1>
        {loading ? (
          <p>{t("common.loading")}</p>
        ) : jobs.length === 0 ? (
          <p className="text-white/50">{t("student.savedJobs.empty")}</p>
        ) : (
          <div className="grid gap-4">
            {jobs.map((job) => (
              <div key={job.id} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h2 className="text-xl font-bold">{job.title}</h2>
                <p className="text-white/60">{job.company_name}</p>
                <p className="text-cyan-400 mt-2">{job.salary || t("common.negotiable")}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

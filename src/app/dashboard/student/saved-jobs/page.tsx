"use client";

import { useEffect, useState } from "react";

import Sidebar from "@/components/dashboard/Sidebar";

import { auth } from "@/firebase/config";

import { getSavedJobs } from "@/lib/savedJobs";
import { getVacancyById } from "@/lib/vacancies";

export default function SavedJobsPage() {
  const [jobs, setJobs] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      const user =
        auth.currentUser;

      if (!user) return;

      const savedJobs =
        await getSavedJobs(
          user.uid
        );

      const vacancies =
        await Promise.all(
          savedJobs.map(
            async (saved: any) =>
              await getVacancyById(
                saved.vacancyId
              )
          )
        );

      setJobs(
        vacancies.filter(Boolean)
      );
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#030712] text-white flex">

      <Sidebar />

      <div className="flex-1 p-10">

        <h1 className="text-5xl font-black">
          Saved Jobs ❤️
        </h1>

        <p className="text-white/50 mt-2">
          Your saved vacancies
        </p>

        {loading ? (
          <div className="mt-10">
            Loading...
          </div>
        ) : jobs.length === 0 ? (
          <div className="mt-10 text-white/50">
            No saved jobs
          </div>
        ) : (
          <div className="mt-10 space-y-5">

            {jobs.map((job: any) => (
              <div
                key={job.id}
                className="rounded-3xl border border-white/10 bg-white/[0.02] p-6"
              >
                <h2 className="text-2xl font-bold">
                  {job.title}
                </h2>

                <p className="text-cyan-400 mt-2">
                  {job.company}
                </p>

                <p className="text-white/50 mt-2">
                  {job.location}
                </p>

                <p className="text-green-400 mt-2">
                  {job.salary} ₸
                </p>
              </div>
            ))}

          </div>
        )}

      </div>

    </main>
  );
}
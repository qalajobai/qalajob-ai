"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import Sidebar from "@/components/dashboard/Sidebar";

import { auth } from "@/firebase/config";
import { getVacancyById } from "@/lib/vacancies";
import { applyToVacancy } from "@/lib/applications";

export default function VacancyDetailsPage() {
  const params = useParams();

  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    const loadJob = async () => {
      try {
        const data = await getVacancyById(
          params.id as string
        );

        console.log("JOB DATA:", data);

        setJob(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadJob();
  }, [params]);

  const handleApply = async () => {
    try {
      const user = auth.currentUser;

      if (!user) {
        alert("Please login first");
        return;
      }

      if (!job) return;

      setApplying(true);

      await applyToVacancy({
        studentId: user.uid,

        studentEmail: user.email,

        vacancyId: job.id,

        employerId: job.employerId,

        vacancyTitle: job.title,

        company: job.company,
      });

      alert(
        "Application submitted successfully 🚀"
      );
    } catch (error) {
      console.error(error);

      alert("Application error");
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030712] text-white p-10">
        Loading...
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-[#030712] text-white p-10">
        Vacancy not found
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#030712] text-white flex">
      <Sidebar />

      <div className="flex-1 p-10">
        <h1 className="text-5xl font-black">
          {job.title}
        </h1>

        <p className="text-cyan-400 text-xl mt-2">
          {job.company}
        </p>

        <div className="grid md:grid-cols-4 gap-6 mt-10">
          <div className="rounded-3xl border border-white/10 p-6">
            <h3 className="font-bold mb-2">
              Salary
            </h3>

            <p>
              {job.salary
                ? `${job.salary} ₸`
                : "Not specified"}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 p-6">
            <h3 className="font-bold mb-2">
              Location
            </h3>

            <p>
              {job.location ||
                "Not specified"}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 p-6">
            <h3 className="font-bold mb-2">
              Type
            </h3>

            <p>
              {job.type ||
                "Not specified"}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 p-6">
            <h3 className="font-bold mb-2">
              Contact
            </h3>

            <p>
              {job.phone ||
                "Not specified"}
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 p-6">
          <h2 className="text-2xl font-bold mb-4">
            Description
          </h2>

          <p className="text-white/70 whitespace-pre-wrap">
            {job.description ||
              "No description provided"}
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 p-6">
          <h2 className="text-2xl font-bold mb-4">
            Requirements
          </h2>

          <p className="text-white/70 whitespace-pre-wrap">
            {job.requirements ||
              "No requirements provided"}
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 p-6">
          <h2 className="text-2xl font-bold mb-4">
            Benefits
          </h2>

          <p className="text-white/70 whitespace-pre-wrap">
            {job.benefits ||
              "No benefits provided"}
          </p>
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={handleApply}
            disabled={applying}
            className="px-8 py-4 rounded-2xl bg-cyan-500 text-black font-bold hover:bg-cyan-400 transition disabled:opacity-50"
          >
            {applying
              ? "Applying..."
              : "Apply Now"}
          </button>

          {job.phone && (
            <a
              href={`https://wa.me/${job.phone.replace(
                /\D/g,
                ""
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-2xl bg-green-500 text-black font-bold hover:bg-green-400 transition"
            >
              WhatsApp
            </a>
          )}
        </div>
      </div>
    </main>
  );
}
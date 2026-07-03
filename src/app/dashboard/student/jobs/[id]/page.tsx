"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import Sidebar from "@/app/components/dashboard/Sidebar";
import { useTranslations } from "@/hooks/useTranslations";

import { getVacancyById } from "@/lib/vacancies";
import { applyToVacancy } from "@/lib/api";

export default function VacancyDetailsPage() {
  const { t } = useTranslations();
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
      

      if (!job) return;

      setApplying(true);

      await applyToVacancy(job.id);

      alert(t("studentJobDetails.applySuccess"));
    } catch (error) {
      console.error(error);

      alert(t("studentJobDetails.applyError"));
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030712] text-white p-10">
        {t("studentJobDetails.loading")}
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-[#030712] text-white p-10">
        {t("studentJobDetails.notFound")}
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
              {t("studentJobDetails.salary")}
            </h3>

            <p>
              {job.salary
                ? `${job.salary} ₸`
                : t("studentJobDetails.notSpecified")}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 p-6">
            <h3 className="font-bold mb-2">
              {t("studentJobDetails.location")}
            </h3>

            <p>
              {job.location ||
                t("studentJobDetails.notSpecified")}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 p-6">
            <h3 className="font-bold mb-2">
              {t("studentJobDetails.type")}
            </h3>

            <p>
              {job.type ||
                t("studentJobDetails.notSpecified")}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 p-6">
            <h3 className="font-bold mb-2">
              {t("studentJobDetails.contact")}
            </h3>

            <p>
              {job.phone ||
                t("studentJobDetails.notSpecified")}
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 p-6">
          <h2 className="text-2xl font-bold mb-4">
            {t("studentJobDetails.description")}
          </h2>

          <p className="text-white/70 whitespace-pre-wrap">
            {job.description ||
              t("studentJobDetails.noDescription")}
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 p-6">
          <h2 className="text-2xl font-bold mb-4">
            {t("studentJobDetails.requirements")}
          </h2>

          <p className="text-white/70 whitespace-pre-wrap">
            {job.requirements ||
              t("studentJobDetails.noRequirements")}
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 p-6">
          <h2 className="text-2xl font-bold mb-4">
            {t("studentJobDetails.benefits")}
          </h2>

          <p className="text-white/70 whitespace-pre-wrap">
            {job.benefits ||
              t("studentJobDetails.noBenefits")}
          </p>
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={handleApply}
            disabled={applying}
            className="px-8 py-4 rounded-2xl bg-cyan-500 text-black font-bold hover:bg-cyan-400 transition disabled:opacity-50"
          >
            {applying
              ? t("studentJobDetails.applying")
              : t("studentJobDetails.applyNow")}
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
              {t("studentJobDetails.whatsapp")}
            </a>
          )}
        </div>
      </div>
    </main>
  );
}

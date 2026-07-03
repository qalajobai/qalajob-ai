"use client";

import { useEffect, useState } from "react";
import { getVacancies, Vacancy } from "@/lib/vacancies";
import { useRouter } from "next/navigation";
import { applyToVacancy } from "@/lib/applications";
import { useTranslations } from "@/hooks/useTranslations";
import Navbar from "@/app/components/layout/Navbar";
import Footer from "@/app/components/layout/Footer";

export default function VacanciesPage() {
  const router = useRouter();
  const { t } = useTranslations();

  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");

  const handleApply = async (vacancy: Vacancy) => {
    try {
      await applyToVacancy({
        vacancyId: vacancy.id,
      });
      alert(t("vacancies.applySuccess"));
    } catch (error: unknown) {
      const errMsg = error instanceof Error ? error.message : "";
      if (errMsg.includes("own")) {
        alert(t("vacancies.ownVacancy"));
      } else {
        alert(t("student.jobDetail.loginFirst"));
        router.push("/login");
      }
    }
  };

  useEffect(() => {
    const loadVacancies = async () => {
      try {
        const data = await getVacancies();
        setVacancies(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    void loadVacancies();
  }, []);

  const filteredVacancies = vacancies.filter((vacancy) => {
    const keyword = search.toLowerCase();
    const matchesSearch =
      vacancy.title?.toLowerCase().includes(keyword) ||
      vacancy.company?.toLowerCase().includes(keyword) ||
      vacancy.location?.toLowerCase().includes(keyword) ||
      vacancy.city?.toLowerCase().includes(keyword);

    const matchesType =
      typeFilter === "All" || vacancy.job_type === typeFilter;

    const matchesLocation =
      locationFilter === "All" ||
      vacancy.city === locationFilter ||
      vacancy.location === locationFilter;

    return matchesSearch && matchesType && matchesLocation;
  });

  const uniqueLocations = [
    ...new Set(vacancies.map((v) => v.city || v.location).filter(Boolean)),
  ];

  return (
    <main className="min-h-screen bg-[#030712] text-white">
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center">
          <span className="inline-block px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm mb-6">
            💼 {t("vacanciesSection.badge")}
          </span>
          <h1 className="text-4xl md:text-6xl font-black bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
            {t("vacancies.title")}
          </h1>
          <p className="mt-4 text-white/50 text-lg max-w-2xl mx-auto">
            {t("vacanciesSection.description")}
          </p>
        </div>

        {/* Search & Filters */}
        <div className="mt-10 space-y-4">
          <input
            type="text"
            placeholder={t("vacancies.search")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 focus:border-indigo-500 focus:outline-none transition-colors"
          />

          <div className="flex flex-wrap gap-3">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-sm"
            >
              <option value="All">{t("dashboard.allTypes")}</option>
              <option value="Full Time">{t("dashboard.fullTime")}</option>
              <option value="Part Time">{t("dashboard.partTime")}</option>
              <option value="Internship">{t("dashboard.internship")}</option>
              <option value="Remote">{t("dashboard.remoteWork")}</option>
            </select>

            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-sm"
            >
              <option value="All">{t("dashboard.allLocations")}</option>
              {uniqueLocations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>

            {(typeFilter !== "All" || locationFilter !== "All" || search) && (
              <button
                onClick={() => {
                  setTypeFilter("All");
                  setLocationFilter("All");
                  setSearch("");
                }}
                className="px-4 py-3 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm hover:bg-red-500/20 transition-colors"
              >
                {t("vacancies.filters.clearAll")}
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="mt-16 text-center">
            <div className="animate-spin w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-white/50">{t("common.loading")}</p>
          </div>
        ) : filteredVacancies.length === 0 ? (
          <div className="mt-16 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-white/50 text-xl">{t("vacancies.noVacancies")}</p>
            <p className="text-white/30 mt-2">{t("vacancies.noVacanciesDesc")}</p>
          </div>
        ) : (
          <>
            <p className="text-white/40 text-sm mt-6">
              {t("common.showing")} {filteredVacancies.length} {t("common.of")}{" "}
              {vacancies.length}
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {filteredVacancies.map((vacancy) => (
                <div
                  key={vacancy.id}
                  className="rounded-3xl bg-white/5 border border-white/10 p-6 hover:border-indigo-500/50 hover:bg-white/[0.07] transition-all group"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1 min-w-0">
                      <h2 className="text-xl font-bold truncate group-hover:text-indigo-300 transition-colors">
                        {vacancy.title}
                      </h2>
                      <p className="text-cyan-400 text-sm mt-1">
                        {vacancy.company || vacancy.company_name}
                      </p>
                    </div>
                    <span className="ml-3 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs whitespace-nowrap">
                      {vacancy.job_type}
                    </span>
                  </div>

                  <div className="mt-4 space-y-1.5 text-sm text-white/50">
                    <p>📍 {vacancy.city || vacancy.location || t("common.notSpecified")}</p>
                    {vacancy.phone && <p>📞 {vacancy.phone}</p>}
                  </div>

                  {vacancy.description && (
                    <p className="mt-4 text-white/60 text-sm line-clamp-2">
                      {vacancy.description}
                    </p>
                  )}

                  <div className="mt-5 flex items-center justify-between">
                    <div>
                      <p className="text-white/40 text-xs">{t("student.jobDetail.salary")}</p>
                      <p className="text-indigo-400 font-bold">
                        {vacancy.salary
                          ? `${Number(vacancy.salary).toLocaleString()} ₸`
                          : t("common.negotiable")}
                      </p>
                    </div>
                    <button
                      onClick={() => handleApply(vacancy)}
                      className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-bold transition-all"
                    >
                      {t("dashboard.applyNow")}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      <Footer />
    </main>
  );
}
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "@/hooks/useTranslations";
import { getMe, getSavedJobs } from "@/lib/api";
import { getVacancies } from "@/lib/vacancies";
import { getStudentApplications } from "@/lib/applications";
import { getAccessToken } from "@/lib/session"; // Сессиядан токенді алу үшін импорт
import {
  getProfile,
  calculateAIScore,
  calculateProfileCompletion,
  analyzeResume,
  calculateJobMatch,
} from "@/lib/profile";

// Компоненттердің дұрыс абсолюттік жолдары
import Sidebar from "@/app/components/dashboard/Sidebar";
import StatCard from "@/app/components/dashboard/StatCard";
import JobCard from "@/app/components/dashboard/JobCard";
import AIWidget from "@/app/components/dashboard/AIWidget";

export default function StudentDashboard() {
  const router = useRouter();
  const { t } = useTranslations();

  const [search, setSearch] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [salaryFilter, setSalaryFilter] = useState("0");
  const [sortBy, setSortBy] = useState("match");
  const [interviewsCount, setInterviewsCount] = useState(0);
  const [applicationsCount, setApplicationsCount] = useState(0);
  const [savedJobsCount, setSavedJobsCount] = useState(0);
  const [userName, setUserName] = useState("");
  const [role, setRole] = useState("");
  const [vacancies, setVacancies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<any>(null);
  const [aiScore, setAiScore] = useState(0);
  const [completion, setCompletion] = useState(0);
  const [analysis, setAnalysis] = useState<any>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const token = getAccessToken();
        
        // Егер браузерде токен болмаса, бірден логинге бағыттаймыз
        if (!token) {
          router.push("/login?redirect=/dashboard");
          return;
        }

        // getMe функциясына міндетті түрде қолжетімді токенді береміз
        const me = await getMe(token);
        setUserName(me.name || t("common.student"));
        setRole(me.role || "");

        // Профиль мәліметтерін жүктеп, AI көрсеткіштерін есептейміз
        try {
          const userProfile = await getProfile(token);
          if (userProfile) {
            setProfile(userProfile);
            setCompletion(calculateProfileCompletion(userProfile));
            setAiScore(calculateAIScore(userProfile));
            
            if (userProfile.resume) {
              const aiAnalysis = analyzeResume(userProfile.resume);
              setAnalysis(aiAnalysis);
            }
          }
        } catch (profileError) {
          console.error("Profile Data Error:", profileError);
        }

        const applications = await getStudentApplications();
        setApplicationsCount(applications.length);
        setInterviewsCount(
          applications.filter((app: any) => app.status === "accepted").length
        );

        const savedJobs = await getSavedJobs();
        setSavedJobsCount(savedJobs.length);

        const vacancyData = await getVacancies();
        setVacancies(vacancyData);
      } catch (error) {
        console.error("Dashboard Error:", error);
        // Сессия ескірген немесе қате болған жағдайда логинге қайтару
        router.push("/login?redirect=/dashboard");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [router, t]);

  return (
    <main className="min-h-screen bg-[#030712] text-white flex">
      <Sidebar />

      <div className="flex-1 p-6 md:p-10 overflow-auto">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-5xl font-black">
              {t("dashboard.welcome")}, {userName} 👋
            </h1>
            <p className="mt-2 text-white/50 capitalize">{role}</p>
          </div>

          <div className="rounded-2xl bg-green-500/10 border border-green-500/20 px-5 py-3">
            <span className="text-green-400 font-bold">
              {t("dashboard.profileCompletion")} {completion}%
            </span>
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-8 md:mt-10">
          <StatCard title={t("dashboard.aiScore")} value={`${aiScore}%`} />
          <StatCard
            title={t("dashboard.applications")}
            value={String(applicationsCount ?? 0)}
            color="text-green-400"
          />
          <StatCard
            title={t("dashboard.savedJobs")}
            value={(savedJobsCount || 0).toString()}
            color="text-purple-400"
          />
          <StatCard
            title={t("dashboard.interviews")}
            value={String(interviewsCount ?? 0)}
            color="text-orange-400"
          />
        </div>

        {/* AI ANALYSIS */}
        {analysis && (
          <div className="mt-8 rounded-3xl border border-cyan-500/20 bg-cyan-500/5 p-6">
            <h3 className="text-2xl font-bold mb-5">
              {t("dashboard.aiResumeAnalysis")}
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-green-400 font-bold mb-3">
                  {t("dashboard.strengths")}
                </h4>
                {analysis.strengths.length === 0 ? (
                  <p className="text-white/50">{t("dashboard.noStrengths")}</p>
                ) : (
                  analysis.strengths.map((item: string) => (
                    <p key={item} className="mb-2">
                      ✓ {item}
                    </p>
                  ))
                )}
              </div>

              <div>
                <h4 className="text-red-400 font-bold mb-3">
                  {t("dashboard.missingSkills")}
                </h4>
                {(analysis?.missing ?? []).length === 0 ? (
                  <p className="text-white/50">
                    {t("dashboard.noMissingSkills")}
                  </p>
                ) : (
                  (analysis?.missing ?? []).map((item: string) => (
                    <p key={item} className="mb-2">
                      ✗ {item}
                    </p>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* JOBS */}
        <div className="grid lg:grid-cols-3 gap-8 mt-10">
          <div className="lg:col-span-2">
            {/* SEARCH & FILTERS */}
            <div className="mt-6 mb-6">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("dashboard.searchJobs")}
                className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 focus:border-indigo-500 focus:outline-none transition-colors text-white"
              />

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                <select
                  value={salaryFilter}
                  onChange={(e) => setSalaryFilter(e.target.value)}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white bg-[#030712]"
                >
                  <option value="0">{t("dashboard.anySalary")}</option>
                  <option value="100000">100 000 ₸+</option>
                  <option value="300000">300 000 ₸+</option>
                  <option value="500000">500 000 ₸+</option>
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white bg-[#030712]"
                >
                  <option value="match">{t("dashboard.highestMatch")}</option>
                  <option value="salary">{t("dashboard.highestSalary")}</option>
                </select>

                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white bg-[#030712]"
                >
                  <option value="All">{t("dashboard.allLocations")}</option>
                  <option value="Astana">{t("dashboard.Astana")}</option>
                  <option value="Almaty">{t("dashboard.Almaty")}</option>
                  <option value="Shymkent">{t("dashboard.Shymkent")}</option>
                  <option value="Kokshetau">{t("dashboard.Kokshetau")}</option>
                  <option value="Remote">{t("dashboard.remoteWork")}</option>
                </select>

                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white bg-[#030712]"
                >
                  <option value="All">{t("dashboard.allTypes")}</option>
                  <option value="Internship">{t("dashboard.internship")}</option>
                  <option value="Part Time">{t("dashboard.partTime")}</option>
                  <option value="Full Time">{t("dashboard.fullTime")}</option>
                  <option value="Remote">{t("dashboard.remoteWork")}</option>
                </select>
              </div>
            </div>

            <h2 className="text-3xl font-black mb-6">
              {t("dashboard.recommendedJobs")}
            </h2>

            {loading ? (
              <div className="text-white/50">{t("dashboard.loadingVacancies")}</div>
            ) : vacancies.length === 0 ? (
              <div className="text-white/50">{t("dashboard.noJobsFound")}</div>
            ) : (
              <div className="space-y-5">
                {vacancies
                  .filter((job: any) => {
                    const keyword = search.toLowerCase();
                    const matchesSearch =
                      job.title?.toLowerCase().includes(keyword) ||
                      job.company?.toLowerCase().includes(keyword) ||
                      job.location?.toLowerCase().includes(keyword);
                    const matchesLocation =
                      selectedLocation === "All" ||
                      job.location === selectedLocation;
                    const matchesType =
                      selectedType === "All" || job.type === selectedType;
                    const matchesSalary =
                      Number(job.salary || 0) >= Number(salaryFilter);
                    return (
                      matchesSearch &&
                      matchesLocation &&
                      matchesType &&
                      matchesSalary
                    );
                  })
                  .sort((a: any, b: any) => {
                    if (sortBy === "salary") {
                      return Number(b.salary || 0) - Number(a.salary || 0);
                    }
                    return 0;
                  })
                  .map((job: any) => {
                    const match = profile
                      ? calculateJobMatch(
                          profile.skills || "",
                          job.skills || ""
                        )
                      : 50;

                    return (
                      <JobCard
                        key={job.id}
                        id={job.id}
                        title={job.title}
                        company={job.company}
                        match={`${match}%`}
                      />
                    );
                  })}
              </div>
            )}
          </div>

          <AIWidget />
        </div>
      </div>
    </main>
  );
}
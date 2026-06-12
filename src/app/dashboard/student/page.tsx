"use client";

import { useEffect, useState } from "react";

import { auth } from "@/firebase/config";
import { getUserData } from "@/lib/user";
import { getVacancies } from "@/lib/vacancies";
import { getApplicationsByStudent } from "@/lib/applications";
import { getSavedJobs } from "@/lib/savedJobs";


import {
  getProfile,
  calculateAIScore,
  calculateProfileCompletion,
  analyzeResume,
  calculateJobMatch,
} from "@/lib/profile";

import Sidebar from "@/components/dashboard/Sidebar";
import StatCard from "@/components/dashboard/StatCard";
import JobCard from "@/components/dashboard/JobCard";
import AIWidget from "@/components/dashboard/AIWidget";

export default function StudentDashboard() {
const [search, setSearch] =
  useState("");

  const [selectedLocation, setSelectedLocation] =
  useState("All");

const [selectedType, setSelectedType] =
  useState("All");

  const [salaryFilter, setSalaryFilter] =
  useState("0");

const [sortBy, setSortBy] =
  useState("match");

const [interviewsCount, setInterviewsCount] =
  useState(0);

const [applicationsCount, setApplicationsCount] =
  useState(0);

  const [savedJobsCount, setSavedJobsCount] =
  useState(0);

  const [userName, setUserName] =
    useState("Student");

  const [role, setRole] =
    useState("");

  const [vacancies, setVacancies] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [profile, setProfile] =
    useState<any>(null);

  const [aiScore, setAiScore] =
    useState(0);

  const [completion, setCompletion] =
    useState(0);

  const [analysis, setAnalysis] =
    useState<any>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const currentUser =
          auth.currentUser;

        if (currentUser) {
          const userData =
            await getUserData(
              currentUser.uid
            );

          if (userData) {
            setUserName(
              userData.name ||
                "Student"
            );

            setRole(
              userData.role || ""
            );
          }

          const profileData =
            await getProfile(
              currentUser.uid
            );

          if (profileData) {
            setProfile(
              profileData
            );

            setCompletion(
              calculateProfileCompletion(
                profileData
              )
            );

            setAiScore(
              calculateAIScore(
                profileData,
                profileData.resume || ""
              )
            );

            setAnalysis(
              analyzeResume(
                profileData
              )
            );
          }
          const applications =
  await getApplicationsByStudent(
    currentUser.uid
  );

setApplicationsCount(
  applications.length
);

setInterviewsCount(
  applications.filter(
    (app: any) =>
      app.status === "accepted"
  ).length
);

const savedJobs =
  await getSavedJobs(
    currentUser.uid
  );

setSavedJobsCount(
  savedJobs.length
);
        }

        const vacancyData =
          await getVacancies();

        setVacancies(
          vacancyData
        );
      } catch (error) {
        console.error(
          "Dashboard Error:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <main className="min-h-screen bg-[#030712] text-white flex">

      <Sidebar />

      <div className="flex-1 p-10">

        {/* HEADER */}
        <div className="flex justify-between items-center">

          <div>

            <h1 className="text-5xl font-black">
              Welcome, {userName} 👋
            </h1>

            <p className="mt-2 text-white/50 capitalize">
              {role}
            </p>

          </div>

          <div className="rounded-2xl bg-green-500/10 border border-green-500/20 px-5 py-3">

            <span className="text-green-400 font-bold">
              Profile Completion {completion}%
            </span>

          </div>

        </div>

        {/* STATS */}
        <div className="grid lg:grid-cols-4 gap-6 mt-10">

          <StatCard
            title="AI Score"
            value={`${aiScore}%`}
          />

          <StatCard
            title="Applications"
            value={applicationsCount.toString()}
            color="text-green-400"
/>

          <StatCard
  title="Saved Jobs"
  value={savedJobsCount.toString()}
  color="text-purple-400"
/>

          <StatCard
            title="Interviews"
            value={interviewsCount.toString()}
            color="text-orange-400"
/>

        </div>

        {/* AI ANALYSIS */}
        {analysis && (

          <div className="mt-8 rounded-3xl border border-cyan-500/20 bg-cyan-500/5 p-6">

            <h3 className="text-2xl font-bold mb-5">
              AI Resume Analysis
            </h3>

            <div className="grid md:grid-cols-2 gap-6">

              <div>

                <h4 className="text-green-400 font-bold mb-3">
                  Strengths
                </h4>

                {analysis.strengths.length === 0 ? (
                  <p className="text-white/50">
                    No strengths detected
                  </p>
                ) : (
                  analysis.strengths.map(
                    (item: string) => (
                      <p
                        key={item}
                        className="mb-2"
                      >
                        ✓ {item}
                      </p>
                    )
                  )
                )}

              </div>

              <div>

                <h4 className="text-red-400 font-bold mb-3">
                  Missing Skills
                </h4>

                {analysis.missing.length === 0 ? (
                  <p className="text-white/50">
                    No missing skills
                  </p>
                ) : (
                  analysis.missing.map(
                    (item: string) => (
                      <p
                        key={item}
                        className="mb-2"
                      >
                        ✗ {item}
                      </p>
                    )
                  )
                )}

              </div>

            </div>

          </div>

        )}


        {/* JOBS */}
        <div className="grid lg:grid-cols-3 gap-8 mt-10">

          <div className="lg:col-span-2">
            
          <div className="mt-6 mb-6">
  <input
    value={search}
    onChange={(e) =>
      setSearch(e.target.value)
    }
    placeholder="Search jobs by title, company or location..."
    className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
  />

<div className="grid md:grid-cols-4 gap-4 mt-4">

  <select
  value={salaryFilter}
  onChange={(e) =>
    setSalaryFilter(
      e.target.value
    )
  }
  className="p-4 rounded-2xl bg-white/5 border border-white/10"
>
  <option value="0">
    Any Salary
  </option>

  <option value="100000">
    100 000 ₸+
  </option>

  <option value="300000">
    300 000 ₸+
  </option>

  <option value="500000">
    500 000 ₸+
  </option>
</select>

<select
  value={sortBy}
  onChange={(e) =>
    setSortBy(
      e.target.value
    )
  }
  className="p-4 rounded-2xl bg-white/5 border border-white/10"
>
  <option value="match">
    Highest Match
  </option>

  <option value="salary">
    Highest Salary
  </option>
</select>

  <select
    value={selectedLocation}
    onChange={(e) =>
      setSelectedLocation(
        e.target.value
      )
    }
    className="p-4 rounded-2xl bg-white/5 border border-white/10"
  >
    <option value="All">All Locations</option>
    <option value="Astana">Astana</option>
    <option value="Almaty">Almaty</option>
    <option value="Shymkent">Shymkent</option>
    <option value="Kokshetau">Kokshetau</option>
    <option value="Remote">Remote</option>
  </select>

  <select
    value={selectedType}
    onChange={(e) =>
      setSelectedType(
        e.target.value
      )
    }
    className="p-4 rounded-2xl bg-white/5 border border-white/10"
  >
    <option value="All">All Types</option>
    <option value="Internship">Internship</option>
    <option value="Part Time">Part Time</option>
    <option value="Full Time">Full Time</option>
    <option value="Remote">Remote</option>
  </select>

</div>

</div>
            <h2 className="text-3xl font-black mb-6">
              Recommended Jobs
            </h2>

            {loading ? (

              <div className="text-white/50">
                Loading vacancies...
              </div>

            ) : vacancies.length === 0 ? (

              <div className="text-white/50">
                No vacancies found
              </div>

            ) : (

              <div className="space-y-5">

  {vacancies
  .filter((job: any) => {

    const keyword =
      search.toLowerCase();

    const matchesSearch =
      job.title
        ?.toLowerCase()
        .includes(keyword) ||
      job.company
        ?.toLowerCase()
        .includes(keyword) ||
      job.location
        ?.toLowerCase()
        .includes(keyword);

    const matchesLocation =
      selectedLocation === "All" ||
      job.location ===
        selectedLocation;

    const matchesType =
      selectedType === "All" ||
      job.type === selectedType;

    const matchesSalary =
      Number(job.salary || 0) >=
      Number(salaryFilter);

    return (
      matchesSearch &&
      matchesLocation &&
      matchesType &&
      matchesSalary
    );
  })

  .sort((a: any, b: any) => {

    if (sortBy === "salary") {
      return (
        Number(b.salary || 0) -
        Number(a.salary || 0)
      );
    }

    return 0;
  })

  .map((job: any) => {
      const match =
        profile
          ? 
          calculateJobMatch(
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
"use client";

import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "@/firebase/firestore";

export default function AdminDashboard() {
  const [users, setUsers] =
    useState(0);

  const [students, setStudents] =
    useState(0);

  const [employers, setEmployers] =
    useState(0);

  const [vacancies, setVacancies] =
    useState(0);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const loadStats =
      async () => {
        try {
          const usersSnap =
            await getDocs(
              collection(
                db,
                "users"
              )
            );

          const vacanciesSnap =
            await getDocs(
              collection(
                db,
                "vacancies"
              )
            );

          setUsers(
            usersSnap.size
          );

          setVacancies(
            vacanciesSnap.size
          );

          let studentCount = 0;
          let employerCount = 0;

          usersSnap.forEach(
            (userDoc) => {
              const data =
                userDoc.data();

              if (
                data.role ===
                "student"
              ) {
                studentCount++;
              }

              if (
                data.role ===
                "employer"
              ) {
                employerCount++;
              }
            }
          );

          setStudents(
            studentCount
          );

          setEmployers(
            employerCount
          );
        } catch (error) {
          console.error(
            "Admin Dashboard Error:",
            error
          );
        } finally {
          setLoading(false);
        }
      };

    loadStats();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#030712] text-white flex items-center justify-center">
        <h1 className="text-3xl font-bold">
          Loading...
        </h1>
      </main>
    );
  }

  return (
    <div className="text-white p-10">

      <h1 className="text-5xl font-black">
        Admin Dashboard
      </h1>

      <p className="text-white/50 mt-3">
        System Overview
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

        <div className="rounded-3xl border border-cyan-500/20 bg-cyan-500/10 p-6">

          <h3 className="text-white/50">
            Total Users
          </h3>

          <p className="text-5xl font-black text-cyan-400 mt-4">
            {users}
          </p>

        </div>

        <div className="rounded-3xl border border-green-500/20 bg-green-500/10 p-6">

          <h3 className="text-white/50">
            Students
          </h3>

          <p className="text-5xl font-black text-green-400 mt-4">
            {students}
          </p>

        </div>

        <div className="rounded-3xl border border-purple-500/20 bg-purple-500/10 p-6">

          <h3 className="text-white/50">
            Employers
          </h3>

          <p className="text-5xl font-black text-purple-400 mt-4">
            {employers}
          </p>

        </div>

        <div className="rounded-3xl border border-orange-500/20 bg-orange-500/10 p-6">

          <h3 className="text-white/50">
            Vacancies
          </h3>

          <p className="text-5xl font-black text-orange-400 mt-4">
            {vacancies}
          </p>

        </div>

      </div>

      <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8">

        <h2 className="text-2xl font-bold">
          Platform Status
        </h2>

        <div className="mt-6 space-y-3 text-white/70">

          <p>
            ✅ Authentication System
          </p>

          <p>
            ✅ Student Dashboard
          </p>

          <p>
            ✅ Employer Dashboard
          </p>

          <p>
            ✅ Resume Builder
          </p>

          <p>
            ✅ AI Career Coach
          </p>

          <p>
            ✅ Subscription System
          </p>

          <p>
            ✅ Vacancy Management
          </p>

          <p>
            ✅ Employer Vacancy Limits
          </p>

        </div>

      </div>

    </div>
  );
}
"use client";

import { useEffect, useState } from "react";

import { auth } from "@/firebase/config";

import {
  getEmployerVacancies,
  getEmployerApplications,
} from "@/lib/employer";

export default function EmployerDashboard() {

  const [vacancies, setVacancies] =
    useState<any[]>([]);

  const [applications, setApplications] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const loadData = async () => {

      try {

        const user =
          auth.currentUser;

        if (!user) return;

        const vacanciesData =
          await getEmployerVacancies(
            user.uid
          );

        const applicationsData =
          await getEmployerApplications(
            user.uid
          );

        setVacancies(
          vacanciesData
        );

        setApplications(
          applicationsData
        );

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }

    };

    loadData();

  }, []);

  if (loading) {
    return (
      <div className="p-8 text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex-1 p-8 text-white">

      <h1 className="text-5xl font-black">
        Employer Dashboard
      </h1>

      <p className="text-white/50 mt-2">
        Manage your company, vacancies and applications
      </p>

      <div className="grid lg:grid-cols-4 gap-6 mt-10">

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

          <p className="text-white/50">
            Total Vacancies
          </p>

          <h2 className="text-5xl font-black mt-2">
            {vacancies.length}
          </h2>

        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

          <p className="text-white/50">
            Applications
          </p>

          <h2 className="text-5xl font-black mt-2">
            {applications.length}
          </h2>

        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

          <p className="text-white/50">
            Company Profile
          </p>

          <h2 className="text-2xl font-bold mt-2 text-green-400">
            Active
          </h2>

        </div>

        <div className="rounded-3xl border border-cyan-500/20 bg-cyan-500/10 p-6">

          <p className="text-white/50">
            Subscription
          </p>

          <h2 className="text-2xl font-bold mt-2 text-cyan-400">
            Free
          </h2>

        </div>

      </div>

      <div className="mt-10">

        <h2 className="text-3xl font-black">
          Recent Vacancies
        </h2>

        <div className="grid gap-4 mt-6">

          {vacancies.slice(0, 5).map((vacancy) => (

            <div
              key={vacancy.id}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >

              <h3 className="text-xl font-bold">
                {vacancy.title}
              </h3>

              <p className="text-cyan-400 mt-2">
                {vacancy.company}
              </p>

              <p className="text-white/50 mt-2">
                {vacancy.location}
              </p>

            </div>

          ))}

          {vacancies.length === 0 && (

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

              <p className="text-white/40">
                No vacancies yet
              </p>

            </div>

          )}

        </div>

      </div>

      <div className="mt-10">

        <h2 className="text-3xl font-black">
          Recent Applications
        </h2>

        <div className="grid gap-4 mt-6">

          {applications.slice(0, 5).map((app) => (

            <div
              key={app.id}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >

              <h3 className="text-xl font-bold">
                {app.studentEmail}
              </h3>

              <p className="text-cyan-400 mt-2">
                {app.vacancyTitle}
              </p>

              <p className="text-yellow-400 mt-2">
                {app.status}
              </p>

            </div>

          ))}

          {applications.length === 0 && (

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

              <p className="text-white/40">
                No applications yet
              </p>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}
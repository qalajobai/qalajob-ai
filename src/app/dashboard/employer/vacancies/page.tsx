"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { auth } from "@/firebase/config";



import {
  getEmployerVacancies,
  deleteEmployerVacancy,
} from "@/lib/employer";

export default function MyVacanciesPage() {

  const [vacancies, setVacancies] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    loadVacancies();

  }, []);

  const loadVacancies = async () => {

    try {

      const user =
        auth.currentUser;

      if (!user) return;

      const data =
        await getEmployerVacancies(
          user.uid
        );

      setVacancies(data);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  };

  const handleDelete = async (
    vacancyId: string
  ) => {

    const confirmed =
      confirm(
        "Delete this vacancy?"
      );

    if (!confirmed) return;

    try {

      const user =
        auth.currentUser;

      if (!user) return;

      await deleteEmployerVacancy(
        user.uid,
        vacancyId
      );

      setVacancies((prev) =>
        prev.filter(
          (item) =>
            item.id !== vacancyId
        )
      );

      alert(
        "Vacancy deleted"
      );

    } catch (error) {

      console.error(error);

      alert(
        "Delete error"
      );

    }

  };

  if (loading) {
    return (
      <div className="p-8 text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="p-8 text-white">

      <h1 className="text-4xl font-black">
        My Vacancies
      </h1>

      <p className="text-white/50 mt-2">
        Manage your job vacancies
      </p>

      <div className="grid gap-6 mt-10">

        {vacancies.map((vacancy) => (

          <div
            key={vacancy.id}
            className="rounded-3xl border border-white/10 bg-white/5 p-6"
          >

            <h2 className="text-2xl font-bold">
              {vacancy.title}
            </h2>

            <p className="text-cyan-400 mt-2">
              {vacancy.company}
            </p>

            <p className="text-white/60 mt-2">
              {vacancy.salary} ₸
            </p>

            <p className="text-white/60">
              {vacancy.location}
            </p>

            <p className="text-cyan-400 mt-2">
              {vacancy.type}
            </p>

            <div className="flex gap-4 mt-6">

              <Link
  href={`/dashboard/employer/vacancies/edit/${vacancy.id}`}
  className="px-5 py-3 rounded-2xl bg-cyan-500 text-black font-bold"
>
  Edit
</Link>

              <button
                onClick={() =>
                  handleDelete(
                    vacancy.id
                  )
                }
                className="px-5 py-3 rounded-2xl bg-red-500 text-white font-bold"
              >
                Delete
              </button>

            </div>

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
  );
}
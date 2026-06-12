"use client";

import { useEffect, useState } from "react";
import { getVacancies, Vacancy } from "@/lib/vacancies";
import { auth } from "@/firebase/config";
import { useRouter } from "next/navigation";
import { applyToVacancy } from "@/lib/applications";

export default function VacanciesPage() {
  const router = useRouter();
  const [vacancies, setVacancies] =
    useState<Vacancy[]>([]);




const handleApply = async (
  vacancy: Vacancy
) => {
  try {
    const user =
      auth.currentUser;

    if (!user) {
      router.push("/login");
      return;
    }

    if (
      vacancy.employerId &&
      user.uid ===
        vacancy.employerId
    ) {
      alert(
        "You cannot apply to your own vacancy"
      );
      return;
    }

    await applyToVacancy({
      studentId: user.uid,

      studentEmail:
        user.email || "",

      vacancyTitle:
        vacancy.title,

      company:
        vacancy.company,

      vacancyId:
        vacancy.id!,
    });

    alert(
      "Application submitted!"
    );
  } catch (error) {
    console.error(error);

    alert(
      "Failed to apply"
    );
  }
};

const [currentUserId, setCurrentUserId] =
    useState<string | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    loadVacancies();
  }, []);

  useEffect(() => {
  const unsubscribe =
    auth.onAuthStateChanged(
      (user) => {
        setCurrentUserId(
          user?.uid || null
        );
      }
    );

  return () => unsubscribe();
}, []);

  const loadVacancies = async () => {
    try {
      const data =
        await getVacancies();

      setVacancies(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredVacancies =
    vacancies.filter((vacancy) => {
      return (
        vacancy.title
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        vacancy.company
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        vacancy.location
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          )
      );
    });

  return (
    <main className="min-h-screen bg-[#030712] text-white">
      <section className="max-w-7xl mx-auto px-6 py-16">

<button
  onClick={() => router.back()}
  className="mb-8 flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
>
  ← Back
</button>

        <div className="text-center">

          <h1 className="text-5xl md:text-6xl font-black">
            Vacancies
          </h1>

          <p className="mt-4 text-white/60">
            Find internships,
            junior jobs and
            remote opportunities
          </p>

        </div>

        <div className="mt-10">

          <input
            type="text"
            placeholder="Search vacancies..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 outline-none"
          />

        </div>

        {loading ? (

          <div className="mt-10 text-center">
            Loading vacancies...
          </div>

        ) : filteredVacancies.length === 0 ? (

          <div className="mt-10 text-center text-white/50">
            No vacancies found
          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">

            {filteredVacancies.map(
              (vacancy) => (

                <div
                  key={vacancy.id}
                  className="rounded-3xl bg-white/5 border border-white/10 p-6 hover:border-cyan-500 hover:scale-[1.02] transition"
                >

                  <div className="flex justify-between">

                    <div>

                      <h2 className="text-2xl font-bold">
                        {vacancy.title}
                      </h2>

                      <p className="text-cyan-400 mt-1">
                        {vacancy.company}
                      </p>

                    </div>

                    <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-sm">
                      {vacancy.type}
                    </span>

                  </div>

                  <div className="mt-4 space-y-2">

                    <p className="text-white/60">
                      📍 {vacancy.location}
                    </p>

                    <p className="text-white/60">
                      📞 {vacancy.phone}
                    </p>

                  </div>

                  {vacancy.description && (
                    <p className="mt-4 text-white/70 line-clamp-3">
                      {vacancy.description}
                    </p>
                  )}

                  {vacancy.skills && (
                    <div className="mt-4">

                      <span className="px-3 py-1 rounded-full bg-white/10 text-sm">
                        {vacancy.skills}
                      </span>

                    </div>
                  )}

                  <div className="mt-6 flex items-center justify-between">

                    <div>

                      <p className="text-white/50 text-sm">
                        Salary
                      </p>



                      <p className="text-cyan-400 font-bold text-lg">
  {vacancy.salary
    ? vacancy.salary.toLocaleString()
    : "Negotiable"} ₸
</p>

                    </div>

                   {currentUserId !==
  vacancy.employerId && (
    <button
    onClick={() =>
      handleApply(
        vacancy
      )
    }
    className="px-5 py-3 rounded-2xl bg-cyan-500 text-black font-bold hover:bg-cyan-400 transition"
  >
    Apply
  </button>
)}

                  </div>

                </div>
              )
            )}

          </div>

        )}

      </section>

    </main>
  );
}
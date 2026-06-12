"use client";

import { useEffect, useState } from "react";

import {
  useParams,
  useRouter,
} from "next/navigation";

import {
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";

import { db } from "@/firebase/firestore";

export default function EditVacancyPage() {
  const params = useParams();

  const router = useRouter();

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [title, setTitle] =
    useState("");

  const [company, setCompany] =
    useState("");

  const [location, setLocation] =
    useState("");

  const [salary, setSalary] =
    useState("");

  const [type, setType] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [requirements, setRequirements] =
    useState("");

  const [benefits, setBenefits] =
    useState("");

  const [description, setDescription] =
    useState("");

  useEffect(() => {
    const loadVacancy =
      async () => {
        try {
          const vacancyRef =
            doc(
              db,
              "vacancies",
              params.id as string
            );

          const vacancySnap =
            await getDoc(
              vacancyRef
            );

          if (
            vacancySnap.exists()
          ) {
            const data =
              vacancySnap.data();

            setTitle(
              data.title || ""
            );

            setCompany(
              data.company || ""
            );

            setLocation(
              data.location || ""
            );

            setSalary(
              String(
                data.salary || ""
              )
            );

            setType(
              data.type || ""
            );

            setPhone(
              data.phone || ""
            );

            setRequirements(
              data.requirements || ""
            );

            setBenefits(
              data.benefits || ""
            );

            setDescription(
              data.description || ""
            );
          }
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };

    loadVacancy();
  }, [params]);

  const handleSave =
    async () => {
      if (
        !title ||
        !company ||
        !location
      ) {
        alert(
          "Fill all required fields"
        );

        return;
      }

      try {
        setSaving(true);

        await updateDoc(
          doc(
            db,
            "vacancies",
            params.id as string
          ),
          {
            title,
            company,
            location,
            salary:
              Number(
                salary
              ),
            type,
            phone,
            requirements,
            benefits,
            description,
          }
        );

        alert(
          "Vacancy updated successfully"
        );

        router.push(
          "/dashboard/employer/vacancies"
        );
      } catch (error) {
        console.error(error);

        alert(
          "Update error"
        );
      } finally {
        setSaving(false);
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
        Edit Vacancy
      </h1>

      <p className="text-white/50 mt-2">
        Update vacancy information
      </p>

      <div className="mt-10 space-y-5 max-w-5xl">

        <input
          type="text"
          placeholder="Job Title"
          value={title}
          onChange={(e) =>
            setTitle(
              e.target.value
            )
          }
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
        />

        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) =>
            setCompany(
              e.target.value
            )
          }
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) =>
            setLocation(
              e.target.value
            )
          }
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
        />

        <input
          type="number"
          placeholder="Salary"
          value={salary}
          onChange={(e) =>
            setSalary(
              e.target.value
            )
          }
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
        />

        <select
          value={type}
          onChange={(e) =>
            setType(
              e.target.value
            )
          }
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
        >
          <option value="">
            Select Type
          </option>

          <option value="Full Time">
            Full Time
          </option>

          <option value="Part Time">
            Part Time
          </option>

          <option value="Internship">
            Internship
          </option>

          <option value="Remote">
            Remote
          </option>
        </select>

        <input
          type="text"
          placeholder="WhatsApp Number"
          value={phone}
          onChange={(e) =>
            setPhone(
              e.target.value
            )
          }
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
        />

        <textarea
          rows={5}
          placeholder="Requirements"
          value={requirements}
          onChange={(e) =>
            setRequirements(
              e.target.value
            )
          }
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
        />

        <textarea
          rows={5}
          placeholder="Benefits"
          value={benefits}
          onChange={(e) =>
            setBenefits(
              e.target.value
            )
          }
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
        />

        <textarea
          rows={8}
          placeholder="Job Description"
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
        />

        <button
          onClick={handleSave}
          disabled={saving}
          className="
          px-8
          py-4
          rounded-2xl
          bg-cyan-500
          text-black
          font-bold
          hover:bg-cyan-400
          transition
          disabled:opacity-50
          "
        >
          {saving
            ? "Saving..."
            : "Save Changes"}
        </button>

      </div>

    </div>
  );
}
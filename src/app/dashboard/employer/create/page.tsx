"use client";

import { useState } from "react";

import {
  addDoc,
  collection,
  getDoc,
  getDocs,
  doc,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";

import { auth } from "@/firebase/config";
import { db } from "@/firebase/firestore";

export default function CreateVacancyPage() {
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

  const [loading, setLoading] =
    useState(false);

  const handleCreate = async () => {
    if (
      !title ||
      !company ||
      !location ||
      !salary ||
      !phone
    ) {
      alert(
        "Please fill all required fields"
      );
      return;
    }

    try {
      setLoading(true);

      const user =
        auth.currentUser;

      if (!user) {
        alert(
          "Please login first"
        );
        return;
      }

      const userSnap =
  await getDoc(
    doc(
      db,
      "users",
      user.uid
    )
  );

const subscription =
  userSnap.data()
    ?.subscription ||
  "free";

if (
  subscription ===
  "free"
) {

  const q =
    query(
      collection(
        db,
        "vacancies"
      ),
      where(
        "employerId",
        "==",
        user.uid
      )
    );

  const vacancySnap =
    await getDocs(q);

  const totalVacancies =
    vacancySnap.size;

  if (
    totalVacancies >= 3
  ) {

    alert(
      "Free plan allows only 3 vacancies. Upgrade to Business."
    );

    return;

  }

}

      await addDoc(
        collection(
          db,
          "vacancies"
        ),
        {
          employerId:
            user.uid,

          title,

          company,

          location,

          salary:
            Number(salary),

          type,

          phone,

          requirements,

          benefits,

          description,

          createdAt:
  serverTimestamp(),
        }
      );

      alert(
        "Vacancy created successfully"
      );

      setTitle("");
      setCompany("");
      setLocation("");
      setSalary("");
      setType("");
      setPhone("");
      setRequirements("");
      setBenefits("");
      setDescription("");

    } catch (error) {
      console.error(error);

      alert(
        "Error creating vacancy"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 text-white">

      <h1 className="text-4xl font-black">
        Create Vacancy
      </h1>

      <p className="text-white/50 mt-2">
        Publish a new job vacancy
      </p>

      <div className="mt-10 space-y-5 max-w-4xl">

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
          placeholder="Contact Number (WhatsApp)"
          value={phone}
          onChange={(e) =>
            setPhone(
              e.target.value
            )
          }
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
        />

        <textarea
          placeholder="Requirements"
          value={requirements}
          onChange={(e) =>
            setRequirements(
              e.target.value
            )
          }
          className="w-full h-40 p-4 rounded-2xl bg-white/5 border border-white/10"
        />

        <textarea
          placeholder="Benefits"
          value={benefits}
          onChange={(e) =>
            setBenefits(
              e.target.value
            )
          }
          className="w-full h-40 p-4 rounded-2xl bg-white/5 border border-white/10"
        />

        <textarea
          placeholder="Job Description"
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
          className="w-full h-48 p-4 rounded-2xl bg-white/5 border border-white/10"
        />

        <button
          onClick={handleCreate}
          disabled={loading}
          className="px-8 py-4 rounded-2xl bg-cyan-500 text-black font-bold disabled:opacity-50"
        >
          {loading
            ? "Publishing..."
            : "Publish Vacancy"}
        </button>

      </div>

    </div>
  );
}
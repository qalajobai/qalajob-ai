"use client";

import { useState, useEffect } from "react";

import {
  doc,
  getDoc,
  setDoc,
} from "firebase/firestore";

import { auth } from "@/firebase/config";
import { db } from "@/firebase/firestore";

export default function CompanyProfilePage() {
  const [companyName, setCompanyName] =
    useState("");

  const [industry, setIndustry] =
    useState("");

  const [location, setLocation] =
    useState("");

  const [website, setWebsite] =
    useState("");

  const [companySize, setCompanySize] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    const loadCompany =
      async () => {
        const user =
          auth.currentUser;

        if (!user) return;

        const companyRef =
          doc(
            db,
            "companies",
            user.uid
          );

        const companySnap =
          await getDoc(
            companyRef
          );

        if (
          companySnap.exists()
        ) {
          const data =
            companySnap.data();

          setCompanyName(
            data.companyName || ""
          );

          setIndustry(
            data.industry || ""
          );

          setLocation(
            data.location || ""
          );

          setWebsite(
            data.website || ""
          );

          setCompanySize(
            data.companySize || ""
          );

          setDescription(
            data.description || ""
          );
        }
      };

    loadCompany();
  }, []);

  const saveCompany =
    async () => {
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

        await setDoc(
          doc(
            db,
            "companies",
            user.uid
          ),
          {
            ownerId:
              user.uid,
            companyName,
            industry,
            location,
            website,
            companySize,
            description,
            updatedAt:
              new Date(),
          }
        );

        alert(
          "Company saved successfully"
        );
      } catch (error) {
        console.error(
          error
        );

        alert(
          "Error saving company"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <div className="p-8 text-white">

      <h1 className="text-4xl font-black">
        Company Profile
      </h1>

      <p className="text-white/50 mt-2">
        Manage your company
        information
      </p>

      <div className="mt-10 space-y-5 max-w-4xl">

        <input
          type="text"
          placeholder="Company Name"
          value={companyName}
          onChange={(e) =>
            setCompanyName(
              e.target.value
            )
          }
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
        />

        <input
          type="text"
          placeholder="Industry"
          value={industry}
          onChange={(e) =>
            setIndustry(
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
          type="text"
          placeholder="Website"
          value={website}
          onChange={(e) =>
            setWebsite(
              e.target.value
            )
          }
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
        />

        <input
          type="text"
          placeholder="Company Size"
          value={companySize}
          onChange={(e) =>
            setCompanySize(
              e.target.value
            )
          }
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10"
        />

        <textarea
          placeholder="Company Description"
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
          className="w-full h-40 p-4 rounded-2xl bg-white/5 border border-white/10"
        />

        <button
          onClick={saveCompany}
          disabled={loading}
          className="px-8 py-4 rounded-2xl bg-cyan-500 text-black font-bold disabled:opacity-50"
        >
          {loading
            ? "Saving..."
            : "Save Company"}
        </button>

      </div>

    </div>
  );
}
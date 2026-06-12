"use client";

import { useState, useEffect } from "react";

import {
  doc,
  getDoc,
  setDoc,
} from "firebase/firestore";

import { auth } from "@/firebase/config";
import { db } from "@/firebase/firestore";

export default function EmployerProfilePage() {

  const [fullName, setFullName] =
    useState("");

  const [position, setPosition] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [bio, setBio] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {

    const loadProfile =
      async () => {

        const user =
          auth.currentUser;

        if (!user) return;

        const profileRef =
          doc(
            db,
            "employerProfiles",
            user.uid
          );

        const profileSnap =
          await getDoc(
            profileRef
          );

        if (
          profileSnap.exists()
        ) {

          const data =
            profileSnap.data();

          setFullName(
            data.fullName || ""
          );

          setPosition(
            data.position || ""
          );

          setPhone(
            data.phone || ""
          );

          setBio(
            data.bio || ""
          );

        }

      };

    loadProfile();

  }, []);

  const saveProfile =
    async () => {

      try {

        setLoading(true);

        const user =
          auth.currentUser;

        if (!user) {

          alert(
            "User not found"
          );

          return;

        }

        await setDoc(
          doc(
            db,
            "employerProfiles",
            user.uid
          ),
          {
            uid: user.uid,
            fullName,
            position,
            phone,
            bio,
            updatedAt:
              new Date(),
          }
        );

        alert(
          "Profile saved successfully"
        );

      } catch (error) {

        console.error(
          error
        );

        alert(
          "Save failed"
        );

      } finally {

        setLoading(false);

      }

    };

  return (
    <div className="p-8 text-white">

      <h1 className="text-4xl font-black">
        Employer Profile
      </h1>

      <p className="text-white/50 mt-2">
        Manage your personal information
      </p>

      <div className="mt-10 space-y-5 max-w-3xl">

        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) =>
            setFullName(
              e.target.value
            )
          }
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 outline-none"
        />

        <input
          type="text"
          placeholder="Position"
          value={position}
          onChange={(e) =>
            setPosition(
              e.target.value
            )
          }
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 outline-none"
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) =>
            setPhone(
              e.target.value
            )
          }
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 outline-none"
        />

        <textarea
          placeholder="About yourself"
          value={bio}
          onChange={(e) =>
            setBio(
              e.target.value
            )
          }
          className="w-full h-40 p-4 rounded-2xl bg-white/5 border border-white/10 outline-none"
        />

        <button
          onClick={saveProfile}
          disabled={loading}
          className="px-8 py-4 rounded-2xl bg-cyan-500 text-black font-bold hover:opacity-90 transition"
        >
          {loading
            ? "Saving..."
            : "Save Profile"}
        </button>

      </div>

    </div>
  );
}
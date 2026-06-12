"use client";

import { useState, useEffect } from "react";

import Sidebar from "@/components/dashboard/Sidebar";

import { auth } from "@/firebase/config";
import { db } from "@/firebase/firestore";

import {
  signOut,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
  deleteUser,
} from "firebase/auth";

import {
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";

export default function StudentSettingsPage() {
  const [language, setLanguage] =
    useState("kz");

  const [notifications, setNotifications] =
    useState({
      vacancies: true,
      interviews: true,
      applications: true,
      ai: true,
    });

    const [currentPassword, setCurrentPassword] =
  useState("");

const [newPassword, setNewPassword] =
  useState("");

const [confirmPassword, setConfirmPassword] =
  useState("");

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const user =
          auth.currentUser;

        if (!user) return;

        const snap =
          await getDoc(
            doc(
              db,
              "users",
              user.uid
            )
          );

        if (!snap.exists()) return;

        const data =
          snap.data();

        if (data.language)
          setLanguage(
            data.language
          );

      

        if (
          data.notifications
        ) {
          setNotifications(
            data.notifications
          );
        }
      } catch (error) {
        console.error(
          error
        );
      }
    };

    loadSettings();
  }, []);

  const saveLanguage =
    async () => {
      const user =
        auth.currentUser;

      if (!user) return;

      await updateDoc(
        doc(
          db,
          "users",
          user.uid
        ),
        {
          language,
        }
      );

      alert(
        "Language Saved"
      );
    };

  const saveTheme =
    async () => {
      const user =
        auth.currentUser;

      if (!user) return;

    

      alert(
        "Theme Saved"
      );
    };

  const saveNotifications =
    async () => {
      const user =
        auth.currentUser;

      if (!user) return;

      await updateDoc(
        doc(
          db,
          "users",
          user.uid
        ),
        {
          notifications,
        }
      );

      alert(
        "Notifications Saved"
      );
    };

  const handleLogout =
    async () => {
      await signOut(auth);

      window.location.href =
        "/";
    };

    const handleChangePassword =
  async () => {

    try {

      const user =
        auth.currentUser;

      if (!user || !user.email)
        return;

      if (
        newPassword !==
        confirmPassword
      ) {

        alert(
          "Passwords do not match"
        );

        return;
      }

      if (
        newPassword.length < 6
      ) {

        alert(
          "Password must be at least 6 characters"
        );

        return;
      }

      const credential =
        EmailAuthProvider.credential(
          user.email,
          currentPassword
        );

      await reauthenticateWithCredential(
        user,
        credential
      );

      await updatePassword(
        user,
        newPassword
      );

      alert(
        "Password changed successfully"
      );

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

    } catch (error) {

      console.error(error);

      alert(
        "Failed to change password"
      );

    }

  };

const handleDeleteAccount =
  async () => {

    const confirmDelete =
      confirm(
        "Are you sure you want to permanently delete your account?"
      );

    if (!confirmDelete)
      return;

    try {

      const user =
        auth.currentUser;

      if (!user) return;

      // users document

      await deleteDoc(
        doc(
          db,
          "users",
          user.uid
        )
      );

      // applications

      const applicationsQuery =
        query(
          collection(
            db,
            "applications"
          ),
          where(
            "studentId",
            "==",
            user.uid
          )
        );

      const applicationsSnap =
        await getDocs(
          applicationsQuery
        );

      for (const application of applicationsSnap.docs) {

        await deleteDoc(
          doc(
            db,
            "applications",
            application.id
          )
        );

      }

      // saved jobs

      const savedJobsQuery =
        query(
          collection(
            db,
            "savedJobs"
          ),
          where(
            "studentId",
            "==",
            user.uid
          )
        );

      const savedJobsSnap =
        await getDocs(
          savedJobsQuery
        );

      for (const savedJob of savedJobsSnap.docs) {

        await deleteDoc(
          doc(
            db,
            "savedJobs",
            savedJob.id
          )
        );

      }

      // auth account

      await deleteUser(
        user
      );

      alert(
        "Account deleted successfully"
      );

      window.location.href =
        "/";

    } catch (error) {

      console.error(error);

      alert(
        "Failed to delete account"
      );

    }

  };
  return (
    <main className="min-h-screen bg-[#030712] text-white flex">
      <Sidebar />

      <div className="flex-1 p-10">
        <h1 className="text-5xl font-black">
          Settings
        </h1>

        <div className="mt-10 space-y-6">

          {/* LANGUAGE */}

          <div className="rounded-3xl border border-white/10 p-6">

            <h3 className="font-bold text-xl">
              🌍 Language
            </h3>

            <p className="text-white/50 mt-1">
              Choose your language
            </p>

            <select
              value={language}
              onChange={(e) =>
                setLanguage(
                  e.target.value
                )
              }
              className="mt-5 w-full p-4 rounded-2xl bg-white/5 border border-white/10"
            >
              <option value="kz">
                🇰🇿 Қазақша
              </option>

              <option value="ru">
                🇷🇺 Русский
              </option>

              <option value="en">
                🇺🇸 English
              </option>
            </select>

            <button
              onClick={
                saveLanguage
              }
              className="mt-4 px-6 py-3 rounded-2xl bg-cyan-500 text-black font-bold"
            >
              Save Language
            </button>

          </div>

          {/* NOTIFICATIONS */}

          <div className="rounded-3xl border border-white/10 p-6">

            <h3 className="font-bold text-xl">
              🔔 Notifications
            </h3>

            <div className="mt-5 space-y-4">

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={
                    notifications.vacancies
                  }
                  onChange={() =>
                    setNotifications({
                      ...notifications,
                      vacancies:
                        !notifications.vacancies,
                    })
                  }
                />
                New Vacancies
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={
                    notifications.interviews
                  }
                  onChange={() =>
                    setNotifications({
                      ...notifications,
                      interviews:
                        !notifications.interviews,
                    })
                  }
                />
                Interview Invitations
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={
                    notifications.applications
                  }
                  onChange={() =>
                    setNotifications({
                      ...notifications,
                      applications:
                        !notifications.applications,
                    })
                  }
                />
                Application Status Updates
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={
                    notifications.ai
                  }
                  onChange={() =>
                    setNotifications({
                      ...notifications,
                      ai:
                        !notifications.ai,
                    })
                  }
                />
                AI Recommendations
              </label>

            </div>

            <button
              onClick={
                saveNotifications
              }
              className="mt-5 px-6 py-3 rounded-2xl bg-cyan-500 text-black font-bold"
            >
              Save Notifications
            </button>

          </div>


          {/* SECURITY */}

          <div className="rounded-3xl border border-white/10 p-6">

            <h3 className="font-bold text-xl">
              🔐 Security
            </h3>

            <p className="text-white/50 mt-1">
              Password settings
            </p>

            <input
  type="password"
  value={currentPassword}
  onChange={(e) =>
    setCurrentPassword(
      e.target.value
    )
  }
  placeholder="Current Password"
  className="mt-5 w-full p-4 rounded-2xl bg-white/5 border border-white/10"
/>

            <input
  type="password"
  value={newPassword}
  onChange={(e) =>
    setNewPassword(
      e.target.value
    )
  }
  placeholder="New Password"
  className="mt-4 w-full p-4 rounded-2xl bg-white/5 border border-white/10"
/>

            <input
  type="password"
  value={confirmPassword}
  onChange={(e) =>
    setConfirmPassword(
      e.target.value
    )
  }
  placeholder="Confirm Password"
  className="mt-4 w-full p-4 rounded-2xl bg-white/5 border border-white/10"
/>

            <button
  onClick={
    handleChangePassword
  }
  className="mt-5 px-6 py-3 rounded-2xl bg-cyan-500 text-black font-bold"
>
  Change Password
</button>

          </div>

          {/* ACCOUNT */}

          <div className="rounded-3xl border border-red-500/20 bg-red-500/5 p-6">

            <h3 className="font-bold text-xl text-red-400">
              🚨 Account
            </h3>

            <div className="mt-5 flex gap-4">

              <button
                onClick={
                  handleLogout
                }
                className="px-6 py-3 rounded-2xl bg-white/10"
              >
                Logout
              </button>

              <button
  onClick={
    handleDeleteAccount
  }
  className="px-6 py-3 rounded-2xl bg-red-600 font-bold"
>
  Delete Account
</button>

            </div>

          </div>

        </div>
      </div>
    </main>
  );
}
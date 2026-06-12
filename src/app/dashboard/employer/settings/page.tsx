"use client";

import { useState, useEffect } from "react";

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

export default function EmployerSettingsPage() {
const [language, setLanguage] =
useState("kz");



const [currentPassword, setCurrentPassword] =
  useState("");

const [newPassword, setNewPassword] =
  useState("");

const [confirmPassword, setConfirmPassword] =
  useState("");

const [notifications, setNotifications] =
  useState({
    applications: true,
    vacancyUpdates: true,
    analytics: true,
    aiCandidates: true,
  });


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

if (data.notifications) {
  setNotifications({
    applications:
      data.notifications.applications ?? true,
    vacancyUpdates:
      data.notifications.vacancyUpdates ?? true,
    analytics:
      data.notifications.analytics ?? true,
    aiCandidates:
      data.notifications.aiCandidates ?? true,
  });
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

      if (!user || !user.email) {
        alert("User not found");
        return;
      }

      if (
        newPassword !==
        confirmPassword
      ) {
        alert(
          "Passwords do not match"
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
        "Password updated successfully"
      );

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

    } catch (error) {
      console.error(error);

      alert(
        "Failed to update password"
      );
    }
  };

const handleDeleteAccount =
  async () => {
    try {
      const user =
        auth.currentUser;

      if (!user || !user.email)
        return;

      const password =
        prompt(
          "Enter password to delete account"
        );

      if (!password) return;

      const confirmDelete =
        confirm(
          "This action cannot be undone. Delete account permanently?"
        );

      if (!confirmDelete)
        return;

      const credential =
        EmailAuthProvider.credential(
          user.email,
          password
        );

      await reauthenticateWithCredential(
        user,
        credential
      );

      // USERS DOCUMENT

      await deleteDoc(
        doc(
          db,
          "users",
          user.uid
        )
      );

      // EMPLOYER VACANCIES

      const vacanciesQuery =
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

const vacanciesSnap =
  await getDocs(
    vacanciesQuery
  );

for (const vacancy of vacanciesSnap.docs) {

  // Вакансияға келген өтініштерді өшіру

  const vacancyApplicationsQuery =
    query(
      collection(
        db,
        "applications"
      ),
      where(
        "vacancyId",
        "==",
        vacancy.id
      )
    );

  const vacancyApplicationsSnap =
    await getDocs(
      vacancyApplicationsQuery
    );

  for (const app of vacancyApplicationsSnap.docs) {

    await deleteDoc(
      doc(
        db,
        "applications",
        app.id
      )
    );

  }

  // Вакансияның өзін өшіру

  await deleteDoc(
    doc(
      db,
      "vacancies",
      vacancy.id
    )
  );

}

      // APPLICATIONS CREATED BY STUDENT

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

      // APPLICATIONS RECEIVED BY EMPLOYER

      const employerApplicationsQuery =
        query(
          collection(
            db,
            "applications"
          ),
          where(
            "employerId",
            "==",
            user.uid
          )
        );

      const employerApplicationsSnap =
        await getDocs(
          employerApplicationsQuery
        );

      for (const application of employerApplicationsSnap.docs) {
        await deleteDoc(
          doc(
            db,
            "applications",
            application.id
          )
        );
      }

      // AUTH ACCOUNT

      await deleteUser(user);

      alert(
        "Account deleted permanently"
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

return ( <div className="p-8 text-white">

  <h1 className="text-4xl font-black">
    Settings
  </h1>

  <div className="mt-10 space-y-6">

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

    <div className="rounded-3xl border border-white/10 p-6">

      <h3 className="font-bold text-xl">
        🔔 Notifications
      </h3>

      <div className="mt-5 space-y-4">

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
          New Applications
        </label>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={
              notifications.vacancyUpdates
            }
            onChange={() =>
              setNotifications({
                ...notifications,
                vacancyUpdates:
                  !notifications.vacancyUpdates,
              })
            }
          />
          Vacancy Updates
        </label>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={
              notifications.analytics
            }
            onChange={() =>
              setNotifications({
                ...notifications,
                analytics:
                  !notifications.analytics,
              })
            }
          />
          Analytics Reports
        </label>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={
              notifications.aiCandidates
            }
            onChange={() =>
              setNotifications({
                ...notifications,
                aiCandidates:
                  !notifications.aiCandidates,
              })
            }
          />
          AI Candidate Recommendations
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

    <div className="rounded-3xl border border-white/10 p-6">

      <h3 className="font-bold text-xl">
        🔐 Security
      </h3>

      <p className="text-white/50 mt-1">
        Password settings
      </p>

      <input
  type="password"
  placeholder="Current Password"
  value={currentPassword}
  onChange={(e) =>
    setCurrentPassword(
      e.target.value
    )
  }
  className="mt-5 w-full p-4 rounded-2xl bg-white/5 border border-white/10"
/>

      <input
  type="password"
  placeholder="New Password"
  value={newPassword}
  onChange={(e) =>
    setNewPassword(
      e.target.value
    )
  }
  className="mt-4 w-full p-4 rounded-2xl bg-white/5 border border-white/10"
/>

      <input
  type="password"
  placeholder="Confirm Password"
  value={confirmPassword}
  onChange={(e) =>
    setConfirmPassword(
      e.target.value
    )
  }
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

);
}

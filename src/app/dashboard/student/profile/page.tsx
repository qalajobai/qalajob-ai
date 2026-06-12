"use client";

import { useState, useEffect } from "react";

import Sidebar from "@/components/dashboard/Sidebar";

import { auth } from "@/firebase/config";

import {
  saveProfile,
  getProfile,
} from "@/lib/profile";

export default function ProfilePage() {
  const [loading, setLoading] = useState(false);

const [editMode, setEditMode] =
  useState(false);

  const [form, setForm] = useState({
    name: "",
    university: "",
    major: "",
    course: "",
    city: "",
    phone: "",
    skills: "",
    about: "",
    github: "",
    linkedin: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const user = auth.currentUser;

      if (!user) return;

      const data = await getProfile(user.uid);

      if (data) {
        setForm((prev) => ({
          ...prev,
          ...data,
        }));
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleSave = async () => {
    try {
      const user = auth.currentUser;

      if (!user) {
        alert("User not found");
        return;
      }

      setLoading(true);

      await saveProfile(
        user.uid,
        form
      );

      alert("Profile saved successfully!");
    } catch (error) {
      console.error(error);
      alert("Save error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex bg-[#030712] text-white">

      <Sidebar />

      <div className="flex-1 p-10">

        <h1 className="text-5xl font-black">
          My Profile
        </h1>

        <p className="text-white/50 mt-2">
          Manage your student profile
        </p>

<div className="relative mt-10 rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-blue-500/10 p-8">

  <div className="flex items-center justify-between">



    <div className="flex items-center justify-between">

  <div className="flex items-center gap-6">

    <div
      className="
      w-28
      h-28
      rounded-full
      bg-gradient-to-r
      from-cyan-500
      via-purple-500
      to-blue-500
      flex
      items-center
      justify-center
      text-5xl
      font-black
      shadow-[0_0_50px_rgba(6,182,212,.4)]
      "
    >
      {form.name?.charAt(0) || "N"}
    </div>

    <div>

      <h2 className="text-4xl font-black">
        {form.name || "Student"}
      </h2>

      <p className="text-cyan-400">
        {form.major || "Major"}
      </p>

      <p className="text-white/50">
        {form.university || "University"}
      </p>

    </div>

  </div>

  <button
    onClick={() =>
      setEditMode(!editMode)
    }
    className="
    px-6
    py-3
    rounded-2xl
    bg-gradient-to-r
    from-purple-500
    to-cyan-500
    font-bold
    hover:scale-105
    transition-all
    "
  >
    {editMode
      ? "Close"
      : "Edit Profile"}
  </button>

</div>

  </div>

</div>

<div className="grid md:grid-cols-3 gap-5 mt-8">
  <div className="rounded-3xl border border-white/10 p-6">
  <p className="text-white/50">
    University
  </p>

  <h3 className="text-xl font-bold mt-2">
    {form.university}
  </h3>
</div>

<div className="rounded-3xl border border-white/10 p-6">
  <p className="text-white/50">
    Course
  </p>

  <h3 className="text-xl font-bold mt-2">
    {form.course}
  </h3>
</div>

<div className="rounded-3xl border border-white/10 p-6">
  <p className="text-white/50">
    City
  </p>

  <h3 className="text-xl font-bold mt-2">
    {form.city}
  </h3>
</div>

<div className="rounded-3xl border border-white/10 p-6">
  <p className="text-white/50">
    Phone
  </p>

  <h3 className="text-xl font-bold mt-2">
    {form.phone}
  </h3>
</div>

<div className="rounded-3xl border border-white/10 p-6">
  <p className="text-white/50">
    GitHub
  </p>

  <h3 className="text-xl font-bold mt-2">
    {form.github}
  </h3>
</div>

<div className="rounded-3xl border border-white/10 p-6">
  <p className="text-white/50">
    LinkedIn
  </p>

  <h3 className="text-xl font-bold mt-2">
    {form.linkedin}
  </h3>
</div>
</div>
<div className="mt-8 rounded-3xl border border-white/10 p-6">

  <h3 className="text-2xl font-bold mb-4">
    Skills
  </h3>

  <div className="flex flex-wrap gap-3">

    {form.skills
      ?.split(",")
      .map((skill) => (

        <span
          key={skill}
          className="
          px-4
          py-2
          rounded-full
          bg-cyan-500/20
          text-cyan-400
          "
        >
          {skill.trim()}
        </span>

      ))}

  </div>

</div>
<div className="mt-8 rounded-3xl border border-white/10 p-6">

  <h3 className="text-2xl font-bold mb-4">
    About Me
  </h3>

  <p className="text-white/70 leading-8">
    {form.about}
  </p>

</div>

{editMode && (

<div className="mt-8">

  <div className="grid md:grid-cols-2 gap-5">

    <input
      value={form.name}
      onChange={(e) =>
        setForm({
          ...form,
          name: e.target.value,
        })
      }
      placeholder="Full Name"
      className="p-4 rounded-2xl bg-white/5 border border-white/10"
    />

    <input
      value={form.university}
      onChange={(e) =>
        setForm({
          ...form,
          university: e.target.value,
        })
      }
      placeholder="University"
      className="p-4 rounded-2xl bg-white/5 border border-white/10"
    />

    <input
      value={form.major}
      onChange={(e) =>
        setForm({
          ...form,
          major: e.target.value,
        })
      }
      placeholder="Major"
      className="p-4 rounded-2xl bg-white/5 border border-white/10"
    />

    <input
      value={form.course}
      onChange={(e) =>
        setForm({
          ...form,
          course: e.target.value,
        })
      }
      placeholder="Course"
      className="p-4 rounded-2xl bg-white/5 border border-white/10"
    />

    <input
      value={form.city}
      onChange={(e) =>
        setForm({
          ...form,
          city: e.target.value,
        })
      }
      placeholder="City"
      className="p-4 rounded-2xl bg-white/5 border border-white/10"
    />

    <input
      value={form.phone}
      onChange={(e) =>
        setForm({
          ...form,
          phone: e.target.value,
        })
      }
      placeholder="Phone"
      className="p-4 rounded-2xl bg-white/5 border border-white/10"
    />

    <input
      value={form.github}
      onChange={(e) =>
        setForm({
          ...form,
          github: e.target.value,
        })
      }
      placeholder="GitHub"
      className="p-4 rounded-2xl bg-white/5 border border-white/10"
    />

    <input
      value={form.linkedin}
      onChange={(e) =>
        setForm({
          ...form,
          linkedin: e.target.value,
        })
      }
      placeholder="LinkedIn"
      className="p-4 rounded-2xl bg-white/5 border border-white/10"
    />

  </div>

  <textarea
    value={form.skills}
    onChange={(e) =>
      setForm({
        ...form,
        skills: e.target.value,
      })
    }
    placeholder="React, Next.js, TypeScript"
    rows={4}
    className="w-full mt-5 p-4 rounded-2xl bg-white/5 border border-white/10"
  />

  <textarea
    value={form.about}
    onChange={(e) =>
      setForm({
        ...form,
        about: e.target.value,
      })
    }
    placeholder="About Me"
    rows={6}
    className="w-full mt-5 p-4 rounded-2xl bg-white/5 border border-white/10"
  />

  <button
    onClick={handleSave}
    disabled={loading}
    className="
    mt-5
    px-8
    py-4
    rounded-2xl
    bg-gradient-to-r
    from-cyan-500
    to-blue-500
    text-black
    font-bold
    hover:scale-105
    transition-all
    "
  >
    {loading ? "Saving..." : "Save Profile"}
  </button>

</div>

)}
      </div>

    </main>
  );
}
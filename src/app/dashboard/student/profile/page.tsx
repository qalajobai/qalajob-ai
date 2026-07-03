"use client";

import { useState, useEffect } from "react";

import Sidebar from "@/app/components/dashboard/Sidebar";
import { useTranslations } from "@/hooks/useTranslations";

import {
  getProfile,
  saveProfile
} from "@/lib/api";

export default function ProfilePage() {
  const { t } = useTranslations();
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
    const data: any = await getProfile();

    if (data) {
      setForm({
        name: data.name || "",
        university: data.university || "",
        major: data.major || "",
        course: data.course || "",
        city: data.city || "",
        phone: data.phone || "",
        skills: Array.isArray(data.skills)
          ? data.skills.join(", ")
          : data.skills || "",
        about: data.about || "",
        github: data.github || "",
        linkedin: data.linkedin || "",
      });
    }
  } catch (error) {
    console.error(error);
  }
};

  const handleSave = async () => {
    try {
      setLoading(true);

   await saveProfile(form);

      alert(t("studentProfile.saveSuccess"));
    } catch (error) {
      console.error(error);
      alert(t("studentProfile.saveError"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex bg-[#030712] text-white">

      <Sidebar />

      <div className="flex-1 p-10">

        <h1 className="text-5xl font-black">
          {t("studentProfile.title")}
        </h1>

        <p className="text-white/50 mt-2">
          {t("studentProfile.subtitle")}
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
        {form.name || t("studentProfile.student")}
      </h2>

      <p className="text-cyan-400">
        {form.major || t("studentProfile.major")}
      </p>

      <p className="text-white/50">
        {form.university || t("studentProfile.university")}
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
      ? t("studentProfile.close")
      : t("studentProfile.editProfile")}
  </button>

</div>

  </div>

</div>

<div className="grid md:grid-cols-3 gap-5 mt-8">
  <div className="rounded-3xl border border-white/10 p-6">
  <p className="text-white/50">
    {t("studentProfile.university")}
  </p>

  <h3 className="text-xl font-bold mt-2">
    {form.university}
  </h3>
</div>

<div className="rounded-3xl border border-white/10 p-6">
  <p className="text-white/50">
    {t("studentProfile.course")}
  </p>

  <h3 className="text-xl font-bold mt-2">
    {form.course}
  </h3>
</div>

<div className="rounded-3xl border border-white/10 p-6">
  <p className="text-white/50">
    {t("studentProfile.city")}
  </p>

  <h3 className="text-xl font-bold mt-2">
    {form.city}
  </h3>
</div>

<div className="rounded-3xl border border-white/10 p-6">
  <p className="text-white/50">
    {t("studentProfile.phone")}
  </p>

  <h3 className="text-xl font-bold mt-2">
    {form.phone}
  </h3>
</div>

<div className="rounded-3xl border border-white/10 p-6">
  <p className="text-white/50">
    {t("studentProfile.github")}
  </p>

  <h3 className="text-xl font-bold mt-2">
    {form.github}
  </h3>
</div>

<div className="rounded-3xl border border-white/10 p-6">
  <p className="text-white/50">
    {t("studentProfile.linkedin")}
  </p>

  <h3 className="text-xl font-bold mt-2">
    {form.linkedin}
  </h3>
</div>
</div>
<div className="mt-8 rounded-3xl border border-white/10 p-6">

  <h3 className="text-2xl font-bold mb-4">
    {t("studentProfile.skills")}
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
    {t("studentProfile.aboutMe")}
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
      placeholder={t("studentProfile.fullName")}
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
      placeholder={t("studentProfile.universityLabel")}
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
      placeholder={t("studentProfile.major")}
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
      placeholder={t("studentProfile.course")}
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
      placeholder={t("studentProfile.city")}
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
      placeholder={t("studentProfile.phone")}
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
      placeholder={t("studentProfile.github")}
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
      placeholder={t("studentProfile.linkedin")}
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
    placeholder={t("studentProfile.skillsPlaceholder")}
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
    placeholder={t("studentProfile.aboutPlaceholder")}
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
    {loading ? t("studentProfile.saving") : t("studentProfile.saveProfile")}
  </button>

</div>

)}
      </div>

    </main>

    
  );
  
}
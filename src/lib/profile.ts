import {
  doc,
  setDoc,
  getDoc,
} from "firebase/firestore";

import { db } from "@/firebase/firestore";

export const saveProfile = async (
  uid: string,
  data: any
) => {
  await setDoc(
    doc(db, "profiles", uid),
    {
      ...data,
      updatedAt: Date.now(),
    },
    { merge: true }
  );
};

export const getProfile = async (
  uid: string
) => {
  const snapshot = await getDoc(
    doc(db, "profiles", uid)
  );

  if (!snapshot.exists()) {
    return null;
  }

  return snapshot.data();
};

export const calculateProfileCompletion = (
  profile: any
) => {
  const fields = [
    "fullName",
    "university",
    "major",
    "course",
    "city",
    "phone",
    "github",
    "linkedin",
    "skills",
    "about",
  ];

  let completed = 0;

  fields.forEach((field) => {
    if (
      profile?.[field] &&
      profile[field]
        .toString()
        .trim() !== ""
    ) {
      completed++;
    }
  });

  return Math.round(
    (completed / fields.length) * 100
  );
};

export const calculateAIScore = (
  profile: any,
  resume: string
) => {
  let score = 0;

  if (profile?.github) score += 15;
  if (profile?.linkedin) score += 15;
  if (profile?.skills) score += 20;
  if (profile?.about) score += 15;
  if (profile?.university) score += 10;
  if (profile?.major) score += 10;

  if (
    resume &&
    resume.length > 300
  ) {
    score += 15;
  }

  return Math.min(score, 100);
};

export const analyzeResume = (
  profile: any
) => {
  const skills =
    profile?.skills?.toLowerCase() || "";

  const strengths: string[] = [];
  const missing: string[] = [];

  if (
    skills.includes("react")
  ) {
    strengths.push("React");
  }

  if (
    skills.includes("next")
  ) {
    strengths.push("Next.js");
  }

  if (
    skills.includes("firebase")
  ) {
    strengths.push("Firebase");
  }

  if (
    skills.includes("typescript")
  ) {
    strengths.push("TypeScript");
  }

  if (
    skills.includes("node")
  ) {
    strengths.push("Node.js");
  }

  if (
    skills.includes("sql")
  ) {
    strengths.push("SQL");
  }

  if (
    skills.includes("figma")
  ) {
    strengths.push("Figma");
  }

  if (
    !skills.includes("typescript")
  ) {
    missing.push("TypeScript");
  }

  if (
    !skills.includes("sql")
  ) {
    missing.push("SQL");
  }

  if (
    !skills.includes("node")
  ) {
    missing.push("Node.js");
  }

  return {
    strengths,
    missing,
  };
};

export const calculateJobMatch = (
  userSkills: string,
  vacancySkills: string
) => {

  if (
    !userSkills ||
    !vacancySkills
  ) {
    return 0;
  }

  const user =
    userSkills
      .toLowerCase()
      .split(",")
      .map((s) => s.trim());

  const vacancy =
    vacancySkills
      .toLowerCase()
      .split(",")
      .map((s) => s.trim());

  let matches = 0;

  user.forEach((skill) => {

    if (
      vacancy.includes(skill)
    ) {
      matches++;
    }

  });

  const score = Math.round(
    (matches /
      vacancy.length) *
      100
  );

  return Math.min(
    100,
    Math.max(score, 0)
  );
};
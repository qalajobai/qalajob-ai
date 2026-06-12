import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from "firebase/firestore";

import { db } from "@/firebase/firestore";
import type {
  ApplicationStatus,
  CompanyProfile,
  EmployerApplication,
  EmployerUser,
  EmployerVacancy,
} from "@/types/employer";

export const getEmployerUser = async (uid: string) => {
  const snap = await getDoc(doc(db, "users", uid));

  if (!snap.exists()) {
    return null;
  }

  return snap.data() as EmployerUser;
};

export const saveEmployerUser = async (
  uid: string,
  data: Partial<EmployerUser>
) => {
  await setDoc(
    doc(db, "users", uid),
    {
      ...data,
      uid,
      role: "employer",
    },
    { merge: true }
  );
};

export const getCompanyForEmployer = async (uid: string) => {
  const snap = await getDoc(doc(db, "companies", uid));

  if (!snap.exists()) {
    return null;
  }

  return snap.data() as CompanyProfile;
};

export const saveCompanyForEmployer = async (
  uid: string,
  data: Partial<CompanyProfile>
) => {
  await setDoc(
    doc(db, "companies", uid),
    {
      ...data,
      ownerId: uid,
    },
    { merge: true }
  );
};

export const createEmployerVacancy = async (
  employerId: string,
  vacancy: Omit<EmployerVacancy, "id" | "employerId" | "createdAt">
) => {
  return addDoc(collection(db, "vacancies"), {
    ...vacancy,
    employerId,
    createdAt: serverTimestamp(),
  });
};

export const getEmployerVacancies = async (employerId: string) => {
  const q = query(
    collection(db, "vacancies"),
    where("employerId", "==", employerId)
  );

  const snap = await getDocs(q);

  return snap.docs
    .map((item) => ({
      id: item.id,
      ...item.data(),
    }))
    .sort((a: any, b: any) => {
      const left = a.createdAt?.toMillis?.() || 0;
      const right = b.createdAt?.toMillis?.() || 0;
      return right - left;
    }) as EmployerVacancy[];
};

export const updateEmployerVacancy = async (
  employerId: string,
  vacancyId: string,
  data: Partial<EmployerVacancy>
) => {
  const vacancyRef = doc(db, "vacancies", vacancyId);
  const snap = await getDoc(vacancyRef);

  if (!snap.exists() || snap.data().employerId !== employerId) {
    throw new Error("VACANCY_ACCESS_DENIED");
  }

  await updateDoc(vacancyRef, data);
};

export const deleteEmployerVacancy = async (
  employerId: string,
  vacancyId: string
) => {
  const vacancyRef = doc(db, "vacancies", vacancyId);
  const snap = await getDoc(vacancyRef);

  if (!snap.exists() || snap.data().employerId !== employerId) {
    throw new Error("VACANCY_ACCESS_DENIED");
  }

  await deleteDoc(vacancyRef);
};

export const getEmployerApplications = async (employerId: string) => {
  const q = query(
    collection(db, "applications"),
    where("employerId", "==", employerId)
  );

  const snap = await getDocs(q);

  const applications = await Promise.all(
    snap.docs.map(async (item) => {
      const data = item.data() as EmployerApplication;

      const [userSnap, profileSnap, vacancySnap] = await Promise.all([
        data.studentId ? getDoc(doc(db, "users", data.studentId)) : null,
        data.studentId ? getDoc(doc(db, "profiles", data.studentId)) : null,
        data.vacancyId ? getDoc(doc(db, "vacancies", data.vacancyId)) : null,
      ]);

      const student = userSnap?.exists() ? userSnap.data() : null;
      const profile = profileSnap?.exists() ? profileSnap.data() : null;
      const vacancy = vacancySnap?.exists() ? vacancySnap.data() : null;

      return {
        id: item.id,
        ...data,
        status: data.status || "pending",
        studentName: student?.name || profile?.name || "Unknown student",
        studentEmail: student?.email || null,
        university: profile?.university || "Not specified",
        resume: profile?.resume || "",
        vacancyTitle: data.vacancyTitle || vacancy?.title || "Vacancy",
      } as EmployerApplication;
    })
  );

  return applications.sort((a, b) => {
    const left = (a.createdAt as any)?.toMillis?.() || 0;
    const right = (b.createdAt as any)?.toMillis?.() || 0;
    return right - left;
  });
};

export const updateEmployerApplicationStatus = async (
  employerId: string,
  applicationId: string,
  status: ApplicationStatus
) => {
  const applicationRef = doc(db, "applications", applicationId);
  const snap = await getDoc(applicationRef);

  if (!snap.exists() || snap.data().employerId !== employerId) {
    throw new Error("APPLICATION_ACCESS_DENIED");
  }

  await updateDoc(applicationRef, { status });
};

export const changeEmployerSubscription = async (
  uid: string,
  subscription: "free" | "pro" | "business"
) => {
  await updateDoc(doc(db, "users", uid), { subscription });
};

export const calculateCompanyCompletion = (
  company: Partial<CompanyProfile> | null
) => {
  if (!company) {
    return 0;
  }

  const fields: Array<keyof CompanyProfile> = [
    "logo",
    "companyName",
    "industry",
    "location",
    "website",
    "companySize",
    "description",
  ];

  const completed = fields.filter((field) =>
    company[field]?.toString().trim()
  ).length;

  return Math.round((completed / fields.length) * 100);
};

export const deleteEmployerOwnedData = async (uid: string) => {
  const [vacanciesSnap, applicationsSnap] = await Promise.all([
    getDocs(query(collection(db, "vacancies"), where("employerId", "==", uid))),
    getDocs(query(collection(db, "applications"), where("employerId", "==", uid))),
  ]);

  const batch = writeBatch(db);

  vacanciesSnap.docs.forEach((item) => batch.delete(item.ref));
  applicationsSnap.docs.forEach((item) => batch.delete(item.ref));
  batch.delete(doc(db, "companies", uid));
  batch.delete(doc(db, "users", uid));

  await batch.commit();
};
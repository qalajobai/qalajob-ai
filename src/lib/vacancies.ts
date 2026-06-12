import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  deleteDoc,
  doc,
  query,
  where,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from "firebase/firestore";

import { db } from "@/firebase/firestore";

export interface Vacancy {
  id?: string;

  employerId?: string;

  title: string;
  company: string;
  salary: number;
  location: string;
  phone: string;
  type: string;

  description?: string;
  requirements?: string;
  benefits?: string;

  createdAt?: Timestamp;

  skills?: string;
}

export const createVacancy = async (
  vacancy: Vacancy
) => {
  const docRef = await addDoc(
    collection(db, "vacancies"),
    {
      ...vacancy,
      createdAt: serverTimestamp(),
    }
  );

  return docRef;
};

export const getVacancies = async () => {
  const snapshot = await getDocs(
    collection(db, "vacancies")
  );

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Vacancy[];
};

export const getVacancyById = async (
  id: string
) => {
  const vacancyRef = doc(
    db,
    "vacancies",
    id
  );

  const vacancySnap = await getDoc(
    vacancyRef
  );

  if (!vacancySnap.exists()) {
    return null;
  }

  return {
    id: vacancySnap.id,
    ...vacancySnap.data(),
  } as Vacancy;
};

export const getVacanciesByCompany = async (
  company: string
) => {
  const q = query(
    collection(db, "vacancies"),
    where("company", "==", company)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Vacancy[];
};

export const deleteVacancy = async (
  vacancyId: string
) => {
  await deleteDoc(
    doc(db, "vacancies", vacancyId)
  );
};

export const searchVacancies = async (
  keyword: string
) => {
  const snapshot = await getDocs(
    collection(db, "vacancies")
  );

  const vacancies = snapshot.docs.map(
    (doc) => ({
      id: doc.id,
      ...doc.data(),
    })
  ) as Vacancy[];

  return vacancies.filter(
    (job) =>
      job.title
        ?.toLowerCase()
        .includes(
          keyword.toLowerCase()
        ) ||
      job.company
        ?.toLowerCase()
        .includes(
          keyword.toLowerCase()
        ) ||
      job.location
        ?.toLowerCase()
        .includes(
          keyword.toLowerCase()
        )
  );
};

export const getVacanciesForEmployer = async (employerId: string) => {
  const q = query(collection(db, "vacancies"), where("employerId", "==", employerId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Vacancy[];
};

export const updateVacancy = async (vacancyId: string, data: Partial<Vacancy>) => {
  await updateDoc(doc(db, "vacancies", vacancyId), data);
};

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  query,
  where,
  doc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "@/firebase/firestore";

export const saveJob = async (
  userId: string,
  vacancyId: string
) => {
  return await addDoc(
    collection(db, "savedJobs"),
    {
      userId,
      vacancyId,
      createdAt: serverTimestamp(),
    }
  );
};

export const getSavedJobs = async (
  userId: string
) => {
  const q = query(
    collection(db, "savedJobs"),
    where("userId", "==", userId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const removeSavedJob = async (
  savedJobId: string
) => {
  await deleteDoc(
    doc(db, "savedJobs", savedJobId)
  );
};
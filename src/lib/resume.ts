import {
  doc,
  setDoc,
  getDoc,
} from "firebase/firestore";

import { db } from "@/firebase/firestore";

export const saveResume = async (
  uid: string,
  data: any
) => {
  await setDoc(
    doc(db, "resumes", uid),
    data,
    { merge: true }
  );
};

export const getResume = async (
  uid: string
) => {
  const snapshot = await getDoc(
    doc(db, "resumes", uid)
  );

  if (!snapshot.exists()) {
    return null;
  }

  return snapshot.data();
};
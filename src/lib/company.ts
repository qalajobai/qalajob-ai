import {
  doc,
  setDoc,
  getDoc,
} from "firebase/firestore";

import { db } from "@/firebase/firestore";

export const saveCompanyProfile =
  async (
    userId: string,
    data: any
  ) => {
    await setDoc(
      doc(db, "companies", userId),
      data
    );
  };

export const getCompanyProfile =
  async (
    userId: string
  ) => {
    const snap = await getDoc(
      doc(db, "companies", userId)
    );

    if (!snap.exists()) {
      return null;
    }

    return snap.data();
  };
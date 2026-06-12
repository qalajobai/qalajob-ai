import {
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";

import { db } from "@/firebase/firestore";

export const getSubscription = async (
  uid: string
) => {
  const snap = await getDoc(
    doc(
      db,
      "users",
      uid
    )
  );

  if (!snap.exists()) {
    return "free";
  }

  return (
    snap.data()
      ?.subscription ||
    "free"
  );
};

export const changeSubscription =
  async (
    uid: string,
    plan: string
  ) => {
    await updateDoc(
      doc(
        db,
        "users",
        uid
      ),
      {
        subscription:
          plan,
      }
    );
  };

export const cancelSubscription =
  async (
    uid: string
  ) => {
    await updateDoc(
      doc(
        db,
        "users",
        uid
      ),
      {
        subscription:
          "free",
      }
    );
  };
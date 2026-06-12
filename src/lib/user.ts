import { doc, getDoc } from "firebase/firestore";
import { db } from "@/firebase/firestore";

export const getUserData = async (uid: string) => {
  const docRef = doc(db, "users", uid);

  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return null;
  }

  return docSnap.data();
};
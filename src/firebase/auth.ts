import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendEmailVerification,
} from "firebase/auth";

import {
  doc,
  setDoc,
  getDoc,
} from "firebase/firestore";

import { auth } from "@/firebase/config";
import { db } from "@/firebase/firestore";

export const registerUser = async (
  name: string,
  email: string,
  password: string,
  role: string
) => {

  const userCredential =
    await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

  const user = userCredential.user;
  await sendEmailVerification(
  user
);

  await setDoc(
    doc(db, "users", user.uid),
    {
      uid: user.uid,
      name,
      email,
      role,
      createdAt: new Date(),
    }
  );

  return userCredential;
};
export const loginUser = async (
  email: string,
  password: string
) => {

  const userCredential =
    await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

  if (
    !userCredential.user.emailVerified
  ) {

    await signOut(auth);

    throw new Error(
      "EMAIL_NOT_VERIFIED"
    );

  }

  return userCredential;

};

export const logoutUser = () => {
  return signOut(auth);
};

export const googleLogin = () => {
  const provider =
    new GoogleAuthProvider();

  return signInWithPopup(
    auth,
    provider
  );
};

export const getUserRole =
  async (uid: string) => {

    const userDoc =
      await getDoc(
        doc(db, "users", uid)
      );

    if (!userDoc.exists()) {

      return null;

    }

    return userDoc.data();

  };
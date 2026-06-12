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

  await sendEmailVerification(user);

  await setDoc(
    doc(db, "users", user.uid),
    {
      uid: user.uid,
      name,
      email,
      role,
      subscription: "free",
      emailVerified: false,
      isBanned: false,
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

  await userCredential.user.reload();

  if (
    !userCredential.user.emailVerified
  ) {

    await signOut(auth);

    throw new Error(
      "EMAIL_NOT_VERIFIED"
    );
  }

  const userDoc =
    await getDoc(
      doc(
        db,
        "users",
        userCredential.user.uid
      )
    );

  const userData =
    userDoc.data();

  if (
    userData?.isBanned
  ) {

    await signOut(auth);

    throw new Error(
      "ACCOUNT_BANNED"
    );
  }

  return userData;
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

export const resendVerification =
  async () => {

    const user =
      auth.currentUser;

    if (!user) return;

    await sendEmailVerification(
      user
    );
  };
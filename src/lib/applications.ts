import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "@/firebase/firestore";

export interface Application {
  id?: string;

  studentId: string;

  studentEmail: string | null;

  vacancyId?: string;

  employerId?: string;

  vacancyTitle: string;

  company?: string;

  status?: "pending" | "accepted" | "rejected";

  createdAt?: any;
}

export const applyToVacancy = async (
  application: Application
) => {
  let employerId = application.employerId;
  let company = application.company;

  if (!employerId && application.vacancyId) {
    const vacancySnap = await getDoc(
      doc(db, "vacancies", application.vacancyId)
    );

    if (vacancySnap.exists()) {
      const vacancy = vacancySnap.data();
      employerId = vacancy.employerId;
      company = company || vacancy.company || vacancy.companyName;
    }
  }

  return await addDoc(
    collection(db, "applications"),
    {
      ...application,
      employerId,
      company: company || "Company",
      status: "pending",
      createdAt: serverTimestamp(),
    }
  );
};

export const getApplications = async () => {
  const snapshot = await getDocs(
    collection(db, "applications")
  );

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Application[];
};

export const getAllApplications =
  async () => {
    const snapshot = await getDocs(
      collection(db, "applications")
    );

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Application[];
  };

export const getApplicationById =
  async (applicationId: string) => {
    const applicationRef = doc(
      db,
      "applications",
      applicationId
    );

    const applicationSnap =
      await getDoc(applicationRef);

    if (!applicationSnap.exists()) {
      return null;
    }

    return {
      id: applicationSnap.id,
      ...applicationSnap.data(),
    } as Application;
  };

export const getApplicationsByStudent =
  async (studentId: string) => {
    const q = query(
      collection(db, "applications"),
      where(
        "studentId",
        "==",
        studentId
      )
    );

    const snapshot =
      await getDocs(q);

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Application[];
  };

export const getApplicationsByCompany =
  async (company: string) => {
    const q = query(
      collection(db, "applications"),
      where(
        "company",
        "==",
        company
      )
    );

    const snapshot =
      await getDocs(q);

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Application[];
  };

export const updateApplicationStatus =
  async (
    applicationId: string,
    status:
      | "accepted"
      | "rejected"
  ) => {
    await updateDoc(
      doc(
        db,
        "applications",
        applicationId
      ),
      {
        status,
      }
    );
  };

export const deleteApplication =
  async (
    applicationId: string
  ) => {
    await deleteDoc(
      doc(
        db,
        "applications",
        applicationId
      )
    );
  };

export const getApplicationStats =
  async () => {
    const applications =
      await getApplications();

    return {
      total:
        applications.length,

      accepted:
        applications.filter(
          (a) =>
            a.status ===
            "accepted"
        ).length,

      rejected:
        applications.filter(
          (a) =>
            a.status ===
            "rejected"
        ).length,

    pending:
        applications.filter(
          (a) =>
            a.status ===
            "pending"
        ).length,
    };
  };

export const getApplicationsForEmployer = async (
  employerId: string
) => {
  const q = query(
    collection(db, "applications"),
    where("employerId", "==", employerId)
  );

  const snap = await getDocs(q);

  const applications = await Promise.all(
    snap.docs.map(async (applicationDoc) => {
      const applicationData = {
        id: applicationDoc.id,
        ...applicationDoc.data(),
      } as any;

      let profileData: any = null;

      if (applicationData.studentId) {
        const profileSnap = await getDoc(
          doc(
            db,
            "profiles",
            applicationData.studentId
          )
        );

        if (profileSnap.exists()) {
          profileData = profileSnap.data();
        }
      }

      return {
        ...applicationData,

        studentName:
          profileData?.name ||
          "Unknown Student",

        university:
          profileData?.university ||
          "Not specified",

        major:
          profileData?.major ||
          "Not specified",

        course:
          profileData?.course ||
          "Not specified",

        phone:
          profileData?.phone ||
          "",

        skills:
          profileData?.skills ||
          "",

        github:
          profileData?.github ||
          "",

        linkedin:
          profileData?.linkedin ||
          "",

        about:
          profileData?.about ||
          "",

        resume:
          profileData?.resume ||
          "",
      };
    })
  );

  return applications;
};

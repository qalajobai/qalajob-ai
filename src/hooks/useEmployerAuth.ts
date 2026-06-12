"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { useRouter } from "next/navigation";

import { auth } from "@/firebase/config";
import { getEmployerUser } from "@/lib/employer";
import type { EmployerUser } from "@/types/employer";

export const useEmployerAuth = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [employer, setEmployer] = useState<EmployerUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      try {
        if (!currentUser) {
          router.replace("/login");
          return;
        }

        const data = await getEmployerUser(currentUser.uid);

        if (!data || data.role !== "employer") {
          router.replace("/dashboard");
          return;
        }

        setUser(currentUser);
        setEmployer(data);
      } catch (error) {
        console.error("Employer auth error:", error);
        router.replace("/dashboard");
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  return { user, employer, setEmployer, loading };
};
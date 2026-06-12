"use client";

import { useEffect } from "react";

import { useRouter } from "next/navigation";

import { auth } from "@/firebase/config";

import { getUserRole }
from "@/lib/auth";

export default function DashboardPage() {

  const router = useRouter();

  useEffect(() => {

    const checkRole =
      async () => {

        const user =
          auth.currentUser;

        if (!user) {

          router.push("/login");

          return;

        }

        const userData =
          await getUserRole(
            user.uid
          );

        if (!userData) return;

        if (
          userData.role ===
          "student"
        ) {

          router.push(
            "/dashboard/student"
          );

        }

        if (
          userData.role ===
          "employer"
        ) {

          router.push(
            "/dashboard/employer"
          );

        }

        if (
          userData.role ===
          "admin"
        ) {

          router.push(
            "/dashboard/admin"
          );

        }

      };

    checkRole();

  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center text-white">

      Loading Dashboard...

    </div>
  );
}
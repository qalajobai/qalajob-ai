"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getMe } from "@/lib/api";

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const checkRole = async () => {
      try {
        const user = await getMe();

        if (!user) {
          router.push("/login");
          return;
        }

        if (user.role === "student") {
          router.replace(
            "/dashboard/student"
          );
          return;
        }

        if (user.role === "employer") {
          router.replace(
            "/dashboard/employer"
          );
          return;
        }

        if (user.role === "admin") {
          router.replace(
            "/dashboard/admin"
          );
          return;
        }

        router.push("/login");
      } catch (error) {
        console.error(error);

        router.push("/login");
      }
    };

    void checkRole();
  }, [router]);

  return (
    <div
      className="
        min-h-screen
        flex
        items-center
        justify-center
        text-white
      "
    >
      Loading Dashboard...
    </div>
  );
}
"use client";

import AdminSidebar from "@/app/components/admin/AdminSidebar";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { useTranslations } from "@/hooks/useTranslations";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { loading } = useAuthGuard("admin");
  const { t } = useTranslations();

  if (loading) {
    return (
      <main className="min-h-screen bg-[#030712] text-white flex items-center justify-center">
        {t("common.loading")}
      </main>
    );
  }

  return (
    <main className="flex min-h-screen bg-[#030712]">
      <AdminSidebar />
      <section className="flex-1 overflow-y-auto">{children}</section>
    </main>
  );
}

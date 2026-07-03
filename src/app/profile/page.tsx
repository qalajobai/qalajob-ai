"use client";

import { useTranslations } from "@/hooks/useTranslations";

export default function ProfilePage() {
  const { t } = useTranslations();
  return (
    <div className="min-h-screen bg-[#030712] text-white p-20">
      {t("profile.title")}
    </div>
  );
}

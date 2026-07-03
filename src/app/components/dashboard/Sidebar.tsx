"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "@/hooks/useTranslations";

export default function Sidebar() {
  const pathname = usePathname();
  const { t } = useTranslations();

  const isEmployer = pathname.includes("/dashboard/employer");

  const studentMenu = [
    { title: t("student.menu.dashboard"), href: "/dashboard/student", icon: "🏠" },
    { title: t("student.menu.profile"), href: "/dashboard/student/profile", icon: "👤" },
    { title: t("student.menu.resume"), href: "/dashboard/student/resume", icon: "📄" },
    { title: t("student.menu.ai"), href: "/dashboard/student/ai", icon: "🤖" },
    { title: t("student.menu.subscription"), href: "/dashboard/student/subscription", icon: "💎" },
    { title: t("student.menu.savedJobs"), href: "/dashboard/student/saved-jobs", icon: "❤️" },
    { title: t("student.menu.applications"), href: "/dashboard/student/applications", icon: "📨" },
    { title: t("student.menu.settings"), href: "/dashboard/student/settings", icon: "⚙️" },
  ];

  const employerMenu = [
    { title: t("employer.menu.dashboard"), href: "/dashboard/employer", icon: "🏠" },
    { title: t("employer.menu.createVacancy"), href: "/dashboard/employer/create", icon: "➕" },
    { title: t("employer.menu.vacancies"), href: "/dashboard/employer/vacancies", icon: "💼" },
    { title: t("employer.menu.applications"), href: "/dashboard/employer/applications", icon: "📨" },
    { title: t("employer.menu.company"), href: "/dashboard/employer/company", icon: "🏢" },
    { title: t("employer.menu.settings"), href: "/dashboard/employer/settings", icon: "⚙️" },
  ];

  const menuItems = isEmployer ? employerMenu : studentMenu;

  return (
    <aside aria-label={t("common.sidebarLabel")} className="w-72 min-h-screen bg-[#07101f] border-r border-white/10 p-6 flex flex-col">
      <div>
        <h2 className="text-3xl font-black text-white">{t("common.platformName")}</h2>
        <p className="text-white/40 text-sm mt-1">{t("common.platformTagline")}</p>
      </div>

      <nav className="mt-10 space-y-3 flex-1" aria-label={t("common.mainNavigation")}>
        {menuItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 p-4 rounded-2xl transition-all duration-300 ${
                active
                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                  : "text-white hover:bg-white/5"
              }`}
            >
              <span aria-hidden="true" className="text-lg">{item.icon}</span>
              <span className="font-medium">{item.title}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 pt-5">
        <div className="rounded-2xl bg-cyan-500/10 border border-cyan-500/20 p-4">
          <p className="text-cyan-400 font-bold">{t("common.platformName")}</p>
          <p className="text-white/50 text-sm mt-1">{t("common.aiPoweredPlatform")}</p>
        </div>
      </div>
    </aside>
  );
}

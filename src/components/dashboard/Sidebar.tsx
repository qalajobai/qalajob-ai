"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const isEmployer =
    pathname.includes(
      "/dashboard/employer"
    );

  const studentMenu = [
    {
      title: "Dashboard",
      href: "/dashboard/student",
      icon: "🏠",
    },
    {
      title: "My Profile",
      href: "/dashboard/student/profile",
      icon: "👤",
    },
    {
      title: "My Resume",
      href: "/dashboard/student/resume",
      icon: "📄",
    },
    {
      title: "AI Assistant",
      href: "/dashboard/student/ai",
      icon: "🤖",
    },

    {
  title: "Subscription",
  href: "/dashboard/student/subscription",
  icon: "💎",
},

    {
      title: "Saved Jobs",
      href: "/dashboard/student/saved-jobs",
      icon: "❤️",
    },
    {
      title: "Applications",
      href: "/dashboard/student/applications",
      icon: "📨",
    },
    {
      title: "Settings",
      href: "/dashboard/student/settings",
      icon: "⚙️",
    },
  ];

  const employerMenu = [
    {
      title: "Dashboard",
      href: "/dashboard/employer",
      icon: "🏠",
    },
    {
      title: "Create Vacancy",
      href:
        "/dashboard/employer/create-vacancy",
      icon: "➕",
    },
    {
      title: "My Vacancies",
      href:
        "/dashboard/employer/vacancies",
      icon: "💼",
    },
    {
      title: "Applications",
      href:
        "/dashboard/employer/applications",
      icon: "📨",
    },
    {
      title: "Company Profile",
      href:
        "/dashboard/employer/profile",
      icon: "🏢",
    },
    {
      title: "Settings",
      href:
        "/dashboard/employer/settings",
      icon: "⚙️",
    },
  ];

  const menuItems = isEmployer
    ? employerMenu
    : studentMenu;

  return (
    <aside className="w-72 min-h-screen bg-[#07101f] border-r border-white/10 p-6 flex flex-col">

      <div>
        <h2 className="text-3xl font-black text-white">
          QalaJob AI
        </h2>

        <p className="text-white/40 text-sm mt-1">
          AI Career Platform
        </p>
      </div>

      <nav className="mt-10 space-y-3 flex-1">
        {menuItems.map((item) => {
          const active =
            pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 p-4 rounded-2xl transition-all duration-300 ${
                active
                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                  : "text-white hover:bg-white/5"
              }`}
            >
              <span className="text-lg">
                {item.icon}
              </span>

              <span className="font-medium">
                {item.title}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 pt-5">
        <div className="rounded-2xl bg-cyan-500/10 border border-cyan-500/20 p-4">

          <p className="text-cyan-400 font-bold">
            QalaJob AI
          </p>

          <p className="text-white/50 text-sm mt-1">
            AI Powered Career Platform
          </p>

        </div>
      </div>

    </aside>
  );
}
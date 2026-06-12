"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function EmployerSidebar() {

  const pathname = usePathname();

  const menu = [
    {
      name: "Dashboard",
      href: "/dashboard/employer",
      icon: "🏠",
    },
    {
      name: "Employer Profile",
      href: "/dashboard/employer/profile",
      icon: "👤",
    },
    {
      name: "Company Profile",
      href: "/dashboard/employer/company",
      icon: "🏢",
    },
    {
      name: "Create Vacancy",
      href: "/dashboard/employer/create",
      icon: "➕",
    },
    {
      name: "My Vacancies",
      href: "/dashboard/employer/vacancies",
      icon: "📋",
    },

    {
  name: "AI Assistant",
  href: "/dashboard/employer/ai-assistant",
  icon: "🤖",
},

    {
      name: "Applications",
      href: "/dashboard/employer/applications",
      icon: "📨",
    },
    {
      name: "Subscription",
      href: "/dashboard/employer/subscription",
      icon: "💎",
    },
    {
      name: "Settings",
      href: "/dashboard/employer/settings",
      icon: "⚙️",
    },
  ];

  return (
    <aside className="w-72 min-h-screen bg-[#020817] border-r border-white/10 p-6">

      <h1 className="text-3xl font-black text-white">
        QalaJob AI
      </h1>

      <p className="text-white/40 text-sm mt-1">
        Employer Dashboard
      </p>

      <div className="mt-10 flex flex-col gap-3">

        {menu.map((item) => (

          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-4 rounded-2xl transition ${
              pathname === item.href
                ? "bg-cyan-500/20 border border-cyan-500 text-cyan-400"
                : "text-white/70 hover:bg-white/5"
            }`}
          >

            <span>
              {item.icon}
            </span>

            <span>
              {item.name}
            </span>

          </Link>

        ))}

      </div>

    </aside>
  );
}
"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "@/app/components/ui/button";

import { useLanguage } from "@/context/LanguageContext";
import { getMessages } from "@/lib/i18n";



export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { locale, setLocale } = useLanguage();


  const t = getMessages(locale);

  const navItems = [
    {
      label: t.navbar.home,
      href: "/",
    },
    {
      label: t.navbar.about,
      href: "/about",
    },
    {
      label: t.navbar.vacancies,
      href: "/vacancies",
    },
    {
      label: t.navbar.pricing,
      href: "/pricing",
    },
    {
      label: t.navbar.contact,
      href: "/contact",
    },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50">

        <div className="container-custom">

          <div className="mt-4 flex items-center justify-between rounded-[28px] border border-white/10 bg-[#050816]/80 backdrop-blur-2xl px-6 lg:px-8 py-4">

            {/* LOGO */}
            <Link
              href="/"
              className="flex items-center gap-3"
            >

              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-black font-black text-lg shadow-[0_0_40px_rgba(34,211,238,0.45)]">

                Q

              </div>

              <div>

                <h1 className="text-xl font-black tracking-tight">
                  QalaJob AI
                </h1>

                <p className="text-xs text-white/40">
                  AI HR Platform
                </p>

              </div>

            </Link>

            {/* DESKTOP NAV */}
            <nav className="hidden xl:flex items-center gap-8">

              {navItems.map((item) => (

                <Link
                  key={item.href}
                  href={item.href}
                  className="text-white/60 hover:text-cyan-400 transition-colors duration-300 font-medium text-sm"
                >

                  {item.label}

                </Link>

              ))}

            </nav>

            {/* RIGHT SIDE */}
            <div className="flex items-center gap-4">

              {/* LANGUAGE */}
              <div className="hidden md:flex items-center gap-2 border border-white/10 bg-white/5 rounded-full px-2 py-1 backdrop-blur-xl">

                <button
                  onClick={() => setLocale("kk")}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                    locale === "kk"
                      ? "bg-cyan-400 text-black"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  KK
                </button>

                <button
                  onClick={() => setLocale("ru")}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                    locale === "ru"
                      ? "bg-cyan-400 text-black"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  RU
                </button>

                <button
                  onClick={() => setLocale("en")}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                    locale === "en"
                      ? "bg-cyan-400 text-black"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  EN
                </button>

              </div>

              {/* LOGIN */}
              <Link href="/login">

                <Button
                  variant="ghost"
                  className="hidden md:flex rounded-xl text-white/70 hover:text-white"
                >

                  {t.navbar.login}

                </Button>

              </Link>

              {/* REGISTER */}
              <Link href="/register">

                <Button className="hidden md:flex rounded-xl bg-cyan-400 text-black hover:bg-cyan-300">

                  {t.navbar.register}

                </Button>

              </Link>

              {/* MOBILE MENU BUTTON */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden text-white text-3xl"
              >
                ☰
              </button>

            </div>

          </div>

        </div>

      </header>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
  <div className="fixed inset-0 z-[100] bg-[#030712]/90 backdrop-blur-md xl:hidden">

    <div className="max-w-sm mx-auto mt-10 px-4">
      <div className="rounded-[32px] border border-white/10 bg-[#050816] p-5 shadow-2xl">

        {/* HEADER */}
        <div className="flex items-center justify-between border-b border-white/10 pb-5">

          <div className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-black font-black">

              Q

            </div>

            <div>

              <h2 className="font-black text-lg">
                QalaJob AI
              </h2>

              <p className="text-xs text-white/40">
                AI HR Platform
              </p>

            </div>

          </div>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xl hover:bg-white/10 transition"
          >
            ✕
          </button>

        </div>

        {/* NAVIGATION */}
        <nav className="mt-6 flex flex-col gap-3">

          {navItems.map((item) => (

            <Link
  key={item.href}
  href={item.href}
  className="
  px-4
  py-4
  rounded-2xl
  bg-white/5
  border
  border-white/10
  text-white/80
  hover:text-white
  hover:border-cyan-400/30
  hover:bg-cyan-400/5
  transition
  "
  onClick={() => setMobileMenuOpen(false)}
>

              {item.label}

            </Link>

          ))}

        </nav>

        {/* LANGUAGE */}
        <div className="mt-6 grid grid-cols-3 gap-3">

          <button
            onClick={() => setLocale("en")}
            className={`h-12 rounded-xl font-medium transition ${
              locale === "en"
                ? "bg-cyan-400 text-black"
                : "bg-white/5 border border-white/10 text-white/70"
            }`}
          >
            EN
          </button>

          <button
            onClick={() => setLocale("ru")}
            className={`h-12 rounded-xl font-medium transition ${
              locale === "ru"
                ? "bg-cyan-400 text-black"
                : "bg-white/5 border border-white/10 text-white/70"
            }`}
          >
            RU
          </button>

          <button
            onClick={() => setLocale("kk")}
            className={`h-12 rounded-xl font-medium transition ${
              locale === "kk"
                ? "bg-cyan-400 text-black"
                : "bg-white/5 border border-white/10 text-white/70"
            }`}
          >
            KK
          </button>

        </div>

        {/* AUTH */}
        <div className="mt-6 flex flex-col gap-3">

          <Link
            href="/login"
            onClick={() => setMobileMenuOpen(false)}
          >

            <Button
              variant="outline"
              className="w-full h-12 rounded-xl border-white/10"
            >

              {t.navbar.login}

            </Button>

          </Link>

          <Link
            href="/register"
            onClick={() => setMobileMenuOpen(false)}
          >

            <Button className="w-full h-12 rounded-xl bg-cyan-400 text-black hover:bg-cyan-300">

              {t.navbar.register}

            </Button>

          </Link>

        </div>

      </div>

    </div>

  </div>
)}
</>
  );
}
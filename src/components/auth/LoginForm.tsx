"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  loginUser,
  googleLogin,
} from "@/lib/auth";

export default function LoginForm() {

  const router = useRouter();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleLogin = async () => {

    if (!email || !password) {

      alert("Email мен пароль енгізіңіз");

      return;

    }

    try {

      setLoading(true);

      const userData =
  await loginUser(
    email,
    password
  );

if (userData?.isBanned) {

  alert(
    "Сіздің аккаунтыңыз бұғатталған."
  );

  return;
}

alert("Сәтті кірдіңіз!");

router.push(
  "/dashboard"
);

    } catch (error: any) {

  console.error(error);

  if (
    error.message ===
    "EMAIL_NOT_VERIFIED"
  ) {

    alert(
      "Алдымен email-ді растаңыз."
    );

    return;

  }

  if (
    error.message ===
    "ACCOUNT_BANNED"
  ) {

    alert(
      "Сіздің аккаунтыңыз бұғатталған."
    );

    return;

  }

  alert(
    "Login failed"
  );

} finally {

      setLoading(false);

    }

  };

  const handleGoogleLogin =
    async () => {

      try {

        await googleLogin();

        router.push(
          "/dashboard"
        );

      } catch (error: any) {

  console.error(error);

  if (
    error.message ===
    "EMAIL_NOT_VERIFIED"
  ) {
    alert(
      "Алдымен email-ді растаңыз."
    );
    return;
  }

  alert(error.message);
}

    };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#030712] overflow-hidden px-6">

      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-500/10 blur-[160px]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-xl"
      >

        <h1 className="text-5xl font-black tracking-tight text-white">

          Кіру

        </h1>

        <p className="mt-4 text-lg text-white/40">

          Аккаунтыңызға кіріңіз

        </p>

        <div className="mt-12">

          <button
            onClick={handleGoogleLogin}
            className="w-full h-16 rounded-[24px] border border-white/10 bg-white/5 hover:bg-white/10 transition text-lg font-semibold flex items-center justify-center gap-3 backdrop-blur-xl"
          >

            ◎ Google арқылы кіру

          </button>

          <div className="flex items-center gap-4 my-8">

            <div className="flex-1 h-px bg-white/10" />

            <span className="text-white/30 text-sm">

              or continue with email

            </span>

            <div className="flex-1 h-px bg-white/10" />

          </div>

          <div className="space-y-5">

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              placeholder="Email"
              className="w-full h-16 rounded-[24px] border border-white/10 bg-white/5 px-6 text-lg text-white outline-none focus:border-cyan-400 transition backdrop-blur-xl"
            />

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              placeholder="Құпия сөз"
              className="w-full h-16 rounded-[24px] border border-white/10 bg-white/5 px-6 text-lg text-white outline-none focus:border-cyan-400 transition backdrop-blur-xl"
            />

          </div>

          <button
            onClick={handleLogin}
            disabled={loading}
            className="mt-8 w-full h-16 rounded-[24px] bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-[1.02] transition-all duration-300 text-xl font-bold shadow-[0_0_60px_rgba(99,102,241,0.4)] disabled:opacity-50"
          >

            {loading
              ? "Жүктелуде..."
              : "Кіру →"}

          </button>

          <p className="mt-8 text-center text-white/40">

            Аккаунтыңыз жоқ па?{" "}

            <Link
              href="/register"
              className="text-cyan-400 hover:text-cyan-300 transition font-semibold"
            >

              Тіркелу

            </Link>

          </p>

        </div>

      </motion.div>

    </section>
  );
}
"use client";

import { motion } from "motion/react";

import { useLanguage } from "@/context/LanguageContext";
import { getMessages } from "@/lib/i18n";

export default function HowItWorks() {

  const { locale } = useLanguage();

  const t = getMessages(locale);

  const steps = [
    {
      number: "01",
      title: t.howSection.step1Title,
      description: t.howSection.step1Desc,
      icon: "👤",
    },
    {
      number: "02",
      title: t.howSection.step2Title,
      description: t.howSection.step2Desc,
      icon: "📝",
    },
    {
      number: "03",
      title: t.howSection.step3Title,
      description: t.howSection.step3Desc,
      icon: "📄",
    },
    {
      number: "04",
      title: t.howSection.step4Title,
      description: t.howSection.step4Desc,
      icon: "🧠",
    },
    {
      number: "05",
      title: t.howSection.step5Title,
      description: t.howSection.step5Desc,
      icon: "🚀",
    },
  ];

  return (
    <section className="relative py-32 overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-cyan-500/10 blur-[200px]" />

      </div>

      <div className="container-custom relative z-10">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >

          {/* BADGE */}
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-300 mb-6 backdrop-blur-xl">

            {t.howSection.badge}

          </div>

          {/* TITLE */}
          <h2 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight">

            {t.howSection.title}

          </h2>

          {/* DESCRIPTION */}
          <p className="mt-8 text-xl text-white/60 max-w-3xl mx-auto leading-relaxed">

            {t.howSection.description}

          </p>

        </motion.div>

        {/* STEPS */}
        <div className="relative">

          {/* LINE */}
          <div className="hidden lg:block absolute top-24 left-0 w-full h-[2px] bg-white/10" />

          <div className="grid lg:grid-cols-5 gap-8">

            {steps.map((step, index) => (

              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                }}
                className="relative text-center"
              >

                {/* ICON */}
                <div className="relative z-10 mx-auto w-24 h-24 rounded-3xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-4xl shadow-[0_0_60px_rgba(34,211,238,0.35)]">

                  {step.icon}

                </div>

                {/* NUMBER */}
                <div className="mt-8 text-cyan-400 font-black text-lg tracking-widest">

                  {step.number}

                </div>

                {/* TITLE */}
                <h3 className="mt-3 text-2xl font-black">

                  {step.title}

                </h3>

                {/* DESCRIPTION */}
                <p className="mt-4 text-white/60 leading-relaxed">

                  {step.description}

                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}
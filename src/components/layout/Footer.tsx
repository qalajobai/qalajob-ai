"use client";

import Link from "next/link";

import { useLanguage } from "@/context/LanguageContext";
import { getMessages } from "@/lib/i18n";

export default function Footer() {

  const { locale } = useLanguage();

  const t = getMessages(locale);

  return (
    <footer className="border-t border-white/10 py-16">

      <div className="container-custom">

        <div className="grid md:grid-cols-4 gap-10">

          <div>

            <h3 className="text-2xl font-black">
              QalaJob AI
            </h3>

            <p className="mt-4 text-white/50">

              {t.footer.description}

            </p>

          </div>

          <div>

            <h4 className="font-bold mb-4">
              {t.footer.product}
            </h4>

            <div className="space-y-3 text-white/50">

              <Link href="/vacancies">
                {t.footer.vacancies}
              </Link>

              <br />

              <Link href="/pricing">
                {t.footer.pricing}
              </Link>

            </div>

          </div>

          <div>

            <h4 className="font-bold mb-4">
              {t.footer.company}
            </h4>

            <div className="space-y-3 text-white/50">

              <Link href="/about">
                {t.footer.about}
              </Link>

              <br />

              <Link href="/contact">
                {t.footer.contact}
              </Link>

            </div>

          </div>

          <div>

            <h4 className="font-bold mb-4">
              {t.footer.legal}
            </h4>

            <div className="space-y-3 text-white/50">

              {t.footer.privacy}

              <br />

              {t.footer.terms}

            </div>

          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center text-white/40">

          {t.footer.copyright}

        </div>

      </div>

    </footer>
  );
}
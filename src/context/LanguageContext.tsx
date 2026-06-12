"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

export type Locale = "kz" | "ru" | "en";

type LanguageContextType = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const LanguageContext = createContext<LanguageContextType>({
  locale: "kz",
  setLocale: () => {},
});

export function LanguageProvider({
  children,
}: {
  children: ReactNode;
}) {

  const [locale, setLocale] = useState<Locale>("kz");

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
      }}
    >

      {children}

    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
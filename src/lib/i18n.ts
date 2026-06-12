import kz from "@/messages/kz.json";
import ru from "@/messages/ru.json";
import en from "@/messages/en.json";

export const messages = {
  kz,
  ru,
  en,
};

export type Locale = "kz" | "ru" | "en";

export function getMessages(locale: Locale) {
  return messages[locale];
}
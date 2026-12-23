import { cookies } from "next/headers";

export type Lang = "en" | "hi";

export const LANGUAGE_COOKIE = "lang";

export function normalizeLang(value: string | undefined | null): Lang {
  return value === "hi" ? "hi" : "en";
}

/** Read the visitor's language preference from the cookie set by the navbar toggle. */
export async function getLang(): Promise<Lang> {
  const cookieStore = await cookies();
  return normalizeLang(cookieStore.get(LANGUAGE_COOKIE)?.value);
}

export function htmlLang(lang: Lang): string {
  return lang === "hi" ? "hi-IN" : "en-IN";
}

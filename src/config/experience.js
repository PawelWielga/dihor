// Początek kariery zawodowej w .NET (rok, miesiąc 1-12).
// Z tej daty liczone są "lata doświadczenia" wyświetlane na stronie.
// Plik nie importuje niczego z przeglądarki - korzysta z niego też vite.config.js.
export const CAREER_START = { year: 2017, month: 4 };

/** Liczba pełnych lat od CAREER_START do podanej daty (domyślnie: dziś). */
export function getExperienceYears(now = new Date()) {
  const months =
    (now.getFullYear() - CAREER_START.year) * 12 + (now.getMonth() + 1 - CAREER_START.month);
  return Math.max(0, Math.floor(months / 12));
}

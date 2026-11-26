# TODO

## P0 (wysoki priorytet)

- [x] Zaktualizować podatne paczki z `npm audit`
  - `react-router-dom` (obecnie `6.30.1`, advisory dla `<6.30.2`)
  - `vite` (obecnie `7.0.4`, advisory dla `<=7.0.7`)
  - Cel: zejść do `0 high` w `npm audit`

- [x] Rozwiązać konflikt peer dependencies `react-helmet-async` vs React 19
  - Status: rozwiązane przez aktualizację zależności (w tym `react-helmet-async@^3.0.0`)
  - Wynik: `npm install` działa bez `--legacy-peer-deps`

- [x] Naprawić uszkodzone kodowanie znaków (mojibake) w plikach wejściowych SEO/UI
  - Dotyczy m.in. `index.html`, `src/components/Hero.jsx`, `src/components/Footer.jsx`
  - Objawy: `Paweł`, `—`, `…` itp.
  - Cel: spójne UTF-8 i poprawne polskie znaki w źródłach

- [x] Naprawić błędny import w `Timeline`
  - `src/components/Timeline.jsx` importuje `../timeline.json`, a plik jest w `src/config/timeline.json`
  - Nawet jeśli sekcja jest chwilowo ukryta, kod powinien być poprawny

- [x] Dokończyć naprawę kodowania UTF-8 w całym repo (mojibake nadal występuje)
  - błąd prawdopodobnie wynikła z kodowania w powershell. wdrożyłem rozwiązanie które opisałe w 'blogpost-powershell.md'
  - przed jakakimikolwiek zamianami sprawdź czy problem nadal występuje i czy nie mamy w kodzie jakich innych obejść którymi próbowaliśmy to wczesniej naprawić, a teraz po wprowadzeniu zmian z blogposta już nie sa już potrzebne, jeżeli tak to je usuń
  - Dotyczy m.in. `src/locales/*.json`, `src/content/**/*.md`, `src/config/site.js`, `src/index.css`
  - Objawy: `PaweĹ‚`, `Ä…`, `â€”`, `â€˘` w treściach i stylach
  - Cel: spójny UTF-8 + szybka walidacja (np. skrypt wykrywający typowe sekwencje mojibake)

- [x] Zmiana sekcji hero
  - po czesci już wykonana
  - usunięcie zdjecia profilowego
  - zmiana tła na to z 'new-hero-background.html'
  - zmniejszenie wysokości sekcji hero dopasowana do kontentu
  - efekt paralaxy pierwszy panel pod sekcją hero, najeżdza na niego, zamiast zwykłedo przewijania strony

## P1 (średni priorytet)

- [ ] Ujednolicić źródło danych domeny w plikach statycznych
  - Nadal hardcoded: `index.html`, `public/robots.txt`, `public/CNAME`
  - Cel: mieć jasno opisany single source of truth i proces aktualizacji domeny

- [x] Usunąć/uspójnić odwołanie do nieistniejącego manifestu
  - `index.html` zawiera `<link rel="manifest" href="/manifest.webmanifest" />`
  - Obecnie `public/manifest.webmanifest` nie istnieje
  - Opcje:
    - dodać manifest, albo
    - usunąć link

- [x] Zaktualizować `README.md` (teraz to domyślny template Vite)
  - Dodać realny opis projektu, komendy, deploy (GitHub Pages), strukturę danych blog/projects

- [x] Ujednolicić i18n dla głównych elementów UI
  - Zostały hardcoded fragmenty (np. część alt/title/etykiet, elementy nawigacji/komunikatów technicznych)
  - Blog ma pozostać po polsku (zgodnie z decyzją), ale UI powinno być konsekwentnie tłumaczalne

- [ ] Ujednolicić parser frontmatter między runtime a sitemapą
  - Teraz są dwa niezależne parsery: `src/content/markdownParser.js` i `scripts/generate-sitemap.mjs`
  - Ryzyko: inna interpretacja tych samych metadanych (np. listy/typy/booleany)
  - Cel: jedno źródło parsera i identyczny wynik dla UI + sitemap

- [ ] Dodać walidację kontraktów contentu (blog/projects) w build/CI
  - Sprawdzać: unikalność `id`, wymagane pola, zgodność folderu ze slug/id, obecność `index.md`
  - Sprawdzać też konflikty: duplikaty wpisów i osierocone assety deklarowane w `meta.json`
  - Cel: szybki fail przy literówkach w content-as-code

- [x] Uspójnić nawigację do sekcji `/#home`, `/#about`, `/#projects`, `/#blog`, `/#contact`
  - Obecnie linki w `Navbar` są hash-based, ale brak jednego kontrolowanego mechanizmu scrollowania do anchorów
  - Cel: przewidywalne przejścia (desktop/mobile, wejście z podstron, odświeżenie)

## P2 (niski priorytet / porządki)

- [x] Usunąć pusty `src/App.css` albo zacząć go realnie używać
  - Aktualnie importowany w `src/App.jsx`, ale plik jest pusty

- [x] Zweryfikować sens istnienia pliku roboczego `new-hero-background.html`
  - Jeśli to artefakt eksperymentu, przenieść do `docs/` albo usunąć

- [x] Uporządkować UX scrollowania
  - Mamy kilka mechanizmów przewijania naraz (`ScrollToTopOnNavigate`, `ScrollToTop`, dodatkowe `window.scrollTo` w `BlogPost`)
  - Warto zostawić jeden spójny mechanizm nawigacyjny

- [x] Uspójnić copy i daty stałe
  - `Footer` ma statyczny rok `2025`
  - Dobrze przejść na rok dynamiczny

- [x] Przenieść style inline z komponentów do CSS
  - Dotyczy m.in. `Blog.jsx`, `BlogPost.jsx`, `ProjectDetails.jsx`
  - Cel: jeden styl systemowy (łatwiejsze utrzymanie, theming, porządek)

- [x] Uspójnić a11y/i18n dla etykiet pomocniczych
  - Część `aria-label` i `title` jest hardcoded po angielsku i poza i18n
  - `Navbar` ma pusty element `.logo` z `aria-label`, który nie wnosi treści
  - Cel: semantyka i dostępność bez “martwych” elementów

## Redesign (gałąź dev, 2026-11)

- [x] Nowy wygląd: terminal / IDE, fiolet .NET, JetBrains Mono
- [x] SEO: jeden `<Seo />` na stronę (naprawiony canonical/tytuł strony głównej), strony projektów w sitemapie
- [x] `/dev/` z `noindex` i `Disallow: /dev/` w robots.txt
- [x] Polski jako język domyślny, `lang` dokumentu zgodny z wybranym językiem
- [x] Miniatury wpisów skompresowane (PNG 1,5 MB → JPG ~150 KB), nowy obrazek OG
- [x] Font Awesome z CDN zastąpiony ikonami SVG
- [ ] Uzupełnić `CONTACT_EMAIL` w `src/config/site.js` (pusty = ikona maila ukryta)
- [ ] Prerender stron (np. React Router 7 `prerender` lub vite-react-ssg), żeby podstrony nie zwracały HTTP 404 i miały podglądy linków
- [ ] Sprawdzić link `productUrl` w `hacomponents.json` (repo `dihor-ha-components` może nie istnieć)
- [ ] Rozważyć dodanie projektów open source: Dihor.GameKit, dihor-glass-cards, dihor-ha-background

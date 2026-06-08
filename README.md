# Restaurant Moselblick — Demo

Statische Demo-Website für eine moderne Mosel-Weinstube.
Portfolio-/Beweisstück für **timoromeo.services**.

## Tech
Reines HTML, CSS, Vanilla JS — **kein Build-Step**. Direkt auf Vercel deploybar.

```
index.html        ← Markup + SEO/Meta/Open-Graph + Schema.org
css/style.css     ← Styles (Branding-Variablen ganz oben)
js/main.js        ← Scroll-Reveals, Nav, Formular (Vanilla JS)
assets/           ← Platz für eigene Bilder
```

## Deployment (Zero-Config auf Vercel)
1. Ordner in ein GitHub-Repo pushen.
2. Auf [vercel.com](https://vercel.com) „New Project“ → Repo wählen → **Deploy**.
   Kein Framework, keine Settings nötig (`index.html` liegt im Root).
3. Bei jedem Push deployt Vercel automatisch neu.

## In 5 Minuten umbranden
Alles Kundenspezifische ist zentral:

- **Farben & Fonts** → oben in `css/style.css` im `:root`-Block (Variablen).
- **Restaurantname** → Variablen-Idee; im Markup such & ersetze „Moselblick“.
- **Texte, Gerichte, Preise** → direkt in `index.html`.
- **Bilder** → aktuell Unsplash-Links (freie Lizenz), im Code mit
  `BILD AUSTAUSCHEN` markiert. Eigene Fotos nach `assets/` legen und Pfad ersetzen.
- **SEO** → `<title>`, `<meta name="description">`, Open-Graph und das
  `application/ld+json`-Schema oben in `index.html` anpassen.

## Hinweise
- Das Reservierungsformular ist **nur Frontend** (kein Versand). Für echten
  Betrieb an Formspree, Supabase o. Ä. anbinden — Stelle ist in `js/main.js` markiert.
- Karte: OpenStreetMap-Embed ohne API-Key. Für Kunden ggf. Google-Maps-Embed.
- `prefers-reduced-motion` wird respektiert, Bilder sind `lazy`-geladen.

---
Website by [timoromeo.services](https://timoromeo.services)

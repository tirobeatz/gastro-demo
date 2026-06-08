/* =================================================================
   RESTAURANT MOSELBLICK — main.js
   Reines Vanilla JS, keine Bibliotheken. Vier kleine Aufgaben:
   1) Scroll-Reveals (Elemente sanft einblenden)
   2) Sticky-Nav-Zustand beim Scrollen
   3) Mobiles Menü öffnen/schließen
   4) Reservierungsformular: Frontend-Feedback
   ================================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ===============================================================
     1) SCROLL-REVEALS via IntersectionObserver
     Beobachtet alle .reveal-Elemente. Sobald eines ins Sichtfeld
     kommt, bekommt es .is-visible → CSS blendet es (gestaffelt) ein.
     Performanter als ein scroll-Listener und sehr leichtgewichtig.
     =============================================================== */
  const revealEls = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // nur einmal animieren
      }
    });
  }, {
    threshold: 0.12,           // 12 % sichtbar → auslösen
    rootMargin: "0px 0px -8% 0px"
  });

  revealEls.forEach((el) => revealObserver.observe(el));


  /* ===============================================================
     2) STICKY-NAV: Hintergrund einblenden, sobald gescrollt wird
     =============================================================== */
  const nav = document.getElementById("nav");

  const onScroll = () => {
    if (window.scrollY > 40) {
      nav.classList.add("is-scrolled");
    } else {
      nav.classList.remove("is-scrolled");
    }
  };
  onScroll();                                  // Startzustand prüfen
  window.addEventListener("scroll", onScroll, { passive: true });


  /* ===============================================================
     3) MOBILES MENÜ
     =============================================================== */
  const toggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  const closeMenu = () => {
    toggle.classList.remove("is-open");
    mobileMenu.classList.remove("is-open");
    nav.classList.remove("is-menu-open");       // Nav-Balken wieder normal
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Menü öffnen");
    document.body.style.overflow = "";          // Scroll wieder freigeben
  };

  toggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("is-open");
    toggle.classList.toggle("is-open", isOpen);
    nav.classList.toggle("is-menu-open", isOpen);   // Nav-Balken ausblenden, solange offen
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Menü schließen" : "Menü öffnen");
    // Hintergrund-Scroll sperren, solange das Overlay offen ist
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  // Klick auf einen Menüpunkt → Overlay schließen
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // ESC-Taste schließt das Menü (Accessibility)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu.classList.contains("is-open")) {
      closeMenu();
    }
  });


  /* ===============================================================
     4) RESERVIERUNGSFORMULAR — nur Frontend
     Verhindert echtes Absenden, zeigt eine Bestätigung an.
     Für den Live-Betrieb hier an Formspree, Supabase o. Ä. anbinden.
     =============================================================== */
  const form = document.getElementById("resForm");
  const success = document.getElementById("resSuccess");

  if (form) {
    // Mindest-Datum = heute (keine Reservierung in der Vergangenheit)
    const dateInput = document.getElementById("date");
    if (dateInput) {
      dateInput.min = new Date().toISOString().split("T")[0];
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Browser-eigene Validierung nutzen
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      // Erfolgsmeldung zeigen, Formular zurücksetzen
      success.hidden = false;
      form.reset();
      success.scrollIntoView({ behavior: "smooth", block: "center" });

      // Meldung nach einigen Sekunden wieder ausblenden
      setTimeout(() => { success.hidden = true; }, 7000);
    });
  }

});

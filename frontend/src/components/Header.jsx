import { useEffect, useState } from "react";
import logo from "../assets/logo.png";

const SITE_URL = "https://www.saphyrtours.africa";

const NAV_LINKS = [
  { label: "Accueil", href: `${SITE_URL}/` },
  { label: "À propos", href: `${SITE_URL}/a-propos` },
  { label: "Nos services", href: `${SITE_URL}/nos-services` },
  { label: "Destinations", href: `${SITE_URL}/tourisme` },
  { label: "Formations", href: `${SITE_URL}/formations` },
  { label: "Contact", href: `${SITE_URL}/contact` },
];

const GraduationCapIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
    <path d="M22 10v6" />
    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
  </svg>
);

const MenuIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 6h16" />
    <path d="M4 12h16" />
    <path d="M4 18h16" />
  </svg>
);

const CloseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);

export default function Header({ submitted }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`site-header${scrolled || menuOpen ? " scrolled" : ""}`}>
        <div className="header-inner">
          <a href={SITE_URL} className="header-logo-link" aria-label="Saphyr Tours Africa — Accueil">
            <img src={logo} alt="Saphyr Tours Africa" className="header-logo-img" />
          </a>

          <nav className="header-nav" aria-label="Navigation principale">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="header-nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a href={`${SITE_URL}/login`} className="btn-student">
              <GraduationCapIcon />
              <span>Espace Étudiant</span>
            </a>
            <a href="#reservation-form" className="btn-reserve">
              Réserver
            </a>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {menuOpen && (
          <div className="mobile-drawer">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-drawer-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="mobile-drawer-actions">
              <a
                href={`${SITE_URL}/login`}
                className="btn-student"
                onClick={() => setMenuOpen(false)}
              >
                <GraduationCapIcon />
                <span>Espace Étudiant</span>
              </a>
              <a
                href="#reservation-form"
                className="btn-reserve"
                onClick={() => setMenuOpen(false)}
              >
                Réserver un vol
              </a>
            </div>
          </div>
        )}
      </header>

      <section className="hero-banner">
        <div className="hero-inner">
          <p className="hero-eyebrow">Billetterie &amp; Voyages</p>
          <h1 className="hero-title">
            {submitted ? "Demande enregistrée" : "Réservation de Vol"}
          </h1>
          <p className="hero-subtitle">
            {submitted
              ? "Merci pour votre confiance. Nos conseillers traitent votre demande dans les plus brefs délais."
              : "Voyagez à travers l'Afrique et le monde en toute sérénité avec Saphyr Tours Africa."}
          </p>
          <nav className="hero-breadcrumb" aria-label="Fil d'Ariane">
            <a href={SITE_URL}>Accueil</a>
            <ChevronRightIcon />
            <span className="hero-breadcrumb-current">Réservation de Vol</span>
          </nav>
        </div>
      </section>
    </>
  );
}

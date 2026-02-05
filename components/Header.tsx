"use client";

import { useState } from "react";
import styles from "./Header.module.css";

const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#instalaciones", label: "Instalaciones" },
  { href: "#planes", label: "Planes" },
  { href: "#horarios", label: "Horarios" },
  { href: "#contacto", label: "Contacto" },
  { href: "#ubicacion", label: "Ubicación" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a href="#inicio" className={styles.logo}>
          K&apos;umara <span>Fitness Gym</span>
        </a>
        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={styles.navLink}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#planes"
            className={styles.cta}
            onClick={() => setMenuOpen(false)}
          >
            Únete
          </a>
        </nav>
        <button
          type="button"
          className={styles.burger}
          aria-label="Abrir menú"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

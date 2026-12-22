"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "@/public/assets/img/logo-black-a.png";
import "bootstrap-icons/font/bootstrap-icons.css";

const navLinks = [
  {
    title: "Soluciones",
    href: "/#product"
  },
  {
    title: "Proyectos",
    href: "/proyectos/"
  },
  {
    title: "Precios",
    href: "/precios/"
  },
  {
    title: "Nosotros",
    href: "/nosotros/"
  }
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className="fixed top-0 right-0 left-0 bg-[var(--bg)] z-50 border-b border-black/5"
      onKeyDown={(e) => {
        if (e.key === "Escape") closeMenu();
      }}
    >

      <div className="container flex items-center justify-between gap-4 py-4">

        {/* Logo */}
        <Link
          href="/"
          aria-label="Flat latte - Inicio"
          onClick={closeMenu}
          className="flex items-center gap-3 shrink-0"
        >
          <Image
            src={logo}
            alt="Flat latte"
            width={50}
            height={50}
            className="w-[45px] lg:w-[50px] h-auto"
            loading="eager"
          />

          <span className="brand hidden lg:block whitespace-nowrap">
            Flat latte
          </span>
        </Link>

        {/* Navegación de escritorio */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-5 xl:gap-8 text-sm"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:opacity-60 transition whitespace-nowrap"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        {/* Botones */}
        <div className="flex items-center gap-3">

          <Link
            href="/#contact"
            onClick={closeMenu}
            className="btn btn-primary whitespace-nowrap"
          >
            Hablemos
          </Link>

          {/* Menú móvil */}
          <button
            type="button"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex items-center justify-center w-10 h-10 shrink-0 cursor-pointer"
          >
            <i
              className={`bi ${
                menuOpen ? "bi-x-lg" : "bi-list"
              } text-2xl`}
              aria-hidden="true"
            />
          </button>

        </div>

      </div>

      {/* Navegación desplegable móvil */}
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Navegación móvil"
          className="lg:hidden bg-[var(--bg)] border-t border-black/10 shadow-sm"
        >

          <div className="container py-3">

            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="flex items-center justify-between py-4 border-b border-black/5 last:border-0"
              >
                <span>{item.title}</span>

                <i
                  className="bi bi-chevron-right text-xs opacity-50"
                  aria-hidden="true"
                />
              </Link>
            ))}

          </div>

        </nav>
      )}

    </header>
  );
}
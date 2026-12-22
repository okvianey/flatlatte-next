"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "@/public/assets/img/logo-black-a.png";
import "bootstrap-icons/font/bootstrap-icons.css";

const navLinks = [
  {
    title: "Beneficios",
    href: "/socios/#beneficios",
  },
  {
    title: "Tarifas",
    href: "/socios/#tarifas",
  },
  {
    title: "Cómo funciona",
    href: "/socios/#como-funciona",
  },
  {
    title: "FAQ",
    href: "/socios/#faq",
  },
];

export default function HeaderSocios() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className="fixed top-0 right-0 left-0 z-50
        border-b border-black/5
        bg-[#FAF8F4]/95 backdrop-blur-md"
      onKeyDown={(e) => {
        if (e.key === "Escape") closeMenu();
      }}
    >

      <div className="container flex items-center
        justify-between gap-4 py-4">

        {/* Logo */}
        <Link
          href="/socios/"
          aria-label="Flat latte - Programa de colaboradores"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-3"
        >
          <Image
            src={logo}
            alt="Flat latte"
            width={60}
            height={60}
            className="h-auto w-[40px] lg:w-[50px]"
            loading="eager"
          />

          <div className="flex flex-col">
            <span className="brand whitespace-nowrap">
              flat latte
            </span>

            <span className="mt-1 text-[10px]
              tracking-wide text-[#88644F] sm:text-xs">
              Colaboradores
            </span>
          </div>
        </Link>

        {/* Navegación de escritorio */}
        <nav
          aria-label="Navegación de colaboradores"
          className="hidden items-center gap-5 text-sm
            lg:flex xl:gap-8"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap transition-colors
                hover:text-[#88644F]"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        {/* CTA y menú móvil */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* CTA escritorio */}
          <Link
            href="/socios/#contacto-socios"
            onClick={closeMenu}
            className="hidden items-center gap-3
              whitespace-nowrap rounded-[2px]
              border-2 border-[#4B2E23]
              bg-[#4B2E23] px-6 py-3 text-sm
              font-medium text-white transition-colors
              hover:border-[#694438] hover:bg-[#694438]
              lg:inline-flex"
          >
            Quiero colaborar

            <i
              className="bi bi-arrow-up-right"
              aria-hidden="true"
            />
          </Link>

          {/* Botón menú móvil */}
          <button
            type="button"
            aria-label={
              menuOpen ? "Cerrar menú" : "Abrir menú"
            }
            aria-expanded={menuOpen}
            aria-controls="socios-mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 shrink-0 cursor-pointer
              items-center justify-center lg:hidden"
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

      {/* Navegación móvil */}
      {menuOpen && (
        <nav
          id="socios-mobile-menu"
          aria-label="Navegación móvil de colaboradores"
          className="border-t border-black/10
            bg-[#FAF8F4] shadow-sm lg:hidden"
        >

          <div className="container py-4">

            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="flex items-center justify-between
                  border-b border-black/5 py-4 text-base"
              >
                <span>{item.title}</span>

                <i
                  className="bi bi-chevron-right
                    text-xs opacity-50"
                  aria-hidden="true"
                />
              </Link>
            ))}

            {/* CTA móvil */}
            <Link
              href="/socios/#contacto-socios"
              onClick={closeMenu}
              className="mt-6 flex w-full items-center
                justify-center gap-3 rounded-[2px]
                bg-[#4B2E23] px-6 py-4 text-sm
                font-medium text-white transition-colors
                hover:bg-[#694438]"
            >
              Quiero colaborar

              <i
                className="bi bi-arrow-up-right"
                aria-hidden="true"
              />
            </Link>

            {/* Regresar a la página principal */}
            <Link
              href="/"
              onClick={closeMenu}
              className="mt-5 flex items-center justify-center
                gap-2 text-xs text-[#77665B]
                transition-colors hover:text-[#4B2E23]"
            >
              <i
                className="bi bi-arrow-left"
                aria-hidden="true"
              />

              Volver a Flat latte
            </Link>

          </div>

        </nav>
      )}

    </header>
  );
}
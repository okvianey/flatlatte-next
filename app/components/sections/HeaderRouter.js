"use client";

import { usePathname } from "next/navigation";

import Header from "./Header";
import HeaderSocios from "./HeaderSocios";

export default function HeaderRouter() {
  const pathname = usePathname() || "";

  const isSociosPage =
    pathname === "/socios" ||
    pathname.startsWith("/socios/");

  return isSociosPage ? <HeaderSocios /> : <Header />;
}
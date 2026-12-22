"use client";

import { usePathname } from "next/navigation";

export default function FooterRouter({
  mainFooter,
  sociosFooter,
}) {
  const pathname = usePathname() || "";

  const isSociosPage =
    pathname === "/socios" ||
    pathname.startsWith("/socios/");

  return isSociosPage ? sociosFooter : mainFooter;
}
import Image from "next/image";
import logo from "@/public/assets/img/logo-black-a.png";

export default function BrandIcon({
  variant = "dark",
  className = "w-10",
  eager = false,
}) {
  return (
    <Image
      src={logo}
      alt=""
      loading={eager ? "eager" : "lazy"}
      className={`
        block h-auto shrink-0
        ${variant === "light" ? "brightness-0 invert" : ""}
        ${className}
      `}
    />
  );
}
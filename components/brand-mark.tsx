import Image from "next/image";
import Link from "next/link";

type BrandMarkProps = {
  background?: "dark" | "light";
  priority?: boolean;
};

export function BrandMark({ background = "dark", priority = false }: BrandMarkProps) {
  const logo = background === "dark"
    ? "/brand/genovity-logo-dark.svg"
    : "/brand/genovity-logo-light.svg";

  return (
    <Link className={`brand-mark brand-mark-${background}`} href="/" aria-label="Genovity home">
      <Image
        className="brand-mark-image"
        src={logo}
        width={607}
        height={180}
        alt="Genovity — Genuinely Innovative"
        priority={priority}
      />
    </Link>
  );
}

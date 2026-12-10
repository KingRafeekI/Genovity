import Image from "next/image";
import Link from "next/link";

type BrandMarkProps = {
  background?: "dark" | "light";
  priority?: boolean;
};

export function BrandMark({ background = "dark", priority = false }: BrandMarkProps) {
  // Use the supplied original navy-and-burgundy artwork on a white field.
  // The SVG itself is never recolored, filtered, or modified.
  return (
    <Link className={`brand-mark brand-mark-${background}`} href="/" aria-label="Genovity home">
      <Image
        className="brand-mark-image"
        src="/brand/genovity-logo-light.svg"
        width={607}
        height={180}
        alt="Genovity — Genuinely Innovative"
        priority={priority}
      />
    </Link>
  );
}

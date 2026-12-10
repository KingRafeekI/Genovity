import Link from "next/link";

/**
 * Temporary text lockup only. Replace with the supplied original Genovity
 * logo assets when the approved dark and light files are added.
 * Do not redraw or trace the logo in code.
 */
export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <Link className={light ? "wordmark wordmark-light" : "wordmark"} href="/" aria-label="Genovity home">
      GENOVITY
      <span>GENUINELY INNOVATIVE</span>
    </Link>
  );
}

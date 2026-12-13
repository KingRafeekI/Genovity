import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you asked for is not here. Return to the Genovity homepage or contact us.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="page-hero not-found-page">
      <div className="container">
        <p className="eyebrow">404 / PAGE NOT FOUND</p>
        <h1>This page isn’t where it should be.</h1>
        <p>The address may have changed or the page may no longer be available.</p>
        <Link className="button button-primary" href="/">Return to homepage</Link>
      </div>
    </section>
  );
}

import Link from "next/link";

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

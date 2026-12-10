import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link className="wordmark wordmark-light" href="/" aria-label="Genovity home">
            GENOVITY
            <span>GENUINELY INNOVATIVE</span>
          </Link>
          <p className="footer-description">Software engineering and delivery from Cairo, Egypt.</p>
        </div>
        <div>
          <h2>Company</h2>
          <Link href="/about/">About</Link>
          <Link href="/team/">Team</Link>
          <Link href="/blog/">Blog</Link>
        </div>
        <div>
          <h2>Services</h2>
          <Link href="/services/">All services</Link>
          <Link href="/products/">Products</Link>
          <Link href="/contact/">Contact</Link>
        </div>
        <div>
          <h2>Legal</h2>
          <Link href="/privacy/">Privacy</Link>
          <p>Building 225, 6th Touristic Zone,<br />6th of October City, Cairo, Egypt.</p>
          <a href="tel:+20238251849">+202 38 25 18 49</a>
          <a href="tel:+201002233513">0100 223 3513</a>
        </div>
      </div>
      <div className="container footer-bottom">© {new Date().getFullYear()} Genovity. All rights reserved.</div>
    </footer>
  );
}

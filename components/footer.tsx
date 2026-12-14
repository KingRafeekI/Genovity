import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <BrandMark background="dark" />
          <p className="footer-description">Software engineering and delivery from Cairo, Egypt.</p>
        </div>
        <div><h2>Company</h2><Link href="/about/">About</Link><Link href="/how-we-work/">How we work</Link><Link href="/team/">Team</Link><Link href="/blog/">Insights</Link></div>
        <div><h2>Explore</h2><Link href="/services/">Services</Link><Link href="/products/">Products</Link><Link href="/contact/">Contact</Link></div>
        <div>
          <h2>Find us</h2>
          <p>Building 225, 6th Touristic Zone,<br />6th of October City, Cairo, Egypt.</p>
          <a href="tel:+20238251849">+202 38 25 18 49</a>
          <a href="tel:+201002233513">0100 223 3513</a>
          <a href="mailto:info@genovity.com">info@genovity.com</a>
          <Link href="/privacy/">Privacy</Link>
        </div>
      </div>
      <div className="container footer-bottom">© 2026 Genovity. All rights reserved.</div>
    </footer>
  );
}

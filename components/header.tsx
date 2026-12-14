"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, BriefcaseBusiness, Layers3, Building2, UsersRound, Mail, ArrowUpRight, Workflow } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { LINKEDIN_URL, LinkedInMark } from "@/components/linkedin-link";

const links = [
  { href: "/services/", label: "Services", icon: BriefcaseBusiness },
  { href: "/products/", label: "Products", icon: Layers3 },
  { href: "/about/", label: "About", icon: Building2 },
  { href: "/how-we-work/", label: "How we work", icon: Workflow },
  { href: "/team/", label: "Team", icon: UsersRound },
  { href: "/contact/", label: "Contact", icon: Mail },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={`site-header header-light${scrolled ? " is-scrolled" : ""}`}>
      <div className="header-inner container">
        <BrandMark background="light" priority />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(({ href, label, icon: Icon }) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}><Icon size={15} aria-hidden="true" />{label}</Link>)}
          <a className="header-social" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="Genovity on LinkedIn (opens in a new tab)"><LinkedInMark size={20} /></a>
          <Link className="button button-primary header-cta" href="/contact/">Book a call <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </nav>
        <button className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav id="mobile-navigation" className={`mobile-nav${open ? " is-open" : ""}`} aria-label="Mobile navigation" aria-hidden={!open} inert={!open}>
        {links.map(({ href, label, icon: Icon }) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}><Icon size={19} aria-hidden="true" />{label}<ArrowUpRight size={17} aria-hidden="true" /></Link>)}
        <a href="tel:+20238251849">+202 38 25 18 49</a>
        <a className="mobile-nav-social" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="Genovity on LinkedIn (opens in a new tab)"><LinkedInMark size={20} /><span>LinkedIn</span></a>
        <Link className="button button-primary" href="/contact/" onClick={() => setOpen(false)}>Book a call</Link>
      </nav>
    </header>
  );
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
const links = [
  { href: "/portfolio", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/apps", label: "Interactive apps" },
];
export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <div className="page-container nav-inner">
        <Link
          className="personal-brand"
          href="/"
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark" aria-hidden="true">
            sl.
          </span>
          <span>
            Scott LeDuc<small>Decision Layer</small>
          </span>
        </Link>
        <div className="desktop-nav">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname.startsWith(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Link
            className="nav-contact"
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
          >
            Let&apos;s talk
          </Link>
        </div>
        <button
          ref={toggle}
          className="mobile-menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div
          id="mobile-navigation"
          className="mobile-navigation page-container"
        >
          {[
            ...links,
            { href: "/case-studies", label: "Case study archive" },
            { href: "/contact", label: "Get in touch" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname.startsWith(link.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { ContactPopup } from "@/components/contact-popup";
import { studioEmail } from "@/data/site";

const links = [
  { to: "/villas", label: "Houses" },
  { to: "/practice", label: "Practice" },
  { to: "/faq", label: "Questions" },
  { to: "/setup", label: "Setup" },
  { to: "/about", label: "Studio" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <>
      <header className="topbar">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          Dynalite Consulting
        </Link>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "nav is-open" : "nav"}>
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              aria-current={pathname === link.to || pathname.startsWith(`${link.to}/`) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </header>
      <p className="demo-note">
        Programming for private houses. The three studies follow the house pages at{" "}
        <a href="https://marijana.pages.dev/">marijana.pages.dev</a>. They are examples, not listings.
      </p>
      <main>{children}</main>
      <ContactPopup />
      <footer className="site-footer">
        <p className="brand">Dynalite Consulting</p>
        <p>Signify Dynalite, programmed for luxury villas. Fifteen years of software, applied to houses.</p>
        <nav>
          {links.map((link) => (
            <Link key={link.to} to={link.to}>
              {link.label}
            </Link>
          ))}
          <Link to="/terms">Terms</Link>
          <Link to="/privacy">Privacy</Link>
        </nav>
        <p className="fine">
          David Radszuweit ·{" "}
          <a href="https://www.linkedin.com/in/catalyser/">LinkedIn</a>
          {" · "}
          <a href={`mailto:${studioEmail}`}>{studioEmail}</a>
          . The direct number is sent by email after you write. It is not listed here.
        </p>
      </footer>
    </>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import SignatureLogo from "./SignatureLogo";

const links = ["Home", "About", "Experience", "Research", "Projects", "Creative", "Contact"];
export default function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const markInternalNavigation = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a[href]");
      if (link instanceof HTMLAnchorElement && link.origin === window.location.origin) {
        sessionStorage.setItem("ka-internal-navigation", "1");
      }
    };
    const markHistoryNavigation = () => sessionStorage.setItem("ka-internal-navigation", "1");
    const clearNavigationMarker = () => sessionStorage.removeItem("ka-internal-navigation");
    document.addEventListener("click", markInternalNavigation);
    window.addEventListener("popstate", markHistoryNavigation);
    window.addEventListener("beforeunload", clearNavigationMarker);
    return () => {
      document.removeEventListener("click", markInternalNavigation);
      window.removeEventListener("popstate", markHistoryNavigation);
      window.removeEventListener("beforeunload", clearNavigationMarker);
    };
  }, []);
  return <header className="site-header">
    <Link className="site-brand" href="/" aria-label="Kainat Adeel, home"><SignatureLogo className="brand-mark" /><span>KAINAT ADEEL</span></Link>
    <button className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? "Close −" : "Menu +"}</button>
    <nav id="main-nav" className={`site-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
      {links.map((label) => { const href = label === "Home" ? "/" : `/${label.toLowerCase()}`; return <Link key={label} href={href} aria-current={path === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>; })}
    </nav>
  </header>;
}

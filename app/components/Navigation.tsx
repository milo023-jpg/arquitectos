"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export function Navigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      setScrolled(!isHome || window.scrollY >= heroHeight);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const textColor = scrolled || !isHome ? "text-[var(--ink)]" : "text-white";
  const subtitleColor = scrolled || !isHome ? "text-[var(--ink-soft)]" : "text-white/60";
  const linkColor = scrolled || !isHome ? "text-[var(--ink-soft)]" : "text-white/70";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-start p-6 md:p-10 pointer-events-none">
      <div className="pointer-events-auto">
        <Link 
          href="/" 
          className={`font-heading text-2xl tracking-wide hover:text-[var(--accent)] transition-colors ${textColor}`}
        >
          Atelier Norte
        </Link>
        <span className={`text-[10px] uppercase tracking-[0.3em] block ${subtitleColor}`}>
          Arquitectura
        </span>
      </div>
      <div className={`flex gap-5 md:gap-6 text-[11px] uppercase tracking-[0.15em] pointer-events-auto ${linkColor}`}>
        {[
          ["Inicio", "/"],
          ["Proyectos", "/proyectos"],
          ["Servicios", "/servicios"],
          ["Estudio", "/nosotros"],
          ["Contacto", "/contacto"],
        ].map(([label, href]) => (
          <Link
            key={href}
            href={href}
            className="hover:text-[var(--accent)] transition-colors"
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
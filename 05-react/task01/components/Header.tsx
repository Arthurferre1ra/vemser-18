"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Icon from "./Icon";

const links = [
  { href: "/", label: "Início" },
  { href: "/transpilacao", label: "Transpilação" },
  { href: "/react-vite", label: "React + Vite" },
  { href: "/nextjs", label: "Next.js" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)} aria-label="StackLab, início">
          <span className="brand-mark"><Icon name="stack" /></span>
          <span>Stack<span className="brand-accent">Lab</span></span>
        </Link>
        <button className="menu-toggle" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} />
        </button>
        <nav id="main-nav" aria-label="Navegação principal" className={open ? "main-nav is-open" : "main-nav"}>
          {links.map(({ href, label }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={pathname === href ? "page" : undefined} className={pathname === href ? "nav-link active" : "nav-link"}>{label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

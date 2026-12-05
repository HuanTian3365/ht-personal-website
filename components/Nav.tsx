"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { GITHUB_URL } from "@/lib/site";
import { profile } from "@/lib/content";

const NAV = [
  { key: "home", label: "首页", href: "/" },
  { key: "projects", label: "项目", href: "/projects" },
  { key: "blog", label: "博客", href: "/blog" },
];

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.26 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

export default function Nav() {
  const pathname = usePathname();
  const [mode, setMode] = useState<"dark" | "light">("dark");
  const [solid, setSolid] = useState(false);
  const [showBrand, setShowBrand] = useState(false);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("theme") as
      | "dark"
      | "light"
      | null;
    const saved =
      param ?? ((localStorage.getItem("ht-theme") as "dark" | "light" | null) ?? "dark");
    setMode(saved);
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 20);
      setShowBrand(window.scrollY > window.innerHeight - 72);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function toggle() {
    const next = mode === "dark" ? "light" : "dark";
    setMode(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("ht-theme", next);
    } catch {}
  }

  return (
    <header className={`nav${solid ? " solid" : ""}`}>
      <div className="nav-inner">
        <Link href="/" className={`nav-left${showBrand ? "" : " is-hidden"}`} aria-hidden={!showBrand}>
          <Image
            src="/avatar.png"
            alt={`${profile.nameCn}的头像`}
            width={28}
            height={28}
            className="nav-avatar"
            priority
          />
          <span className="nav-name">{profile.nameCn}</span>
          <span className="nav-quote">“{profile.quote}”</span>
        </Link>
        <div className="nav-right">
          <nav className="nav-links">
            {NAV.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link key={item.key} href={item.href} className={active ? "active" : ""}>
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <a
            className="nav-icon"
            href={GITHUB_URL}
            aria-label="GitHub"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GithubIcon />
          </a>
          <button
            className="nav-icon"
            onClick={toggle}
            aria-label={mode === "dark" ? "切换到浅色" : "切换到深色"}
          >
            {mode === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}

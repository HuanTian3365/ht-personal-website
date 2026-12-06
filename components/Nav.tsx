"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { GITHUB_URL } from "@/lib/site";
import { profile } from "@/lib/content";

// 顶部导航 pill 已隐藏：其中只剩「首页」一项，留着会显示成一个空的圆角胶囊。
// 恢复时取消下面 NAV 的注释，并把 Nav() 里注释掉的 <nav> 块和 usePathname 一并放回。
// const NAV = [
//   { key: "home", label: "首页", href: "/" },
//   // 临时隐藏 /projects 与 /blog（对应目录已改为 app/_projects、app/_blog），恢复时重新加回：
//   // { key: "projects", label: "项目", href: "/projects" },
//   // { key: "blog", label: "博客", href: "/blog" },
// ];

type Theme = "dark" | "light";

function subscribeTheme(onChange: () => void) {
  window.addEventListener("ht-theme-change", onChange);
  return () => window.removeEventListener("ht-theme-change", onChange);
}

function getThemeSnapshot(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerThemeSnapshot(): Theme {
  return "dark";
}

const focusRing =
  "focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent";

const iconClass = "block size-4 max-[560px]:size-3.5";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass}>
      <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.26 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      className={iconClass}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass}>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

export default function Nav() {
  // 导航 pill 隐藏后 usePathname 不再使用，恢复导航时同步解开下面的注释。
  // const pathname = usePathname();
  const mode = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const [solid, setSolid] = useState(false);
  const [showBrand, setShowBrand] = useState(false);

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
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("ht-theme", next);
    } catch {}
    window.dispatchEvent(new Event("ht-theme-change"));
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-page/70 backdrop-blur-md transition-[border-color,background-color] duration-300 ${
        solid ? "border-line" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-site items-center justify-between gap-4 px-[30px] py-4 max-[560px]:px-5 max-[560px]:py-3.5">
        <Link
          href="/"
          className={`flex min-w-0 items-center gap-2.5 text-ink transition-[opacity,transform] duration-[350ms] ${focusRing} ${
            showBrand ? "" : "pointer-events-none -translate-y-1.5 opacity-0"
          }`}
          aria-hidden={showBrand ? undefined : true}
          inert={!showBrand}
          tabIndex={showBrand ? undefined : -1}
        >
          <Image
            src="/avatar.png"
            alt={`${profile.nameCn}的头像`}
            width={28}
            height={28}
            preload
            className="size-7 shrink-0 rounded-full object-cover"
          />
          <span className="text-sm font-bold whitespace-nowrap">{profile.nameCn}</span>
          <span className="max-w-[300px] overflow-hidden text-xs text-ellipsis whitespace-nowrap text-muted italic max-[1024px]:hidden">
            “{profile.quote}”
          </span>
        </Link>
        <div className="flex items-center gap-3 max-[560px]:gap-2">
          {/* 导航 pill 已隐藏（原本只剩「首页」一项，空容器会留下一个空圆角框）。
              恢复时取消这段注释，并同时恢复文件顶部的 NAV、usePathname 导入和 pathname 变量。
          <nav className="inline-flex items-center gap-1 rounded-full border border-line bg-card p-1">
            {NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/" || pathname === "/home"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`rounded-full px-[15px] py-[5px] text-[13.5px] leading-[1.15] font-medium transition-colors max-[820px]:px-3 max-[820px]:py-1 max-[560px]:px-2 max-[560px]:py-1 max-[560px]:text-xs ${focusRing} ${
                    active
                      ? "bg-accent text-accent-ink"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          */}
          <a
            className={`inline-flex size-[34px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-2 bg-transparent text-muted transition-colors hover:border-accent hover:text-accent max-[560px]:size-[30px] ${focusRing}`}
            href={GITHUB_URL}
            aria-label="GitHub"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GithubIcon />
          </a>
          <button
            type="button"
            className={`inline-flex size-[34px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-2 bg-transparent text-muted transition-colors hover:border-accent hover:text-accent max-[560px]:size-[30px] ${focusRing}`}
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

import Image from "next/image";
import Link from "next/link";
import { profile } from "@/lib/content";
import { GITHUB_URL } from "@/lib/site";

const focusRing =
  "focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent";

const cta =
  `inline-flex items-center justify-center rounded-[10px] px-7 py-[9.6px] text-sm font-semibold transition duration-200 ${focusRing}`;

const ghostCta =
  `${cta} border border-line-2 bg-transparent text-ink hover:border-accent hover:text-accent`;

export default function Hero() {
  return (
    <section
      id="s-hero"
      className="flex min-h-svh items-center justify-center bg-page px-6 py-20 text-ink"
    >
      <div className="flex w-full max-w-[720px] flex-col items-center text-center">
        <Image
          src="/avatar.png"
          alt={`${profile.nameCn}的头像`}
          width={116}
          height={116}
          preload
          className="mb-6 size-[116px] rounded-full bg-card object-cover shadow-[0_16px_44px_-16px_rgba(0,0,0,0.6)]"
        />

        <h1 className="m-0 text-[clamp(2.4rem,6.2vw,4.1rem)] leading-[0.98] font-bold tracking-[-0.03em] text-ink">
          {profile.nameCn}
        </h1>

        <p className="mt-4 text-[13px] tracking-[0.32em] text-muted uppercase">
          {profile.nameEn}
        </p>

        <p className="mt-5 text-[15px] text-muted">独立开发者 / AI全栈开发</p>

        <p className="mt-4 text-[15px] text-faint italic">“{profile.quote}”</p>

        <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/projects"
            className={`${cta} bg-accent text-accent-ink hover:brightness-[1.06]`}
          >
            查看作品
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={ghostCta}
          >
            GitHub
          </a>
          <Link href="/blog" className={ghostCta}>
            博客
          </Link>
        </div>
      </div>
    </section>
  );
}

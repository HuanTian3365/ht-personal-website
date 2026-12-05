import Link from "next/link";
import { getFeaturedRepos } from "@/lib/github";
import { GITHUB_REPOS_URL } from "@/lib/site";

const focusRing =
  "focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent";

const flow = "relative flex min-h-svh items-center overflow-hidden border-t border-line scroll-mt-[72px]";
const flowInner =
  "relative z-[2] mx-auto w-full max-w-site px-[30px] max-[560px]:px-5";
const aboutHead = "mb-10";
const kick = "font-mono text-xs tracking-[0.15em] text-accent";
const secTitle =
  "mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold tracking-[-0.02em]";
const actionBase = `rounded-full px-6 py-[11px] text-sm font-semibold transition-colors ${focusRing}`;

export default async function FeaturedRepos() {
  const repos = await getFeaturedRepos();

  return (
    <section className={flow} id="s-projects">
      <div className={flowInner}>
        <div className={aboutHead}>
          <span className={kick}>FEATURED</span>
          <h2 className={secTitle}>精选作品</h2>
        </div>

        <div className="grid grid-cols-3 gap-4 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
          {repos.map((r) => (
            <article
              className="flex min-h-[178px] flex-col rounded-xl border border-line bg-card p-5 transition-[transform,border-color,background-color] duration-200 hover:-translate-y-[3px] hover:border-line-2 hover:bg-card-hi"
              key={r.name}
            >
              <div className="flex items-start justify-between gap-2.5">
                <h3 className="m-0 text-base leading-[1.35] font-semibold tracking-[-0.01em] break-words">
                  {r.name}
                </h3>
                <div className="flex shrink-0 gap-2.5 text-xs text-muted tabular-nums">
                  <span className="inline-flex items-center gap-[3px]" aria-label={`${r.stars} stars`}>
                    <span aria-hidden="true">★</span>
                    {r.stars}
                  </span>
                  <span className="inline-flex items-center gap-[3px]" aria-label={`${r.forks} forks`}>
                    <span aria-hidden="true">⑂</span>
                    {r.forks}
                  </span>
                </div>
              </div>
              <p className="mt-3 flex-1 text-[13px] leading-[1.65] text-muted">{r.desc}</p>
              <div className="mt-4 flex items-center justify-between gap-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {r.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[rgba(47,230,166,0.22)] bg-[rgba(47,230,166,0.08)] px-2 py-0.5 text-[11px] text-[#cdeee1]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  className={`inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-line-2 text-ink transition-colors hover:border-accent hover:text-accent ${focusRing}`}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`打开 ${r.name} 仓库`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="block size-4"
                  >
                    <path d="M5 12h13M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3.5">
          <a
            className={`${actionBase} border border-accent bg-accent text-accent-ink hover:border-[#4df0b5] hover:bg-[#4df0b5] hover:text-accent-ink`}
            href={GITHUB_REPOS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            在 GitHub 查看全部
          </a>
          <Link
            className={`${actionBase} border border-line-2 text-ink hover:border-accent hover:text-accent`}
            href="/projects"
          >
            查看全部
          </Link>
        </div>
      </div>
    </section>
  );
}

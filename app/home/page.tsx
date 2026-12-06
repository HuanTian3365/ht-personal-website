import { about, techGroups, knowledgeAreas, moreSections } from "@/lib/content";
import Hero from "@/components/Hero";
import FeaturedRepos from "@/components/FeaturedRepos";

const flowBase =
  "relative flex min-h-svh items-center overflow-hidden scroll-mt-[72px]";
const flow = `${flowBase} border-t border-line`;
const flowInner =
  "relative z-[2] mx-auto w-full max-w-site px-[30px] max-[560px]:px-5";
const aboutHead = "mb-10";
const kick = "font-mono text-xs tracking-[0.15em] text-accent";
const secTitle =
  "mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold tracking-[-0.02em]";
const colTitle = "mb-3.5 text-[13px] tracking-[0.02em] text-muted";

const levelStyles = {
  expert: {
    tag: "border-[rgba(47,230,166,0.5)] text-[#2fe6a6]",
    dot: "bg-[#2fe6a6]",
  },
  proficient: {
    tag: "border-[rgba(90,169,255,0.5)] text-[#5aa9ff]",
    dot: "bg-[#5aa9ff]",
  },
  familiar: {
    tag: "border-[rgba(242,179,61,0.5)] text-[#f2b33d]",
    dot: "bg-[#f2b33d]",
  },
} as const;

export default function HomePage() {
  return (
    <>
      {/* 1 · 全屏简介 */}
      <Hero />

      {/* 2 · 关于我 */}
      <section className={flow} id="s-intro">
        <div className={flowInner}>
          <div className={aboutHead}>
            <span className={kick}>ABOUT</span>
            <h2 className={secTitle}>关于我</h2>
          </div>
          <div className="grid grid-cols-[1.1fr_1fr] items-center gap-[60px] max-[900px]:grid-cols-1 max-[900px]:gap-[34px]">
            <div className="max-w-[560px]">
              <p className="m-0 max-w-[920px] text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.5] font-semibold tracking-[-0.01em]">
                {about.lead}
              </p>
              <p className="mt-6 indent-[2em] text-base leading-[1.85] text-muted">
                {about.body}
              </p>
            </div>
            <div>
              <div>
                <div className={colTitle}>技术栈</div>
                <div className="flex flex-col gap-3">
                  {techGroups.map((g) => (
                    <div className="flex items-start gap-3" key={g.label}>
                      <span className="min-w-[34px] shrink-0 pt-1 text-xs text-muted">
                        {g.label}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {g.items.map((t) => (
                          <span
                            key={t.name}
                            className={`inline-flex items-center gap-[7px] rounded-full border px-3 py-1 text-[12.5px] ${levelStyles[t.level].tag}`}
                            aria-label={`${t.name}（${t.level === "expert" ? "熟练" : t.level === "proficient" ? "掌握" : "了解"}）`}
                          >
                            <span
                              className={`size-[7px] rounded-full ${levelStyles[t.level].dot}`}
                            />
                            {t.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-[34px]">
                <div className={colTitle}>涉及知识范围</div>
                <div className="flex flex-wrap gap-2">
                  {knowledgeAreas.map((k) => (
                    <span
                      key={k}
                      className="rounded-lg border border-line bg-card px-3 py-1 text-[12.5px] text-muted"
                    >
                      {k}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 · 精选作品 */}
      <FeaturedRepos />

      {/* 3.5 · GitHub 数据：<GitHubData /> 已临时隐藏（组件仍保留在 components/GitHubData.tsx） */}

      {/* 4-6 · 更多介绍 3 屏 */}
      {moreSections.map((s, idx) => (
        <section
          className={idx === 0 ? flow : flowBase}
          key={s.no}
          id={`s-more-${s.no}`}
        >
          <div className={flowInner}>
            <div className={aboutHead}>
              <span className={kick}>{s.kick}</span>
              <h2 className={secTitle}>{s.title}</h2>
            </div>
            <p className="mb-8 max-w-[720px] text-[clamp(1rem,1.5vw,1.12rem)] leading-[1.8] text-muted">
              {s.lead}
            </p>
            <ul className="grid max-w-[860px] grid-cols-2 gap-x-[34px] gap-y-[22px] max-[820px]:grid-cols-1">
              {s.items.map((it) => (
                <li key={it.title} className="border-l-2 border-line-2 pl-3.5">
                  <span className="mb-1 block text-[15px] font-semibold">
                    {it.title}
                  </span>
                  <span className="text-[13.5px] leading-[1.65] text-muted">
                    {it.detail}
                  </span>
                </li>
              ))}
            </ul>
            {s.tags && (
              <div className="mt-[30px] flex flex-wrap gap-2.5">
                {s.tags.map((t) => (
                  <span
                    className="rounded-full border border-line-2 px-3.5 py-[5px] font-mono text-xs text-muted"
                    key={t}
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>
      ))}

      {/* 7 · 个人博客「最近写的」已临时隐藏：/blog 路由已停用，posts 数据仍在 lib/content.ts */}
    </>
  );
}

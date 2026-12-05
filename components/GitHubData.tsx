import type { CSSProperties } from "react";
import ContributionSnake from "@/components/ContributionSnake";

const STATS = [
  { num: "12", label: "公开仓库" },
  { num: "26", label: "累计 Stars" },
  { num: "8", label: "关注者" },
  { num: "6", label: "累计 Forks" },
];

const TECH = [
  { name: "TypeScript", pct: 30, color: "#3178C6", swatch: "bg-[#3178C6]" },
  { name: "Vue", pct: 22, color: "#41B883", swatch: "bg-[#41B883]" },
  { name: "JavaScript", pct: 16, color: "#F1E05A", swatch: "bg-[#F1E05A]" },
  { name: "Java", pct: 14, color: "#B07219", swatch: "bg-[#B07219]" },
  { name: "Python", pct: 10, color: "#3572A5", swatch: "bg-[#3572A5]" },
  { name: "Astro", pct: 8, color: "#FF5A03", swatch: "bg-[#FF5A03]" },
];

const WEEKS = 53;

function makeCells() {
  const cells: number[] = [];
  for (let i = 0; i < WEEKS * 7; i++) {
    const r = Math.sin(i * 12.9898) * 43758.5453;
    const f = r - Math.floor(r);
    let level = 0;
    if (f > 0.9) level = 4;
    else if (f > 0.78) level = 3;
    else if (f > 0.58) level = 2;
    else if (f > 0.34) level = 1;
    cells.push(level);
  }
  return cells;
}

const cells = makeCells();
const totalContrib = cells.reduce((a, l) => a + l, 0) * 3;

const donut = (() => {
  let acc = 0;
  return TECH.map((t) => {
    const start = acc;
    acc += t.pct;
    return `${t.color} ${start}% ${acc}%`;
  }).join(", ");
})();

const flow =
  "relative flex min-h-svh items-center overflow-hidden border-t border-line scroll-mt-[72px]";
const flowInner =
  "relative z-[2] mx-auto w-full max-w-site px-[30px] max-[560px]:px-5";
const aboutHead = "mb-10";
const kick = "font-mono text-xs tracking-[0.15em] text-accent";
const secTitle =
  "mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold tracking-[-0.02em]";
const colTitle = "mb-3.5 text-[13px] tracking-[0.02em] text-muted";
const card = "rounded-xl border border-line bg-card p-6";

export default function GitHubData() {
  return (
    <section className={flow} id="s-github">
      <div className={flowInner}>
        <div className={aboutHead}>
          <span className={kick}>GITHUB</span>
          <h2 className={secTitle}>GitHub 数据</h2>
        </div>

        <div className="grid grid-cols-2 gap-4 max-[820px]:grid-cols-1">
          <div className={`${card} grid grid-cols-2 gap-x-6 gap-y-5`}>
            {STATS.map((s) => (
              <div className="flex flex-col gap-1" key={s.label}>
                <span className="text-[34px] leading-none font-bold tracking-[-0.02em] text-accent">
                  {s.num}
                </span>
                <span className="text-[13px] text-muted">{s.label}</span>
              </div>
            ))}
            <div className="col-span-full mt-1.5 text-[11.5px] text-faint">
              示意数据 · 接入 GitHub Token 后显示实时
            </div>
          </div>

          <div className={card}>
            <div className={colTitle}>技术栈分布</div>
            <div className="mt-3.5 flex items-center gap-7">
              <div
                className="relative size-[140px] shrink-0 rounded-full bg-[conic-gradient(var(--donut))] after:absolute after:inset-[24%] after:rounded-full after:bg-card after:content-[''] max-[820px]:size-[120px]"
                style={{ "--donut": donut } as CSSProperties}
              />
              <div className="flex flex-1 flex-col gap-[9px]">
                {TECH.map((t) => (
                  <div className="flex items-center gap-2 text-[13px] text-muted" key={t.name}>
                    <i className={`size-[9px] shrink-0 rounded-full ${t.swatch}`} />
                    <span className="flex-1">{t.name}</span>
                    <span className="text-ink tabular-nums">{t.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <ContributionSnake cells={cells} total={totalContrib} />
      </div>
    </section>
  );
}

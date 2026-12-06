import { projects } from "@/lib/content";

const focusRing =
  "focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent";

const pageWrap = "mx-auto max-w-site px-[30px] max-[560px]:px-5";

const statusDot = {
  run: "bg-run shadow-[0_0_7px_var(--run)]",
  wip: "bg-wip shadow-[0_0_7px_var(--wip)]",
  pause: "bg-pause",
} as const;

export default function ProjectsPage() {
  return (
    <div className={pageWrap}>
      <div className="border-b border-line pt-[150px] pb-[50px]">
        <span className="font-mono text-xs tracking-[0.15em] text-accent">
          PROJECTS
        </span>
        <h1 className="mt-3.5 text-[clamp(2.8rem,7vw,4.6rem)] leading-none font-bold tracking-[-0.03em]">
          项目
        </h1>
        <p className="mt-[18px] max-w-[52ch] text-muted">自己搭、自己维护的东西。</p>
        <div className="mt-7 flex flex-wrap gap-2.5">
          <span className="rounded-full border border-accent bg-accent px-3.5 py-1.5 font-mono text-xs text-accent-ink">
            全部
          </span>
          {["桌面工具", "全栈", "AI"].map((label) => (
            <span
              key={label}
              className="rounded-full border border-line-2 px-3.5 py-1.5 font-mono text-xs text-muted"
            >
              {label}
            </span>
          ))}
        </div>
      </div>
      <section className="py-24 max-[820px]:py-[70px]">
        <div className="grid grid-cols-2 gap-[18px] max-[820px]:grid-cols-1">
          {projects.map((p) => (
            <a
              className={`group relative flex flex-col gap-3 overflow-hidden rounded-[18px] border border-line bg-card p-[26px] transition-[transform,border-color,background-color] duration-200 before:absolute before:inset-0 before:bg-[radial-gradient(120%_120%_at_0%_0%,var(--glow),transparent_60%)] before:opacity-0 before:transition-opacity before:duration-300 before:content-[''] hover:-translate-y-1 hover:border-line-2 hover:bg-card-hi hover:before:opacity-100 ${focusRing}`}
              key={p.id}
              href={p.link}
            >
              <div className="relative z-[1] flex items-center justify-between gap-2.5">
                <h3 className="m-0 text-xl font-semibold tracking-[-0.01em]">
                  {p.name}
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line-2 px-2.5 py-[3px] font-mono text-[11px] whitespace-nowrap text-muted">
                  <span className={`size-[7px] rounded-full ${statusDot[p.status]}`} />
                  {p.statusText}
                </span>
              </div>
              <p className="relative z-[1] text-[14.5px] text-muted">{p.desc}</p>
              <div className="relative z-[1] mt-auto flex items-center justify-between pt-2">
                <span className="flex items-center gap-[7px] font-mono text-[11.5px] text-muted">
                  <span className="size-[9px] rounded-full bg-accent" />
                  {p.stack.join(" · ")}
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

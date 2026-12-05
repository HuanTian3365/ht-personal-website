import ContributionSnake from "@/components/ContributionSnake";

const STATS = [
  { num: "12", label: "公开仓库" },
  { num: "26", label: "累计 Stars" },
  { num: "8", label: "关注者" },
  { num: "6", label: "累计 Forks" },
];

const TECH = [
  { name: "TypeScript", pct: 30, color: "#3178C6" },
  { name: "Vue", pct: 22, color: "#41B883" },
  { name: "JavaScript", pct: 16, color: "#F1E05A" },
  { name: "Java", pct: 14, color: "#B07219" },
  { name: "Python", pct: 10, color: "#3572A5" },
  { name: "Astro", pct: 8, color: "#FF5A03" },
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

export default function GitHubData() {
  return (
    <section className="flow" id="s-github">
      <div className="flow-inner">
        <div className="about-head">
          <span className="kick">GITHUB</span>
          <h2 className="sec-title">GitHub 数据</h2>
        </div>

        <div className="gh-top">
          <div className="gh-card gh-stats">
            {STATS.map((s) => (
              <div className="gh-stat" key={s.label}>
                <span className="gh-num">{s.num}</span>
                <span className="gh-label">{s.label}</span>
              </div>
            ))}
            <div className="gh-note">示意数据 · 接入 GitHub Token 后显示实时</div>
          </div>

          <div className="gh-card">
            <div className="col-title">技术栈分布</div>
            <div className="gh-tech-body">
              <div className="gh-donut" style={{ background: `conic-gradient(${donut})` }} />
              <div className="gh-legend">
                {TECH.map((t) => (
                  <div className="gh-leg" key={t.name}>
                    <i style={{ background: t.color }} />
                    <span className="gh-leg-name">{t.name}</span>
                    <span className="gh-leg-pct">{t.pct}%</span>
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

import { projects } from "@/lib/content";

export default function ProjectsPage() {
  return (
    <div className="page">
      <div className="page-head">
        <span className="kick">PROJECTS</span>
        <h1>项目</h1>
        <p>自己搭、自己维护的东西。</p>
        <div className="filters">
          <span className="chip on">全部</span>
          <span className="chip">桌面工具</span>
          <span className="chip">全栈</span>
          <span className="chip">AI</span>
        </div>
      </div>
      <section className="sec" style={{ borderTop: "none" }}>
        <div className="grid">
          {projects.map((p) => (
            <a className="card" key={p.id} href={p.link}>
              <div className="card-top">
                <h3>{p.name}</h3>
                <span className="status">
                  <span className={`d ${p.status}`} />
                  {p.statusText}
                </span>
              </div>
              <p>{p.desc}</p>
              <div className="card-foot">
                <span className="lang">
                  <span className="swatch" />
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

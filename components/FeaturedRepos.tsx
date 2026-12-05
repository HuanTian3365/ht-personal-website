import Link from "next/link";
import { getFeaturedRepos } from "@/lib/github";
import { GITHUB_REPOS_URL } from "@/lib/site";

export default async function FeaturedRepos() {
  const repos = await getFeaturedRepos();

  return (
    <section className="flow" id="s-projects">
      <div className="flow-inner">
        <div className="about-head">
          <span className="kick">FEATURED</span>
          <h2 className="sec-title">精选作品</h2>
        </div>

        <div className="repo-grid">
          {repos.map((r) => (
            <article className="repo-card" key={r.name}>
              <div className="repo-top">
                <h3>{r.name}</h3>
                <div className="repo-stats">
                  <span className="s" aria-label={`${r.stars} stars`}>
                    <span aria-hidden="true">★</span>
                    {r.stars}
                  </span>
                  <span className="s" aria-label={`${r.forks} forks`}>
                    <span aria-hidden="true">⑂</span>
                    {r.forks}
                  </span>
                </div>
              </div>
              <p className="repo-desc">{r.desc}</p>
              <div className="repo-foot">
                <div className="repo-tech">
                  {r.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <a
                  className="repo-go"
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
                  >
                    <path d="M5 12h13M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="repo-actions">
          <a
            className="primary"
            href={GITHUB_REPOS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            在 GitHub 查看全部
          </a>
          <Link href="/projects">查看全部</Link>
        </div>
      </div>
    </section>
  );
}

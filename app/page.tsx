import Link from "next/link";
import { about, techGroups, knowledgeAreas, moreSections, posts } from "@/lib/content";
import HeroMui from "@/components/HeroMui";
import FeaturedRepos from "@/components/FeaturedRepos";
import GitHubData from "@/components/GitHubData";

export default function HomePage() {
  return (
    <>
      {/* 1 · 全屏简介 */}
      <HeroMui />

      {/* 2 · 关于我 */}
      <section className="flow" id="s-intro">
        <div className="flow-inner">
          <div className="about-head">
            <span className="kick">ABOUT</span>
            <h2 className="sec-title">关于我</h2>
          </div>
          <div className="about-grid">
            <div className="about-left">
              <p className="big-lead">{about.lead}</p>
              <p className="about-note">{about.body}</p>
            </div>
            <div className="about-right">
              <div className="about-col">
                <div className="col-title">技术栈</div>
                <div className="tech-groups">
                  {techGroups.map((g) => (
                    <div className="tech-group" key={g.label}>
                      <span className="tg-label">{g.label}</span>
                      <div className="level-tags">
                        {g.items.map((t) => (
                          <span
                            key={t.name}
                            className={`ltag ${t.level}`}
                            aria-label={`${t.name}（${t.level === "expert" ? "熟练" : t.level === "proficient" ? "掌握" : "了解"}）`}
                          >
                            <span className="d" />
                            {t.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="about-col">
                <div className="col-title">涉及知识范围</div>
                <div className="scope-tags">
                  {knowledgeAreas.map((k) => (
                    <span key={k} className="stag">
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

      {/* 3.5 · GitHub 数据 */}
      <GitHubData />

      {/* 4-6 · 更多介绍 3 屏 */}
      {moreSections.map((s, idx) => (
        <section
          className={`flow${idx === 0 ? "" : " flow-plain"}`}
          key={s.no}
          id={`s-more-${s.no}`}
        >
          <div className="flow-inner">
            <div className="about-head">
              <span className="kick">{s.kick}</span>
              <h2 className="sec-title">{s.title}</h2>
            </div>
            <p className="more-lead">{s.lead}</p>
            <ul className="more-list">
              {s.items.map((it) => (
                <li key={it.title}>
                  <span className="mi-title">{it.title}</span>
                  <span className="mi-detail">{it.detail}</span>
                </li>
              ))}
            </ul>
            {s.tags && (
              <div className="tags">
                {s.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>
      ))}

      {/* 7 · 个人博客 */}
      <section className="flow" id="s-blog">
        <div className="flow-inner">
          <div className="about-head">
            <span className="kick">BLOG</span>
            <h2 className="sec-title">最近写的</h2>
          </div>
          <div>
            {posts.slice(0, 4).map((post) => (
              <Link className="post" key={post.slug} href="/blog">
                <div className="date">{post.date}</div>
                <div>
                  <h3>{post.title}</h3>
                  <div className="abs">{post.summary}</div>
                </div>
                <span className="cat">{post.tags[0] ?? "随笔"}</span>
              </Link>
            ))}
          </div>
          <div className="repo-actions">
            <Link className="primary" href="/blog">
              查看全部文章
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

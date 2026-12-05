import { posts } from "@/lib/content";

export default function BlogPage() {
  return (
    <div className="page">
      <div className="page-head">
        <span className="kick">BLOG</span>
        <h1>博客</h1>
        <p>按时间倒序。</p>
      </div>
      <section className="sec" style={{ borderTop: "none" }}>
        {posts.map((post) => (
          <div className="post" key={post.slug}>
            <div className="date">{post.date}</div>
            <div>
              <h3>{post.title}</h3>
              <div className="abs">{post.summary}</div>
            </div>
            <span className="cat">{post.tags[0] ?? "随笔"}</span>
          </div>
        ))}
      </section>
    </div>
  );
}

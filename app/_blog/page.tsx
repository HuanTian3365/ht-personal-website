import { posts } from "@/lib/content";

const pageWrap = "mx-auto max-w-site px-[30px] max-[560px]:px-5";
const postClass =
  "group grid grid-cols-[130px_1fr_auto] items-baseline gap-[26px] border-t border-line py-[26px] first:border-t-0 max-[820px]:grid-cols-1 max-[820px]:gap-1.5";

export default function BlogPage() {
  return (
    <div className={pageWrap}>
      <div className="border-b border-line pt-[150px] pb-[50px]">
        <span className="font-mono text-xs tracking-[0.15em] text-accent">BLOG</span>
        <h1 className="mt-3.5 text-[clamp(2.8rem,7vw,4.6rem)] leading-none font-bold tracking-[-0.03em]">
          博客
        </h1>
        <p className="mt-[18px] max-w-[52ch] text-muted">按时间倒序。</p>
      </div>
      <section className="py-24 max-[820px]:py-[70px]">
        {posts.map((post) => (
          <div className={postClass} key={post.slug}>
            <div className="font-mono text-xs text-faint">{post.date}</div>
            <div>
              <h3 className="m-0 text-[19px] font-medium tracking-[-0.01em] transition-colors group-hover:text-accent">
                {post.title}
              </h3>
              <div className="mt-1.5 max-w-[56ch] text-sm text-muted">
                {post.summary}
              </div>
            </div>
            <span className="rounded-full border border-line px-2.5 py-[3px] font-mono text-[11px] text-muted">
              {post.tags[0] ?? "随笔"}
            </span>
          </div>
        ))}
      </section>
    </div>
  );
}

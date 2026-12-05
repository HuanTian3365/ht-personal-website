import { cacheLife } from "next/cache";
import { featuredRepos, type FeaturedRepo } from "@/lib/content";

type GitHubRepo = {
  name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
};

async function fetchGitHubRepos(token: string | undefined): Promise<GitHubRepo[]> {
  "use cache";
  cacheLife("hours");

  const res = await fetch(
    "https://api.github.com/users/HuanTian3365/repos?per_page=100&type=owner",
    {
      headers: token
        ? { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" }
        : { Accept: "application/vnd.github+json" },
    },
  );
  if (!res.ok) throw new Error(`github ${res.status}`);
  return (await res.json()) as GitHubRepo[];
}

/**
 * 从 GitHub 拉取精选仓库的实时 star / fork（有 GITHUB_TOKEN 时走认证请求，
 * 否则会命中匿名限流）。任何失败都回退到本地快照，保证页面可用。
 */
export async function getFeaturedRepos(): Promise<FeaturedRepo[]> {
  const token = process.env.GITHUB_TOKEN;
  try {
    const list = await fetchGitHubRepos(token);
    const byName = new Map(list.map((r) => [r.name, r]));
    return featuredRepos.map((f) => {
      const r = byName.get(f.name);
      if (!r) return f;
      return {
        ...f,
        stars: r.stargazers_count ?? f.stars,
        forks: r.forks_count ?? f.forks,
        desc: f.desc || r.description || "",
      };
    });
  } catch {
    return featuredRepos;
  }
}

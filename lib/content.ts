export const profile = {
  nameCn: "幻天",
  nameEn: "HuanTian",
  avatarText: "幻",
  role: "独立开发者 · 前端转全栈 · AI 工具链 · 山东日照",
  tagline: "一个人，扛一整套系统。",
  quote: "And in the darkness, I find my guiding star.",
  about:
    "我是幻天。前端出身，正在往全栈走。现在把大部分时间花在一件事上——一个人维护一整套 AI 工具链：四套 harness、一个 API 中转站、一个叫幻雨的桌面伴侣。喜欢自己搭、自己改、自己扛。",
};

export const skills = [
  "TypeScript",
  "Vue / React",
  "Java · Spring",
  "Rust · Tauri",
  "MCP",
  "AI 应用",
  "自托管",
];

export const socials = [
  { label: "GitHub", href: "#" },
  { label: "邮箱", href: "#" },
  { label: "huan-tian.cn", href: "#" },
];

export const intro = {
  kick: "ABOUT",
  lead: "前端出身，正在往全栈走。现在把大部分时间花在一件事上——一个人维护一整套 AI 工具链。",
  text: "四套 harness、一个 API 中转站、一个叫幻雨的桌面伴侣。喜欢自己搭、自己改、自己扛。",
};

export type MoreItem = { title: string; detail: string };
export type MoreSection = {
  no: string;
  kick: string;
  title: string;
  lead: string;
  items: MoreItem[];
  tags?: string[];
};

// 4-6 屏「更多介绍」：干过 / 正在用 / 要做
export const moreSections: MoreSection[] = [
  {
    no: "01",
    kick: "EXPERIENCE",
    title: "做过的事",
    lead: "从企业项目到自己折腾的桌面工具和 AI 服务，一直在把想法做成能跑的东西。",
    items: [
      {
        title: "IoT 前端主线",
        detail:
          "一个人扛 IoT 平台前端：动态界面解析器、面板配置的低代码平台、Vue2→Vue3 迁移、仿 Apifox 的接口调试工具。",
      },
      {
        title: "桌面工具",
        detail:
          "HT-备注（给资源管理器加一列备注，Rust + Tauri + COM），以及各类 Windows 小工具和脚本。",
      },
      {
        title: "AI 基础设施",
        detail:
          "自建 API 中转站、多套 harness 编排、MCP 工具链，以及正在做的桌面 agent 项目。",
      },
      {
        title: "全栈练习",
        detail:
          "Java + Spring Boot + MySQL + Redis + JWT 的存储项目，从建表写到拦截器、参数校验和全局异常。",
      },
    ],
  },
  {
    no: "02",
    kick: "STACK",
    title: "正在用的",
    lead: "日常真正在用的东西，够用就好，不做过度设计。",
    items: [
      {
        title: "前端",
        detail: "Vue / React / TypeScript，Vite、Tailwind。",
      },
      {
        title: "后端",
        detail: "Java + Spring Boot、MySQL、Redis、JWT；接口按内部 code 约定，不过度上微服务。",
      },
      {
        title: "桌面与工具",
        detail: "Electron、Tauri（Rust）、Node 脚本；VS Code、Cursor、DSH 几套 harness 一起用。",
      },
      {
        title: "AI 与运维",
        detail: "MCP、LangChain、Docker、Nginx、Cloudflare，自托管和自建中转。",
      },
    ],
  },
  {
    no: "03",
    kick: "NEXT",
    title: "想做的事",
    lead: "把这一整套能力收拢成能出成果的载体，而不是一直停在「再准备一下」。",
    items: [
      {
        title: "一个真正的作品",
        detail: "把 agent 助手做成能长期用、也能给别人用的东西，而不是停在 demo。",
      },
      {
        title: "可交付的全栈能力",
        detail: "把后端补到能独立交付：接口、数据、部署、运维一套打通。",
      },
      {
        title: "把经验留下来",
        detail: "写博客、做开源，把踩过的坑变成可复用的工具和文档。",
      },
      {
        title: "先做完再开新坑",
        detail: "少开新项目，先把手上的做完做透。",
      },
    ],
  },
];

export const about = {
  lead: "我是幻天，前端出身，一个独立开发者，正在往 AI + 全栈走。",
  body: "常用技术栈很杂，涉及的领域也比较广——从页面到服务、从桌面到 AI 工具链，能自己动手的就不外包。喜欢自己搭、自己改、自己扛，遇到问题先自己验一遍再下结论。现在大部分时间花在把 AI 当基础设施来用：多套 harness、一个 API 中转站、一个桌面伴侣，边做边补全栈。",
};

export type TechLevel = "expert" | "proficient" | "familiar";
export type TechGroup = { label: string; items: { name: string; level: TechLevel }[] };

export const techGroups: TechGroup[] = [
  {
    label: "前端",
    items: [
      { name: "Vue", level: "expert" },
      { name: "React", level: "expert" },
      { name: "TypeScript", level: "expert" },
      { name: "Vite", level: "proficient" },
    ],
  },
  {
    label: "后端",
    items: [
      { name: "Java", level: "proficient" },
      { name: "Spring Boot", level: "proficient" },
      { name: "MySQL", level: "proficient" },
      { name: "Node.js", level: "proficient" },
    ],
  },
  {
    label: "AI",
    items: [
      { name: "LangChain", level: "familiar" },
      { name: "MCP", level: "familiar" },
      { name: "Agent", level: "proficient" },
    ],
  },
  {
    label: "运维",
    items: [
      { name: "Linux", level: "familiar" },
      { name: "Docker", level: "proficient" },
      { name: "Nginx", level: "familiar" },
      { name: "Cloudflare", level: "familiar" },
    ],
  },
];

export const knowledgeAreas = [
  "前端工程化",
  "桌面应用",
  "后端与接口",
  "数据库",
  "AI 应用 / Agent",
  "MCP 生态",
  "自托管运维",
];

export type FeaturedRepo = {
  name: string;
  desc: string;
  tech: string[];
  url: string;
  stars: number;
  forks: number;
};

// 精选作品：仓库取自 github.com/HuanTian3365（star / fork 运行时可由 lib/github.ts 覆盖为实时值）
export const featuredRepos: FeaturedRepo[] = [
  {
    name: "ai-personal-agent",
    desc: "一个 agent 助手，正在搭建基础能力，暂时不限定具体目标方向。",
    tech: ["TypeScript", "Electron"],
    url: "https://github.com/HuanTian3365/ai-personal-agent",
    stars: 0,
    forks: 0,
  },
  {
    name: "dsh-ht-session-archive",
    desc: "DSH 插件：检索、读取、导出历史会话，带全文索引与时间线，方便回溯和复盘。",
    tech: ["JavaScript", "MCP"],
    url: "https://github.com/HuanTian3365/dsh-ht-session-archive",
    stars: 0,
    forks: 0,
  },
  {
    name: "dsh-ht-better-hyperv",
    desc: "DSH 插件：在 agent 里操作 Hyper-V 虚拟机，控制电源、查看状态，并在宿主机和客户机里跑 PowerShell。",
    tech: ["JavaScript", "Hyper-V"],
    url: "https://github.com/HuanTian3365/dsh-ht-better-hyperv",
    stars: 0,
    forks: 0,
  },
  {
    name: "html-explorer",
    desc: "HTML 结构探索工具，用来查看和定位页面里的节点结构。",
    tech: ["TypeScript"],
    url: "https://github.com/HuanTian3365/html-explorer",
    stars: 0,
    forks: 0,
  },
  {
    name: "json-format",
    desc: "JSON 格式化小工具，快速整理与查看 JSON 数据。",
    tech: ["Vue"],
    url: "https://github.com/HuanTian3365/json-format",
    stars: 0,
    forks: 0,
  },
  {
    name: "ciallo-game",
    desc: "一个 Ciallo 主题的前端练习小游戏，纯前端实现。",
    tech: ["JavaScript"],
    url: "https://github.com/HuanTian3365/ciallo-game",
    stars: 0,
    forks: 0,
  },
];

export type Project = {
  id: string;
  name: string;
  desc: string;
  stack: string[];
  status: "run" | "wip" | "pause";
  statusText: string;
  link: string;
};

export const projects: Project[] = [
  {
    id: "huanyu",
    name: "幻雨 HuanYu",
    desc: "有记忆、有脾气、不承认自己是程序的桌面 AI 伴侣。",
    stack: ["TypeScript", "Electron", "React", "SQLite"],
    status: "wip",
    statusText: "进行中",
    link: "#",
  },
  {
    id: "ht-notes",
    name: "HT-备注",
    desc: "给 Windows 资源管理器加一列属于自己的备注。",
    stack: ["Rust", "Tauri", "COM"],
    status: "wip",
    statusText: "验证中",
    link: "#",
  },
  {
    id: "relay",
    name: "AI 中转站",
    desc: "自建的模型 API 分发与管理面板。",
    stack: ["new-api", "Docker"],
    status: "run",
    statusText: "运行中",
    link: "#",
  },
  {
    id: "simple-storage",
    name: "简单存储",
    desc: "Java 全栈练习：从建表到全局异常的最小闭环。",
    stack: ["Java", "Spring Boot", "MySQL"],
    status: "pause",
    statusText: "暂停",
    link: "#",
  },
];

export type Post = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
};

export const posts: Post[] = [
  {
    slug: "mui-personal-site",
    title: "用 MUI 重做个人主页：从参考稿到落地",
    date: "2026-12-03",
    summary: "配色、字体、栅格和组件，一步步把参考图变成能跑的页面。",
    tags: ["前端"],
  },
  {
    slug: "ht-notes-tauri",
    title: "用 Rust + Tauri 给资源管理器加一列备注",
    date: "2026-11-26",
    summary: "记录 HT-备注 从可行性验证到属性列落地的过程。",
    tags: ["工程"],
  },
  {
    slug: "one-person-ai-stack",
    title: "一个人维护一整套 AI 工具链是什么体验",
    date: "2026-11-19",
    summary: "四套 harness、一个中转站、一个桌面伴侣，聊聊背后怎么调度。",
    tags: ["随笔"],
  },
  {
    slug: "hyperv-gpu-passthrough",
    title: "Hyper-V 显卡直通踩坑记录",
    date: "2026-11-12",
    summary: "把 4060 切给虚拟机时踩过的坑和最终配置。",
    tags: ["运维"],
  },
  {
    slug: "java-storage-from-scratch",
    title: "Java 全栈练习：从建表到全局异常",
    date: "2026-11-05",
    summary: "一个最小存储项目的闭环设计：接口、校验与异常。",
    tags: ["后端"],
  },
];

# 罗雨辰 · 产品经理作品集

个人求职作品集站点，Next.js 14 静态导出，部署在 GitHub Pages。

- 线上地址：https://lewuz5921-dev.github.io/portfolio/
- 源码分支：`src` ｜ 构建产物分支：`main`（Pages 从 main 根目录发布）

## 技术栈

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion

## 目录结构

```
src/
├── app/                     # 页面路由
│   ├── page.tsx             # 首页（定位 / 关键数字 / 精选项目 / 经历 / 能力 / 技能 / 教育）
│   ├── about/               # 关于我（能力与证据 / 经历 / 方法论 / 技能栈）
│   ├── contact/             # 联系 + 简历下载
│   ├── work/page.tsx        # 作品列表（分「可在线体验」与「方案与设计」两组）+ 分析报告入口
│   └── work/[slug]/         # Case Study 详情页（由 data 自动生成）
├── components/              # Navbar / Footer / CaseStudyDetail / Reveal 等
├── data/
│   ├── profile.ts           # 个人信息、实习经历、关键数字、能力、技能栈、方法论
│   ├── index.ts             # 作品注册与排序（首页精选取前 6 个）
│   └── cases/               # 每个作品一个文件
└── lib/asset.ts             # 静态资源 basePath 处理（GitHub Pages 项目站点必需）

public/
├── resume.pdf               # 「下载简历」按钮指向的文件
├── reports/xiaohongshu.html # 独立分析报告页（自包含单文件）
└── uploads/                 # 案例配图
```

## 怎么更新内容

**改个人信息 / 实习经历 / 技能** → 只改 `src/data/profile.ts`

**改作品排序** → 改 `src/data/index.ts` 里 `caseStudies` 数组顺序；首页精选取前 6 个（`featuredCaseStudies`）

**新增一个作品**

1. 在 `src/data/cases/` 新建 `xxx.ts`，导出一个 `CaseStudy` 对象（字段见 `src/data/types.ts`）
2. 在 `src/data/index.ts` 里 import 并加入 `caseStudies`
3. 有在线 Demo 就填 `demoUrl`，有源码填 `repoUrl` —— 首页和详情页会自动出现「在线 Demo ↗」「源码 ↗」按钮
4. 有配图就把图片放 `public/uploads/`，并在 `src/data/caseImages.ts` 里加映射

**换简历** → 直接覆盖 `public/resume.pdf`（保持文件名不变，无需改代码）

## 本地预览

```bash
npm install
npm run dev            # http://localhost:3000
```

本地构建（验证静态导出是否正常）：

```bash
# PowerShell
$env:NEXT_PUBLIC_BASE_PATH="/portfolio"; npm run build
```

> 注意 `NEXT_PUBLIC_BASE_PATH` 必须带前导 `/`。在 Git Bash 里 `/portfolio` 会被转换成 Windows 路径，所以构建要用 PowerShell。

## 部署

GitHub Pages 当前从 **`main` 分支根目录**发布，而 `main` 里放的是构建产物（不是源码）。所以发布流程是：

```bash
# 1. 构建
$env:NEXT_PUBLIC_BASE_PATH="/portfolio"; npm run build

# 2. 把 out/ 内容同步到 main 分支
#    （源码本身提交到 src 分支，不要提交到 main）
```

历史教训：之前只把产物推上去、源码没进版本库，导致后来无法维护，只能直接改 HTML 打补丁。现在源码固定在 `src` 分支，改内容请改 `src`。

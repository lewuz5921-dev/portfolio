import Link from 'next/link';
import { caseStudies } from '@/data';
import { asset } from '@/lib/asset';
import Reveal from '@/components/Reveal';

export const metadata = { title: '项目作品 · 罗雨辰' };

export default function WorkPage() {
  // 按「自己做的」与「公司里做的」分组，招聘方一眼能分清验证方式
  const isInternship = (c: (typeof caseStudies)[number]) => c.role.includes('实习生');
  const independent = caseStudies.filter((c) => !isInternship(c));
  const internship = caseStudies.filter(isInternship);

  return (
    <div className="container-prose py-14">
      <Reveal>
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">项目作品</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-soft">
            {caseStudies.length} 个完整 Case Study，覆盖 AI 产品、数据产品与用户增长活动。
            每个都写了需求怎么来的、方案为什么这么定、哪里做错了。
            <span className="mt-2 block text-muted">
              有 Demo 或源码的都放了入口，可以自己验证，不用只看截图。
            </span>
          </p>
        </header>
      </Reveal>

      <WorkGroup title="独立作品" hint="自己从需求做到上线，源码与 Demo 可验证" items={independent} />
      <WorkGroup title="实习项目" hint="在亚信科技（中国移动重庆）实习期间落地上线" items={internship} />

      {/* 分析报告（独立页面） */}
      <section>
        <Reveal>
          <div className="mb-5 flex items-baseline gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">产品分析报告</h2>
            <span className="text-xs text-muted">拆别人的产品，验证自己的判断</span>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <a
            href={asset('/reports/xiaohongshu.html')}
            target="_blank"
            rel="noopener noreferrer"
            className="group card flex flex-col overflow-hidden p-0 transition hover:border-accent-300 dark:hover:border-accent-700 md:flex-row"
          >
            <div className="flex h-40 items-center justify-center bg-gradient-to-br from-rose-500/15 to-rose-500/5 text-5xl md:h-auto md:w-52 md:flex-shrink-0 md:self-stretch">
              <span>📕</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="chip border-rose-400/50 text-rose-500">产品分析</span>
                <span className="text-muted">2026.07</span>
                <span className="text-muted">· 完整报告 · 含数据图表</span>
              </div>
              <h2 className="mt-2 text-xl font-semibold leading-snug group-hover:text-accent-600 dark:group-hover:text-accent-400">
                小红书产品分析报告
              </h2>
              <p className="mt-1 text-sm text-soft">产品经理视角的完整拆解</p>
              <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
                从产品定位的三次跃迁、用户画像与核心数据、需求推导链与 JTBD，到竞品格局与商业化路径，
                逐层拆解「为什么这样设计」，并给出如果我是产品负责人的优化建议。
              </p>
              <div className="mt-auto pt-4">
                <span className="text-sm font-medium text-accent-600 dark:text-accent-400">阅读完整报告 ↗</span>
              </div>
            </div>
          </a>
        </Reveal>
      </section>
    </div>
  );
}

function WorkGroup({
  title,
  hint,
  items,
}: {
  title: string;
  hint: string;
  items: typeof caseStudies;
}) {
  if (items.length === 0) return null;
  return (
    <section className="mb-12">
      <Reveal>
        <div className="mb-5 flex items-baseline gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">{title}</h2>
          <span className="text-xs text-muted">{hint}</span>
        </div>
      </Reveal>
      <div className="space-y-5">
        {items.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.05}>
            <div className="group card flex flex-col overflow-hidden p-0 transition hover:border-accent-300 dark:hover:border-accent-700 md:flex-row">
              <Link
                href={`/work/${c.slug}`}
                className="flex h-40 items-center justify-center text-5xl md:h-auto md:w-52 md:flex-shrink-0 md:self-stretch"
                style={{ background: `linear-gradient(135deg, ${c.cover.hue}22, ${c.cover.hue}08)` }}
              >
                <span>{c.cover.emoji}</span>
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="chip" style={{ borderColor: `${c.cover.hue}55`, color: c.cover.hue }}>
                    {c.category}
                  </span>
                  <span className="text-muted">{c.period}</span>
                  <span className="text-muted">· {c.status}</span>
                </div>
                <Link href={`/work/${c.slug}`}>
                  <h2 className="mt-2 text-xl font-semibold leading-snug group-hover:text-accent-600 dark:group-hover:text-accent-400">
                    {c.title}
                  </h2>
                  <p className="mt-1 text-sm text-soft">{c.subtitle}</p>
                </Link>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{c.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {c.tags.slice(0, 5).map((t) => (
                    <span key={t} className="chip text-xs text-muted">#{t}</span>
                  ))}
                </div>
                <div className="mt-auto flex items-center gap-4 pt-4 text-sm">
                  <Link href={`/work/${c.slug}`} className="font-medium text-accent-600 dark:text-accent-400">
                    查看 Case Study →
                  </Link>
                  {c.demoUrl && (
                    <a
                      href={c.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted transition hover:text-accent-600 dark:hover:text-accent-400"
                    >
                      在线 Demo ↗
                    </a>
                  )}
                  {c.repoUrl && (
                    <a
                      href={c.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted transition hover:text-accent-600 dark:hover:text-accent-400"
                    >
                      源码 ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

import Link from 'next/link';
import { profile, education, experiences, highlights, capabilities, skillGroups } from '@/data/profile';
import { featuredCaseStudies, caseStudies } from '@/data';
import { asset } from '@/lib/asset';
import Reveal from '@/components/Reveal';

export default function HomePage() {
  const demoCount = caseStudies.filter((c) => c.demoUrl).length;
  return (
    <>
      {/* Hero */}
      <section className="container-prose pt-20 pb-10 md:pt-24">
        <Reveal>
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-medium text-accent-600 dark:text-accent-400">
              {profile.positioning}
            </p>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{profile.name}</h1>
            <p className="mt-4 text-lg text-soft md:text-xl">{profile.tagline}</p>
            <p className="mt-5 text-[15px] leading-relaxed text-muted">{profile.summary}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/work" className="btn-primary">
                查看作品集 →
              </Link>
              <a href={asset('/resume.pdf')} download="罗雨辰-产品经理-简历.pdf" className="btn-ghost">
                下载简历
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-soft underline-offset-4 transition hover:text-accent-600 hover:underline dark:hover:text-accent-400"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 关键数字 */}
      <section className="container-prose pb-4">
        <Reveal delay={0.05}>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-[rgb(var(--border))] md:grid-cols-4">
            {highlights.map((h) => (
              <div key={h.label} className="bg-[rgb(var(--bg-card))] p-5">
                <div className="text-2xl font-bold tracking-tight text-accent-600 dark:text-accent-400">{h.value}</div>
                <div className="mt-1 text-[13px] font-medium leading-snug">{h.label}</div>
                <div className="mt-0.5 text-xs text-muted">{h.note}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 精选项目 */}
      <section className="container-prose py-14">
        <Reveal>
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">精选项目</h2>
              <p className="mt-2 text-sm text-muted">
                共 {caseStudies.length} 个 Case Study，每个都写了需求怎么来的、方案为什么这么定。
                {demoCount > 0 ? `其中 ${demoCount} 个可以直接点开体验，其余都放了源码。` : '有源码的作品都放了仓库链接。'}
              </p>
            </div>
            <Link href="/work" className="shrink-0 text-sm text-accent-600 hover:underline dark:text-accent-400">
              查看全部 →
            </Link>
          </div>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {featuredCaseStudies.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.05}>
              <div className="group card flex h-full flex-col overflow-hidden p-0 transition hover:border-accent-300 dark:hover:border-accent-700">
                <Link href={`/work/${c.slug}`} className="flex flex-1 flex-col">
                  <div
                    className="flex h-28 items-center justify-center text-4xl"
                    style={{ background: `linear-gradient(135deg, ${c.cover.hue}22, ${c.cover.hue}08)` }}
                  >
                    <span>{c.cover.emoji}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                      <span className="chip" style={{ borderColor: `${c.cover.hue}55`, color: c.cover.hue }}>
                        {c.category}
                      </span>
                      <span>· {c.period}</span>
                      {c.status.includes('在线') && (
                        <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                          可在线体验
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2.5 text-base font-semibold leading-snug group-hover:text-accent-600 dark:group-hover:text-accent-400">
                      {c.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-muted">{c.summary}</p>
                  </div>
                </Link>
                <div className="flex items-center gap-3 border-t px-5 py-3 text-xs">
                  <Link href={`/work/${c.slug}`} className="font-medium text-accent-600 dark:text-accent-400">
                    看方案 →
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
            </Reveal>
          ))}
        </div>
      </section>

      {/* 实习经历 */}
      <section className="container-prose py-14">
        <Reveal>
          <h2 className="mb-8 text-sm font-semibold uppercase tracking-wider text-muted">实习经历</h2>
        </Reveal>
        <div className="space-y-4">
          {experiences.map((exp, i) => (
            <Reveal key={exp.company} delay={i * 0.06}>
              <div className="card p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold">{exp.company}</h3>
                  <span className="text-xs text-muted">{exp.period}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-accent-600 dark:text-accent-400">{exp.role}</p>
                <p className="mt-2 text-xs text-muted">{exp.direction}</p>
                <p className="mt-3 text-sm leading-relaxed text-soft">{exp.desc}</p>
                <ul className="mt-3 space-y-1.5">
                  {exp.points.map((p) => (
                    <li key={p} className="text-sm leading-relaxed text-muted">· {p}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 能力：用证据说话，不用自评分 */}
      <section className="container-prose py-14">
        <Reveal>
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-muted">我最能拿得出手的四件事</h2>
          <p className="mb-8 text-sm text-muted">每条能力后面都挂着能验证它的作品。</p>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {capabilities.map((cap, i) => (
            <Reveal key={cap.title} delay={i * 0.06}>
              <div className="card h-full p-6">
                <h3 className="text-base font-semibold">{cap.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{cap.desc}</p>
                <p className="mt-3 text-xs text-accent-600 dark:text-accent-400">证据 · {cap.evidence}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 技能标签 */}
      <section className="container-prose py-14">
        <Reveal>
          <h2 className="mb-6 text-sm font-semibold uppercase tracking-wider text-muted">技能栈</h2>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.group} delay={gi * 0.05}>
              <div className="card h-full p-6">
                <h3 className="mb-3 text-sm font-semibold">{g.group}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <span key={it} className="chip text-soft">{it}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 教育经历 */}
      <section className="container-prose py-14">
        <Reveal>
          <h2 className="mb-6 text-sm font-semibold uppercase tracking-wider text-muted">教育经历</h2>
          <div className="card p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold">{education.school}</h3>
              <span className="text-sm text-muted">{education.period}</span>
            </div>
            <p className="mt-1 text-soft">
              {education.major}　<span className="text-sm text-muted">{education.gpa}</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{education.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {education.courses.map((c) => (
                <span key={c} className="chip text-soft">{c}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 联系方式 */}
      <section className="container-prose py-14">
        <Reveal>
          <div className="card overflow-hidden p-8 text-center md:p-12">
            <h2 className="text-2xl font-bold">聊聊？</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-soft">
              2027 届，正在找产品经理的校招 / 实习机会，AI 产品与数据产品方向都可以。
              对我的方案有不同意见也欢迎直接说 —— 我更想被追问。
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${profile.email}`} className="btn-primary">{profile.email}</a>
              <a href={`tel:${profile.phone}`} className="btn-ghost">{profile.phone}</a>
              <a href={asset('/resume.pdf')} download="罗雨辰-产品经理-简历.pdf" className="btn-ghost">
                简历 PDF
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

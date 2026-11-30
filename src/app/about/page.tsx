import { profile, education, experiences, capabilities, skillGroups, methodology } from '@/data/profile';
import Reveal from '@/components/Reveal';

export const metadata = { title: '关于我 · 罗雨辰' };

export default function AboutPage() {
  return (
    <div className="container-prose py-14">
      {/* 头部 */}
      <Reveal>
        <header className="mb-12">
          <p className="mb-2 text-sm font-medium text-accent-600 dark:text-accent-400">{profile.positioning}</p>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{profile.name}</h1>
          <p className="mt-3 max-w-2xl text-lg text-soft">{profile.tagline}</p>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{profile.summary}</p>
        </header>
      </Reveal>

      {/* 能力 */}
      <Reveal>
        <section className="mb-14">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-muted">能力与证据</h2>
          <p className="mb-6 text-sm text-muted">不写熟练度百分比，只写做了什么、哪件作品能证明。</p>
          <div className="grid gap-4 md:grid-cols-2">
            {capabilities.map((cap) => (
              <div key={cap.title} className="card p-6">
                <h3 className="text-base font-semibold">{cap.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{cap.desc}</p>
                <p className="mt-3 text-xs text-accent-600 dark:text-accent-400">证据 · {cap.evidence}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* 经历 */}
      <Reveal>
        <section className="mb-14">
          <h2 className="mb-6 text-sm font-semibold uppercase tracking-wider text-muted">经历</h2>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div key={exp.company} className="card p-6">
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
            ))}
          </div>
        </section>
      </Reveal>

      {/* 方法论 */}
      <Reveal>
        <section className="mb-14">
          <h2 className="mb-6 text-sm font-semibold uppercase tracking-wider text-muted">我做产品的四条原则</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {methodology.map((m, i) => (
              <div key={i} className="card p-6">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-600 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-3 text-base font-semibold">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* 技能栈 */}
      <Reveal>
        <section className="mb-14">
          <h2 className="mb-6 text-sm font-semibold uppercase tracking-wider text-muted">技能栈</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {skillGroups.map((g) => (
              <div key={g.group} className="card p-6">
                <h3 className="mb-3 text-sm font-semibold">{g.group}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <span key={it} className="chip text-soft">{it}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* 教育 */}
      <Reveal>
        <section>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">教育背景</h2>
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
        </section>
      </Reveal>
    </div>
  );
}

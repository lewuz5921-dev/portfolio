import { profile } from '@/data/profile';
import { asset } from '@/lib/asset';
import Reveal from '@/components/Reveal';

export const metadata = { title: '联系 · 罗雨辰' };

export default function ContactPage() {
  return (
    <div className="container-prose py-14">
      <Reveal>
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">联系我</h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-soft">
            2027 届，求职产品经理（AI 产品 / 数据产品方向）。校招、实习、项目交流都欢迎，
            也可以直接对我的方案提反对意见。
          </p>
        </header>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="grid gap-4 md:grid-cols-2">
          <a
            href={`mailto:${profile.email}`}
            className="card flex items-center gap-4 p-6 transition hover:border-accent-300 dark:hover:border-accent-700"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 text-2xl dark:bg-accent-900/30">✉️</span>
            <div>
              <div className="text-xs text-muted">邮箱</div>
              <div className="text-sm font-medium">{profile.email}</div>
            </div>
          </a>
          <a
            href={`tel:${profile.phone}`}
            className="card flex items-center gap-4 p-6 transition hover:border-accent-300 dark:hover:border-accent-700"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 text-2xl dark:bg-accent-900/30">📱</span>
            <div>
              <div className="text-xs text-muted">电话</div>
              <div className="text-sm font-medium">{profile.phone}</div>
            </div>
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="card flex items-center gap-4 p-6 transition hover:border-accent-300 dark:hover:border-accent-700"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 text-2xl dark:bg-accent-900/30">💻</span>
            <div>
              <div className="text-xs text-muted">GitHub</div>
              <div className="text-sm font-medium">lewuz5921-dev</div>
            </div>
          </a>
          <div className="card flex items-center gap-4 p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 text-2xl dark:bg-accent-900/30">📍</span>
            <div>
              <div className="text-xs text-muted">所在地</div>
              <div className="text-sm font-medium">{profile.location}　·　可接受异地</div>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-6 card p-8 text-center">
          <h2 className="text-xl font-semibold">下载简历</h2>
          <p className="mt-2 text-sm text-muted">一页版产品简历（PDF），包含完整实习经历与项目细节</p>
          <a href={asset('/resume.pdf')} download="罗雨辰-产品经理-简历.pdf" className="btn-primary mt-5">
            下载简历 PDF
          </a>
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-6 rounded-xl border border-dashed p-6 text-center">
          <p className="text-sm text-muted">毕业时间：{profile.graduation}　·　现于 {profile.current}</p>
          <p className="mt-1 text-xs text-muted">通常当天回复邮件</p>
        </div>
      </Reveal>
    </div>
  );
}

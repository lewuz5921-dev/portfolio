'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { CaseStudy } from '@/data/types';
import BlockRenderer from './BlockRenderer';
import Reveal from './Reveal';
import ImageLightbox from './ImageLightbox';
import { figmaLink } from '@/data/caseImages';

export default function CaseStudyDetail({ cs, images }: { cs: CaseStudy; images: { src: string; alt: string; caption?: string }[] }) {
  const [activeSection, setActiveSection] = useState(cs.sections[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { rootMargin: '-88px 0px -70% 0px' }
    );
    cs.sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [cs.sections]);

  return (
    <article className="container-prose py-10 md:py-14">
      {/* 返回 */}
      <Link href="/work" className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent-600 dark:hover:text-accent-400">
        ← 返回项目列表
      </Link>

      {/* 头部 */}
      <header className="mb-10">
        <div className="flex items-center gap-2 text-sm">
          <span className="chip" style={{ borderColor: `${cs.cover.hue}55`, color: cs.cover.hue }}>
            {cs.category}
          </span>
          <span className="text-muted">· {cs.period}</span>
          <span className="text-muted">· {cs.status}</span>
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">{cs.title}</h1>
        <p className="mt-2 text-lg text-soft">{cs.subtitle}</p>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{cs.summary}</p>
        <p className="mt-2 text-sm text-muted">
          <span className="text-soft">我的角色：</span>{cs.role}
        </p>

        {/* 元信息 */}
        <dl className="mt-6 grid grid-cols-2 gap-3 text-sm md:grid-cols-3">
          <div className="rounded-lg border p-3">
            <dt className="text-xs text-muted">平台</dt>
            <dd className="mt-0.5 text-soft">{cs.platform}</dd>
          </div>
          <div className="rounded-lg border p-3">
            <dt className="text-xs text-muted">周期</dt>
            <dd className="mt-0.5 text-soft">{cs.period}</dd>
          </div>
          <div className="rounded-lg border p-3">
            <dt className="text-xs text-muted">状态</dt>
            <dd className="mt-0.5 text-soft">{cs.status}</dd>
          </div>
        </dl>

        {/* 指标 */}
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          {cs.metrics.map((m) => (
            <div key={m.label} className="rounded-lg border p-3">
              <div className="text-2xl font-bold text-accent-600 dark:text-accent-400">{m.value}</div>
              <div className="mt-0.5 text-xs text-soft">{m.label}</div>
              {m.note && <div className="text-xs text-muted">{m.note}</div>}
            </div>
          ))}
        </div>

        {/* 标签 */}
        <div className="mt-5 flex flex-wrap gap-2">
          {cs.tags.map((t) => (
            <span key={t} className="chip text-soft">#{t}</span>
          ))}
        </div>

        {/* 可验证入口 */}
        {(cs.demoUrl || cs.repoUrl) && (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {cs.demoUrl && (
              <a href={cs.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                在线体验 ↗
              </a>
            )}
            {cs.repoUrl && (
              <a href={cs.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                源码 ↗
              </a>
            )}
            <span className="text-xs text-muted">不是截图，可以直接点开用</span>
          </div>
        )}
      </header>

      {/* 封面占位 */}
      <div
        className="mb-12 flex h-48 items-center justify-center rounded-2xl text-6xl"
        style={{ background: `linear-gradient(135deg, ${cs.cover.hue}22, ${cs.cover.hue}08)` }}
      >
        <span>{cs.cover.emoji}</span>
      </div>

      {/* 时间轴 */}
      <section className="mb-12">
        <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider text-muted">项目时间轴</h2>
        <div className="grid gap-3 md:grid-cols-4">
          {cs.timeline.map((t, i) => (
            <div key={i} className="relative rounded-xl border p-4">
              <div className="absolute left-4 top-0 -translate-y-1/2 rounded-full bg-accent-600 px-2 py-0.5 text-[10px] font-medium text-white">
                {t.time}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-soft">{t.event}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="flex gap-10">
        {/* 侧边目录 */}
        <aside className="hidden w-44 flex-shrink-0 lg:block">
          <div className="sticky top-24">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">页面目录</p>
            <nav className="space-y-1">
              {cs.sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className={`block border-l-2 py-1 pl-3 text-sm transition ${
                    activeSection === s.id
                      ? 'border-accent-500 text-accent-600 dark:text-accent-400'
                      : 'border-[rgb(var(--border))] text-muted hover:text-soft'
                  }`}
                >
                  {s.title}
                </a>
              ))}
              {cs.prototypeScreens.length > 0 && (
                <a
                  href="#prototype"
                  className={`block border-l-2 py-1 pl-3 text-sm transition ${
                    activeSection === 'prototype'
                      ? 'border-accent-500 text-accent-600 dark:text-accent-400'
                      : 'border-[rgb(var(--border))] text-muted hover:text-soft'
                  }`}
                >
                  原型逐屏说明
                </a>
              )}
            </nav>
          </div>
        </aside>

        {/* 正文 */}
        <div className="min-w-0 flex-1">
          <div className="space-y-12">
            {cs.sections.map((section, si) => (
              <Reveal key={section.id}>
                <section id={section.id} className="section-anchor scroll-mt-24">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-600 text-xs font-bold text-white">
                      {String(si + 1).padStart(2, '0')}
                    </span>
                    <h2 className="text-xl font-semibold tracking-tight">{section.title}</h2>
                  </div>
                  <div className="space-y-4">
                    {section.blocks.map((block, bi) => (
                      <BlockRenderer key={bi} block={block} />
                    ))}
                  </div>
                </section>
              </Reveal>
            ))}

            {/* 原型展示 */}
            {cs.prototypeScreens.length > 0 && (
              <Reveal>
                <section id="prototype" className="section-anchor scroll-mt-24">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-600 text-xs font-bold text-white">
                      {String(cs.sections.length + 1).padStart(2, '0')}
                    </span>
                    <h2 className="text-xl font-semibold tracking-tight">原型设计 · 逐屏说明</h2>
                  </div>
                  <p className="mb-5 text-[15px] leading-relaxed text-soft">
                    {images.length > 0
                      ? '以下原型截图已按功能重新分类，每屏附页面作用、设计目的、解决问题与产品思考。'
                      : '以下为关键页面/模块的逐屏设计说明，每屏附页面作用、设计目的、解决问题与产品思考。'}
                  </p>

                  {/* Figma 可交互原型链接（仅退退项目显示） */}
                  {cs.slug === 'tuitui' && (
                    <a
                      href={figmaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mb-6 flex items-center justify-between rounded-xl border border-accent-200 bg-accent-50/60 p-4 transition hover:border-accent-400 dark:border-accent-900/50 dark:bg-accent-900/10"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🎨</span>
                        <div>
                          <p className="text-sm font-semibold text-accent-700 dark:text-accent-300">查看 Figma 可交互原型</p>
                          <p className="text-xs text-muted">体验完整交互流程（含页面跳转与状态切换）</p>
                        </div>
                      </div>
                      <span className="text-accent-600 dark:text-accent-400">→</span>
                    </a>
                  )}

                  {/* 截图墙（仅有图时显示） */}
                  {images.length > 0 && (
                    <div className="mb-8">
                      <h3 className="mb-3 text-sm font-semibold text-muted">原型截图（点击放大）</h3>
                      <ImageLightbox images={images} />
                    </div>
                  )}

                  {/* 逐屏说明 */}
                  <div className="space-y-4">
                    {cs.prototypeScreens.map((screen, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.4, delay: i * 0.04 }}
                        className="card p-5"
                      >
                        <div className="flex items-center gap-2">
                          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[rgb(var(--bg-soft))] text-xs font-semibold text-accent-600 dark:text-accent-400">
                            {i + 1}
                          </span>
                          <h4 className="text-base font-semibold">{screen.title}</h4>
                        </div>
                        <div className="mt-3 grid gap-3 text-sm md:grid-cols-2">
                          <div>
                            <p className="text-xs font-semibold text-muted">页面作用</p>
                            <p className="mt-0.5 text-soft">{screen.purpose}</p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-muted">设计目的</p>
                            <p className="mt-0.5 text-soft">{screen.goal}</p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-muted">解决的问题</p>
                            <p className="mt-0.5 text-soft">{screen.solves}</p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-muted">为什么这样设计</p>
                            <p className="mt-0.5 text-soft">{screen.rationale}</p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-muted">对应业务流程</p>
                            <p className="mt-0.5 text-soft">{screen.flow}</p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-muted">产品思考</p>
                            <p className="mt-0.5 text-soft">{screen.thinking}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </section>
              </Reveal>
            )}
          </div>

          {/* 底部导航 */}
          <div className="mt-16 flex items-center justify-between border-t pt-8">
            <Link href="/work" className="text-sm text-muted hover:text-accent-600 dark:hover:text-accent-400">
              ← 全部项目
            </Link>
            <Link href="/contact" className="text-sm text-muted hover:text-accent-600 dark:hover:text-accent-400">
              联系我 →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

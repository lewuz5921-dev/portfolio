'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useTheme } from './ThemeProvider';

const navItems = [
  { href: '/', label: '首页' },
  { href: '/about', label: '关于我' },
  { href: '/work', label: '项目作品' },
  { href: '/contact', label: '联系' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b backdrop-blur-xl bg-[rgb(var(--bg))]/80'
          : 'border-b border-transparent bg-[rgb(var(--bg))]/60 backdrop-blur-md'
      }`}
    >
      <nav className="container-prose flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-600 text-sm font-bold text-white transition group-hover:scale-105">
            雨
          </span>
          <span className="text-sm font-semibold tracking-tight">罗雨辰 · PM</span>
        </Link>

        {/* 桌面导航 */}
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3.5 py-1.5 text-sm transition ${
                  active ? 'text-accent-600 dark:text-accent-400' : 'text-soft hover:text-[rgb(var(--text))]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-3 -bottom-px h-px bg-accent-600 dark:bg-accent-400" />
                )}
              </Link>
            );
          })}
          <button
            onClick={toggle}
            aria-label="切换主题"
            className="ml-2 flex h-9 w-9 items-center justify-center rounded-full border text-soft transition hover:text-[rgb(var(--text))]"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>

        {/* 移动端 */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggle}
            aria-label="切换主题"
            className="flex h-9 w-9 items-center justify-center rounded-full border text-soft"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="菜单"
            className="flex h-9 w-9 items-center justify-center rounded-full border text-soft"
          >
            <span className="text-lg">{mobileOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </nav>

      {/* 移动端菜单 */}
      {mobileOpen && (
        <div className="border-t bg-[rgb(var(--bg))] md:hidden">
          <div className="container-prose flex flex-col py-2">
            {navItems.map((item) => {
              const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3 py-2.5 text-sm ${
                    active ? 'bg-accent-50 text-accent-700 dark:bg-accent-900/30 dark:text-accent-300' : 'text-soft'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}

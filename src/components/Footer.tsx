import Link from 'next/link';
import { profile } from '@/data/profile';
import { asset } from '@/lib/asset';

export default function Footer() {
  return (
    <footer className="border-t mt-24">
      <div className="container-prose flex flex-col gap-6 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-600 text-xs font-bold text-white">
              雨
            </span>
            <span className="text-sm font-semibold">{profile.name}</span>
          </div>
          <p className="mt-2 text-sm text-muted">{profile.tagline}</p>
          <p className="mt-1 text-xs text-muted">{profile.positioning}</p>
        </div>
        <div className="flex flex-col gap-1.5 text-sm md:items-end">
          <a href={`mailto:${profile.email}`} className="text-soft hover:text-accent-600 dark:hover:text-accent-400">
            {profile.email}
          </a>
          <a href={`tel:${profile.phone}`} className="text-soft hover:text-accent-600 dark:hover:text-accent-400">
            {profile.phone}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-soft hover:text-accent-600 dark:hover:text-accent-400"
          >
            github.com/lewuz5921-dev ↗
          </a>
          <a
            href={asset('/resume.pdf')}
            download="罗雨辰-产品经理-简历.pdf"
            className="text-accent-600 hover:underline dark:text-accent-400"
          >
            下载简历 PDF ↓
          </a>
          <span className="mt-1 text-xs text-muted">
            当前：{profile.current}
          </span>
        </div>
      </div>
    </footer>
  );
}

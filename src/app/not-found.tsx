import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container-prose flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-6xl font-bold text-accent-600 dark:text-accent-400">404</p>
      <h1 className="mt-4 text-xl font-semibold">页面不存在</h1>
      <p className="mt-2 text-sm text-muted">你访问的页面可能已移动或不存在</p>
      <Link href="/" className="btn-primary mt-6">返回首页</Link>
    </div>
  );
}

import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import PageTransition from '@/components/PageTransition';

export const metadata: Metadata = {
  title: '罗雨辰 · 产品经理作品集',
  description:
    '2027 届产品经理求职作品集 — AI 产品 / 数据产品方向。采购数据看板、词境 LexiLoop、App Review Insights 等 8 个完整 Case Study，公开源码的项目可在 GitHub 查看。',
  keywords: ['罗雨辰', '产品经理', '作品集', 'AI 产品', '数据产品', '2027 届'],
  authors: [{ name: '罗雨辰' }],
  openGraph: {
    title: '罗雨辰 · 产品经理作品集',
    description: 'AI 产品 / 数据产品方向 · 3 款产品 0→1 独立落地 · 8 个完整 Case Study',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script
          // 防闪烁：在 hydration 前设置主题
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme')||'light';if(t==='dark'){document.documentElement.classList.add('dark')}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[rgb(var(--bg))] text-[rgb(var(--text))]">
        <ThemeProvider>
          <Navbar />
          <PageTransition>
            <main className="pt-16">{children}</main>
          </PageTransition>
          <Footer />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}

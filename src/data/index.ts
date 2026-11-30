import type { CaseStudy } from './types';
import { procurementDashboard } from './cases/procurement-dashboard';
import { lexiLoop } from './cases/lexiloop';
import { appReviewInsights } from './cases/app-review-insights';
import { tuiTui } from './cases/tuitui';
import { packageHealth } from './cases/package-health';
import { dataMonitor } from './cases/data-monitor';
import { footballGuess } from './cases/football-guess';
import { trafficHorse } from './cases/traffic-horse';

export type { CaseStudy, CaseStudySection, SectionBlock, PrototypeScreen, TimelineItem, MetricItem } from './types';

// 排序原则：优先展示「可在线验证 + 有真实数据」的作品，
// 让招聘方第一眼看到的是能跑起来的东西，而不是方案稿。
export const caseStudies: CaseStudy[] = [
  procurementDashboard,
  lexiLoop,
  appReviewInsights,
  tuiTui,
  packageHealth,
  dataMonitor,
  footballGuess,
  trafficHorse,
];

export const getCaseBySlug = (slug: string): CaseStudy | undefined =>
  caseStudies.find((c) => c.slug === slug);

// 首页精选
export const featuredCaseStudies = caseStudies.slice(0, 6);

export { procurementDashboard, lexiLoop, appReviewInsights, tuiTui, packageHealth, dataMonitor, footballGuess, trafficHorse };

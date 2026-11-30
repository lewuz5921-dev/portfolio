// Case Study 数据类型定义

export type SectionBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'bullets'; items: string[] }
  | { type: 'kv'; rows: { k: string; v: string }[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'callout'; title: string; text: string }
  | { type: 'quote'; text: string };

export type PrototypeScreen = {
  title: string;
  purpose: string;        // 页面作用
  goal: string;           // 设计目的
  solves: string;         // 解决的问题
  rationale: string;      // 为什么这样设计
  flow: string;           // 对应业务流程
  thinking: string;       // 体现的产品思考
};

export type TimelineItem = {
  time: string;
  event: string;
};

export type MetricItem = {
  label: string;
  value: string;
  note?: string;
};

export type CaseStudySection = {
  id: string;
  title: string;
  blocks: SectionBlock[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;          // 增长活动 / ToB数据产品 / 数据产品
  role: string;
  period: string;
  platform: string;
  status: string;            // 已上线 / 方案阶段
  cover: { hue: string; emoji: string };
  summary: string;           // 一句话概览
  tags: string[];
  metrics: MetricItem[];
  timeline: TimelineItem[];
  sections: CaseStudySection[];
  prototypeScreens: PrototypeScreen[];
  demoUrl?: string;   // 在线体验地址
  repoUrl?: string;   // 源码地址
};

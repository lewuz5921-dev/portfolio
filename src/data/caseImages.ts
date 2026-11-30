// 各 Case Study 对应的原型截图映射
export const caseImages: Record<string, { src: string; alt: string; caption?: string }[]> = {
  'tuitui': [
    { src: '/uploads/tuitui-1-home.jpeg', alt: '退退首页 Dashboard', caption: '首页 · AI助手入口 + 退货数据看板 + 多平台进行中退货' },
    { src: '/uploads/tuitui-2-detail.png', alt: '退货详情页', caption: '退货详情 · 商品信息 + 退款进度时间轴 + AI分析入口' },
    { src: '/uploads/tuitui-3-ai-analysis.png', alt: 'AI分析推荐方案', caption: 'AI分析推荐 · 顺丰速运方案 + 24小时退款预测 + 服务标签' },
    { src: '/uploads/tuitui-4-plan.png', alt: 'AI退货方案选择', caption: 'AI退货方案 · 退款速度预测对比 + 快递智能比价 + 附近自寄点' },
    { src: '/uploads/tuitui-5-plan-reminder.png', alt: '方案确认与时效提醒', caption: '方案确认 · 快递选择 + 截止时间提醒 + 预约取件' },
  ],
  'football-guess': [
    { src: '/uploads/football-guess.png', alt: '足球竞猜活动原型', caption: '中超铜梁龙 + 世界杯猜比分 · 完整交互状态（约20屏）' },
  ],
  'package-health-check': [
    { src: '/uploads/package-health.png', alt: '套餐健康体检原型', caption: '套餐健康度检测 · 首屏/检测/报告 + 专属方案弹窗' },
  ],
  'data-monitor': [],
  'traffic-horse': [
    { src: '/uploads/traffic-horse.png', alt: '流量赛马场活动原型', caption: '流量骑士·马年竞速盛典 · 主活动页/特权商店/礼包弹窗（9屏）' },
  ],
};

// 退退项目的 Figma 可交互原型链接
export const figmaLink = 'https://www.figma.com/make/9Ahf2kjdJDntoIxtyI8aQK/AI-After-sales-Mobile-Prototype?t=OMG4RDuDlYfMFC9p-20&fullscreen=1';

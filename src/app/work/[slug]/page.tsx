import { notFound } from 'next/navigation';
import { caseStudies, getCaseBySlug } from '@/data';
import { caseImages } from '@/data/caseImages';
import CaseStudyDetail from '@/components/CaseStudyDetail';

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const cs = getCaseBySlug(params.slug);
  return { title: cs ? `${cs.title} · 罗雨辰` : '项目 · 罗雨辰' };
}

export default function CasePage({ params }: { params: { slug: string } }) {
  const cs = getCaseBySlug(params.slug);
  if (!cs) notFound();
  const images = caseImages[cs.slug] || [];
  return <CaseStudyDetail cs={cs} images={images} />;
}

'use client';

import type { SectionBlock } from '@/data/types';

export default function BlockRenderer({ block }: { block: SectionBlock }) {
  switch (block.type) {
    case 'paragraph':
      return <p className="text-[15px] leading-relaxed text-soft">{block.text}</p>;

    case 'bullets':
      return (
        <ul className="space-y-2">
          {block.items.map((it, i) => (
            <li key={i} className="flex gap-2.5 text-[15px] leading-relaxed text-soft">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent-500" />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      );

    case 'kv':
      return (
        <div className="overflow-hidden rounded-xl border">
          {block.rows.map((r, i) => (
            <div
              key={i}
              className={`flex gap-4 px-4 py-3 ${i % 2 === 0 ? 'bg-[rgb(var(--bg-soft))]' : ''}`}
            >
              <span className="w-28 flex-shrink-0 text-sm font-medium text-[rgb(var(--text))]">{r.k}</span>
              <span className="text-sm text-soft">{r.v}</span>
            </div>
          ))}
        </div>
      );

    case 'table':
      return (
        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[rgb(var(--bg-soft))]">
                {block.headers.map((h, i) => (
                  <th key={i} className="px-4 py-2.5 text-left font-medium text-[rgb(var(--text))]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, ri) => (
                <tr key={ri} className={ri % 2 === 0 ? '' : 'bg-[rgb(var(--bg-soft))]/50'}>
                  {row.map((cell, ci) => (
                    <td key={ci} className={`px-4 py-2.5 ${ci === 0 ? 'font-medium' : 'text-soft'}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'callout':
      return (
        <div className="rounded-xl border border-accent-200 bg-accent-50/60 p-4 dark:border-accent-900/50 dark:bg-accent-900/10">
          {block.title && (
            <p className="mb-1.5 text-sm font-semibold text-accent-700 dark:text-accent-300">{block.title}</p>
          )}
          <p className="text-[15px] leading-relaxed text-soft">{block.text}</p>
        </div>
      );

    case 'quote':
      return (
        <blockquote className="border-l-2 border-accent-500 pl-4 text-[15px] italic leading-relaxed text-soft">
          {block.text}
        </blockquote>
      );

    default:
      return null;
  }
}

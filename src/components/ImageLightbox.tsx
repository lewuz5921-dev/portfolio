'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function ImageLightbox({
  images,
}: {
  images: { src: string; alt: string; caption?: string }[];
}) {
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIndex(null);
      if (index !== null) {
        if (e.key === 'ArrowRight') setIndex((i) => (i === null ? i : (i + 1) % images.length));
        if (e.key === 'ArrowLeft') setIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, images.length]);

  useEffect(() => {
    document.body.style.overflow = index !== null ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [index]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className="group relative aspect-[3/4] overflow-hidden rounded-xl border bg-[rgb(var(--bg-soft))]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img.src}
              alt={img.alt}
              className="h-full w-full object-cover transition group-hover:scale-105"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/30 group-hover:opacity-100">
              <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-gray-900">点击放大</span>
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIndex(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <button
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              onClick={() => setIndex(null)}
            >
              ✕
            </button>
            {images.length > 1 && (
              <>
                <button
                  className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white text-xl hover:bg-white/20"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length));
                  }}
                >
                  ‹
                </button>
                <button
                  className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white text-xl hover:bg-white/20"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIndex((i) => (i === null ? i : (i + 1) % images.length));
                  }}
                >
                  ›
                </button>
              </>
            )}
            <motion.figure
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[92vw]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images[index].src}
                alt={images[index].alt}
                className="max-h-[80vh] max-w-[92vw] rounded-lg object-contain"
              />
              {images[index].caption && (
                <figcaption className="mt-3 text-center text-sm text-white/70">{images[index].caption}</figcaption>
              )}
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

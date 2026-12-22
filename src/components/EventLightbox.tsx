import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import type { EventPhoto } from '../types/portfolio';

interface EventLightboxProps {
  photos: EventPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function EventLightbox({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}: EventLightboxProps) {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const currentPhoto = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % photos.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onChangeIndex]);

  const handlePrev = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + 1) % photos.length);
  };

  return (
    <AnimatePresence>
      {currentPhoto && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="College event gallery"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/90 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-navy-900 shadow-2xl"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5">
              <div className="min-w-0 pr-3">
                <p className="truncate text-sm font-bold text-white">
                  {currentPhoto.eventTitle}
                </p>
                <p className="truncate text-xs text-indigo-300">
                  {currentPhoto.college}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                  {activeIndex + 1} / {photos.length}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close event gallery"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition-colors hover:bg-indigo-600 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div className="relative flex aspect-[16/10] w-full items-center justify-center bg-navy-950">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentPhoto.id}
                  src={currentPhoto.src}
                  alt={`${currentPhoto.eventTitle} at ${currentPhoto.college}`}
                  initial={{ opacity: 0.25, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.18 }}
                  className="max-h-full max-w-full object-contain"
                />
              </AnimatePresence>

              {/* Prev / Next Buttons */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-navy-950/75 text-white backdrop-blur-md transition-colors hover:bg-indigo-600"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-navy-950/75 text-white backdrop-blur-md transition-colors hover:bg-indigo-600"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption & Quick Thumbnails */}
            <div className="border-t border-white/10 bg-navy-950/90 px-4 py-3.5 sm:px-5">
              <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                {currentPhoto.caption}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                  {currentPhoto.location}
                </span>
                {currentPhoto.date && (
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-indigo-400" />
                    {currentPhoto.date}
                  </span>
                )}
              </div>

              {/* Thumbnail Strip */}
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {photos.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => onChangeIndex(idx)}
                    aria-label={`View photo ${idx + 1}: ${photo.eventTitle}`}
                    className={`h-11 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                      idx === activeIndex
                        ? 'border-indigo-400 opacity-100 ring-2 ring-indigo-500/30'
                        : 'border-transparent opacity-55 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.eventTitle}
                      className="h-full w-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

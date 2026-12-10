import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../common/Button';
import { galleryItems } from '../../data/gallery';
import {
  Image,
  ArrowRight,
  Eye,
  X,
  Calendar,
  MapPin,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const GalleryPreview = () => {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef(null);

  // Duplicate items for seamless infinite auto-scroll loop
  const loopedItems = [...galleryItems, ...galleryItems];

  const scrollByCard = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.5));
    const halfWidth = el.scrollWidth / 2;

    if (direction === 'next') {
      if (el.scrollLeft + step >= halfWidth) {
        el.scrollLeft = Math.max(0, el.scrollLeft - halfWidth);
      }
      el.scrollBy({ left: step, behavior: 'smooth' });
    } else {
      if (el.scrollLeft - step <= 0) {
        el.scrollLeft = el.scrollLeft + halfWidth;
      }
      el.scrollBy({ left: -step, behavior: 'smooth' });
    }
  };

  // Continuous smooth auto-movement via requestAnimationFrame
  useEffect(() => {
    const el = trackRef.current;
    if (!el || isPaused || selectedImage) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let animationFrameId;
    let lastTime = performance.now();
    const speedPxPerSec = 42;

    const tick = (now) => {
      const delta = (now - lastTime) / 1000;
      lastTime = now;

      if (el) {
        el.scrollLeft += speedPxPerSec * delta;
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        }
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused, selectedImage]);

  return (
    <section className="py-16 sm:py-24 bg-[#F4FAF6] border-b border-[#DCE8E0]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2.5 text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#B08738] mb-3">
              <span className="h-[1.5px] w-5 rounded-full bg-[#B08738]/70" />
              <Image className="w-3.5 h-3.5" />
              <span>{t('galleryPreview.badge')}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-extrabold font-heading text-[#10261D] tracking-[-0.03em] leading-[1.16]">
              {t('galleryPreview.title')}
            </h2>
            <p className="text-base text-[#476356] mt-2">
              {t('galleryPreview.subtitle')}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            {/* Carousel Arrow Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard('prev')}
                aria-label="Previous gallery photos"
                className="w-10 h-10 rounded-full bg-white border border-[#CFE0D5] text-[#07694F] hover:bg-[#07694F] hover:text-white hover:border-[#07694F] flex items-center justify-center shadow-sm transition-colors"
              >
                <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard('next')}
                aria-label="Next gallery photos"
                className="w-10 h-10 rounded-full bg-white border border-[#CFE0D5] text-[#07694F] hover:bg-[#07694F] hover:text-white hover:border-[#07694F] flex items-center justify-center shadow-sm transition-colors"
              >
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>

            <Button
              to="/gallery"
              variant="outline"
              size="md"
              icon={ArrowRight}
              iconPosition="right"
              className="shrink-0"
            >
              {t('galleryPreview.viewFull')}
            </Button>
          </div>
        </div>

        {/* Continuous Auto-Moving Horizontal Gallery Track */}
        <div
          ref={trackRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="flex gap-6 overflow-x-auto pb-4 -mx-1 px-1"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {loopedItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              onClick={() => setSelectedImage(item)}
              className="group relative shrink-0 w-[82%] sm:w-[46%] lg:w-[calc(25%-18px)] rounded-[22px] overflow-hidden shadow-[0_12px_36px_rgba(16,50,36,0.06)] border-[1.5px] border-[#DCE8E0] bg-white cursor-pointer h-64 sm:h-72"
            >
              <img
                src={item.thumbnailUrl}
                alt={item.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#022319]/85 via-[#022319]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              <div className="absolute inset-0 p-4 flex flex-col justify-between">
                <div className="self-end">
                  <span className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md text-white group-hover:bg-[#07694F] transition-colors inline-flex items-center justify-center border border-white/25">
                    <Eye className="w-4 h-4" />
                  </span>
                </div>

                <div>
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#E7C67A] block mb-1">
                    {item.date}
                  </span>
                  <h3 className="text-sm font-bold text-white leading-snug line-clamp-2">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Image Modal / Lightbox */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2119]/90 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="relative max-w-3xl w-full bg-white rounded-[26px] overflow-hidden shadow-2xl border border-[#DCE8E0]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#0B2119]/75 text-white hover:bg-[#0B2119] transition-colors"
                aria-label="Close image modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="max-h-[60vh] overflow-hidden bg-[#022319] flex items-center justify-center">
                <img
                  src={selectedImage.imageUrl}
                  alt={selectedImage.title}
                  className="max-h-[60vh] w-auto object-contain"
                />
              </div>

              <div className="p-6 bg-white space-y-2">
                <div className="flex items-center gap-4 text-xs text-[#557366]">
                  <span className="flex items-center gap-1.5 font-semibold text-[#07694F]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{selectedImage.date}</span>
                  </span>
                  {selectedImage.location && (
                    <>
                      <span>•</span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#B08738]" />
                        <span>{selectedImage.location}</span>
                      </span>
                    </>
                  )}
                </div>

                <h3 className="text-xl font-extrabold font-heading text-[#10261D]">
                  {selectedImage.title}
                </h3>

                <p className="text-sm text-[#476356] leading-relaxed">
                  {selectedImage.caption}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default GalleryPreview;

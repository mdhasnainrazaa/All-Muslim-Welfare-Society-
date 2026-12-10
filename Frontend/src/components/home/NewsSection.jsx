import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../common/Button';
import { articles } from '../../data/articles';
import { Calendar, ArrowRight, Newspaper, ChevronLeft, ChevronRight } from 'lucide-react';

const NewsSection = () => {
  const { t } = useLanguage();
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef(null);

  const publishedArticles = articles.filter((a) => a.published);
  const loopedArticles = [...publishedArticles, ...publishedArticles];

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

  // Initialize near midpoint so reverse-direction movement has room immediately
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    if (halfWidth > 0 && el.scrollLeft === 0) {
      el.scrollLeft = halfWidth;
    }
  }, []);

  // Continuous auto-movement in opposite direction (right-to-left decrement)
  useEffect(() => {
    const el = trackRef.current;
    if (!el || isPaused) return;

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
        const halfWidth = el.scrollWidth / 2;
        el.scrollLeft -= speedPxPerSec * delta;
        if (halfWidth > 0 && el.scrollLeft <= 0) {
          el.scrollLeft += halfWidth;
        }
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  return (
    <section className="py-16 sm:py-24 bg-[#FBFCF7] border-b border-[#DCE8E0]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2.5 text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#B08738] mb-3">
              <span className="h-[1.5px] w-5 rounded-full bg-[#B08738]/70" />
              <Newspaper className="w-3.5 h-3.5" />
              <span>{t('newsSection.badge')}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-extrabold font-heading text-[#10261D] tracking-[-0.03em] leading-[1.16]">
              {t('newsSection.title')}
            </h2>
            <p className="text-base text-[#476356] mt-2">
              {t('newsSection.subtitle')}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard('prev')}
                aria-label="Previous news articles"
                className="w-10 h-10 rounded-full bg-white border border-[#CFE0D5] text-[#07694F] hover:bg-[#07694F] hover:text-white hover:border-[#07694F] flex items-center justify-center shadow-sm transition-colors"
              >
                <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard('next')}
                aria-label="Next news articles"
                className="w-10 h-10 rounded-full bg-white border border-[#CFE0D5] text-[#07694F] hover:bg-[#07694F] hover:text-white hover:border-[#07694F] flex items-center justify-center shadow-sm transition-colors"
              >
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>

            <Button
              to="/news"
              variant="outline"
              size="md"
              icon={ArrowRight}
              iconPosition="right"
              className="shrink-0"
            >
              {t('newsSection.allNews')}
            </Button>
          </div>
        </div>

        {/* Continuous Reverse-Direction Auto-Moving News Track */}
        <div
          ref={trackRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="flex gap-6 overflow-x-auto pb-4 -mx-1 px-1"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {loopedArticles.map((article, idx) => (
            <article
              key={`${article.id}-${idx}`}
              className="shrink-0 w-[85%] sm:w-[48%] lg:w-[calc(33.333%-16px)] bg-white rounded-[22px] overflow-hidden shadow-[0_12px_36px_rgba(16,50,36,0.05)] border-[1.5px] border-[#E1EBE4] flex flex-col justify-between editorial-card group"
            >
              <div>
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-[#022319]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-wider bg-[#07694F] text-white shadow-sm">
                      {article.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-[#557366] mb-3">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#07694F]" />
                      <span>{article.displayDate}</span>
                    </span>
                    <span className="text-[#DCE8E0]">•</span>
                    <span className="truncate max-w-[130px] font-semibold text-[#14372C]">
                      {article.author.name}
                    </span>
                  </div>

                  <h3
                    className={`text-lg font-extrabold font-heading text-[#10261D] mb-2.5 group-hover:text-[#07694F] transition-colors line-clamp-2 ${
                      article.isRtl ? 'font-urdu text-right text-xl leading-relaxed' : ''
                    }`}
                  >
                    {article.title}
                  </h3>

                  <p
                    className={`text-xs sm:text-[13px] text-[#476356] leading-[1.65] line-clamp-3 mb-2 ${
                      article.isRtl ? 'font-urdu text-right text-sm' : ''
                    }`}
                  >
                    {article.summary}
                  </p>
                </div>
              </div>

              {/* Footer link */}
              <div className="px-6 pb-6 pt-3.5 border-t border-[#E8F0EB]">
                <Link
                  to={`/news/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#07694F] group-hover:text-[#B08738] transition-colors"
                >
                  <span>{t('newsSection.readMore')}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;

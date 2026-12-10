import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../common/Button';
import { articles } from '../../data/articles';
import { Newspaper, Calendar, User, ArrowRight, AlertCircle } from 'lucide-react';

const FeaturedArticle = () => {
  const { t } = useLanguage();
  const article = articles.find((a) => a.id === "the-way-forward-in-covid-19-era") || articles[0];

  return (
    <section className="py-16 sm:py-24 mint-band border-b border-[#DCE8E0]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-[28px] border border-[#DCE8E0] shadow-[0_18px_48px_-12px_rgba(13,67,50,0.07)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Image Section */}
            <div className="lg:col-span-5 relative bg-[#022319] min-h-[300px]">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover object-center opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#022319]/90 via-[#022319]/35 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-[#B08738] text-white text-[11px] font-bold uppercase tracking-wider">
                  {t('featuredArticle.badge')}
                </span>
                <p className="text-xs text-[#D9E7E0]">
                  {t('featuredArticle.publishedOn')} {article.publication} • {article.displayDate}
                </p>
              </div>
            </div>

            {/* Right Editorial Summary */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div className="space-y-4">
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-3.5 text-xs text-[#557366] pb-3 border-b border-[#E8F0EB]">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-[#07694F]" />
                    <span>{article.displayDate}</span>
                  </span>
                  <span className="text-[#DCE8E0]">•</span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <User className="w-3.5 h-3.5 text-[#07694F]" />
                    <span>{article.author.name}</span>
                  </span>
                  <span className="text-[#DCE8E0]">•</span>
                  <span className="flex items-center gap-1.5 font-semibold text-[#07694F]">
                    <Newspaper className="w-3.5 h-3.5" />
                    <span>{article.publication}</span>
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl sm:text-[30px] font-extrabold font-heading text-[#10261D] tracking-[-0.025em] leading-[1.2]">
                  {article.title}
                </h3>

                {/* Summary */}
                <p className="text-[15.5px] text-[#476356] leading-[1.7]">
                  {article.summary}
                </p>

                {/* 3 Priorities highlighted */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {[
                    { label: t('featuredArticle.priority1'), text: t('featuredArticle.p1') },
                    { label: t('featuredArticle.priority2'), text: t('featuredArticle.p2') },
                    { label: t('featuredArticle.priority3'), text: t('featuredArticle.p3') }
                  ].map((prio) => (
                    <div
                      key={prio.label}
                      className="p-3.5 rounded-2xl bg-[#F4FAF6] border border-[#DCE8E0]"
                    >
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#07694F] block mb-1">
                        {prio.label}
                      </span>
                      <span className="text-xs text-[#10261D] font-semibold block leading-snug">
                        {prio.text}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Archival Note */}
                <div className="p-3.5 rounded-2xl bg-[#FBFCF7] border border-[#DCE8E0] text-xs text-[#476356] flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-[#B08738] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    <strong>{t('featuredArticle.archivalLabel')}</strong> {t('featuredArticle.archivalText')}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 mt-6 border-t border-[#E8F0EB] flex items-center justify-between">
                <Button
                  to={`/news/${article.slug}`}
                  variant="primary"
                  size="md"
                  icon={ArrowRight}
                  iconPosition="right"
                >
                  {t('featuredArticle.readArticle')}
                </Button>

                <span className="text-xs font-medium text-[#557366] hidden sm:inline-block">
                  {article.readTime}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedArticle;

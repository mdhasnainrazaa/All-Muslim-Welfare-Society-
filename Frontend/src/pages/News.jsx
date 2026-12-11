import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import SeoHead from '../components/common/SeoHead';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../seo/schema';
import Breadcrumb from '../components/common/Breadcrumb';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';
import { articles } from '../data/articles';
import { 
  Newspaper, 
  Calendar, 
  User, 
  ArrowRight, 
  Filter, 
  Languages, 
  Info,
  Clock
} from 'lucide-react';

const categories = [
  "All",
  "Articles",
  "Press Coverage",
  "News",
  "Awareness"
];

const News = () => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeLang, setActiveLang] = useState("all");
  const title = "News & Media Archive | AMWSI";
  const description = "Read published articles, press coverage, and historical media archives from All Muslim Welfare Society India (AMWSI) in English, Hindi, and Urdu.";

  // Filter only published articles (no unapproved partisan commentary)
  const publishedArticles = articles.filter(a => a.published);

  const filteredArticles = publishedArticles.filter(art => {
    const matchesCat = activeCategory === "All" || art.category === activeCategory;
    const matchesLang = activeLang === "all" || art.language === activeLang;
    return matchesCat && matchesLang;
  });

  return (
    <div className="bg-[#FBFCF7] min-h-screen">
      <SeoHead
        title={title}
        description={description}
        path="/news"
        jsonLd={[
          buildWebPageSchema({ type: "CollectionPage", title, description, path: "/news" }),
          buildBreadcrumbSchema([{ label: "News & Events", path: "/news" }])
        ]}
      />
      <Breadcrumb items={[{ label: t('nav.news'), path: "/news" }]} />

      <PageHero
        badge={t('pages.news.badge')}
        title={t('pages.news.title')}
        subtitle={t('pages.news.subtitle')}
        backgroundImage="/images/press-clipping-amu-sonia-gandhi.jpg"
      />

      {/* Archival & Permissions Notice */}
      <section className="bg-white border-b border-brand-border py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-start gap-2.5 text-xs text-brand-secondaryText">
            <Info className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
            <span>
              <strong>Archival Context Notice:</strong> Articles featured in this archive were published in historical news outlets (2011–2021). They are catalogued for public reference and educational research. Politically partisan content is withheld pending legal review.
            </span>
          </div>
        </div>
      </section>

      {/* Filter and Content Controls */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-brand-border">
            
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-brand-secondaryText uppercase tracking-wider mr-2 hidden md:inline-block">
                Category:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    activeCategory === cat
                      ? 'bg-[#08684F] text-white shadow-[0_4px_14px_rgba(8,104,79,0.2)]'
                      : 'bg-white text-[#174E38] hover:bg-[#EEF8F2] border border-[#CFE0D5]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Language Filter */}
            <div className="flex items-center gap-2">
              <Languages className="w-4 h-4 text-brand-forest shrink-0" />
              <span className="text-xs font-bold text-brand-secondaryText uppercase tracking-wider">
                Language:
              </span>
              <select
                value={activeLang}
                onChange={(e) => setActiveLang(e.target.value)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-brand-border text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-deep"
              >
                <option value="all">All Languages</option>
                <option value="en">English</option>
                <option value="hi">हिंदी (Hindi)</option>
                <option value="ur">اردو (Urdu)</option>
              </select>
            </div>

          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-2xl overflow-hidden shadow-card border border-brand-border flex flex-col justify-between editorial-card group"
              >
                <div>
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden bg-brand-dark">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-brand-deep text-white shadow-sm">
                        {article.category}
                      </span>
                      <span className="px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-brand-gold text-brand-dark shadow-sm">
                        {article.language.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <div className="flex items-center gap-3 text-xs text-brand-secondaryText mb-3">
                      <span className="flex items-center gap-1 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-brand-forest" />
                        <span>{article.displayDate}</span>
                      </span>
                      <span>•</span>
                      <span className="truncate max-w-[120px] font-medium text-brand-forest">
                        {article.publication}
                      </span>
                    </div>

                    <h3 className={`text-lg font-bold font-heading text-brand-dark mb-2 group-hover:text-brand-deep transition-colors ${
                      article.isRtl ? 'font-urdu text-right text-xl leading-relaxed' : ''
                    }`}>
                      {article.title}
                    </h3>

                    <p className={`text-xs text-brand-secondaryText leading-relaxed line-clamp-3 mb-4 ${
                      article.isRtl ? 'font-urdu text-right text-sm' : ''
                    }`}>
                      {article.summary}
                    </p>

                    <div className="text-[11px] text-brand-secondaryText font-medium pt-2 border-t border-brand-border/60">
                      Author: {article.author.name}
                    </div>
                  </div>
                </div>

                {/* Footer link */}
                <div className="px-6 pb-6 pt-2 border-t border-brand-border/60 flex items-center justify-between">
                  <Link
                    to={`/news/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-deep group-hover:text-brand-goldHover transition-colors"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                  </Link>

                  <span className="text-[11px] text-brand-secondaryText">
                    {article.readTime}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-16 bg-white rounded-3xl border border-brand-border p-8">
              <Newspaper className="w-12 h-12 text-brand-border mx-auto mb-3" />
              <h3 className="text-base font-bold text-brand-dark">No articles match your selected filter</h3>
              <p className="text-xs text-brand-secondaryText mt-1">Please try choosing another category or language filter.</p>
            </div>
          )}

        </div>
      </section>
    </div>
  );
};

export default News;

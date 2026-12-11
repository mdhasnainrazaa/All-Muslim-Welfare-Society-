import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import SeoHead from '../components/common/SeoHead';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../seo/schema';
import Breadcrumb from '../components/common/Breadcrumb';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';
import { campaigns } from '../data/campaigns';
import { Landmark, Calendar, ArrowRight, ShieldCheck, Info } from 'lucide-react';

const Campaigns = () => {
  const { t } = useLanguage();
  const title = "Our Campaigns | AMWSI";
  const description = "Explore AMWSI historical advocacy campaigns including the AMU Kishanganj Centre higher education movement and COVID-19 public health awareness.";

  return (
    <div className="bg-[#FBFCF7] min-h-screen">
      <SeoHead
        title={title}
        description={description}
        path="/campaigns"
        image="/images/amu-kishanganj-delegation-outdoor.jpg"
        jsonLd={[
          buildWebPageSchema({ type: "CollectionPage", title, description, path: "/campaigns" }),
          buildBreadcrumbSchema([{ label: "Campaigns", path: "/campaigns" }])
        ]}
      />
      <Breadcrumb items={[{ label: t('nav.campaigns'), path: "/campaigns" }]} />

      <PageHero
        badge={t('pages.campaigns.badge')}
        title={t('pages.campaigns.title')}
        subtitle={t('pages.campaigns.subtitle')}
        backgroundImage="/images/amu-kishanganj-delegation-outdoor.jpg"
      />

      {/* Neutral Non-Partisan Disclaimer */}
      <section className="bg-white border-b border-brand-border py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-start gap-2.5 text-xs text-brand-secondaryText">
            <Info className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
            <span>
              <strong>Non-Partisan Advocacy Principle:</strong> All advocacy initiatives highlighted are documented as public civic engagement for educational and social development. AMWSI maintains strict non-partisan neutrality and does not endorse or affiliate with any political party.
            </span>
          </div>
        </div>
      </section>

      {/* Campaigns Listing */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          {campaigns.map((camp) => (
            <div
              key={camp.id}
              className="bg-white rounded-3xl overflow-hidden border border-brand-border shadow-card editorial-card"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                
                {/* Image */}
                <div className="lg:col-span-5 relative min-h-[300px] bg-brand-dark">
                  <img
                    src={camp.bannerImage}
                    alt={camp.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-brand-deep text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                      {camp.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-brand-dark tracking-tight mb-1">
                      {camp.title}
                    </h2>
                    <p className="text-xs font-semibold text-brand-forest uppercase tracking-wider mb-4">
                      {camp.subtitle}
                    </p>

                    <p className="text-sm text-brand-darkText leading-relaxed mb-6">
                      {camp.summary}
                    </p>

                    {/* Timeline Highlights */}
                    <div className="space-y-3 pt-2 border-t border-brand-border/60">
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-goldHover flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Key Historical Milestones</span>
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        {camp.timeline.slice(0, 2).map((item, i) => (
                          <div key={i} className="p-3 rounded-xl bg-brand-cream/60 border border-brand-border">
                            <span className="font-bold text-brand-forest block">{item.year} ({item.month})</span>
                            <span className="text-brand-dark font-medium block truncate">{item.title}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-brand-border flex items-center justify-between">
                    <Button
                      to={`/campaigns/${camp.slug}`}
                      variant="primary"
                      size="md"
                      icon={ArrowRight}
                      iconPosition="right"
                    >
                      Explore Campaign & Timeline
                    </Button>
                  </div>

                </div>

              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Campaigns;

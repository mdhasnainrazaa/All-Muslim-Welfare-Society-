import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../common/Button';
import {
  ArrowRight,
  HeartHandshake,
  Sparkles,
  BookOpen,
  HeartPulse,
  Users
} from 'lucide-react';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#FBFCF7] pt-12 pb-16 sm:pt-16 sm:pb-24 lg:py-24 border-b border-[#DCE8E0] min-h-[540px] flex items-center">
      {/* Full-Bleed Madina Background Image */}
      <picture>
        <source srcSet="/images/madina-hero.webp" type="image/webp" />
        <img
          src="/images/madina-hero.jpg"
          alt="Al-Masjid an-Nabawi, Madina"
          width={1920}
          height={1280}
          fetchpriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />
      </picture>

      {/* Directional Ivory-Mint Scrim for Text Legibility & Seamless Fade */}
      <div
        className="absolute inset-0 pointer-events-none lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(251, 252, 247, 0.94) 0%, rgba(251, 252, 247, 0.88) 60%, rgba(251, 252, 247, 0.72) 100%)'
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(251, 252, 247, 0.96) 0%, rgba(251, 252, 247, 0.9) 40%, rgba(251, 252, 247, 0.42) 68%, rgba(251, 252, 247, 0.08) 100%)'
        }}
      />

      {/* Subtle Bottom Transition Gradient */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FBFCF7] to-transparent pointer-events-none" />

      <div className="max-w-[1360px] w-full mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-2xl space-y-6 sm:space-y-7">
          {/* Uppercase Kicker Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-sm border border-[#DCE8E0] shadow-[0_2px_10px_rgba(16,50,36,0.05)] text-[11.5px] font-extrabold uppercase tracking-[0.08em] text-[#07694F]">
            <Sparkles className="w-3.5 h-3.5 text-[#D49B29] shrink-0" />
            <span>{t('hero.badge')}</span>
            <span className="text-[#CBE0D3]">•</span>
            <span className="text-[#557366] font-bold">{t('hero.nonProfit')}</span>
          </div>

          {/* Display Headline */}
          <h1 className="text-[32px] sm:text-[42px] lg:text-[50px] font-extrabold font-heading text-[#10261D] tracking-[-0.035em] leading-[1.14]">
            {t('hero.headline')}
          </h1>

          {/* Supporting Subtext */}
          <p className="text-base sm:text-[17px] text-[#354F44] leading-[1.7] max-w-xl font-medium">
            {t('hero.subtext')}
          </p>

          {/* Primary + Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Button
              to="/programmes"
              variant="primary"
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
            >
              {t('hero.exploreWork')}
            </Button>

            <Button
              to="/get-involved"
              variant="secondary"
              size="lg"
              icon={HeartHandshake}
              iconPosition="left"
            >
              {t('hero.becomeVolunteer')}
            </Button>
          </div>

          {/* Clean 3-Pillar Summary Strip */}
          <div className="pt-6 border-t border-[#DCE8E0]/90 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/90 backdrop-blur-sm border border-[#DCE8E0] shadow-[0_2px_8px_rgba(16,50,36,0.04)]">
              <div className="w-9 h-9 rounded-[10px] bg-[#EEF8F2] text-[#07694F] flex items-center justify-center shrink-0">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#10261D] block">{t('hero.pillarEduTitle')}</span>
                <span className="text-[11px] text-[#557366]">{t('hero.pillarEduDesc')}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/90 backdrop-blur-sm border border-[#DCE8E0] shadow-[0_2px_8px_rgba(16,50,36,0.04)]">
              <div className="w-9 h-9 rounded-[10px] bg-[#EEF8F2] text-[#087B5D] flex items-center justify-center shrink-0">
                <HeartPulse className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#10261D] block">{t('hero.pillarHealthTitle')}</span>
                <span className="text-[11px] text-[#557366]">{t('hero.pillarHealthDesc')}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/90 backdrop-blur-sm border border-[#DCE8E0] shadow-[0_2px_8px_rgba(16,50,36,0.04)]">
              <div className="w-9 h-9 rounded-[10px] bg-[#FFFAF0] text-[#B08738] border border-[#E7C67A]/30 flex items-center justify-center shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#10261D] block">{t('hero.pillarCommunityTitle')}</span>
                <span className="text-[11px] text-[#557366]">{t('hero.pillarCommunityDesc')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

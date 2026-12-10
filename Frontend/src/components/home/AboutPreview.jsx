import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../common/Button';
import { ArrowRight, CheckCircle2, Heart } from 'lucide-react';

const AboutPreview = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-24 bg-[#FBFCF7] border-b border-[#DCE8E0]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-[28px] border border-[#DCE8E0] shadow-[0_18px_48px_-12px_rgba(13,67,50,0.07)] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Community 3-Circle Collage Column */}
            <div className="lg:col-span-5 order-2 lg:order-1 flex justify-center">
              <div className="relative w-full max-w-[400px] sm:max-w-[440px] h-[380px] sm:h-[430px] mx-auto">
                {/* Top-Right Circle */}
                <div className="absolute top-0 right-2 sm:right-4 w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-[8px] sm:border-[10px] border-white shadow-[0_18px_45px_rgba(16,50,36,0.12)] z-10 bg-white">
                  <img
                    src="/images/indian-education-classroom.jpg"
                    alt="AMWSI Educational Initiative"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Middle-Left Circle */}
                <div className="absolute top-16 sm:top-20 left-0 sm:left-2 w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden border-[8px] sm:border-[10px] border-white shadow-[0_18px_45px_rgba(16,50,36,0.12)] z-20 bg-white">
                  <img
                    src="/images/community-indoor-gathering.jpg"
                    alt="AMWSI Community Assembly"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Bottom-Center Foreground Circle */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-52 h-52 sm:w-60 sm:h-60 rounded-full overflow-hidden border-[8px] sm:border-[10px] border-white shadow-[0_22px_55px_rgba(16,50,36,0.16)] z-30 bg-white">
                  <img
                    src="/images/human-rights-day-felicitation-2018.jpg"
                    alt="AMWSI Community Advocates at World Human Rights Day Felicitation"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Inset Credibility Card */}
                <div className="hidden sm:block absolute -bottom-4 -right-2 bg-[#F4FAF6] border border-[#34D399]/60 p-3.5 rounded-2xl shadow-[0_10px_28px_rgba(13,67,50,0.12)] max-w-[230px] z-40">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#07694F] text-white flex items-center justify-center shrink-0">
                      <Heart className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-[#10261D] block">
                        {t('intro.cardTitle')}
                      </span>
                      <span className="text-[10.5px] text-[#476356] leading-snug block">
                        {t('intro.cardDesc')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Text Column */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
              <div className="inline-flex items-center gap-2.5 text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#B08738]">
                <span className="h-[1.5px] w-5 rounded-full bg-[#B08738]/70" />
                <span>{t('intro.badge')}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold font-heading text-[#10261D] tracking-[-0.03em] leading-[1.18]">
                {t('intro.heading')}
              </h2>

              <p className="text-base sm:text-[17px] text-[#476356] leading-[1.7]">
                {t('intro.text')}
              </p>

              <p className="text-sm text-[#557366] leading-[1.7]">
                {t('intro.text2')}
              </p>

              {/* Three Key Focus Highlights */}
              <div className="space-y-3 pt-2">
                {[
                  t('intro.point1'),
                  t('intro.point2'),
                  t('intro.point3')
                ].map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-[#F4FAF6] border border-[#E1EEE5]">
                    <div className="w-6 h-6 rounded-full bg-[#EEF8F2] text-[#07694F] flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-[#14372C] leading-relaxed">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3">
                <Button
                  to="/about"
                  variant="primary"
                  size="md"
                  icon={ArrowRight}
                  iconPosition="right"
                >
                  {t('intro.readMore')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;

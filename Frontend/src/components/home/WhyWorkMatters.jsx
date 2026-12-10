import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { BookOpen, HeartPulse, Users, ShieldCheck } from 'lucide-react';

const WhyWorkMatters = () => {
  const { t } = useLanguage();

  const reasons = [
    {
      step: '01',
      side: 'left',
      icon: BookOpen,
      title: t('whyWorkMatters.r1Title'),
      desc: t('whyWorkMatters.r1Desc'),
      iconBoxClass: 'bg-[#EEF8F2] text-[#07694F] border-[#CBE5D6] shadow-[0_10px_26px_rgba(7,105,79,0.12)]',
      stepClass: 'text-[#07694F]'
    },
    {
      step: '02',
      side: 'right',
      icon: HeartPulse,
      title: t('whyWorkMatters.r2Title'),
      desc: t('whyWorkMatters.r2Desc'),
      iconBoxClass: 'bg-[#FFFAF0] text-[#B08738] border-[#E7C67A]/70 shadow-[0_10px_26px_rgba(176,135,56,0.12)]',
      stepClass: 'text-[#B08738]'
    },
    {
      step: '03',
      side: 'left',
      icon: Users,
      title: t('whyWorkMatters.r3Title'),
      desc: t('whyWorkMatters.r3Desc'),
      iconBoxClass: 'bg-[#EEF8F2] text-[#07694F] border-[#CBE5D6] shadow-[0_10px_26px_rgba(7,105,79,0.12)]',
      stepClass: 'text-[#07694F]'
    },
    {
      step: '04',
      side: 'right',
      icon: ShieldCheck,
      title: t('whyWorkMatters.r4Title'),
      desc: t('whyWorkMatters.r4Desc'),
      iconBoxClass: 'bg-[#FFFAF0] text-[#B08738] border-[#E7C67A]/70 shadow-[0_10px_26px_rgba(176,135,56,0.12)]',
      stepClass: 'text-[#B08738]'
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#FBFCF7] border-b border-[#DCE8E0]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-[28px] border border-[#DCE8E0] shadow-[0_18px_48px_-12px_rgba(13,67,50,0.06)] px-6 py-12 sm:px-12 sm:py-16">
          {/* Centered Header */}
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-3 text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#B08738] mb-3">
              <span className="h-[1.5px] w-7 rounded-full bg-[#B08738]/70" />
              <span>{t('whyWorkMatters.badge')}</span>
              <span className="h-[1.5px] w-7 rounded-full bg-[#B08738]/70" />
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-extrabold font-heading text-[#10261D] tracking-[-0.03em] leading-[1.16] mb-3">
              {t('whyWorkMatters.title')}
            </h2>

            <p className="text-sm sm:text-base text-[#476356] leading-relaxed">
              {t('whyWorkMatters.subtitle')}
            </p>
          </div>

          {/* Alternating Left-Then-Right Vertical Timeline */}
          <div className="relative max-w-5xl mx-auto">
            {/* Vertical Dashed Center Spine (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-10 bottom-10 left-1/2 -translate-x-1/2 border-l-2 border-dashed border-[#CBE0D3]"
            />

            <div className="space-y-8 md:space-y-10 relative">
              {reasons.map((item) => {
                const Icon = item.icon;
                const isLeft = item.side === 'left';

                return (
                  <div
                    key={item.step}
                    className={`relative flex flex-col md:flex-row items-center ${
                      isLeft ? 'md:justify-start' : 'md:justify-end'
                    }`}
                  >
                    {/* Center Timeline Icon Node (Desktop) */}
                    <div
                      className={`hidden md:flex absolute left-1/2 -translate-x-1/2 w-14 h-14 rounded-[16px] border-[1.5px] items-center justify-center z-10 ${item.iconBoxClass}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    {/* Content Card (Alternating Left / Right) */}
                    <div
                      className={`w-full md:w-[calc(50%-48px)] p-6 sm:p-7 rounded-[22px] bg-[#FBFCF7] border border-[#DCE8E0] hover:border-[#07694F]/35 transition-all shadow-[0_8px_28px_rgba(16,50,36,0.04)] ${
                        isLeft ? 'md:mr-auto' : 'md:ml-auto'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2.5">
                        <div
                          className={`md:hidden w-11 h-11 rounded-[14px] border-[1.5px] flex items-center justify-center shrink-0 ${item.iconBoxClass}`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className={`text-xs font-extrabold tracking-[0.18em] uppercase ${item.stepClass}`}>
                          Pillar {item.step}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-extrabold font-heading text-[#10261D] tracking-[-0.02em] mb-2">
                        {item.title}
                      </h3>

                      <p className="text-sm text-[#476356] leading-[1.68]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Preserved Image & Ethical Organisational Commitment Strip */}
          <div className="max-w-5xl mx-auto mt-14 pt-10 border-t border-[#E8F0EB] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-[20px] overflow-hidden border border-[#DCE8E0] shadow-sm">
                <img
                  src="/images/human-rights-day-award-2018.jpg"
                  alt="Community Empowerment & Human Rights Felicitation"
                  className="w-full h-56 object-cover object-[center_20%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#022319]/85 via-[#022319]/20 to-transparent flex items-end p-4">
                  <span className="text-white text-xs sm:text-sm font-semibold leading-snug">
                    {t('whyWorkMatters.imgCaption')}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="p-6 rounded-[20px] bg-[#F2FAF5] border-[1.5px] border-[#34D399]/70 border-l-[4.5px] border-l-[#059669]">
                <span className="font-extrabold text-[#07694F] block mb-2 uppercase tracking-wider text-xs">
                  {t('whyWorkMatters.commitTitle')}
                </span>
                <p className="text-sm text-[#476356] leading-[1.7]">
                  {t('whyWorkMatters.commitDesc')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyWorkMatters;

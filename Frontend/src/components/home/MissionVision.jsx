import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { Target, Compass, ArrowRight } from 'lucide-react';
import { organisation } from '../../data/organisation';

const MissionVision = () => {
  const { t } = useLanguage();

  const items = [
    {
      step: '01',
      side: 'left',
      icon: Target,
      title: t('missionVision.missionTitle'),
      statement: t('missionVision.missionStatement'),
      caption: t('missionVision.missionCaption'),
      linkLabel: t('missionVision.exploreMission'),
      linkTo: '/about#mission',
      iconBoxClass: 'bg-[#EEF8F2] text-[#07694F] border-[#CBE5D6] shadow-[0_10px_26px_rgba(7,105,79,0.12)]',
      stepClass: 'text-[#07694F]'
    },
    {
      step: '02',
      side: 'right',
      icon: Compass,
      title: t('missionVision.visionTitle'),
      statement: t('missionVision.visionStatement'),
      caption: t('missionVision.visionCaption'),
      linkLabel: t('missionVision.readVision'),
      linkTo: '/about',
      iconBoxClass: 'bg-[#FFFAF0] text-[#B08738] border-[#E7C67A]/70 shadow-[0_10px_26px_rgba(176,135,56,0.12)]',
      stepClass: 'text-[#B08738]'
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#FBFCF7] border-b border-[#DCE8E0]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-[28px] border border-[#DCE8E0] shadow-[0_18px_48px_-12px_rgba(13,67,50,0.06)] px-6 py-12 sm:px-12 sm:py-16">
          {/* Centered Header with Gold Horizontal Lines */}
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-3 text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#B08738] mb-3">
              <span className="h-[1.5px] w-7 rounded-full bg-[#B08738]/70" />
              <span>{t('missionVision.tag')}</span>
              <span className="h-[1.5px] w-7 rounded-full bg-[#B08738]/70" />
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-extrabold font-heading text-[#10261D] tracking-[-0.03em] leading-[1.16] mb-3">
              {t('missionVision.heading')}
            </h2>

            <p className="text-sm sm:text-base text-[#476356] leading-relaxed">
              {t('missionVision.subtitle')}
            </p>
          </div>

          {/* Alternating Left-Then-Right Vertical Timeline */}
          <div className="relative max-w-5xl mx-auto">
            {/* Vertical Dashed Center Spine (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-10 bottom-10 left-1/2 -translate-x-1/2 border-l-2 border-dashed border-[#CBE0D3]"
            />

            <div className="space-y-8 md:space-y-12 relative">
              {items.map((item) => {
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

                    {/* Content Card (Left for 01, Right for 02) */}
                    <div
                      className={`w-full md:w-[calc(50%-48px)] p-6 sm:p-7 rounded-[22px] bg-[#FBFCF7] border border-[#DCE8E0] hover:border-[#07694F]/35 transition-all group shadow-[0_8px_28px_rgba(16,50,36,0.04)] ${
                        isLeft ? 'md:mr-auto' : 'md:ml-auto'
                      }`}
                    >
                      {/* Mobile Icon + Step Badge */}
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className={`md:hidden w-11 h-11 rounded-[14px] border-[1.5px] flex items-center justify-center shrink-0 ${item.iconBoxClass}`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className={`text-xs font-extrabold tracking-[0.18em] uppercase ${item.stepClass}`}>
                          Step {item.step}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-extrabold font-heading text-[#10261D] tracking-[-0.02em] mb-2.5">
                        {item.title}
                      </h3>

                      <p className="text-sm sm:text-[15.5px] text-[#14372C] leading-[1.7] font-medium mb-3">
                        &ldquo;{item.statement}&rdquo;
                      </p>

                      <p className="text-xs text-[#557366] leading-relaxed mb-4">
                        {item.caption}
                      </p>

                      <Link
                        to={item.linkTo}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#07694F] hover:text-[#B08738] transition-colors"
                      >
                        <span>{item.linkLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;

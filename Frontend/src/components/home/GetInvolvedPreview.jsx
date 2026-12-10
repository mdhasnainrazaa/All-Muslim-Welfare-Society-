import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import { HeartHandshake, UserCheck, Heart, ArrowRight } from 'lucide-react';

const GetInvolvedPreview = () => {
  const { t } = useLanguage();

  const cards = [
    {
      icon: HeartHandshake,
      title: t('getInvolved.volunteerTitle'),
      desc: t('getInvolved.volunteerDesc'),
      btnText: t('getInvolved.volunteerBtn'),
      link: "/get-involved#volunteer",
      badge: t('getInvolved.volunteerBadge'),
      variant: "primary"
    },
    {
      icon: UserCheck,
      title: t('getInvolved.memberTitle'),
      desc: t('getInvolved.memberDesc'),
      btnText: t('getInvolved.memberBtn'),
      link: "/get-involved#membership",
      badge: t('getInvolved.memberBadge'),
      variant: "secondary",
      highlighted: true
    },
    {
      icon: Heart,
      title: t('getInvolved.donateTitle'),
      desc: t('getInvolved.donateDesc'),
      btnText: t('getInvolved.donateBtn'),
      link: "/donate",
      badge: t('getInvolved.donateBadge'),
      variant: "gold"
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#F4FAF6] border-b border-[#DCE8E0]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <SectionHeading
          badge={t('getInvolved.badge')}
          title={t('getInvolved.title')}
          subtitle={t('getInvolved.subtitle')}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div
                key={index}
                className={`rounded-[22px] p-7 sm:p-8 flex flex-col justify-between transition-all ${
                  card.highlighted
                    ? 'bg-white border-[1.5px] border-[#34D399] shadow-[0_12px_36px_rgba(16,185,129,0.09)]'
                    : 'bg-white border-[1.5px] border-[#E1ECE3] shadow-[0_6px_24px_rgba(13,56,38,0.04)] editorial-card'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-[15px] bg-[#EEF8F2] border border-[#D1EDD9] text-[#07694F] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#F4FAF6] border border-[#DCE8E0] text-[#07694F]">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold font-heading text-[#10261D] tracking-[-0.02em] mb-3">
                    {card.title}
                  </h3>

                  <p className="text-sm text-[#476356] leading-[1.68] mb-6">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#E8F0EB]">
                  <Button
                    to={card.link}
                    variant={card.variant === 'gold' ? 'gold' : card.variant === 'primary' ? 'primary' : 'outline'}
                    size="md"
                    className="w-full text-center"
                    icon={ArrowRight}
                    iconPosition="right"
                  >
                    {card.btnText}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default GetInvolvedPreview;

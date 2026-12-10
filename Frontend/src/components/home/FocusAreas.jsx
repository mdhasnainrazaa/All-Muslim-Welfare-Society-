import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeading from '../common/SectionHeading';
import { organisation } from '../../data/organisation';
import { GraduationCap, HeartPulse, Users, ArrowRight } from 'lucide-react';

const iconMap = {
  GraduationCap: GraduationCap,
  HeartPulse: HeartPulse,
  Users: Users
};

const imageMap = {
  education: "/images/indian-education-classroom.jpg",
  healthcare: "/images/indian-healthcare-awareness.jpg",
  "community-welfare": "/images/indian-community-welfare.jpg"
};

const FocusAreas = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-24 bg-[#FBFCF7] border-b border-[#DCE8E0]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <SectionHeading
          badge={t('focusAreas.badge')}
          title={t('focusAreas.title')}
          subtitle={t('focusAreas.subtitle')}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {organisation.focusAreas.map((area, index) => {
            const Icon = iconMap[area.icon] || Users;
            const image = imageMap[area.id];
            const isFeatured = index === 1;
            const areaTitle = t(`focusAreas.items.${area.id}.title`);
            const areaDesc = t(`focusAreas.items.${area.id}.desc`);

            return (
              <div
                key={area.id}
                className={`rounded-[26px] overflow-hidden flex flex-col transition-all duration-300 group ${
                  isFeatured
                    ? 'emerald-band text-white border border-white/15 shadow-[0_20px_50px_rgba(5,43,31,0.18)] hover:-translate-y-1'
                    : 'bg-white text-[#10261D] border-[1.5px] border-[#E1EBE4] shadow-[0_12px_36px_rgba(16,50,36,0.05)] editorial-card'
                }`}
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-[#022319]">
                  <img
                    src={image}
                    alt={areaTitle}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#022319]/75 via-transparent to-transparent" />

                  {/* Icon Badge */}
                  <div
                    className={`absolute bottom-4 left-4 w-11 h-11 rounded-xl flex items-center justify-center shadow-md ${
                      isFeatured
                        ? 'bg-[#0D5F47] text-[#4ADE80] border border-white/15'
                        : 'bg-[#EEF8F2] text-[#07694F] border border-[#DCE8E0]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      className={`text-[21px] font-extrabold font-heading tracking-[-0.02em] mb-2.5 transition-colors ${
                        isFeatured ? 'text-white' : 'text-[#10261D] group-hover:text-[#07694F]'
                      }`}
                    >
                      {areaTitle}
                    </h3>

                    <p
                      className={`text-sm leading-[1.68] mb-6 ${
                        isFeatured ? 'text-[#D9E7E0]' : 'text-[#476356]'
                      }`}
                    >
                      {areaDesc}
                    </p>
                  </div>

                  <div
                    className={`pt-4 border-t ${
                      isFeatured ? 'border-white/15' : 'border-[#E8F0EB]'
                    }`}
                  >
                    <Link
                      to={area.path}
                      className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                        isFeatured
                          ? 'text-[#34D399] hover:text-white'
                          : 'text-[#07694F] hover:text-[#B08738]'
                      }`}
                    >
                      <span>{t('focusAreas.exploreMore')}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-[#557366]">
            {t('focusAreas.note')}
          </p>
        </div>
      </div>
    </section>
  );
};

export default FocusAreas;

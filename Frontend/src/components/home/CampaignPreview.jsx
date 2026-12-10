import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import Button from '../common/Button';
import { campaigns } from '../../data/campaigns';
import {
  Landmark,
  Calendar,
  ArrowRight,
  Info,
  MapPin,
  CheckCircle2,
  GraduationCap
} from 'lucide-react';

const milestones = [
  {
    step: '01',
    year: '2011',
    title: 'Land Allotment Process & Public Mobilisation',
    desc: 'Community stakeholders advocated for expanded higher educational opportunities in Seemanchal.'
  },
  {
    step: '02',
    year: '2011 (Cabinet Clearance)',
    title: 'Bihar Government Approved 224 Acres',
    desc: 'Formal state sanction and land allocation in Kishanganj for the off-campus centre.'
  },
  {
    step: '03',
    year: '2014',
    title: 'Centre Officially Commenced Academic Sessions',
    desc: 'Academic programs commenced, opening accessible university pathways for regional students.'
  }
];

const CampaignPreview = () => {
  const { t } = useLanguage();
  const campaign = campaigns[0]; // AMU Kishanganj Centre Campaign
  const [activeStep, setActiveStep] = useState(1);

  const milestones = [
    {
      step: '01',
      year: '2011',
      title: t('campaigns.m1Title'),
      desc: t('campaigns.m1Desc')
    },
    {
      step: '02',
      year: '2011',
      title: t('campaigns.m2Title'),
      desc: t('campaigns.m2Desc')
    },
    {
      step: '03',
      year: '2014',
      title: t('campaigns.m3Title'),
      desc: t('campaigns.m3Desc')
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#FBFCF7] border-b border-[#DCE8E0]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2.5 text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#B08738] mb-3">
              <span className="h-[1.5px] w-5 rounded-full bg-[#B08738]/70" />
              <Landmark className="w-3.5 h-3.5" />
              <span>{t('campaigns.featuredTitle')}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[42px] font-extrabold font-heading text-[#10261D] tracking-[-0.03em] leading-[1.15]">
              {t('campaigns.amuTitle')}
            </h2>
            <p className="text-base text-[#476356] mt-2.5 max-w-2xl leading-relaxed">
              {t('campaigns.amuSubtitle')}
            </p>
          </div>

          <Button
            to="/campaigns"
            variant="outline"
            size="md"
            icon={ArrowRight}
            iconPosition="right"
            className="shrink-0 self-start md:self-auto"
          >
            {t('campaigns.allCampaigns')}
          </Button>
        </div>

        {/* Premium Split Showcase Stage */}
        <div className="bg-white rounded-[28px] border border-[#DCE8E0] shadow-[0_24px_70px_rgba(13,67,50,0.08)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Dark-Emerald Visual & Key Facts Panel */}
            <div className="lg:col-span-5 emerald-band p-6 sm:p-8 text-white flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#34D399]/10 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-[#B08738]/15 blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-5">
                {/* Location Pill */}
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-wider text-[#34D399]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Kishanganj • Seemanchal, Bihar</span>
                  </span>
                  <span className="text-[11px] font-semibold text-[#94AAA0]">
                    2011 – 2014
                  </span>
                </div>

                {/* Framed Photograph */}
                <div className="rounded-[20px] overflow-hidden border border-white/15 shadow-[0_18px_40px_rgba(0,0,0,0.28)] bg-[#022319]">
                  <img
                    src={campaign.bannerImage}
                    alt={t('campaigns.amuTitle')}
                    className="w-full h-64 sm:h-72 object-cover object-center"
                  />
                </div>

                {/* Glassmorphic Highlight Metrics */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-white/[0.08] border border-white/15">
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#E7C67A] block mb-0.5">
                      {t('campaigns.landSanctioned')}
                    </span>
                    <span className="text-lg font-extrabold font-heading text-white block">
                      {t('campaigns.landValue')}
                    </span>
                    <span className="text-[11px] text-[#94AAA0]">
                      {t('campaigns.landSub')}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white/[0.08] border border-white/15">
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#34D399] block mb-0.5">
                      {t('campaigns.academicLaunch')}
                    </span>
                    <span className="text-lg font-extrabold font-heading text-white block">
                      {t('campaigns.academicValue')}
                    </span>
                    <span className="text-[11px] text-[#94AAA0]">
                      {t('campaigns.academicSub')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-5 mt-5 border-t border-white/10 flex items-center gap-2.5 text-xs text-[#D9E7E0]">
                <GraduationCap className="w-4 h-4 text-[#E7C67A] shrink-0" />
                <span>
                  {t('campaigns.footerCaption')}
                </span>
              </div>
            </div>

            {/* Right Interactive Timeline & Context Column */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-11 flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                <p className="text-[15.5px] sm:text-[16.5px] text-[#14372C] leading-[1.72]">
                  {t('campaigns.amuSummary')}
                </p>

                {/* Interactive Historical Movement Timeline */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-[#B08738] flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#B08738]" />
                      <span>{t('campaigns.timelineTitle')}</span>
                    </h3>
                    <span className="text-[11px] font-medium text-[#557366] hidden sm:inline">
                      {t('campaigns.selectMilestone')}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {milestones.map((item, idx) => {
                      const isActive = activeStep === idx;
                      return (
                        <button
                          key={item.step}
                          type="button"
                          onClick={() => setActiveStep(idx)}
                          className={`w-full text-left rtl:text-right p-4 rounded-[18px] border-[1.5px] transition-all flex items-start gap-3.5 ${
                            isActive
                              ? 'bg-[#F2FAF5] border-[#34D399] border-l-[4.5px] border-l-[#059669] shadow-[0_6px_22px_rgba(16,185,129,0.08)]'
                              : 'bg-[#FBFCF7] border-[#E1ECE3] hover:bg-[#F4FAF6] hover:border-[#B3DAC4]'
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5 ${
                              isActive
                                ? 'bg-[#07694F] text-white'
                                : 'bg-[#EEF8F2] text-[#07694F]'
                            }`}
                          >
                            {isActive ? <CheckCircle2 className="w-4 h-4" /> : item.step}
                          </div>

                          <div className="flex-1 min-w-0">
                            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#07694F] block">
                              {item.year}
                            </span>
                            <p className="text-sm font-bold text-[#10261D] mt-0.5">
                              {item.title}
                            </p>
                            <p className="text-xs text-[#476356] mt-1 leading-relaxed">
                              {item.desc}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Historical Disclaimer Alert */}
                <div className="p-4 rounded-2xl bg-[#FFFAF0] border border-[#E7C67A]/60 text-xs text-[#6B4E1B] flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-[#B08738] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    <strong>{t('campaigns.disclaimerLabel')}</strong> {t('campaigns.disclaimer')}
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8F0EB]">
                <Button
                  to={`/campaigns/${campaign.slug}`}
                  variant="primary"
                  size="lg"
                  icon={ArrowRight}
                  iconPosition="right"
                >
                  {t('campaigns.exploreCampaign')}
                </Button>

                <span className="text-xs font-medium text-[#557366]">
                  {t('campaigns.verifiedArchive')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CampaignPreview;

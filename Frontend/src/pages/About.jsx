import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import SeoHead from '../components/common/SeoHead';
import { buildBreadcrumbSchema, buildWebPageSchema, buildFaqSchema } from '../seo/schema';
import { getFaqsByIds, aboutFaqIds } from '../data/faqs';
import QuickFacts from '../components/common/QuickFacts';
import FaqSection from '../components/common/FaqSection';
import Breadcrumb from '../components/common/Breadcrumb';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';
import { organisation } from '../data/organisation';
import { 
  Target, 
  Compass, 
  Heart, 
  BookOpen, 
  Scale, 
  ShieldCheck, 
  Handshake, 
  Sparkles, 
  ArrowRight,
  CheckCircle2,
  Users,
  Award,
  AlertCircle
} from 'lucide-react';

const valueIcons = {
  Heart: Heart,
  BookOpen: BookOpen,
  Scale: Scale,
  ShieldCheck: ShieldCheck,
  Handshake: Handshake,
  Sparkles: Sparkles
};

const About = () => {
  const { t } = useLanguage();
  const title = "About Us | AMWSI";
  const description = "Learn about All Muslim Welfare Society India (AMWSI), our mission, vision, core values, and community-consultative social welfare work across India.";
  const aboutFaqs = getFaqsByIds(aboutFaqIds);

  return (
    <div className="bg-[#FBFCF7] min-h-screen">
      <SeoHead
        title={title}
        description={description}
        path="/about"
        image="/images/human-rights-day-felicitation-2018.jpg"
        jsonLd={[
          buildWebPageSchema({ type: "AboutPage", title, description, path: "/about" }),
          buildBreadcrumbSchema([{ label: "About Us", path: "/about" }]),
          buildFaqSchema(aboutFaqs)
        ]}
      />
      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: t('nav.about'), path: "/about" }]} />

      <PageHero
        badge={t('pages.about.badge')}
        title={t('pages.about.title')}
        subtitle={t('pages.about.subtitle')}
        backgroundImage="/images/human-rights-day-felicitation-2018.jpg"
      />

      <QuickFacts />

      {/* Section 2: Who We Are */}
      <section className="py-16 sm:py-20 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-gold block">
                Who We Are
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-brand-dark tracking-tight">
                A National Platform for Social Upliftment & Educational Equality
              </h2>
              <div className="w-12 h-1 bg-brand-gold rounded-full" />
              
              <p className="text-base text-brand-secondaryText leading-relaxed">
                All Muslim Welfare Society India (AMWSI) is an independent non-governmental social welfare organisation established with the primary objective of serving underprivileged and underserved populations across India. 
              </p>

              <p className="text-sm text-brand-secondaryText leading-relaxed">
                Recognizing that real, sustainable empowerment requires a multi-dimensional foundation, AMWSI directs its efforts toward three interrelated priorities: educational advancement, healthcare awareness, and community solidarity. We believe that when educational pathways are unlocked and health risks are mitigated, families can build dignified, self-reliant futures.
              </p>

              <div className="p-4 rounded-xl bg-brand-cream border border-brand-border text-xs text-brand-secondaryText flex items-start gap-3">
                <AlertCircle className="w-4 h-4 text-brand-forest shrink-0 mt-0.5" />
                <span>
                  <strong>Ethical Governance Principle:</strong> AMWSI operates strictly as a social welfare entity without affiliation to any political party. Our programs are designed to serve citizens in need with utmost transparency and accountability.
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-card border border-brand-border">
                <img
                  src="/images/amu-kishanganj-delegation-outdoor.jpg"
                  alt="AMWSI Civil Society & Community Delegation"
                  className="w-full h-80 sm:h-96 object-cover object-center"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Section 3: Our History & Archival Background */}
      <section className="py-16 sm:py-24 mint-band border-b border-[#DCE8E0]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <SectionHeading
            badge="Origins & Background"
            title="Our History & Grassroots Emergence"
            subtitle="Rooted in grassroots community engagement and civil advocacy for higher education and healthcare accessibility."
          />

          <div className="max-w-5xl mx-auto bg-white rounded-[28px] border border-[#DCE8E0] shadow-[0_20px_54px_rgba(13,67,50,0.07)] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Dark-Emerald Archival Panel */}
              <div className="lg:col-span-5 emerald-band p-6 sm:p-8 text-white flex flex-col justify-between relative overflow-hidden">
                <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#34D399]/10 blur-3xl pointer-events-none" />
                <div className="relative z-10 space-y-5">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-wider text-[#E7C67A]">
                    Archival Heritage
                  </span>

                  <div className="rounded-[18px] overflow-hidden border border-white/15 shadow-lg bg-[#022319]">
                    <img
                      src="/images/amu-kishanganj-delegation-outdoor.jpg"
                      alt="AMWSI Grassroots Civic Delegation"
                      className="w-full h-56 sm:h-64 object-cover object-center"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 rounded-xl bg-white/[0.08] border border-white/15">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#34D399] block">
                        Regional Focus
                      </span>
                      <span className="text-xs font-bold text-white block mt-0.5">
                        Seemanchal & North India
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.08] border border-white/15">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#E7C67A] block">
                        Core Advocacy
                      </span>
                      <span className="text-xs font-bold text-white block mt-0.5">
                        Education & Health
                      </span>
                    </div>
                  </div>
                </div>

                <p className="relative z-10 text-xs text-[#D9E7E0] pt-5 mt-5 border-t border-white/10 leading-relaxed">
                  Community-led deliberations translating regional disparities into sustained civic action.
                </p>
              </div>

              {/* Right Narrative & Archival Status Column */}
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="p-5 rounded-[20px] bg-[#FBFCF7] border border-[#DCE8E0] space-y-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-lg bg-[#EEF8F2] text-[#07694F] text-xs font-extrabold flex items-center justify-center">
                        01
                      </span>
                      <h3 className="text-base font-extrabold font-heading text-[#10261D]">
                        Grassroots Genesis
                      </h3>
                    </div>
                    <p className="text-sm text-[#476356] leading-[1.72]">
                      The genesis of the society stems from collective deliberations among community activists, educators, and social advocates who witnessed persistent disparities in literacy, healthcare infrastructure, and civic support across northern and eastern regions of India, notably in educational hubs and backward districts such as Seemanchal, Bihar.
                    </p>
                  </div>

                  <div className="p-5 rounded-[20px] bg-[#FBFCF7] border border-[#DCE8E0] space-y-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-lg bg-[#FFFAF0] text-[#B08738] border border-[#E7C67A]/50 text-xs font-extrabold flex items-center justify-center">
                        02
                      </span>
                      <h3 className="text-base font-extrabold font-heading text-[#10261D]">
                        Decade of Civic Advocacy
                      </h3>
                    </div>
                    <p className="text-sm text-[#476356] leading-[1.72]">
                      Over the past decade, members associated with the society&apos;s network engaged in significant civic campaigns—including the historical community advocacy surrounding the establishment of the Aligarh Muslim University (AMU) Kishanganj Centre—and contributed analytical perspectives on healthcare reform and rural economic relief during the COVID-19 pandemic.
                    </p>
                  </div>
                </div>

                {/* Archival Status Note */}
                <div className="p-4 rounded-[18px] bg-[#F2FAF5] border-[1.5px] border-[#34D399]/70 border-l-[4.5px] border-l-[#059669] text-xs text-[#14372C] flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#07694F] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    <strong className="text-[#07694F]">Archival Status Note:</strong> Formal statutory registration records and detailed institutional timelines are being compiled for the public transparency registry. In accordance with strict compliance guidelines, unverified founding dates or registration claims are withheld from the public interface.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Mission & Vision */}
      <section id="mission" className="py-16 sm:py-24 bg-[#FBFCF7] border-b border-[#DCE8E0]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-[28px] border border-[#DCE8E0] shadow-[0_18px_48px_-12px_rgba(13,67,50,0.06)] px-6 py-12 sm:px-12 sm:py-16">
            <SectionHeading
              badge="Institutional Direction"
              title="Mission & Vision"
              subtitle="The strategic principles guiding AMWSI's welfare agenda"
            />

            {/* Alternating Left-Then-Right Vertical Timeline */}
            <div className="relative max-w-5xl mx-auto">
              {/* Vertical Dashed Center Spine (Desktop) */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-10 bottom-10 left-1/2 -translate-x-1/2 border-l-2 border-dashed border-[#CBE0D3]"
              />

              <div className="space-y-8 md:space-y-12 relative">
                {[
                  {
                    step: '01',
                    side: 'left',
                    icon: Target,
                    title: 'Our Mission',
                    statement: organisation.mission.statement,
                    caption: 'Proposed institutional draft statement defining our daily operational commitment.',
                    iconBoxClass: 'bg-[#EEF8F2] text-[#07694F] border-[#CBE5D6] shadow-[0_10px_26px_rgba(7,105,79,0.12)]',
                    stepClass: 'text-[#07694F]'
                  },
                  {
                    step: '02',
                    side: 'right',
                    icon: Compass,
                    title: 'Our Vision',
                    statement: organisation.vision.statement,
                    caption: 'Proposed strategic vision mapping our long-term societal aspirations.',
                    iconBoxClass: 'bg-[#FFFAF0] text-[#B08738] border-[#E7C67A]/70 shadow-[0_10px_26px_rgba(176,135,56,0.12)]',
                    stepClass: 'text-[#B08738]'
                  }
                ].map((item) => {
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

                      {/* Content Card */}
                      <div
                        className={`w-full md:w-[calc(50%-48px)] p-6 sm:p-7 rounded-[22px] bg-[#FBFCF7] border border-[#DCE8E0] hover:border-[#07694F]/35 transition-all shadow-[0_8px_28px_rgba(16,50,36,0.04)] ${
                          isLeft ? 'md:mr-auto' : 'md:ml-auto'
                        }`}
                      >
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

                        <p className="text-xs text-[#557366] leading-relaxed">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Our Objectives */}
      <section className="py-16 sm:py-20 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            badge="Goals & Mandates"
            title="Our Strategic Objectives"
            subtitle="Key measurable focus areas driving our community initiatives"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-brand-cream/40 border border-brand-border flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-brand-light text-brand-deep shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-bold font-heading text-brand-dark mb-1">
                  1. Educational Retention
                </h4>
                <p className="text-xs text-brand-secondaryText leading-relaxed">
                  Support school attendance and reduce dropout rates among first-generation learners from economically vulnerable communities.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-brand-cream/40 border border-brand-border flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-brand-light text-brand-deep shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-bold font-heading text-brand-dark mb-1">
                  2. Higher Education Guidance
                </h4>
                <p className="text-xs text-brand-secondaryText leading-relaxed">
                  Provide structured career counseling and scholarship dissemination for minority youth pursuing tertiary degrees.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-brand-cream/40 border border-brand-border flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-brand-light text-brand-forest shrink-0">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-bold font-heading text-brand-dark mb-1">
                  3. Preventative Healthcare
                </h4>
                <p className="text-xs text-brand-secondaryText leading-relaxed">
                  Conduct community health awareness sessions focusing on seasonal diseases, hygiene, sanitation, and nutrition.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-brand-cream/40 border border-brand-border flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-brand-light text-brand-forest shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-bold font-heading text-brand-dark mb-1">
                  4. Rural Health Advocacy
                </h4>
                <p className="text-xs text-brand-secondaryText leading-relaxed">
                  Advocate for improved primary healthcare infrastructure and medical personnel availability in underserved rural belts.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-brand-cream/40 border border-brand-border flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-brand-light text-brand-goldHover shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-bold font-heading text-brand-dark mb-1">
                  5. Vulnerable Family Aid
                </h4>
                <p className="text-xs text-brand-secondaryText leading-relaxed">
                  Facilitate social relief for distressed households, widows, senior citizens, and differently-abled community members.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-brand-cream/40 border border-brand-border flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-brand-light text-brand-goldHover shrink-0">
                <Handshake className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-bold font-heading text-brand-dark mb-1">
                  6. Community Harmony
                </h4>
                <p className="text-xs text-brand-secondaryText leading-relaxed">
                  Foster social harmony, civic responsibility, and mutual cooperation across diverse cultural and religious sections of India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Our Core Values */}
      <section className="py-16 sm:py-20 bg-brand-cream/30 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            badge="Institutional Ethos"
            title="Our Core Values"
            subtitle="The enduring principles that define our service to society"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {organisation.values.map((val, idx) => {
              const Icon = valueIcons[val.icon] || Sparkles;
              return (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-brand-border shadow-card editorial-card flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-brand-light text-brand-deep flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold font-heading text-brand-dark mb-2">
                      {val.name}
                    </h4>
                    <p className="text-xs text-brand-secondaryText leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7: Our Approach */}
      <section className="py-16 sm:py-20 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-card border border-brand-border">
                <img
                  src="/images/community-indoor-gathering.jpg"
                  alt="Community Consultative Approach"
                  className="w-full h-80 sm:h-96 object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-forest block">
                Methodology
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-brand-dark tracking-tight">
                Community-Led, Dignity-First Approach
              </h2>
              <div className="w-12 h-1 bg-brand-gold rounded-full" />
              
              <div className="space-y-4 text-sm text-brand-secondaryText leading-relaxed">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-forest shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-brand-dark">Grassroots Consultation:</strong> We do not impose top-down solutions. Welfare initiatives begin with direct dialogues with local elders, teachers, and community members to identify genuine needs.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-forest shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-brand-dark">Dignified Assistance:</strong> Humanitarian aid is delivered with unconditional respect for individual dignity, avoiding intrusive or exploitative media documentation.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-forest shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-brand-dark">Multi-Sectoral Collaboration:</strong> Working synergistically with existing public institutions, government welfare directorates, and partner civil society bodies to maximize sustainable impact.
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Section 8: Leadership Message */}
      <section className="py-16 sm:py-20 bg-brand-subtle/50 border-b border-brand-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-brand-border shadow-card relative">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-gold"></span>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-forest">
                Secretariat Communiqué
              </span>
            </div>

            <h3 className="text-2xl font-bold font-heading text-brand-dark mb-4">
              "Building Bridges of Hope and Knowledge"
            </h3>

            <blockquote className="text-sm sm:text-base text-brand-darkText leading-relaxed italic border-l-4 border-brand-gold pl-6 py-2 mb-6">
              "A society achieves true advancement not merely when its most privileged prosper, but when the humblest citizen is endowed with knowledge, protected in sickness, and treated with equity. Our journey is driven by the conviction that education is the single most potent equalizer bestowed upon humankind. We invite every conscientious citizen to walk alongside us in this mission of service and solidarity."
            </blockquote>

            <div className="flex items-center justify-between pt-6 border-t border-brand-border text-xs text-brand-secondaryText">
              <div>
                <span className="font-bold text-brand-dark block">Advisory & Executive Council</span>
                <span>All Muslim Welfare Society India</span>
              </div>
              <span className="italic text-brand-forest font-medium">New Delhi / National Chapter</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FaqSection faqs={aboutFaqs} />

      {/* Section 9: Call to Action */}
      <section className="py-16 emerald-band text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
            Join Our Welfare Mission Today
          </h2>
          <p className="text-base text-brand-light/90 max-w-xl mx-auto">
            Whether as an active volunteer, a member, or a supporter, your involvement strengthens our collective capacity to make an enduring impact.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button
              to="/get-involved"
              variant="gold"
              size="lg"
            >
              Get Involved
            </Button>
            <Button
              to="/contact"
              variant="glass"
              size="lg"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;

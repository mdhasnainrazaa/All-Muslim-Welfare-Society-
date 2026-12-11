import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import SeoHead from '../components/common/SeoHead';
import { buildBreadcrumbSchema, buildWebPageSchema } from '../seo/schema';
import Breadcrumb from '../components/common/Breadcrumb';
import PageHero from '../components/common/PageHero';
import Button from '../components/common/Button';
import { teamMembers, teamCategories } from '../data/team';
import {
  Users,
  Linkedin,
  Facebook,
  ShieldCheck,
  Clock,
  ArrowRight,
  Building2,
  GraduationCap,
  MapPin,
  UserCheck,
  HeartHandshake
} from 'lucide-react';

const Team = () => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const title = "Our Team & Leadership | AMWSI";
  const description = "Meet the leadership, advisory panel, and regional coordinators guiding All Muslim Welfare Society India (AMWSI) across education and welfare initiatives.";

  const filteredMembers =
    selectedCategory === 'all'
      ? teamMembers
      : teamMembers.filter((m) => m.category === selectedCategory);

  const renderProfileCard = (member) => {
    // A. Individual Leadership Profile (Danish Anwer)
    if (member.id === 'danish-anwer') {
      return (
        <article
          key={member.id}
          className="bg-white rounded-[18px] border border-[var(--team-beige)] shadow-[0_10px_32px_rgba(16,61,48,0.05)] hover:shadow-[0_18px_44px_rgba(16,61,48,0.09)] hover:border-[var(--team-emerald)]/40 transition-all duration-300 flex flex-col justify-between overflow-hidden"
        >
          {/* Top Accent Strip */}
          <div className="h-1.5 w-full bg-gradient-to-r from-[var(--team-forest)] via-[var(--team-emerald)] to-[var(--team-gold)]" />

          <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
            <div className="space-y-5">
              {/* Portrait + Identity Header */}
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-[16px] overflow-hidden border-2 border-[var(--team-beige)] bg-[var(--team-ivory)] shrink-0 shadow-sm">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EEF8F2] border border-[var(--team-emerald)]/20 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[var(--team-emerald)]">
                    <UserCheck className="w-3 h-3" />
                    <span>Individual Profile</span>
                  </div>

                  <h2 className="text-xl sm:text-[22px] font-extrabold font-heading text-[var(--team-forest)] tracking-[-0.02em] leading-tight">
                    {member.name}
                  </h2>

                  {member.alternateSpelling && (
                    <p className="text-xs text-[#557366]">
                      Also referenced as: {member.alternateSpelling}
                    </p>
                  )}

                  <p className="text-[13px] font-bold text-[var(--team-emerald)] leading-snug pt-0.5">
                    {member.designation}
                  </p>
                </div>
              </div>

              {/* Bio */}
              <p className="text-sm text-[var(--team-charcoal)] leading-[1.7]">
                {member.bio}
              </p>
            </div>

            {/* Administrative Status & Social Links */}
            <div className="pt-4 border-t border-[var(--team-beige)]/70 space-y-3.5">
              {member.statusNote && (
                <div className="flex items-start gap-2.5 text-xs text-[#6B4E1B] bg-[var(--team-ivory)] p-3 rounded-xl border border-[var(--team-gold)]/45 leading-relaxed">
                  <Clock className="w-4 h-4 text-[var(--team-gold)] shrink-0 mt-0.5" />
                  <span>{member.statusNote}</span>
                </div>
              )}

              <div className="flex items-center justify-between pt-0.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#557366]">
                  Official Channels
                </span>
                <div className="flex items-center gap-2">
                  {member.socialLinks?.facebook && (
                    <a
                      href={member.socialLinks.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-lg bg-[var(--team-ivory)] border border-[var(--team-beige)] text-[var(--team-forest)] hover:bg-[var(--team-emerald)] hover:text-white hover:border-[var(--team-emerald)] flex items-center justify-center transition-colors"
                      aria-label={`${member.name} Facebook`}
                    >
                      <Facebook className="w-4 h-4" />
                    </a>
                  )}
                  {member.socialLinks?.linkedin && (
                    <span
                      className="w-8 h-8 rounded-lg bg-[var(--team-ivory)] border border-[var(--team-beige)] text-[#557366]/45 flex items-center justify-center cursor-not-allowed"
                      title="LinkedIn Profile Pending Verification"
                    >
                      <Linkedin className="w-4 h-4" />
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </article>
      );
    }

    // B, C, D: Institutional / Group / Regional Treatments
    const groupConfig = {
      'governing-board-placeholder': {
        badge: 'Governing Council',
        icon: Building2,
        objectPos: 'object-[center_22%]',
        tags: ['Governance', 'Statutory Compliance']
      },
      'academic-advisory-panel': {
        badge: 'Advisory Committee',
        icon: GraduationCap,
        objectPos: 'object-center',
        tags: ['Educationists', 'Public Health']
      },
      'state-chapters-panel': {
        badge: 'Regional Chapters',
        icon: MapPin,
        objectPos: 'object-center',
        tags: ['Bihar', 'Delhi NCR', 'Eastern India']
      }
    };

    const cfg = groupConfig[member.id] || {
      badge: member.category,
      icon: Users,
      objectPos: 'object-center',
      tags: []
    };
    const BadgeIcon = cfg.icon;

    return (
      <article
        key={member.id}
        className="bg-white rounded-[18px] border border-[var(--team-beige)] shadow-[0_10px_32px_rgba(16,61,48,0.05)] hover:shadow-[0_18px_44px_rgba(16,61,48,0.09)] hover:border-[var(--team-emerald)]/40 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
      >
        <div>
          {/* Consistent Group / Institutional Photo Frame */}
          <div className="relative h-56 w-full overflow-hidden bg-[var(--team-forest)] border-b border-[var(--team-beige)]">
            <img
              src={member.image}
              alt={member.name}
              className={`w-full h-full object-cover ${cfg.objectPos} group-hover:scale-[1.03] transition-transform duration-500`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#103D30]/75 via-[#103D30]/15 to-transparent" />

            <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[var(--team-forest)] text-[11px] font-bold uppercase tracking-[0.08em] shadow-sm border border-[var(--team-beige)]">
              <BadgeIcon className="w-3.5 h-3.5 text-[var(--team-emerald)]" />
              <span>{cfg.badge}</span>
            </div>

            {cfg.tags.length > 0 && (
              <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap gap-1.5">
                {cfg.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full bg-[#103D30]/80 backdrop-blur-sm text-[#F8F8F2] text-[10.5px] font-semibold border border-white/15"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Card Content */}
          <div className="p-6 sm:p-7 space-y-2.5">
            <h2 className="text-xl sm:text-[22px] font-extrabold font-heading text-[var(--team-forest)] tracking-[-0.02em] leading-tight">
              {member.name}
            </h2>
            <p className="text-[13px] font-bold text-[var(--team-emerald)]">
              {member.designation}
            </p>
            <p className="text-sm text-[var(--team-charcoal)] leading-[1.7] pt-1">
              {member.bio}
            </p>
          </div>
        </div>

        {/* Administrative Status Footer */}
        <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-3 border-t border-[var(--team-beige)]/70">
          {member.statusNote && (
            <div className="flex items-start gap-2.5 text-xs text-[#6B4E1B] bg-[var(--team-ivory)] p-3 rounded-xl border border-[var(--team-gold)]/45 leading-relaxed">
              <Clock className="w-4 h-4 text-[var(--team-gold)] shrink-0 mt-0.5" />
              <span>{member.statusNote}</span>
            </div>
          )}
        </div>
      </article>
    );
  };

  return (
    <div className="bg-[var(--team-ivory)] min-h-screen">
      <SeoHead
        title={title}
        description={description}
        path="/team"
        jsonLd={[
          buildWebPageSchema({ type: "WebPage", title, description, path: "/team" }),
          buildBreadcrumbSchema([{ label: "Our Team", path: "/team" }])
        ]}
      />
      <Breadcrumb items={[{ label: t('nav.team'), path: '/team' }]} />

      {/* 3. Leadership Hero Section */}
      <PageHero
        badge={t('pages.team.badge')}
        title={t('pages.team.title')}
        subtitle={t('pages.team.subtitle')}
        backgroundImage="/images/human-rights-day-award-2018.jpg"
        imageAlt="AMWSI Leadership and Community Advocates"
      />

      {/* 4. Compact Governance & Verification Notice */}
      <section className="bg-white border-b border-[var(--team-beige)] py-5">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="p-4 sm:p-5 rounded-[18px] bg-[var(--team-ivory)] border border-[var(--team-beige)] flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-[#EEF8F2] border border-[var(--team-emerald)]/20 text-[var(--team-emerald)] flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h2 className="font-heading font-bold text-sm text-[var(--team-forest)]">
                {t('pages.team.noticeTitle')}
              </h2>
              <p className="text-xs sm:text-[13px] text-[var(--team-charcoal)] leading-relaxed">
                In strict adherence to governance and compliance transparency, executive designations and board member profiles are published upon receipt of verified legal appointments and signed affirmations. Danish Anwer&apos;s official executive designation and electoral committee records are undergoing archival confirmation. Unverified biographies or fictitious credentials are fully excluded.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5 & 6. Profile Filters + Directory Cards */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          {/* Responsive Horizontal-Scrollable Filter Bar on Mobile */}
          <div className="flex items-center gap-2.5 overflow-x-auto pb-3 mb-10 sm:mb-12 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`shrink-0 px-5 py-2.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-[var(--team-forest)] text-white shadow-[0_6px_18px_rgba(16,61,48,0.2)]'
                  : 'bg-white text-[var(--team-charcoal)] hover:bg-[#EEF8F2] hover:text-[var(--team-emerald)] border border-[var(--team-beige)]'
              }`}
            >
              {t('pages.team.allProfiles')}
            </button>
            {teamCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 px-5 py-2.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-[var(--team-forest)] text-white shadow-[0_6px_18px_rgba(16,61,48,0.2)]'
                    : 'bg-white text-[var(--team-charcoal)] hover:bg-[#EEF8F2] hover:text-[var(--team-emerald)] border border-[var(--team-beige)]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Members Grid */}
          {filteredMembers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-5xl mx-auto items-stretch">
              {filteredMembers.map((member) => renderProfileCard(member))}
            </div>
          ) : (
            <div className="max-w-2xl mx-auto bg-white rounded-[18px] border border-[var(--team-beige)] p-8 text-center space-y-4 shadow-[0_10px_32px_rgba(16,61,48,0.05)]">
              <div className="w-12 h-12 rounded-2xl bg-[#EEF8F2] text-[var(--team-emerald)] flex items-center justify-center mx-auto">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold font-heading text-[var(--team-forest)]">
                National Volunteer Network
              </h3>
              <p className="text-sm text-[var(--team-charcoal)] leading-relaxed">
                Volunteer profiles are managed through our grassroots registration portal. Apply below to join our education, healthcare awareness, and community welfare volunteers across India.
              </p>
              <Button
                to="/get-involved#volunteer"
                variant="primary"
                size="md"
                icon={ArrowRight}
                iconPosition="right"
              >
                Register as a Volunteer
              </Button>
            </div>
          )}

          {/* 8. Join Our National Volunteer Network Section */}
          <div className="mt-16 rounded-[24px] p-8 sm:p-12 bg-gradient-to-br from-[#EEF8F2] via-[#F8F8F2] to-[#E8E3D4]/45 border border-[var(--team-beige)] shadow-[0_14px_40px_rgba(16,61,48,0.06)] max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
              <div className="flex flex-col md:flex-row items-center gap-5 max-w-2xl">
                <div className="w-14 h-14 rounded-2xl bg-[var(--team-forest)] text-white flex items-center justify-center shrink-0 shadow-md">
                  <Users className="w-7 h-7" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl sm:text-[28px] font-extrabold font-heading text-[var(--team-forest)] tracking-[-0.025em]">
                    {t('pages.team.volunteerHeading')}
                  </h2>
                  <p className="text-sm sm:text-[15px] text-[var(--team-charcoal)] leading-[1.7]">
                    {t('pages.team.volunteerDesc')}
                  </p>
                </div>
              </div>

              <div className="shrink-0">
                <Button
                  to="/get-involved#volunteer"
                  variant="primary"
                  size="lg"
                  icon={ArrowRight}
                  iconPosition="right"
                >
                  {t('pages.team.registerVolunteer')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Team;

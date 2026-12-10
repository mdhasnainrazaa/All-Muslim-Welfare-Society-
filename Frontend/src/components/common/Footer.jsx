import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { organisation } from '../../data/organisation';
import { footerLinks } from '../../data/navigation';
import {
  Facebook,
  Youtube,
  Instagram,
  MapPin,
  Mail,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Heart,
  Linkedin
} from 'lucide-react';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#0B251D] text-[#F4F7F4] border-t border-white/10 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-12 sm:pt-14 pb-8">
        {/* Main 4-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-9 lg:gap-10 pb-10 border-b border-white/10">
          {/* Column 1: Organisation Branding */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="flex items-center gap-3.5 group focus:outline-none">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white p-1.5 border border-white/15 shadow-sm flex items-center justify-center shrink-0">
                <img
                  src="/logo.png"
                  alt="All Muslim Welfare Society India Emblem"
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-heading font-bold text-[17px] sm:text-[21px] text-[#F4F7F4] tracking-[-0.02em] leading-[1.2] group-hover:text-[#19A77A] transition-colors">
                  {t('nav.brandName')}
                </span>
                <span className="text-[10.5px] sm:text-[11px] font-bold text-[#C5A15B] tracking-[0.12em] sm:tracking-[0.14em] uppercase mt-1">
                  {t('nav.brandTagline')}
                </span>
              </div>
            </Link>

            <p className="text-[15px] sm:text-[15.5px] text-[#B5C6BE] leading-[1.7] max-w-md">
              {t('footer.description')}
            </p>

            {/* Official Social Channels */}
            <div className="pt-1">
              <span className="text-[14px] font-bold text-[#F4F7F4] block mb-3">
                {t('footer.officialChannels')}
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={organisation.social.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl bg-[#12352A] border border-white/10 text-[#F4F7F4] hover:bg-[#19A77A] hover:border-[#19A77A] hover:text-[#0B251D] flex items-center justify-center transition-all duration-200"
                  aria-label="Official Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>

                <span
                  className="w-11 h-11 rounded-xl bg-[#12352A]/60 border border-white/10 text-[#B5C6BE]/45 flex items-center justify-center cursor-not-allowed"
                  title="YouTube (Official Link Pending)"
                  aria-label="YouTube (Official Link Pending)"
                >
                  <Youtube className="w-5 h-5" />
                </span>

                <span
                  className="w-11 h-11 rounded-xl bg-[#12352A]/60 border border-white/10 text-[#B5C6BE]/45 flex items-center justify-center cursor-not-allowed"
                  title="Instagram (Official Link Pending)"
                  aria-label="Instagram (Official Link Pending)"
                >
                  <Instagram className="w-5 h-5" />
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Organisation */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#F4F7F4] pb-2.5 border-b border-white/10">
              {t('footer.orgHeading')}
            </h2>
            <ul className="space-y-3 text-[15px] text-[#B5C6BE]">
              {footerLinks.about.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="hover:text-[#F4F7F4] transition-colors inline-block"
                  >
                    {link.labelKey ? t(link.labelKey) : link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/gallery"
                  className="hover:text-[#F4F7F4] transition-colors inline-block"
                >
                  {t('footer.links.photoGallery')}
                </Link>
              </li>
              <li>
                <Link
                  to="/news"
                  className="hover:text-[#F4F7F4] transition-colors inline-block"
                >
                  {t('footer.links.newsPublications')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Key Focus Areas */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#F4F7F4] pb-2.5 border-b border-white/10">
              {t('footer.focusHeading')}
            </h2>
            <ul className="space-y-3 text-[15px] text-[#B5C6BE]">
              {footerLinks.programmes.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="hover:text-[#F4F7F4] transition-colors inline-block"
                  >
                    {link.labelKey ? t(link.labelKey) : link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                to="/donate"
                className="group w-full sm:w-auto justify-center inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#12352A] border border-[#19A77A]/60 text-[#F4F7F4] hover:bg-[#19A77A] hover:text-[#0B251D] hover:border-[#19A77A] transition-all duration-200 text-[15px] font-semibold"
              >
                <Heart className="w-4 h-4 text-[#19A77A] group-hover:text-[#0B251D] transition-colors shrink-0" />
                <span>{t('footer.supportMission')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180 transition-transform shrink-0" />
              </Link>
            </div>
          </div>

          {/* Column 4: Secretariat Desk */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#F4F7F4] pb-2.5 border-b border-white/10">
              {t('footer.secretariatHeading')}
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C5A15B] shrink-0 mt-1" />
                <div>
                  <span className="text-[15px] font-semibold text-[#F4F7F4] block">
                    {t('footer.officeStatus')}
                  </span>
                  <span className="text-[14px] text-[#B5C6BE] leading-relaxed block">
                    {t('footer.officeValue')}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#C5A15B] shrink-0 mt-1" />
                <div>
                  <span className="text-[15px] font-semibold text-[#F4F7F4] block">
                    {t('footer.correspondence')}
                  </span>
                  <a
                    href="mailto:contact@amwsi.org.in"
                    className="text-[14.5px] text-[#19A77A] hover:text-[#F4F7F4] transition-colors block"
                  >
                    contact@amwsi.org.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C5A15B] shrink-0 mt-1" />
                <div>
                  <span className="text-[15px] font-semibold text-[#F4F7F4] block">
                    {t('footer.workingHours')}
                  </span>
                  <span className="text-[14px] text-[#B5C6BE] block">
                    {t('footer.workingHoursValue')}
                  </span>
                </div>
              </div>

              <div className="pt-1">
                <Link
                  to="/transparency"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#C5A15B] hover:text-[#F4F7F4] transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-[#19A77A] shrink-0" />
                  <span>{t('footer.viewRegistry')}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Copyright, Developer Credit & Legal Links */}
        <div className="pt-6 flex flex-col lg:flex-row items-center justify-between gap-4 text-[13px] text-[#B5C6BE] text-center lg:text-left">
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3">
            <p className="text-[#F4F7F4]">
              {t('footer.copyright')}
            </p>
            <span className="hidden sm:inline text-white/20">•</span>
            <p className="flex items-center gap-1.5">
              <span>{t('footer.maintainedBy')}</span>
              <a
                href="https://www.linkedin.com/in/md-hasnain-raza/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C5A15B] hover:text-[#F4F7F4] font-semibold underline underline-offset-2 transition-colors inline-flex items-center gap-1 focus:outline-none"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#0A66C2] bg-white rounded-[2px]" />
                <span>Md Hasnain Raza</span>
                <ArrowUpRight className="w-3 h-3 opacity-85" />
              </a>
            </p>
          </div>

          <nav aria-label="Footer legal navigation" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-[#F4F7F4] transition-colors">
              {t('footer.privacyPolicy')}
            </Link>
            <span className="text-white/20">•</span>
            <Link to="/terms" className="hover:text-[#F4F7F4] transition-colors">
              {t('footer.termsOfService')}
            </Link>
            <span className="text-white/20">•</span>
            <Link to="/refund-policy" className="hover:text-[#F4F7F4] transition-colors">
              {t('footer.donationPolicy')}
            </Link>
            <span className="text-white/20">•</span>
            <Link to="/transparency" className="hover:text-[#F4F7F4] transition-colors">
              {t('footer.governance')}
            </Link>
          </nav>
        </div>

        {/* Separate Readable Disclaimer Row */}
        <div className="mt-5 pt-4 border-t border-white/10 text-[13px] text-center text-[#B5C6BE]/80 leading-relaxed">
          {t('footer.disclaimer')}
        </div>
      </div>
    </footer>
  );
};

export default Footer;

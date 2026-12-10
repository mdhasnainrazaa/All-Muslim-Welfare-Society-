import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import Button from './Button';
import { navItems } from '../../data/navigation';
import {
  Menu,
  X,
  ChevronDown,
  Heart,
  ShieldCheck,
  Leaf,
  ArrowRight
} from 'lucide-react';

const Header = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpandedSection, setMobileExpandedSection] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer and dropdowns on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const toggleDropdown = (label) => {
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  return (
    <>
      {/* Subtle Top Institutional Strip */}
      <div className="relative z-50 bg-[#0B2119] text-[#D9E7E0] text-[11px] py-1.5 px-4 sm:px-6 border-b border-white/[0.08]">
        <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 truncate">
            <Leaf className="w-3.5 h-3.5 text-[#C6A45C] shrink-0" />
            <span className="font-semibold text-white tracking-wide">
              {t('nav.topInitiative')}
            </span>
            <span className="hidden sm:inline text-white/25">|</span>
            <span className="hidden sm:inline text-[#94AAA0]">
              {t('nav.topPillars')}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/transparency"
              className="hidden md:inline-flex items-center gap-1 text-[#94AAA0] hover:text-white transition-colors font-medium"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#34D399]" />
              <span>{t('nav.transparencyRegistry')}</span>
            </Link>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      {/* Main Sticky Glassmorphic Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 backdrop-blur-[18px] border-b ${
          scrolled
            ? 'bg-white/95 border-[#144836]/15 shadow-[0_6px_24px_rgba(16,50,36,0.06)]'
            : 'bg-white/90 border-[#144836]/10 shadow-[0_2px_12px_rgba(16,50,36,0.03)]'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 min-h-[72px] flex items-center justify-between gap-3">
          {/* Brand Logo + Wordmark */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none shrink-0">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white p-1 border border-[#DCE8E0] shadow-[0_4px_14px_rgba(16,50,36,0.06)] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-[1.03]">
              <img
                src="/logo.png"
                alt="All Muslim Welfare Society India"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>

            <div className="flex flex-col justify-center text-left rtl:text-right">
              <span className="font-heading font-extrabold text-[13px] sm:text-[14.5px] text-[#10261D] leading-[1.15] tracking-[-0.02em] uppercase group-hover:text-[#07694F] transition-colors">
                {t('nav.brandName')}
              </span>
              <span className="text-[9.5px] font-bold text-[#B08738] tracking-[0.14em] uppercase mt-0.5">
                {t('nav.brandTagline')}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-0.5 rtl:space-x-reverse text-[13.5px] font-semibold text-[#32483E]">
            {navItems.map((item) => {
              const hasDropdown = item.children && item.children.length > 0;
              const isActive =
                location.pathname === item.path ||
                (item.children && item.children.some((child) => location.pathname === child.path));

              if (hasDropdown) {
                return (
                  <div
                    key={item.label}
                    className="relative py-2"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      onClick={() => toggleDropdown(item.label)}
                      className={`flex items-center gap-1 px-3 py-2 rounded-full whitespace-nowrap transition-all focus:outline-none ${
                        isActive
                          ? 'bg-[#EEF8F2] text-[#07694F] font-bold'
                          : 'text-[#32483E] hover:text-[#087B5D] hover:bg-[#087B5D]/[0.07]'
                      }`}
                      aria-expanded={openDropdown === item.label}
                    >
                      <span>{item.labelKey ? t(item.labelKey) : item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 shrink-0 ${
                          openDropdown === item.label ? 'rotate-180 text-[#07694F]' : 'text-[#557366]'
                        }`}
                      />
                    </button>

                    {openDropdown === item.label && (
                      <div className="absolute top-full left-0 rtl:right-0 rtl:left-auto pt-1.5 w-60 z-50">
                        <div className="bg-white rounded-2xl shadow-[0_18px_48px_rgba(13,67,50,0.12)] border border-[#DCE8E0] p-1.5">
                          {item.children.map((subItem) => (
                            <Link
                              key={subItem.path}
                              to={subItem.path}
                              className={`block px-3.5 py-2.5 rounded-xl text-[13px] whitespace-nowrap transition-colors ${
                                location.pathname === subItem.path
                                  ? 'bg-[#EEF8F2] text-[#07694F] font-bold'
                                  : 'text-[#14372C] hover:bg-[#F4FAF6] hover:text-[#07694F]'
                              }`}
                            >
                              {subItem.labelKey ? t(subItem.labelKey) : subItem.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive: linkActive }) =>
                    `px-3 py-2 rounded-full whitespace-nowrap transition-all ${
                      linkActive
                        ? 'bg-[#EEF8F2] text-[#07694F] font-bold'
                        : 'text-[#32483E] hover:text-[#087B5D] hover:bg-[#087B5D]/[0.07]'
                    }`
                  }
                >
                  {item.labelKey ? t(item.labelKey) : item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Tablet / Mobile Controls */}
          <div className="xl:hidden flex items-center gap-2 shrink-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#10261D] border border-[#DCE8E0] bg-white hover:bg-[#EEF8F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07694F]"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#0B2119]/45 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Content */}
          <div className="fixed inset-y-0 right-0 rtl:left-0 rtl:right-auto max-w-xs w-full bg-[#FBFCF7] shadow-2xl flex flex-col z-50 border-l border-[#DCE8E0]">
            {/* Drawer Header */}
            <div className="p-4 border-b border-[#DCE8E0] flex items-center justify-between bg-white">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white border border-[#DCE8E0] p-1 flex items-center justify-center shadow-sm">
                  <img src="/logo.png" alt="AMWSI Emblem" className="w-full h-full object-contain rounded-lg" />
                </div>
                <div className="flex flex-col">
                  <span className="font-heading font-extrabold text-xs text-[#10261D] leading-tight">
                    AMWSI
                  </span>
                  <span className="text-[9.5px] font-bold text-[#B08738] uppercase tracking-wider">
                    Social Welfare India
                  </span>
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg text-[#557366] hover:text-[#10261D] hover:bg-[#EEF8F2]"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Navigation Links */}
            <div className="flex-1 overflow-y-auto p-4 space-y-1">
              {navItems.map((item) => {
                const hasChildren = item.children && item.children.length > 0;
                const isExpanded = mobileExpandedSection === item.label;

                if (hasChildren) {
                  return (
                    <div key={item.label} className="border-b border-[#E4EEE8] pb-1">
                      <button
                        onClick={() => setMobileExpandedSection(isExpanded ? null : item.label)}
                        className="w-full flex items-center justify-between py-2.5 px-3 rounded-xl text-sm font-semibold text-[#10261D] hover:bg-[#EEF8F2]"
                      >
                        <span className="whitespace-nowrap">{item.labelKey ? t(item.labelKey) : item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#557366] transition-transform ${isExpanded ? 'rotate-180 text-[#07694F]' : ''}`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="pl-3 rtl:pr-3 rtl:pl-0 space-y-1 py-1.5 bg-[#F4FAF6] rounded-xl mt-1">
                          {item.children.map((subItem) => (
                            <Link
                              key={subItem.path}
                              to={subItem.path}
                              className={`block py-2 px-3 text-xs rounded-lg whitespace-nowrap ${
                                location.pathname === subItem.path
                                  ? 'bg-[#E7F6EF] text-[#07694F] font-bold'
                                  : 'text-[#476356] hover:text-[#07694F] hover:bg-white'
                              }`}
                            >
                              {subItem.labelKey ? t(subItem.labelKey) : subItem.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `block py-2.5 px-3 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-[#EEF8F2] text-[#07694F] font-bold'
                          : 'text-[#10261D] hover:bg-[#EEF8F2]/70'
                      }`
                    }
                  >
                    {item.labelKey ? t(item.labelKey) : item.label}
                  </NavLink>
                );
              })}

              <div className="pt-4 border-t border-[#DCE8E0] mt-4">
                <Link
                  to="/transparency"
                  className="flex items-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold text-[#476356] hover:text-[#07694F] hover:bg-[#EEF8F2] whitespace-nowrap"
                >
                  <ShieldCheck className="w-4 h-4 text-[#B08738]" />
                  <span>{t('nav.aboutTransparency')}</span>
                </Link>
              </div>
            </div>

            {/* Drawer Footer CTA */}
            <div className="p-4 border-t border-[#DCE8E0] bg-white space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#557366]">{t('nav.language')}</span>
                <LanguageSwitcher dropUp />
              </div>
              <Button
                to="/donate"
                variant="pill"
                size="md"
                icon={Heart}
                iconPosition="left"
                className="w-full text-center whitespace-nowrap"
              >
                {t('nav.donateNow')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;

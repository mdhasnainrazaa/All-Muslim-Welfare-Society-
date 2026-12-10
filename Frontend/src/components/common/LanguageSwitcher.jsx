import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Globe, ChevronDown, Check } from 'lucide-react';

const languages = [
  { code: 'en', label: 'English', native: 'English', short: 'EN' },
  { code: 'hi', label: 'Hindi', native: 'हिंदी', short: 'HI' },
  { code: 'ur', label: 'Urdu', native: 'اردو', short: 'UR' }
];

const LanguageSwitcher = ({ className = '', dropUp = false }) => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentLang = languages.find(l => l.code === language) || languages[0];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 rounded-[9px] border border-[#087B5D]/25 bg-white/95 text-xs font-bold text-[#1A3328] hover:bg-[#EEF8F2] hover:border-[#087B5D]/40 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07694F] whitespace-nowrap"
        aria-label="Select Language"
        aria-expanded={isOpen}
      >
        <Globe className="w-3.5 h-3.5 text-[#087B5D] shrink-0" />
        <span>{currentLang.native}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-[#476356] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div
          className={`absolute right-0 rtl:left-0 rtl:right-auto w-44 rounded-xl bg-white shadow-[0_16px_40px_rgba(16,50,36,0.14)] border border-[#DCE8E0] py-1.5 z-50 ${
            dropUp ? 'bottom-full mb-2' : 'mt-2'
          }`}
        >
          <div className="px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#557366] border-b border-[#EEF3EF] mb-1">
            Language / زبان
          </div>
          {languages.map((lang) => {
            const isSelected = lang.code === language;
            return (
              <button
                key={lang.code}
                onClick={() => {
                  setLanguage(lang.code);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 text-xs transition-colors ${
                  isSelected
                    ? 'bg-[#EEF8F2] text-[#07694F] font-bold'
                    : 'text-[#14372C] hover:bg-[#F4FAF6]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[13px]">{lang.native}</span>
                  <span className="text-[10.5px] text-[#557366] font-normal">({lang.label})</span>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#07694F] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;

import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumb = ({ items = [] }) => {
  const { t } = useLanguage();

  return (
    <nav
      aria-label="Breadcrumb"
      className="py-3 px-4 sm:px-6 bg-[#F4FAF6] border-b border-[#DCE8E0] text-xs sm:text-[13px]"
    >
      <div className="max-w-[1360px] mx-auto flex items-center space-x-2 rtl:space-x-reverse text-[#557366]">
        <Link to="/" className="inline-flex items-center gap-1.5 font-medium hover:text-[#07694F] transition-colors">
          <Home className="w-3.5 h-3.5" />
          <span>{t('nav.home')}</span>
        </Link>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <React.Fragment key={index}>
              <ChevronRight className="w-3.5 h-3.5 text-[#B9CEC1] shrink-0 rtl:rotate-180" />
              {isLast ? (
                <span className="font-semibold text-[#10261D] truncate max-w-[220px] sm:max-w-xs" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link to={item.path} className="font-medium hover:text-[#07694F] transition-colors truncate max-w-[160px]">
                  {item.label}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
};

export default Breadcrumb;

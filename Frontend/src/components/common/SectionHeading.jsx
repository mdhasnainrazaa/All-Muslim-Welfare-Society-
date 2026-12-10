import React from 'react';

const SectionHeading = ({
  badge,
  title,
  subtitle,
  align = 'center',
  light = false,
  className = ''
}) => {
  const alignClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto'
  };

  return (
    <div className={`flex flex-col max-w-3xl mb-12 sm:mb-14 ${alignClasses[align]} ${className}`}>
      {badge && (
        <div
          className={`inline-flex items-center gap-2.5 text-[11.5px] font-extrabold uppercase tracking-[0.14em] mb-3.5 ${
            light ? 'text-[#E7C67A]' : 'text-[#B08738]'
          }`}
        >
          <span className={`h-[1.5px] w-5 rounded-full ${light ? 'bg-[#E7C67A]/70' : 'bg-[#B08738]/70'}`} />
          <span>{badge}</span>
          {align === 'center' && (
            <span className={`h-[1.5px] w-5 rounded-full ${light ? 'bg-[#E7C67A]/70' : 'bg-[#B08738]/70'}`} />
          )}
        </div>
      )}

      {title && (
        <h2
          className={`text-2xl sm:text-3xl md:text-[40px] font-extrabold font-heading tracking-[-0.03em] leading-[1.16] mb-3.5 ${
            light ? 'text-white' : 'text-[#10261D]'
          }`}
        >
          {title}
        </h2>
      )}

      {subtitle && (
        <p
          className={`text-base sm:text-[17px] leading-[1.68] max-w-2xl ${
            light ? 'text-[#D9E7E0]' : 'text-[#476356]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;

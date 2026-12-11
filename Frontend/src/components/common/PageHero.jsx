import React from 'react';

const PageHero = ({ badge, title, subtitle, backgroundImage, imageAlt, children }) => {
  return (
    <section className="emerald-band text-white py-14 sm:py-20 relative overflow-hidden border-b border-white/10">
      {/* Optional Full-Bleed Background Image */}
      {backgroundImage && (
        <>
          <img
            src={backgroundImage}
            alt={imageAlt || title}
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(2, 35, 25, 0.94) 0%, rgba(6, 78, 59, 0.86) 52%, rgba(3, 54, 40, 0.68) 100%)'
            }}
          />
        </>
      )}

      {/* Subtle Ambient Glows */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#34D399]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#B08738]/10 blur-3xl pointer-events-none" />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-3xl space-y-4">
          {badge && (
            <div className="inline-flex items-center gap-2.5 text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#E7C67A]">
              <span className="h-[1.5px] w-5 rounded-full bg-[#E7C67A]/70" />
              <span>{badge}</span>
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl md:text-[44px] font-extrabold font-heading text-white tracking-[-0.03em] leading-[1.15]">
            {title}
          </h1>

          {subtitle && (
            <p className="text-base sm:text-[17px] text-[#D9E7E0] leading-[1.7] max-w-2xl">
              {subtitle}
            </p>
          )}

          {children}
        </div>
      </div>
    </section>
  );
};

export default PageHero;

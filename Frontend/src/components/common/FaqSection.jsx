import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const FaqSection = ({
  faqs = [],
  heading = "Frequently Asked Questions",
  subtitle = "Clear, verified answers about All Muslim Welfare Society India (AMWSI), our programmes, and governance."
}) => {
  const [openId, setOpenId] = useState(faqs[0]?.id || null);

  if (!faqs.length) return null;

  return (
    <section className="py-14 sm:py-16 bg-[#FBFCF7] border-t border-[#DCE8E0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF8F2] border border-[#DCE8E0] text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#07694F]">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Quick Answers</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#10261D] tracking-tight">
            {heading}
          </h2>
          <p className="text-sm sm:text-base text-[#476356] leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-[#DCE8E0] shadow-[0_4px_16px_rgba(16,50,36,0.04)] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left font-heading font-bold text-[15px] sm:text-base text-[#10261D] hover:bg-[#F4FAF6] transition-colors"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#07694F] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-[15px] text-[#354F44] leading-relaxed border-t border-[#EEF8F2]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;

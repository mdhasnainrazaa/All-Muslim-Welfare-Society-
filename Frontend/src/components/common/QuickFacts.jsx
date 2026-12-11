import React from "react";
import { Link } from "react-router-dom";
import { Info, CheckCircle2, ArrowRight } from "lucide-react";

const QuickFacts = ({ compact = false }) => {
  return (
    <section
      aria-label="AMWSI Quick Facts"
      className={`${compact ? "py-10" : "py-12"} bg-white border-b border-[#DCE8E0]`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="rounded-2xl bg-[#F4FAF6] border border-[#DCE8E0] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#07694F]">
              <Info className="w-3.5 h-3.5" />
              <span>Quick Facts — AMWSI</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold font-heading text-[#10261D] tracking-tight">
              What is All Muslim Welfare Society India?
            </h2>
            <p className="text-sm text-[#354F44] leading-relaxed">
              All Muslim Welfare Society India (AMWSI) is a social welfare organisation working across India to uplift underserved communities through education, healthcare awareness, and humanitarian community support.
            </p>
            <div className="pt-1 flex flex-wrap gap-4 text-xs font-bold">
              <Link to="/programmes" className="inline-flex items-center gap-1 text-[#07694F] hover:underline">
                Explore Programmes <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link to="/transparency" className="inline-flex items-center gap-1 text-[#07694F] hover:underline">
                Governance &amp; Compliance <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <dl className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
            <div className="bg-white rounded-xl p-4 border border-[#DCE8E0]">
              <dt className="text-xs font-bold uppercase tracking-wider text-[#557366] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#07694F]" />
                Where It Works
              </dt>
              <dd className="mt-1 font-semibold text-[#10261D]">
                Pan-India outreach, with historical focus in Bihar (Seemanchal), Delhi NCR, and Eastern/Northern regions.
              </dd>
            </div>
            <div className="bg-white rounded-xl p-4 border border-[#DCE8E0]">
              <dt className="text-xs font-bold uppercase tracking-wider text-[#557366] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#07694F]" />
                Core Programmes
              </dt>
              <dd className="mt-1 font-semibold text-[#10261D]">
                Educational Access, Public Health Awareness &amp; Preventative Care, and Community Upliftment.
              </dd>
            </div>
            <div className="bg-white rounded-xl p-4 border border-[#DCE8E0]">
              <dt className="text-xs font-bold uppercase tracking-wider text-[#557366] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#07694F]" />
                Historical Advocacy
              </dt>
              <dd className="mt-1 font-semibold text-[#10261D]">
                Community participation in AMU Kishanganj Centre advocacy (2011–2014) and COVID-19 health awareness.
              </dd>
            </div>
            <div className="bg-white rounded-xl p-4 border border-[#DCE8E0]">
              <dt className="text-xs font-bold uppercase tracking-wider text-[#557366] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#07694F]" />
                Contribution Policy
              </dt>
              <dd className="mt-1 font-semibold text-[#10261D]">
                Domestic contributions only (no foreign donations); 80G tax-exemption status pending confirmation.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};

export default QuickFacts;

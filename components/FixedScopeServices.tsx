"use client";

import React from "react";
import { BESTSOFT_SERVICES_LIST, BestsoftService } from "@/src/data/bestsoftCatalog";
import { Clock, CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";

export const FixedScopeServices: React.FC = () => {
  const handleScheduleReview = (service: BestsoftService) => {
    window.dispatchEvent(
      new CustomEvent("bestsoftt:prefill-inquiry", {
        detail: {
          scope: service.inquiryScope,
          details: `Scheduling technical review for fixed-scope sprint: ${service.title} (${service.timeline}).`,
        },
      })
    );
    document.getElementById("inquiry")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-20 bg-[#F8FAFC] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-semibold mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>FIXED-SCOPE ENGINEERING SPRINTS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Fixed-Scope Security &amp; Architecture Sprints
          </h2>

          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Predictable delivery timelines, principal-level execution, and clear architectural
            outcomes under Delaware LLC mutual NDA.
          </p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BESTSOFT_SERVICES_LIST.map((service) => (
            <article
              key={service.id}
              className="enterprise-card enterprise-card-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-[11px] font-mono font-semibold text-slate-700">
                    <Clock className="w-3.5 h-3.5 text-blue-700" />
                    <span>{service.timeline}</span>
                  </span>

                  <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">
                    FIXED-SCOPE
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 tracking-tight leading-snug mb-2">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                  {service.summary}
                </p>

                <ul className="space-y-2.5 mb-6">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => handleScheduleReview(service)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs transition-colors"
                >
                  <span>Schedule Technical Review</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

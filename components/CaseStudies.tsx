"use client";

import React, { useState } from "react";
import { caseStudies } from "@/data/caseStudies";
import { CaseStudy, CaseStudyFilterCategory } from "@/types";
import { CaseStudyModal } from "./CaseStudyModal";
import { AegisZeroTrustMockup } from "./mockups/AegisZeroTrustMockup";
import { QuantumPayMockup } from "./mockups/QuantumPayMockup";
import { ApexMarketplaceMockup } from "./mockups/ApexMarketplaceMockup";
import { AuraStorefrontMockup } from "./mockups/AuraStorefrontMockup";
import { ArrowUpRight, Github, ShieldCheck, CheckCircle2 } from "lucide-react";

const FILTER_TABS: Array<"All Systems" | CaseStudyFilterCategory> = [
  "All Systems",
  "Cybersecurity & Zero-Trust",
  "FinTech & Fraud Defense",
  "Secure Commerce",
];

export const CaseStudies: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<"All Systems" | CaseStudyFilterCategory>(
    "All Systems"
  );
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);

  const filteredStudies =
    activeFilter === "All Systems"
      ? caseStudies
      : caseStudies.filter((s) => s.filterCategory === activeFilter);

  const renderMockup = (mockupType: CaseStudy["mockupType"]) => {
    switch (mockupType) {
      case "aegis":
        return <AegisZeroTrustMockup />;
      case "quantum":
        return <QuantumPayMockup />;
      case "apex":
        return <ApexMarketplaceMockup />;
      case "aura":
        return <AuraStorefrontMockup />;
    }
  };

  return (
    <section id="case-studies" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-semibold mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>PROVEN ENTERPRISE DELIVERABLES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Featured Engineering &amp; Security Case Studies
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
              Architectural breakdowns of zero-trust cloud perimeters, edge fraud defense,
              split-settlement ledgers, and sub-second headless commerce.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                    isActive
                      ? "bg-blue-700 text-white border-blue-700"
                      : "bg-white text-slate-600 border-slate-200 hover:text-slate-900 hover:border-slate-300"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredStudies.map((study) => (
            <article
              key={study.id}
              className="enterprise-card enterprise-card-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                {/* Category & Client */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">
                    {study.category}
                  </span>
                  <span className="text-slate-400 text-xs">•</span>
                  <span className="text-slate-600 text-xs font-medium">{study.client}</span>
                </div>

                {/* Title & Tagline */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    {study.title}
                  </h3>
                  <p className="text-slate-600 text-sm mt-1.5 leading-relaxed">{study.tagline}</p>
                </div>

                {/* Metrics Bar */}
                <div className="grid grid-cols-3 gap-2.5 py-3 border-y border-slate-200">
                  {study.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="bg-slate-50 p-2.5 rounded-lg border border-slate-200/80"
                    >
                      <div className="text-[11px] text-slate-500 truncate">{metric.label}</div>
                      <div className="text-base sm:text-lg font-extrabold text-emerald-600 font-mono mt-0.5">
                        {metric.value}
                      </div>
                      {metric.subtext && (
                        <div className="text-[10px] text-slate-500 truncate">{metric.subtext}</div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <div className="space-y-1.5 text-xs text-slate-600">
                  {study.architectureHighlights.slice(0, 2).map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Embedded Light-Mode Interactive UI Preview */}
                <div className="pt-1">{renderMockup(study.mockupType)}</div>
              </div>

              {/* Footer: Tech Stack + Actions */}
              <div className="pt-4 border-t border-slate-200 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {study.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedCaseStudy(study)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs transition-colors"
                  >
                    <span>View Deep Dive</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={study.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold border border-slate-200 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub Repo</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CaseStudyModal
        caseStudy={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
      />
    </section>
  );
};

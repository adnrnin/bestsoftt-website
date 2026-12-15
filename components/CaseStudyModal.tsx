"use client";

import React, { useEffect } from "react";
import { CaseStudy } from "@/types";
import { X, Github, CheckCircle2, Cpu, ShieldCheck } from "lucide-react";

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ caseStudy, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (caseStudy) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [caseStudy, onClose]);

  if (!caseStudy) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity"
      />

      <div className="relative w-full max-w-3xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between sticky top-0 z-20">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-blue-700 uppercase tracking-wider font-semibold">
                ARCHITECTURE DEEP DIVE
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-xs text-slate-600">{caseStudy.client}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
              {caseStudy.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm">
          {/* Primary Outcome */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs text-emerald-700 uppercase font-mono font-semibold">
                PRIMARY OUTCOME
              </span>
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 font-mono">
                {caseStudy.heroMetric.value}
              </div>
              <div className="text-xs text-slate-800 font-semibold">
                {caseStudy.heroMetric.label}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {caseStudy.metrics.map((m) => (
                <div key={m.label} className="bg-white p-2.5 rounded-lg border border-emerald-200">
                  <div className="text-slate-500 text-[10px]">{m.label}</div>
                  <div className="text-slate-900 font-mono font-bold">{m.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Challenge & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <h4 className="text-xs font-mono uppercase text-rose-700 font-bold mb-2">
                Architectural Bottleneck
              </h4>
              <p className="text-slate-600 text-xs leading-relaxed">{caseStudy.challenge}</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <h4 className="text-xs font-mono uppercase text-emerald-700 font-bold mb-2">
                Engineered Solution
              </h4>
              <p className="text-slate-600 text-xs leading-relaxed">{caseStudy.solution}</p>
            </div>
          </div>

          {/* Highlights */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <h4 className="text-xs font-mono uppercase text-blue-700 font-bold mb-3 flex items-center gap-1.5">
              <Cpu className="w-4 h-4" />
              <span>Technical Architecture Highlights</span>
            </h4>
            <div className="space-y-2">
              {caseStudy.architectureHighlights.map((highlight) => (
                <div key={highlight} className="flex items-start gap-2.5 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Achievements */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <h4 className="text-xs font-mono uppercase text-emerald-700 font-bold mb-3 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified Business &amp; Security Impact</span>
            </h4>
            <div className="space-y-2">
              {caseStudy.keyAchievements.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-xs text-slate-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0 mt-1.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-between gap-3">
          <a
            href={caseStudy.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200 transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>Inspect Repository</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs transition-colors"
          >
            Close Deep Dive
          </button>
        </div>
      </div>
    </div>
  );
};

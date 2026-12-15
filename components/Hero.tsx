"use client";

import React from "react";
import {
  ArrowRight,
  ShieldCheck,
  Lock,
  Terminal,
  CheckCircle2,
  FileCheck2,
  ShieldAlert,
  GlobeLock,
} from "lucide-react";

const TELEMETRY_ROWS = [
  { label: "SOC 2 Type II Architecture", value: "Verified", status: "PASS" },
  { label: "PCI-DSS Level 1 Ready", value: "Tokenized", status: "PASS" },
  { label: "Edge WAF Latency", value: "< 45ms", status: "OPTIMAL" },
  { label: "Core Web Vitals", value: "100/100", status: "GRADE A" },
  { label: "Platform SLA", value: "99.99%", status: "ACTIVE" },
];

const COMPLIANCE_STRIP = [
  { label: "Zero-Trust mTLS & IAM", icon: Lock },
  { label: "PCI-DSS Level 1 Checkout", icon: ShieldCheck },
  { label: "OWASP Top 10 Hardened", icon: ShieldAlert },
  { label: "SOC 2 Type II Controls", icon: FileCheck2 },
  { label: "GDPR & CCPA Data Privacy", icon: GlobeLock },
];

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-28 md:pt-36 bg-[#F8FAFC] overflow-hidden">
      {/* Subtle Architectural Dot-Grid */}
      <div className="absolute inset-0 bg-dot-grid opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-16 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Executive Positioning */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-[11px] font-mono font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              <span>DELAWARE CLOUD SECURITY &amp; COMMERCE ENGINEERING • OCEAN VIEW, DE</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Architecting Zero-Trust Cloud Systems, Fraud-Resilient Payments &amp; Sub-Second Commerce.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              We architect mission-critical cloud perimeters, PCI-DSS Level 1 payment rails, and
              sub-second headless commerce platforms for high-growth US and global enterprises.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href="#inquiry"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm shadow-sm transition-colors"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#case-studies"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 font-semibold text-sm shadow-sm transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-blue-700" />
                <span>Explore Security &amp; Systems</span>
              </a>
            </div>
          </div>

          {/* Right Column: Live Security & Performance Telemetry Card */}
          <div className="lg:col-span-5">
            <div className="enterprise-card rounded-2xl overflow-hidden">
              {/* Terminal Header */}
              <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-700 font-semibold">
                  <Terminal className="w-4 h-4 text-blue-700" />
                  <span>bestsoftt-sec-audit --prod</span>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-[10px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                  VERIFIED
                </span>
              </div>

              {/* Telemetry Rows */}
              <div className="p-5 space-y-3">
                {TELEMETRY_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="text-xs font-semibold text-slate-800 truncate">
                        {row.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 font-mono">
                      <span className="text-xs font-bold text-slate-900">{row.value}</span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700">
                        {row.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>BESTSOFTT LLC • Ocean View, DE</span>
                <span className="text-emerald-700 font-semibold">Zero Critical Findings</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compliance & Security Trust Strip */}
      <div className="bg-white border-y border-slate-200 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 items-center">
            {COMPLIANCE_STRIP.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-2.5 text-xs font-semibold text-slate-700"
                >
                  <div className="p-1.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-600 shrink-0">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

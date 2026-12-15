"use client";

import React, { useState } from "react";
import { techCategories } from "@/data/techStack";
import {
  ShieldCheck,
  Layout,
  CreditCard,
  Server,
  BarChart3,
  CheckCircle2,
  Cpu,
  Layers,
} from "lucide-react";

export const TechStack: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>("security");

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "ShieldCheck":
        return <ShieldCheck className="w-4 h-4" />;
      case "Layout":
        return <Layout className="w-4 h-4" />;
      case "CreditCard":
        return <CreditCard className="w-4 h-4" />;
      case "Server":
        return <Server className="w-4 h-4" />;
      case "BarChart3":
        return <BarChart3 className="w-4 h-4" />;
      default:
        return <Layers className="w-4 h-4" />;
    }
  };

  const activeCategory =
    techCategories.find((cat) => cat.id === activeCategoryId) || techCategories[0];

  return (
    <section id="stack" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-semibold mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>ENTERPRISE ARCHITECTURE &amp; STACK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Architecture &amp; Tech Stack Showcase
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5">
            Every layer is selected for zero-trust security posture, sub-second edge execution,
            and deterministic financial reliability.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6">
          {techCategories.map((cat) => {
            const isActive = cat.id === activeCategoryId;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategoryId(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors border ${
                  isActive
                    ? "bg-blue-700 border-blue-700 text-white shadow-sm"
                    : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300"
                }`}
              >
                <span>{getCategoryIcon(cat.iconName)}</span>
                <span>{cat.title}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                    isActive ? "bg-blue-800 text-white" : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {cat.items.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category Banner */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs uppercase tracking-wider text-blue-700 font-mono font-semibold">
              DOMAIN FOCUS: {activeCategory.title}
            </span>
            <p className="text-slate-600 text-sm mt-0.5">{activeCategory.description}</p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-700 font-semibold shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            <span>Zero-Downtime Pipeline</span>
          </div>
        </div>

        {/* 2x2 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {activeCategory.items.map((item) => (
            <div
              key={item.name}
              className="enterprise-card enterprise-card-hover rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                      {item.role}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-0.5">{item.name}</h3>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700 whitespace-nowrap font-semibold">
                    {item.badge}
                  </span>
                </div>

                <p className="text-slate-600 text-xs leading-relaxed mb-4">{item.description}</p>
              </div>

              {item.metricsOrHighlight && (
                <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-500 text-[11px] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Verified Impact:
                  </span>
                  <span className="text-emerald-700 font-bold">{item.metricsOrHighlight}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

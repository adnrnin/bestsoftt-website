"use client";

import React, { useState, useEffect } from "react";
import { BESTSOFT_PRODUCTS_LIST, BestsoftProduct } from "@/src/data/bestsoftCatalog";
import {
  Terminal,
  CheckCircle2,
  ArrowRight,
  FolderTree,
  FileCode2,
  ShieldCheck,
  X,
  Package,
} from "lucide-react";

export const DigitalProducts: React.FC = () => {
  const [inspectedProduct, setInspectedProduct] = useState<BestsoftProduct | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setInspectedProduct(null);
    };
    if (inspectedProduct) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [inspectedProduct]);

  const handleRequestLicense = (product: BestsoftProduct) => {
    setInspectedProduct(null);
    window.dispatchEvent(
      new CustomEvent("bestsoftt:prefill-inquiry", {
        detail: {
          scope: product.inquiryScope,
          details: `Requesting enterprise commercial license & deployment architecture for: ${product.title} (${product.packageName}).`,
        },
      })
    );
    document.getElementById("inquiry")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="products" className="py-20 bg-[#F1F5F9] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-mono font-semibold mb-4 shadow-sm">
            <Package className="w-3.5 h-3.5 text-blue-700" />
            <span>PRODUCTION CODEBASES &amp; SECURITY ENGINES</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Enterprise Starter Engines &amp; Security Modules
          </h2>

          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Accelerate delivery with battle-tested TypeScript architectures engineered by
            BESTSOFTT LLC—complete with commercial source licenses and deployment runbooks.
          </p>
        </div>

        {/* 3x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BESTSOFT_PRODUCTS_LIST.map((product) => (
            <article
              key={product.id}
              className="enterprise-card enterprise-card-hover rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                {/* Telemetry Pill */}
                <div className="flex items-center justify-between gap-2 mb-4 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Terminal className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                    <span className="font-mono text-[11px] text-slate-700 truncate">
                      {product.telemetryCommand}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700">
                    ENTERPRISE
                  </span>
                </div>

                {/* Title & Summary */}
                <h3 className="text-lg font-bold text-slate-900 tracking-tight leading-snug mb-2">
                  {product.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                  {product.summary}
                </p>

                {/* Deliverables */}
                <ul className="space-y-2 mb-5">
                  {product.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-4">
                {/* Stack Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {product.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-[11px] font-mono text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleRequestLicense(product)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs transition-colors"
                  >
                    <span>Request Enterprise License</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setInspectedProduct(product)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold text-xs transition-colors"
                  >
                    <FolderTree className="w-3.5 h-3.5 text-blue-700" />
                    <span>Inspect Architecture</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Inspect Architecture Modal */}
      {inspectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div
            onClick={() => setInspectedProduct(null)}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
          />

          <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-blue-700 font-semibold">
                  <Package className="w-3.5 h-3.5" />
                  <span>{inspectedProduct.packageName}</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                  {inspectedProduct.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setInspectedProduct(null)}
                className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
                aria-label="Close architecture inspector"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 text-sm">
              <div>
                <div className="text-xs font-mono uppercase text-slate-500 mb-2.5 flex items-center gap-1.5 font-semibold">
                  <FolderTree className="w-3.5 h-3.5 text-blue-700" />
                  <span>Included Starter Codebase Tree</span>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl divide-y divide-slate-200">
                  {inspectedProduct.files.map((file) => (
                    <div
                      key={file.path}
                      className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 bg-white"
                    >
                      <div className="flex items-center gap-2 font-mono text-xs text-blue-700 font-semibold">
                        <FileCode2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{file.path}</span>
                      </div>
                      <span className="text-[11px] text-slate-600 sm:text-right">
                        {file.description}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase text-emerald-700 font-bold mb-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Enterprise License Summary</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {inspectedProduct.licenseSummary}
                </p>
              </div>
            </div>

            <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs font-mono text-slate-500">
                Direct licensing via BESTSOFTT LLC
              </span>
              <button
                type="button"
                onClick={() => handleRequestLicense(inspectedProduct)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs transition-colors"
              >
                <span>Request Enterprise License</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

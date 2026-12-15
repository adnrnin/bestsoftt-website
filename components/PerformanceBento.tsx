"use client";

import React from "react";
import { Image as ImageIcon, Globe, Code2, CheckCircle2, Zap, Gauge } from "lucide-react";

export const PerformanceBento: React.FC = () => {
  return (
    <section id="performance" className="py-20 bg-[#F1F5F9] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-mono font-semibold mb-3 shadow-sm">
            <Gauge className="w-3.5 h-3.5 text-blue-700" />
            <span>SUB-SECOND EDGE PERFORMANCE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Performance &amp; Edge Engineering Bento
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
            We architect storefronts and enterprise web applications to load in under one second
            globally while enforcing edge WAF protection.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card 1 */}
          <div className="md:col-span-7 enterprise-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                  ASSET OPTIMIZATION
                </span>
                <span className="text-emerald-700 font-mono text-xs font-bold">
                  -78% Payload Size
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-blue-700" /> Next-Gen Media Transcoding
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5">
                Automated AVIF and WebP pipelines with dynamic srcset generation and edge caching
                to eliminate Cumulative Layout Shift (CLS).
              </p>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 font-mono text-xs space-y-2">
                <div className="flex items-center justify-between text-[11px] text-slate-500 pb-2 border-b border-slate-200">
                  <span>Format Comparison</span>
                  <span className="text-emerald-700 font-semibold">AVIF / WebP Edge Delivery</span>
                </div>
                <div className="space-y-2 text-[11px]">
                  <div className="flex justify-between items-center text-slate-600">
                    <span>Unoptimized JPEG</span>
                    <span className="text-rose-700 font-bold">2.4 MB (3.8s mobile)</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-rose-500 h-full w-full" />
                  </div>
                  <div className="flex justify-between items-center text-slate-700 pt-1">
                    <span className="font-semibold">Next.js Edge AVIF</span>
                    <span className="text-emerald-700 font-bold">142 KB (0.12s edge)</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-600 h-full w-[6%]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-mono text-slate-600">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Zero CLS (0.000)
              </span>
              <span className="text-emerald-700 font-semibold">Edge Cache TTL: 30 Days</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="md:col-span-5 enterprise-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold">
                  EDGE ROUTING
                </span>
                <span className="text-blue-700 font-mono text-xs font-bold">&lt; 15ms Latency</span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <Globe className="w-5 h-5 text-blue-700" /> Edge Middleware &amp; WAF
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                Executes nearest to users on Cloudflare &amp; Vercel Edge. Enforces WAF rules,
                geo-routing, and bot filtration before origin.
              </p>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2 text-[11px] font-mono">
                <div className="flex items-center justify-between text-slate-700">
                  <span className="text-slate-500">Edge PoP:</span>
                  <span className="text-emerald-700 font-semibold">US East (IAD)</span>
                </div>
                <div className="flex items-center justify-between text-slate-700">
                  <span className="text-slate-500">Catalog &amp; FX:</span>
                  <span className="font-semibold">Edge KV Synchronized</span>
                </div>
                <div className="flex items-center justify-between text-slate-700">
                  <span className="text-slate-500">Bot Verification:</span>
                  <span className="text-emerald-700 font-semibold">99.8% Bot Block</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200 text-xs text-slate-600 font-mono flex items-center justify-between">
              <span>Origin Requests Saved: 84%</span>
              <span className="text-blue-700 font-semibold">310+ Edge PoPs</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="md:col-span-5 enterprise-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 font-semibold">
                  BUNDLE HYGIENE
                </span>
                <span className="text-emerald-700 font-mono text-xs font-bold">&lt; 14KB CSS</span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <Code2 className="w-5 h-5 text-blue-700" /> Atomic CSS &amp; Zero Runtime
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                Eliminates CSS-in-JS runtime overhead with pre-compiled Tailwind CSS and selective
                React Server Component hydration.
              </p>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-[11px] font-mono space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Gzipped CSS Payload:</span>
                  <span className="text-emerald-700 font-bold">11.4 KB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Style Parse Time:</span>
                  <span className="text-emerald-700 font-bold">&lt; 3ms</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Interaction to Next Paint:</span>
                  <span className="text-blue-700 font-bold">INP: 24ms</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200 text-xs text-slate-600 font-mono flex items-center justify-between">
              <span>Legacy CSS: 420KB</span>
              <span className="text-emerald-700 font-semibold">97% Lighter</span>
            </div>
          </div>

          {/* Card 4 */}
          <div className="md:col-span-7 enterprise-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                  CONVERSION &amp; SECURITY
                </span>
                <span className="text-emerald-700 font-mono text-xs font-bold">
                  +38% Checkout Rate
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <Zap className="w-5 h-5 text-blue-700" /> Checkout Anti-Friction &amp; Tokenization
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5">
                Single-page accordion checkouts, 1-tap biometric Apple Pay / Google Pay sheets, and
                PCI-DSS Level 1 tokenized Stripe Elements.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <div className="text-slate-500 text-[10px]">Express Wallets</div>
                  <div className="text-slate-900 font-bold mt-0.5">Apple / Google Pay</div>
                  <div className="text-[10px] text-emerald-700 mt-1">1-Tap Biometric</div>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <div className="text-slate-500 text-[10px]">PCI-DSS Security</div>
                  <div className="text-slate-900 font-bold mt-0.5">Stripe Elements</div>
                  <div className="text-[10px] text-emerald-700 mt-1">Tokenized Vault</div>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <div className="text-slate-500 text-[10px]">Optimistic State</div>
                  <div className="text-slate-900 font-bold mt-0.5">Edge Cart Sync</div>
                  <div className="text-[10px] text-emerald-700 mt-1">&lt; 16ms Local</div>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-mono text-slate-600">
              <span>Cart to Payment Completion: &lt; 3.2s</span>
              <span className="text-emerald-700 font-bold">99.98% Clean Tx</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

"use client";

import React, { useState } from "react";
import { ShieldCheck, CreditCard, Lock, CheckCircle2 } from "lucide-react";

export const QuantumPayMockup: React.FC = () => {
  const [region, setRegion] = useState<"USD" | "EUR" | "CAD" | "JPY">("USD");

  const regions: Record<"USD" | "EUR" | "CAD" | "JPY", { rail: string; fxRate: string; latency: string }> = {
    USD: { rail: "US East (IAD) • ACH / Card", fxRate: "1.0000", latency: "54ms" },
    EUR: { rail: "EU Central (FRA) • SEPA / Card", fxRate: "0.9240", latency: "62ms" },
    CAD: { rail: "CA Central (YYZ) • Interac / Card", fxRate: "1.3580", latency: "58ms" },
    JPY: { rail: "AP Northeast (NRT) • JCB / Card", fxRate: "154.20", latency: "67ms" },
  };

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200 overflow-hidden shadow-enterprise text-xs font-sans select-none">
      {/* Top Header */}
      <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
            <Lock className="w-3.5 h-3.5" />
          </div>
          <div className="text-slate-900 font-semibold text-xs flex items-center gap-1.5">
            <span>Global Checkout &amp; Edge Risk Scoring</span>
            <span className="text-[10px] font-mono bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded border border-emerald-200">
              PCI-DSS Level 1
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-white border border-slate-200 p-0.5 rounded-lg">
          {(Object.keys(regions) as Array<"USD" | "EUR" | "CAD" | "JPY">).map((curr) => (
            <button
              key={curr}
              type="button"
              onClick={() => setRegion(curr)}
              className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-colors ${
                region === curr
                  ? "bg-blue-700 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {curr}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-3.5">
        {/* Left: Tokenized Payment Element */}
        <div className="sm:col-span-6 bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-slate-900 font-semibold text-[11px] flex items-center gap-1">
              <CreditCard className="w-3.5 h-3.5 text-blue-700" /> Tokenized Element
            </span>
            <span className="text-[10px] text-emerald-700 font-mono font-semibold">
              PCI-DSS Tokenized
            </span>
          </div>

          <div className="bg-white border border-slate-200 rounded px-2.5 py-2 flex items-center justify-between text-[11px] font-mono text-slate-900">
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 bg-blue-700 rounded text-[8px] text-white font-bold">
                VISA
              </span>
              <span>•••• •••• •••• 4242</span>
            </div>
            <span className="text-slate-500">12/28</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
            <div className="bg-white border border-slate-200 rounded px-2.5 py-1.5 text-slate-700 flex justify-between">
              <span className="text-slate-500">CVC:</span>
              <span>•••</span>
            </div>
            <div className="bg-white border border-slate-200 rounded px-2.5 py-1.5 text-slate-700 flex justify-between">
              <span className="text-slate-500">ZIP:</span>
              <span>19970</span>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 flex justify-between items-center text-[10px] font-mono text-slate-600">
            <span>{regions[region].rail}</span>
            <span className="text-blue-700 font-bold">FX {regions[region].fxRate}</span>
          </div>
        </div>

        {/* Right: Edge Fraud Telemetry */}
        <div className="sm:col-span-6 bg-slate-50 border border-slate-200 rounded-lg p-3 flex flex-col justify-between space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-slate-900 font-semibold text-[11px] flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Edge Risk Engine
            </span>
            <span className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-[10px] font-bold">
              {regions[region].latency}
            </span>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-2.5 space-y-1.5 font-mono text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Risk Score:</span>
              <span className="text-emerald-700 font-bold">12/100 Safe</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">3DS 2.0 Flow:</span>
              <span className="text-blue-700 font-semibold">Frictionless Exemption</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">ASN / Velocity:</span>
              <span className="text-emerald-700 font-semibold">20+ Signals Clean</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-700">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>Stripe Radar + Cloudflare Edge KV Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
};

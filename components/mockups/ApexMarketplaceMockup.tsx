"use client";

import React, { useState } from "react";
import { Building2, RefreshCw, CheckCircle2, ShieldCheck, Database } from "lucide-react";

export const ApexMarketplaceMockup: React.FC = () => {
  const [isSyncing, setIsSyncing] = useState(false);

  const triggerSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 900);
  };

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200 overflow-hidden shadow-enterprise text-xs font-sans select-none">
      {/* Header */}
      <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
            <Building2 className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-slate-900 font-semibold text-xs flex items-center gap-1.5">
              <span>Split-Settlement &amp; KYB Compliance Ledger</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 bg-slate-100 text-slate-700 rounded border border-slate-200">
                MedusaJS v2
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={triggerSync}
          className="px-2.5 py-1 bg-white hover:bg-slate-100 text-slate-700 rounded border border-slate-200 flex items-center gap-1.5 text-[11px] font-medium transition-colors"
        >
          <RefreshCw className={`w-3 h-3 ${isSyncing ? "animate-spin text-blue-700" : "text-slate-500"}`} />
          <span>{isSyncing ? "Locking Redis..." : "Sync Mutex"}</span>
        </button>
      </div>

      <div className="p-4 space-y-3">
        {/* Split-Settlement Card */}
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-900 font-semibold text-[11px]">
              Stripe Connect Automated Split Ledger
            </span>
            <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Auto-Settled
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-200 text-center">
            <div>
              <div className="text-[10px] text-slate-500">Order Settlement</div>
              <div className="text-xs font-bold font-mono text-slate-900">100% Verified</div>
              <div className="text-[9px] text-slate-500">ACID Commit</div>
            </div>
            <div>
              <div className="text-[10px] text-blue-700">Vendor Net</div>
              <div className="text-xs font-bold font-mono text-blue-700">85% Split</div>
              <div className="text-[9px] text-slate-500">KYB Cleared</div>
            </div>
            <div>
              <div className="text-[10px] text-emerald-700">Platform Fee</div>
              <div className="text-xs font-bold font-mono text-emerald-700">15% Escrow</div>
              <div className="text-[9px] text-slate-500">Tamper-Evident</div>
            </div>
          </div>

          <div className="mt-2 text-[10px] text-slate-500 flex items-center justify-between font-mono">
            <span>Transfer: tr_connect_9921a</span>
            <span className="text-slate-700 flex items-center gap-1">
              <Database className="w-3 h-3 text-blue-700" /> Postgres 14ms
            </span>
          </div>
        </div>

        {/* Vendor KYB & Inventory Mutex Table */}
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-3 py-1.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center text-[10px] font-mono text-slate-600">
            <span>VENDOR KYB &amp; REDIS INVENTORY MUTEX</span>
            <span>0 Collisions</span>
          </div>
          <div className="divide-y divide-slate-200 text-[11px] font-mono">
            {[
              { sku: "ENT-NODE-X4", vendor: "North Ridge Supply", kyb: "KYB Verified", lock: "Locked / Synced" },
              { sku: "SEC-GATE-V2", vendor: "Vanguard Hardware", kyb: "KYB Verified", lock: "Locked / Synced" },
            ].map((row) => (
              <div key={row.sku} className="px-3 py-2 flex items-center justify-between gap-2">
                <div>
                  <div className="text-slate-900 font-semibold">{row.sku}</div>
                  <div className="text-[10px] text-slate-500">{row.vendor}</div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> {row.kyb}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-blue-50 border border-blue-200 text-blue-700 text-[10px]">
                    {row.lock}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

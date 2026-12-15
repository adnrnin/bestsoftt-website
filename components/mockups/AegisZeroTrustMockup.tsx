"use client";

import React, { useState } from "react";
import { ShieldCheck, Lock, KeyRound, Activity, CheckCircle2 } from "lucide-react";

const AUDIT_LOGS = [
  {
    id: "log-1",
    method: "POST",
    path: "/v2/ledger/settle",
    identity: "mTLS: CN=svc-payments",
    latency: "14ms",
    status: "ALLOW",
    category: "mTLS",
  },
  {
    id: "log-2",
    method: "GET",
    path: "/v2/iam/tokens/introspect",
    identity: "RBAC: scope:audit.read",
    latency: "11ms",
    status: "ALLOW",
    category: "RBAC",
  },
  {
    id: "log-3",
    method: "POST",
    path: "/v2/auth/token",
    identity: "ASN-14061 (Bot Probe)",
    latency: "4ms",
    status: "BLOCK",
    category: "WAF",
  },
];

export const AegisZeroTrustMockup: React.FC = () => {
  const [filter, setFilter] = useState<"ALL" | "mTLS" | "RBAC" | "WAF">("ALL");

  const visibleLogs =
    filter === "ALL" ? AUDIT_LOGS : AUDIT_LOGS.filter((l) => l.category === filter);

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200 overflow-hidden shadow-enterprise text-xs font-sans select-none">
      {/* Header */}
      <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
            <ShieldCheck className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-slate-900 font-semibold text-xs flex items-center gap-1.5">
              <span>Aegis Zero-Trust Policy &amp; Audit Ledger</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                SOC 2 Type II
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-white border border-slate-200 p-0.5 rounded-lg">
          {(["ALL", "mTLS", "RBAC", "WAF"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold transition-colors ${
                filter === tab
                  ? "bg-blue-700 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Status Pills */}
      <div className="p-4 space-y-3">
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2.5">
            <div className="flex items-center gap-1 text-[10px] font-mono text-emerald-700 font-semibold">
              <Lock className="w-3 h-3" /> mTLS Verified
            </div>
            <div className="text-slate-900 font-bold font-mono text-xs mt-1">100% Enforced</div>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2.5">
            <div className="flex items-center gap-1 text-[10px] font-mono text-emerald-700 font-semibold">
              <Activity className="w-3 h-3" /> WAF Bot Score
            </div>
            <div className="text-slate-900 font-bold font-mono text-xs mt-1">99.4% Clean</div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-2.5">
            <div className="flex items-center gap-1 text-[10px] font-mono text-blue-700 font-semibold">
              <KeyRound className="w-3 h-3" /> RBAC Token
            </div>
            <div className="text-slate-900 font-bold font-mono text-xs mt-1">Scoped &lt; 18ms</div>
          </div>
        </div>

        {/* Live Request Verification Logs */}
        <div className="bg-slate-50 border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-3 py-1.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-[10px] font-mono text-slate-600">
            <span>LIVE EDGE VERIFICATION STREAM</span>
            <span className="flex items-center gap-1 text-emerald-700 font-semibold">
              <CheckCircle2 className="w-3 h-3" /> SIEM Synced
            </span>
          </div>
          <div className="divide-y divide-slate-200 font-mono text-[11px]">
            {visibleLogs.map((log) => (
              <div
                key={log.id}
                className="px-3 py-2 flex items-center justify-between gap-2 bg-white"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-slate-900 font-semibold truncate">
                    <span className="text-blue-700">{log.method}</span>
                    <span className="truncate">{log.path}</span>
                  </div>
                  <div className="text-[10px] text-slate-500 truncate">{log.identity}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[10px] text-slate-500">{log.latency}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${
                      log.status === "ALLOW"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-rose-50 text-rose-700 border-rose-200"
                    }`}
                  >
                    {log.status}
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

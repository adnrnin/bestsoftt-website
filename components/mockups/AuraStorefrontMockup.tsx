"use client";

import React, { useState } from "react";
import { ShoppingBag, Zap, Check, ShieldCheck } from "lucide-react";

export const AuraStorefrontMockup: React.FC = () => {
  const [selectedSize, setSelectedSize] = useState("M");
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1600);
  };

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200 overflow-hidden shadow-enterprise text-xs font-sans select-none">
      {/* Browser Bar */}
      <div className="bg-slate-50 px-3.5 py-2 border-b border-slate-200 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
        </div>
        <div className="bg-white border border-slate-200 px-2.5 py-0.5 rounded text-[10px] text-slate-600 font-mono truncate">
          aura-retail.com/catalog/merino-overcoat
        </div>
        <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded text-[10px] font-mono font-semibold shrink-0">
          <Zap className="w-3 h-3" /> 0.8s TTFB
        </span>
      </div>

      {/* Main Layout */}
      <div className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-3.5">
        {/* Left: Edge WAF & Product Preview */}
        <div className="sm:col-span-6 bg-slate-50 rounded-lg border border-slate-200 p-3 flex flex-col justify-between min-h-[180px]">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
              EDGE ISR CACHED
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> 99.8% Bot Block
            </span>
          </div>

          <div className="my-auto py-3 text-center space-y-1">
            <div className="text-slate-900 font-bold text-sm">Tailored Merino Overcoat</div>
            <div className="text-[11px] text-slate-500 font-mono">
              AVIF Edge Media • CLS 0.000
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[10px] font-mono text-slate-600">
            <span>WAF Rate-Limit: Active</span>
            <span className="text-emerald-700 font-semibold">Human Verified</span>
          </div>
        </div>

        {/* Right: Optimistic Cart Action */}
        <div className="sm:col-span-6 flex flex-col justify-between space-y-3">
          <div>
            <div className="text-[10px] font-mono text-slate-500 uppercase">Select Size</div>
            <div className="grid grid-cols-4 gap-1.5 mt-1.5">
              {["S", "M", "L", "XL"].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`py-1.5 rounded text-[11px] font-mono font-semibold border transition-colors ${
                    selectedSize === size
                      ? "bg-blue-700 text-white border-blue-700"
                      : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-[11px] font-mono space-y-1">
            <div className="flex justify-between text-slate-600">
              <span>Optimistic Cart:</span>
              <span className="text-emerald-700 font-bold">&lt; 16ms Sync</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Credential Shield:</span>
              <span className="text-blue-700 font-bold">Zero-Trust Edge</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="w-full py-2 px-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
          >
            {isAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added to Cart (&lt;16ms)</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add Size {selectedSize} to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

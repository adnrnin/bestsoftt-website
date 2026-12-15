"use client";

import React from "react";
import { ShieldCheck, Github, ArrowUp, Mail, Phone } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white border-t border-slate-200 py-12 text-xs text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200">
          {/* Brand Info */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-700 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-slate-900 font-extrabold text-sm tracking-tight">BESTSOFTT</div>
              <p className="text-[11px] text-slate-500">
                BESTSOFTT LLC • Ocean View, DE
              </p>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-slate-600">
            <a href="#case-studies" className="hover:text-blue-700 transition-colors">
              Case Studies
            </a>
            <a href="#products" className="hover:text-blue-700 transition-colors">
              Systems &amp; Engines
            </a>
            <a href="#services" className="hover:text-blue-700 transition-colors">
              Sprints
            </a>
            <a href="#stack" className="hover:text-blue-700 transition-colors">
              Architecture
            </a>
            <a href="#performance" className="hover:text-blue-700 transition-colors">
              Performance
            </a>
            <a href="#inquiry" className="hover:text-blue-700 transition-colors">
              Inquiry
            </a>
          </div>

          {/* Back to Top */}
          <button
            type="button"
            onClick={scrollToTop}
            className="px-3 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1.5 font-semibold transition-colors"
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <div className="flex items-center gap-2 font-mono text-emerald-700 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            <span>Operational SLA: 99.99% • US East Coast / Global Coverage</span>
          </div>

          <div className="flex items-center gap-4 text-slate-600">
            <a
              href="mailto:matt@bestsoft-it.com"
              className="hover:text-blue-700 transition-colors flex items-center gap-1 font-mono"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>matt@bestsoft-it.com</span>
            </a>
            <a
              href="tel:+13235279230"
              className="hover:text-blue-700 transition-colors flex items-center gap-1 font-mono"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>+1 323 527 9230</span>
            </a>
            <a
              href="https://github.com/bestsoft-it/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-600 hover:text-slate-900 transition-colors"
              aria-label="BESTSOFTT GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>

          <div className="text-slate-500 font-mono">
            © 2026 BESTSOFTT LLC • Ocean View, Delaware. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

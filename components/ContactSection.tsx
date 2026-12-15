"use client";

import React, { useState, useEffect } from "react";
import { ContactFormData } from "@/types";
import {
  Send,
  Check,
  Copy,
  Mail,
  Phone,
  Github,
  ShieldCheck,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";

const AVAILABLE_SCOPES = [
  "Zero-Trust Security & WAF",
  "Payment & Fraud Defense",
  "Headless Commerce",
  "Multi-Vendor Marketplace",
  "Enterprise SaaS MVP",
  "Compliance & SOC 2 Audit",
];

const TIMELINE_OPTIONS = [
  "Immediate (< 2 Weeks)",
  "This Quarter (1–3 Months)",
  "Planned Roadmap",
  "Security Audit / Advisory",
];

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    email: "",
    companyOrWebsite: "",
    scope: ["Zero-Trust Security & WAF"],
    timeline: "Immediate (< 2 Weeks)",
    projectDetails: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMode, setSubmitMode] = useState<"web3forms" | "mailto">("web3forms");
  const [mailtoHref, setMailtoHref] = useState("");
  const [prefilledNotice, setPrefilledNotice] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    const handlePrefill = (e: Event) => {
      const customEvent = e as CustomEvent<{ scope?: string; details?: string }>;
      const { scope, details } = customEvent.detail || {};
      setSubmitted(false);
      setFormData((prev) => ({
        ...prev,
        scope:
          scope && AVAILABLE_SCOPES.includes(scope)
            ? Array.from(new Set([scope, ...prev.scope]))
            : prev.scope,
        projectDetails: details || prev.projectDetails,
      }));
      setPrefilledNotice(true);
      setTimeout(() => setPrefilledNotice(false), 4000);
    };

    window.addEventListener("bestsoftt:prefill-inquiry", handlePrefill);
    return () => window.removeEventListener("bestsoftt:prefill-inquiry", handlePrefill);
  }, []);

  const toggleScope = (scopeItem: string) => {
    setFormData((prev) => {
      const exists = prev.scope.includes(scopeItem);
      if (exists) {
        if (prev.scope.length === 1) return prev;
        return { ...prev, scope: prev.scope.filter((s) => s !== scopeItem) };
      }
      return { ...prev, scope: [...prev.scope, scopeItem] };
    });
  };

  const handleCopy = (type: "email" | "phone", text: string) => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!formData.fullName.trim()) errs.fullName = "Please enter your full name.";
    if (!formData.email.trim()) {
      errs.email = "Please provide your corporate email.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!formData.projectDetails.trim()) {
      errs.projectDetails = "Please briefly describe your technical objectives or security scope.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const buildMailtoUrl = (data: ContactFormData) => {
    const subject = encodeURIComponent(
      `BESTSOFTT Technical Review: ${data.scope.join(", ")}`
    );
    const body = encodeURIComponent(
      [
        `Full Name: ${data.fullName}`,
        `Corporate Email: ${data.email}`,
        `Company / Domain: ${data.companyOrWebsite || "Not specified"}`,
        `Engineering Scope: ${data.scope.join(", ")}`,
        `Target Timeline: ${data.timeline}`,
        "",
        "Technical Objectives & Architecture Scope:",
        data.projectDetails,
      ].join("\n")
    );
    return `mailto:matt@bestsoft-it.com?subject=${subject}&body=${body}`;
  };

  const triggerMailtoFallback = () => {
    const url = buildMailtoUrl(formData);
    setMailtoHref(url);
    setSubmitMode("mailto");
    window.location.href = url;
    setSubmitted(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim();
    if (!accessKey) {
      triggerMailtoFallback();
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `BESTSOFTT Technical Review: ${formData.scope.join(", ")}`,
          from_name: "BESTSOFTT Website Inquiry",
          name: formData.fullName,
          email: formData.email,
          company: formData.companyOrWebsite || "Not specified",
          scope: formData.scope.join(", "),
          timeline: formData.timeline,
          message: formData.projectDetails,
        }),
      });

      const result = await response.json();
      if (response.ok && result?.success) {
        setSubmitMode("web3forms");
        setSubmitted(true);
      } else {
        triggerMailtoFallback();
      }
    } catch {
      triggerMailtoFallback();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="inquiry" className="py-20 bg-white border-t border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Direct Channels & Commitments */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-semibold mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>SCHEDULE TECHNICAL REVIEW</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Initiate an Enterprise Engineering Engagement
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                Engage BESTSOFTT LLC directly for zero-trust cloud architecture, payment fraud
                defense, or sub-second commerce engineering.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-3 pt-1">
              {/* Corporate Email */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 rounded-lg bg-blue-50 border border-blue-200 text-blue-700 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] text-slate-500 font-mono uppercase">
                      Corporate Email
                    </div>
                    <a
                      href="mailto:matt@bestsoft-it.com"
                      className="text-xs font-mono font-bold text-slate-900 hover:text-blue-700 truncate block"
                    >
                      matt@bestsoft-it.com
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("email", "matt@bestsoft-it.com")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-colors shrink-0 ${
                    copiedEmail
                      ? "bg-emerald-600 border-emerald-600 text-white"
                      : "bg-white border-slate-200 hover:bg-slate-100 text-slate-700"
                  }`}
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? "Copied" : "Copy"}</span>
                </button>
              </div>

              {/* Direct Phone / WhatsApp */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] text-slate-500 font-mono uppercase">
                      Direct Phone / WhatsApp
                    </div>
                    <a
                      href="tel:+13235279230"
                      className="text-xs font-mono font-bold text-slate-900 hover:text-blue-700 block"
                    >
                      +1 323 527 9230
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href="https://wa.me/13235279230"
                    target="_blank"
                    rel="noreferrer"
                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 transition-colors flex items-center gap-1"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy("phone", "+1 323 527 9230")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
                      copiedPhone
                        ? "bg-emerald-600 border-emerald-600 text-white"
                        : "bg-white border-slate-200 hover:bg-slate-100 text-slate-700"
                    }`}
                  >
                    {copiedPhone ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedPhone ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </div>

              {/* GitHub Organization */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 rounded-lg bg-slate-200/70 border border-slate-300 text-slate-800 shrink-0">
                    <Github className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] text-slate-500 font-mono uppercase">
                      GitHub Organization
                    </div>
                    <a
                      href="https://github.com/bestsoft-it/"
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-mono font-bold text-slate-900 hover:text-blue-700 truncate block"
                    >
                      github.com/bestsoft-it
                    </a>
                  </div>
                </div>
                <a
                  href="https://github.com/bestsoft-it/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 flex items-center gap-1 shrink-0"
                >
                  <span>View</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* BESTSOFTT LLC Commitments */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5 text-xs text-slate-600">
              <div className="flex items-center gap-2 text-slate-900 font-bold font-mono">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>BESTSOFTT LLC Engineering Commitments</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                <span>Mutual NDA executed under Delaware LLC</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                <span>Direct Principal Architect review</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                <span>Response within 12 business hours</span>
              </div>
            </div>
          </div>

          {/* Right Column: Scoped Technical Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="enterprise-card rounded-2xl p-6 sm:p-8">
              {prefilledNotice && (
                <div className="mb-5 px-4 py-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Scope and technical brief pre-filled from your selection.</span>
                </div>
              )}

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                    <Check className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    {submitMode === "web3forms"
                      ? "Technical Review Request Logged"
                      : "Email Draft Ready for Transmission"}
                  </h3>
                  <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-slate-900">{formData.fullName}</span>.
                    {submitMode === "web3forms" ? (
                      <>
                        {" "}BESTSOFTT LLC has received your scope (
                        <span className="font-mono text-blue-700">{formData.scope.join(", ")}</span>) and
                        will respond to{" "}
                        <span className="font-mono text-slate-900">{formData.email}</span> within 12
                        business hours.
                      </>
                    ) : (
                      <>
                        {" "}Your inquiry for{" "}
                        <span className="font-mono text-blue-700">{formData.scope.join(", ")}</span> has
                        been formatted for{" "}
                        <span className="font-mono text-slate-900">matt@bestsoft-it.com</span>. If your
                        mail client did not open automatically, use the button below.
                      </>
                    )}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {submitMode === "mailto" && mailtoHref && (
                      <a
                        href={mailtoHref}
                        className="px-5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Open Email Draft</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          fullName: "",
                          email: "",
                          companyOrWebsite: "",
                          scope: ["Zero-Trust Security & WAF"],
                          timeline: "Immediate (< 2 Weeks)",
                          projectDetails: "",
                        });
                      }}
                      className="px-5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Scope Selector */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-2">
                      1. Select Engineering Scope (Multi-Select)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                      {AVAILABLE_SCOPES.map((scopeItem) => {
                        const isSelected = formData.scope.includes(scopeItem);
                        return (
                          <button
                            type="button"
                            key={scopeItem}
                            onClick={() => toggleScope(scopeItem)}
                            className={`p-2.5 rounded-lg text-left text-xs font-medium border transition-colors ${
                              isSelected
                                ? "bg-blue-50 border-blue-700 text-blue-700 font-semibold"
                                : "bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="truncate">{scopeItem}</span>
                              {isSelected && <Check className="w-3.5 h-3.5 text-blue-700 shrink-0" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Timeline Selector */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-2">
                      2. Target Engagement Timeline
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {TIMELINE_OPTIONS.map((tier) => (
                        <button
                          type="button"
                          key={tier}
                          onClick={() => setFormData({ ...formData, timeline: tier })}
                          className={`py-2 px-2.5 rounded-lg text-[11px] font-mono font-semibold border text-center transition-colors ${
                            formData.timeline === tier
                              ? "bg-blue-50 border-blue-700 text-blue-700"
                              : "bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300"
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g. Jordan Vance"
                        className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-700 transition-colors"
                      />
                      {errors.fullName && (
                        <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Corporate Email *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. jordan@enterprise.com"
                        className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-700 transition-colors"
                      />
                      {errors.email && (
                        <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Company Name or Domain
                    </label>
                    <input
                      type="text"
                      value={formData.companyOrWebsite}
                      onChange={(e) =>
                        setFormData({ ...formData, companyOrWebsite: e.target.value })
                      }
                      placeholder="e.g. acme-corp.com"
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-700 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Technical Objectives &amp; Architecture Scope *
                    </label>
                    <textarea
                      rows={3}
                      value={formData.projectDetails}
                      onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
                      placeholder="Describe your current cloud architecture, security/compliance requirements, or commerce performance goals..."
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-700 transition-colors resize-none"
                    />
                    {errors.projectDetails && (
                      <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.projectDetails}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-4 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? "Submitting Request..." : "Schedule Technical Review"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

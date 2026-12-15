import { KPIMetric } from "@/types";

export const heroTelemetryMetrics: KPIMetric[] = [
  {
    id: "soc2",
    label: "SOC 2 Type II Architecture",
    value: "Verified",
    description: "Zero-trust IAM, mTLS service mesh, and immutable SIEM audit trails",
    iconName: "ShieldCheck",
    change: "100% Audit Pass",
  },
  {
    id: "pci",
    label: "PCI-DSS Level 1 Ready",
    value: "Tokenized",
    description: "End-to-end encrypted payment elements with custom Radar rulesets",
    iconName: "Lock",
    change: "99.98% Clean Tx",
  },
  {
    id: "waf-latency",
    label: "Edge WAF Latency",
    value: "< 45ms",
    description: "Cloudflare Workers pre-scoring and DDoS/bot mitigation at the edge",
    iconName: "Zap",
    change: "99.8% Bot Block",
  },
  {
    id: "web-vitals",
    label: "Core Web Vitals",
    value: "100/100",
    description: "Sub-second global TTFB and zero cumulative layout shift",
    iconName: "Gauge",
    change: "Platform SLA 99.99%",
  },
];

export const bentoPerformanceItems = [
  {
    id: "image-opt",
    title: "Next-Gen Media Transcoding",
    tag: "Asset Optimization",
    stat: "-78% Payload Size",
    description:
      "Automated AVIF and WebP pipelines with dynamic srcset generation and edge caching to eliminate Cumulative Layout Shift.",
    details: ["Dynamic format negotiation", "Edge CDN caching", "Zero CLS (0.000)"],
    iconName: "Image",
  },
  {
    id: "edge-middleware",
    title: "Edge Middleware & WAF Routing",
    tag: "Edge Security",
    stat: "< 15ms Execution",
    description:
      "Executes nearest to users on Cloudflare & Vercel Edge. Enforces WAF rules, geo-routing, and bot filtration before origin.",
    details: ["Cloudflare & Vercel Edge", "Zero-trust token checks", "DDoS & scalper mitigation"],
    iconName: "Globe",
  },
  {
    id: "atomic-css",
    title: "Atomic CSS & Zero Runtime",
    tag: "Bundle Hygiene",
    stat: "< 14KB CSS",
    description:
      "Eliminates CSS-in-JS runtime overhead with pre-compiled Tailwind CSS and selective React Server Component hydration.",
    details: ["11.4 KB Gzipped CSS", "< 3ms Style Parse", "INP: 24ms"],
    iconName: "Code2",
  },
  {
    id: "anti-friction",
    title: "Checkout Anti-Friction & Tokenization",
    tag: "Conversion Engineering",
    stat: "+38% Checkout Rate",
    description:
      "Single-page accordion checkouts, 1-tap biometric Apple Pay/Google Pay sheets, and PCI-DSS tokenized Stripe Elements.",
    details: ["Biometric Express Wallets", "Stripe Elements Tokenization", "Optimistic Cart State"],
    iconName: "CheckCircle2",
  },
];

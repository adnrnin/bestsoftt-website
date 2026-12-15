import { TechCategory } from "@/types";

export const techCategories: TechCategory[] = [
  {
    id: "security",
    title: "Cybersecurity, Zero-Trust & Compliance",
    description:
      "Defense-in-depth perimeter controls, mutual TLS service authentication, payment hardening, and automated audit telemetry.",
    iconName: "ShieldCheck",
    items: [
      {
        name: "Cloudflare WAF & Zero-Trust",
        role: "Edge Perimeter",
        badge: "DDoS & Bot Mitigation",
        category: "security",
        description:
          "Layer-7 WAF rulesets, automated bot scoring, rate-limiting, and identity-aware proxy tunnels protecting origin infrastructure.",
        metricsOrHighlight: "< 18ms Edge Policy Eval",
      },
      {
        name: "mTLS / OAuth 2.1 / RBAC",
        role: "Identity & Access",
        badge: "Zero-Trust IAM",
        category: "security",
        description:
          "Mutual TLS service-to-service verification, short-lived scoped JWTs, and fine-grained RBAC/ABAC policy enforcement.",
        metricsOrHighlight: "Zero Lateral Movement",
      },
      {
        name: "Stripe Radar & PCI-DSS",
        role: "Payment Security",
        badge: "PCI-DSS Level 1",
        category: "security",
        description:
          "Tokenized payment elements, custom Radar fraud heuristics, and dynamic 3DS 2.0 step-up verification.",
        metricsOrHighlight: "99.98% Clean Transactions",
      },
      {
        name: "Automated SIEM & Audit Logs",
        role: "Compliance Telemetry",
        badge: "SOC 2 Type II Ready",
        category: "security",
        description:
          "Structured security event streaming, anomaly alerting, and immutable cryptographic audit trails for compliance.",
        metricsOrHighlight: "100% Audit Traceability",
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend & Edge Performance",
    description:
      "Sub-second storefronts and enterprise dashboards engineered with Next.js App Router, atomic CSS, and edge caching.",
    iconName: "Layout",
    items: [
      {
        name: "Next.js 14 / React 18",
        role: "Core Architecture",
        badge: "App Router & RSC",
        category: "frontend",
        description:
          "Zero-layout-shift UI, static edge generation, and streaming hydration for sub-second product and dashboard views.",
        metricsOrHighlight: "0.8s Global TTFB",
      },
      {
        name: "Tailwind CSS Design Systems",
        role: "Atomic Styling",
        badge: "Zero Runtime Tax",
        category: "frontend",
        description:
          "Pre-compiled atomic styling with strict design tokens and accessible enterprise component primitives.",
        metricsOrHighlight: "< 14KB Gzipped CSS",
      },
      {
        name: "Edge SSR & ISR",
        role: "Cache Orchestration",
        badge: "Vercel / Cloudflare Edge",
        category: "frontend",
        description:
          "Stale-while-revalidate caching and edge rendering serving global traffic with zero cold-start latency.",
        metricsOrHighlight: "100/100 Core Web Vitals",
      },
      {
        name: "Headless CMS & Merchandising",
        role: "Content Delivery",
        badge: "Sanity / Contentful",
        category: "frontend",
        description:
          "Decoupled content workflows empowering product and marketing teams without compromising security or speed.",
        metricsOrHighlight: "Instant Edge Previews",
      },
    ],
  },
  {
    id: "payments",
    title: "Payments & Financial Ledgers",
    description:
      "Resilient transaction rails, biometric express wallets, multi-currency settlement, and split-payout ledgers.",
    iconName: "CreditCard",
    items: [
      {
        name: "Stripe PaymentIntents & Elements",
        role: "Checkout Rails",
        badge: "PCI-DSS Level 1",
        category: "payments",
        description:
          "Custom checkout flows supporting cards, ACH, SEPA, Klarna, and biometric Apple Pay / Google Pay express sheets.",
        metricsOrHighlight: "+38% Checkout Completion",
      },
      {
        name: "Stripe Connect Split Ledgers",
        role: "Marketplace Settlement",
        badge: "Automated KYB",
        category: "payments",
        description:
          "Automated vendor KYB/KYC onboarding, commission splitting, and tamper-evident payout reconciliation.",
        metricsOrHighlight: "99.99% Ledger Accuracy",
      },
      {
        name: "Stripe Billing v3 & Smart Dunning",
        role: "Recurring Revenue",
        badge: "Idempotent Webhooks",
        category: "payments",
        description:
          "Automated dunning retry workers, card-updater webhooks, and self-serve subscriber portals.",
        metricsOrHighlight: "+62% Rebill Recovery",
      },
      {
        name: "Multi-Currency FX Settlement",
        role: "Global Commerce",
        badge: "42+ Currencies",
        category: "payments",
        description:
          "Real-time currency localization, automated tax compliance, and regional payment method routing.",
        metricsOrHighlight: "Zero FX Discrepancy",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend & Distributed Systems",
    description:
      "High-concurrency microservices, atomic inventory locks, and resilient event-driven architectures.",
    iconName: "Server",
    items: [
      {
        name: "Node.js & TypeScript Services",
        role: "Microservices",
        badge: "Type-Safe APIs",
        category: "backend",
        description:
          "High-throughput services handling checkout orchestration, webhook dispatch, and order fulfillment.",
        metricsOrHighlight: "< 50ms Execution Time",
      },
      {
        name: "Redis & Edge KV Mutex",
        role: "Concurrency Tier",
        badge: "Atomic Locks",
        category: "backend",
        description:
          "Distributed Lua-script mutex locks preventing inventory race conditions during high-velocity drops.",
        metricsOrHighlight: "0 Inventory Collisions",
      },
      {
        name: "PostgreSQL & Prisma",
        role: "Relational Core",
        badge: "ACID & Multi-Tenant",
        category: "backend",
        description:
          "Strict tenant isolation, row-level security policies, and indexed query paths for enterprise workloads.",
        metricsOrHighlight: "< 18ms Query Latency",
      },
      {
        name: "MedusaJS v2 & GraphQL",
        role: "Modular Commerce",
        badge: "Headless Engine",
        category: "backend",
        description:
          "Extensible commerce cores for custom B2B pricing tiers, multi-vendor catalogs, and federation.",
        metricsOrHighlight: "120K+ Monthly Orders",
      },
    ],
  },
  {
    id: "analytics",
    title: "Privacy-First Analytics",
    description:
      "GDPR/CCPA-compliant server-side event pipelines, PII hashing, and real-user performance telemetry.",
    iconName: "BarChart3",
    items: [
      {
        name: "Server-Side GTM & CAPI",
        role: "First-Party Tracking",
        badge: "SHA-256 PII Hashing",
        category: "analytics",
        description:
          "Dockerized sGTM containers with consent-gated Meta CAPI and GA4 event deduplication.",
        metricsOrHighlight: "9.6/10 Event Match Quality",
      },
      {
        name: "GDPR & CCPA Consent Gates",
        role: "Data Governance",
        badge: "Privacy-By-Design",
        category: "analytics",
        description:
          "Edge-enforced consent state propagation ensuring zero unauthorized third-party data leakage.",
        metricsOrHighlight: "100% Consent Compliance",
      },
      {
        name: "Real User Monitoring (RUM)",
        role: "Performance Telemetry",
        badge: "Core Web Vitals",
        category: "analytics",
        description:
          "Continuous tracking of LCP, INP, and CLS across global edge PoPs with automated regression alerts.",
        metricsOrHighlight: "INP < 24ms Verified",
      },
      {
        name: "Edge A/B Experimentation",
        role: "Conversion Engineering",
        badge: "Zero-Flicker Split",
        category: "analytics",
        description:
          "Edge-middleware traffic splitting with deterministic cohort assignment and statistical telemetry.",
        metricsOrHighlight: "0ms Redirect Delay",
      },
    ],
  },
];

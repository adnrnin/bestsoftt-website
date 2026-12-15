import { CaseStudy } from "@/types";

export const caseStudies: CaseStudy[] = [
  {
    id: "aegis-zero-trust-gateway",
    title: "Aegis Zero-Trust Cloud & API Perimeter",
    client: "Enterprise Cloud Security & IAM • Aegis Financial Cloud",
    category: "Cybersecurity & Zero-Trust",
    filterCategory: "Cybersecurity & Zero-Trust",
    tagline:
      "Mutual TLS service mesh, edge RBAC/ABAC policy enforcement, and real-time SIEM anomaly alerting.",
    summary:
      "We architected a zero-trust API perimeter and identity-aware proxy across multi-region cloud workloads, eliminating lateral movement and cutting unauthorized API probes by 94%.",
    heroMetric: {
      value: "-94%",
      label: "Unauthorized API Probes",
    },
    metrics: [
      { label: "Unauthorized Probes", value: "-94%", subtext: "Edge WAF + mTLS blocked" },
      { label: "Policy Eval Latency", value: "< 18ms", subtext: "Distributed Edge KV" },
      { label: "SOC 2 Audit Pass", value: "100%", subtext: "Zero critical findings" },
    ],
    techStack: [
      "Cloudflare Zero-Trust",
      "mTLS",
      "OAuth 2.1 / RBAC",
      "TypeScript",
      "OpenTelemetry SIEM",
      "HashiCorp Vault",
    ],
    challenge:
      "Legacy perimeter-only VPNs left internal microservices exposed to lateral credential replay and unauthenticated east-west traffic, creating compliance gaps ahead of SOC 2 Type II certification.",
    solution:
      "Implemented mutual TLS (mTLS) service-to-service authentication, a sub-20ms edge RBAC/ABAC policy engine, automated short-lived secret rotation, and structured SIEM audit streaming.",
    architectureHighlights: [
      "Mutual TLS (mTLS) certificate pinning between all edge gateways and internal services",
      "Fine-grained RBAC/ABAC policy engine evaluating JWT scopes at the network edge in <18ms",
      "Automated 24-hour secret rotation with zero-downtime key rollover",
      "Real-time SIEM anomaly alerting with immutable cryptographic audit logs",
    ],
    keyAchievements: [
      "Achieved 100% SOC 2 Type II audit pass with zero critical or high-severity findings",
      "Reduced unauthorized API probes and credential-stuffing attempts by 94%",
      "Maintained sub-18ms policy evaluation overhead at 99th percentile traffic",
    ],
    mockupType: "aegis",
    githubUrl: "https://github.com/bestsoft-it/aegis-zero-trust-gateway",
    featured: true,
  },
  {
    id: "quantum-edge-fraud-shield",
    title: "Quantum Pay & Edge Fraud Shield",
    client: "Payment Security & Edge Defense • Quantum Commerce",
    category: "FinTech & Fraud Defense",
    filterCategory: "FinTech & Fraud Defense",
    tagline:
      "Sub-100ms Cloudflare Workers risk pre-scoring with custom Stripe Radar rulesets and dynamic 3DS 2.0.",
    summary:
      "We engineered a high-throughput global checkout routing and fraud defense pipeline evaluating 20+ ASN/device signals at the edge before transactions reach payment rails.",
    heroMetric: {
      value: "99.98%",
      label: "Clean Transaction Rate",
    },
    metrics: [
      { label: "Clean Transactions", value: "99.98%", subtext: "Chargeback ratio < 0.02%" },
      { label: "False Declines", value: "-65%", subtext: "Custom Radar tuning" },
      { label: "Cloudflare Edge", value: "< 68ms", subtext: "20+ ASN/device signals" },
    ],
    techStack: [
      "Cloudflare Workers",
      "Stripe Radar API",
      "Redis Edge KV",
      "3DS 2.0",
      "Next.js App Router",
      "TypeScript",
    ],
    challenge:
      "Aggressive generic fraud filters were falsely declining legitimate high-ticket international orders while card-testing botnets probed checkout endpoints.",
    solution:
      "Deployed a sub-100ms Cloudflare Workers pre-scoring layer paired with custom Stripe Radar rulesets and dynamic 3DS 2.0 step-up authentication.",
    architectureHighlights: [
      "Sub-68ms Cloudflare Workers risk pre-scoring evaluating 20+ ASN, velocity, and device signals",
      "Custom Stripe Radar rulesets tuned to eliminate false declines on cross-border orders",
      "Dynamic 3DS 2.0 step-up authentication triggered solely for elevated risk scores",
      "PCI-DSS Level 1 tokenized payment elements with idempotent webhook reconciliation",
    ],
    keyAchievements: [
      "Maintained 99.98% clean transaction rate across 42 supported currencies",
      "Cut false declines by 65% without increasing chargeback exposure",
      "Blocked automated card-testing velocity spikes at the edge before origin execution",
    ],
    mockupType: "quantum",
    githubUrl: "https://github.com/bestsoft-it/quantum-edge-fraud-shield",
    featured: true,
  },
  {
    id: "apex-marketplace-ledger",
    title: "Apex Multi-Vendor Marketplace & Escrow Ledger",
    client: "Marketplace Security & Settlement • Apex Enterprise",
    category: "Secure Commerce",
    filterCategory: "Secure Commerce",
    tagline:
      "Automated vendor KYB/KYC onboarding, tamper-evident Stripe Connect split-payouts, and Redis mutex locks.",
    summary:
      "We architected a unified B2B/B2C marketplace handling 120K+ monthly orders with automated vendor KYB verification, split-settlement ledgers, and zero inventory race conditions.",
    heroMetric: {
      value: "120K+",
      label: "Monthly Orders",
    },
    metrics: [
      { label: "Monthly Orders", value: "120K+", subtext: "99.99% ledger accuracy" },
      { label: "Automated KYB", value: "< 5 min", subtext: "Identity & payout checks" },
      { label: "Inventory Collisions", value: "0", subtext: "Distributed Redis mutex" },
    ],
    techStack: [
      "MedusaJS v2",
      "Stripe Connect",
      "PostgreSQL",
      "Redis Mutex",
      "Next.js",
      "Docker & Kubernetes",
    ],
    challenge:
      "Manual vendor onboarding and settlement reconciliation introduced compliance risk and payout delays, while flash-sale concurrency caused multi-vendor SKU overselling.",
    solution:
      "Built an automated KYB/KYC onboarding pipeline, a tamper-evident Stripe Connect split-payout ledger, and distributed Redis atomic mutex inventory locks.",
    architectureHighlights: [
      "Automated vendor KYB/KYC compliance onboarding with real-time sanction screening",
      "Tamper-evident Stripe Connect split-payout ledger with ACID PostgreSQL commits",
      "Distributed Redis Lua-script atomic mutex locks eliminating inventory collisions",
      "Role-isolated vendor portals with scoped API credentials and audit trails",
    ],
    keyAchievements: [
      "Scaled to 120,000+ monthly orders with zero inventory collisions",
      "Reduced vendor KYB onboarding from 3 business days to under 5 minutes",
      "Achieved 99.99% automated split-settlement reconciliation accuracy",
    ],
    mockupType: "apex",
    githubUrl: "https://github.com/bestsoft-it/apex-marketplace-ledger",
    featured: true,
  },
  {
    id: "aura-headless-commerce",
    title: "Aura Sub-Second Headless Storefront & Bot Shield",
    client: "Headless E-Commerce & Bot Mitigation • Aura Retail",
    category: "Secure Commerce",
    filterCategory: "Secure Commerce",
    tagline:
      "Next.js 14 App Router storefront hardened with edge WAF rate-limiting and optimistic <16ms cart state.",
    summary:
      "We decoupled a legacy monolithic storefront into an edge-cached Next.js 14 architecture protected by WAF rate-limiting and credential-stuffing defense.",
    heroMetric: {
      value: "+42%",
      label: "Mobile Conversion",
    },
    metrics: [
      { label: "Mobile Conversion", value: "+42%", subtext: "Post-launch 90 days" },
      { label: "Global TTFB", value: "0.8s", subtext: "Edge ISR cached" },
      { label: "Scalper Bot Block", value: "99.8%", subtext: "Edge WAF rate-limiting" },
    ],
    techStack: [
      "Next.js 14",
      "Cloudflare WAF",
      "Shopify Storefront API",
      "Tailwind CSS",
      "Stripe Checkout",
      "GraphQL",
    ],
    challenge:
      "Slow monolithic templates degraded mobile conversion while automated scalper bots and credential-stuffing scripts overwhelmed product drops.",
    solution:
      "Engineered a Next.js 14 App Router storefront with edge-cached PDPs, optimistic <16ms cart mutations, and Cloudflare WAF bot mitigation.",
    architectureHighlights: [
      "Edge WAF rate-limiting and credential-stuffing defense blocking 99.8% of scalper bots",
      "Optimistic <16ms cart state with background sync and zero layout shift",
      "Edge-cached ISR product pages delivering 0.8s global Time To First Byte",
      "Automated AVIF/WebP media pipeline achieving 100/100 Core Web Vitals",
    ],
    keyAchievements: [
      "Lifted mobile conversion rate by 42% within 90 days of launch",
      "Blocked 99.8% of automated scalper and inventory-hoarding bot requests",
      "Sustained 45,000+ concurrent shoppers during peak drops with zero downtime",
    ],
    mockupType: "aura",
    githubUrl: "https://github.com/bestsoft-it/aura-headless-commerce",
    featured: true,
  },
];

export interface ProductFileEntry {
  path: string;
  description: string;
}

export interface BestsoftProduct {
  id:
    | "aegisZeroTrust"
    | "quantumFraudEngine"
    | "privacyGtmSuite"
    | "dtcSubscriptionEngine"
    | "enterpriseSaasStarter"
    | "marketplaceLedgerCore";
  title: string;
  telemetryCommand: string;
  summary: string;
  deliverables: [string, string, string];
  stack: string[];
  packageName: string;
  licenseSummary: string;
  inquiryScope: string;
  files: ProductFileEntry[];
}

export interface BestsoftService {
  id:
    | "zeroTrustAuditSprint"
    | "edgeFraudService"
    | "headlessStorefrontService"
    | "enterpriseSaasService";
  title: string;
  timeline: string;
  summary: string;
  deliverables: [string, string, string, string];
  inquiryScope: string;
}

export const BESTSOFT_PRODUCTS_LIST: BestsoftProduct[] = [
  {
    id: "aegisZeroTrust",
    title: "Aegis Zero-Trust API Gateway & RBAC Middleware",
    telemetryCommand: "mtls-verify → RBAC Scoped (< 18ms Edge)",
    summary:
      "Identity-aware edge gateway enforcing mutual TLS, OAuth 2.1 / JWT scope validation, and automated SIEM audit logging before requests reach origin.",
    deliverables: [
      "Cloudflare Workers mTLS & JWT/RBAC policy engine",
      "Automated secret rotation & key-rollover scripts",
      "OpenTelemetry SIEM audit log stream & alerting",
    ],
    stack: ["Cloudflare Workers", "mTLS", "JWT/OAuth 2.1", "TypeScript"],
    packageName: "aegis-zero-trust-gateway-v2.1",
    licenseSummary:
      "Enterprise commercial license issued by BESTSOFTT LLC. Includes full TypeScript source, Wrangler configs, RBAC policy matrix, and deployment runbooks.",
    inquiryScope: "Zero-Trust Security & WAF",
    files: [
      { path: "src/middleware/mtlsVerify.ts", description: "Client certificate & SAN pinning verification" },
      { path: "src/policy/rbacEngine.ts", description: "Sub-20ms RBAC/ABAC scope evaluator" },
      { path: "src/telemetry/siemLogger.ts", description: "Structured JSON audit log & anomaly shipper" },
      { path: "wrangler.toml", description: "Cloudflare Workers & Edge KV bindings" },
      { path: "README.md", description: "Zero-trust deployment & key rotation guide" },
    ],
  },
  {
    id: "quantumFraudEngine",
    title: "Quantum Edge Fraud Shield & Stripe Radar Engine",
    telemetryCommand: "risk-eval → 12/100 Safe (< 68ms Edge)",
    summary:
      "Sub-70ms Cloudflare Edge pre-scoring middleware that intercepts card-testing bots and velocity spikes before they hit Stripe, paired with custom Radar rulesets.",
    deliverables: [
      "Cloudflare Worker + Redis Edge KV pre-scoring middleware",
      "30+ custom Stripe Radar rules for dynamic 3DS 2.0",
      "Idempotent Stripe webhook & dispute alert handlers",
    ],
    stack: ["Cloudflare Workers", "Redis KV", "Stripe Radar", "TypeScript"],
    packageName: "quantum-edge-fraud-shield-v2.0",
    licenseSummary:
      "Enterprise commercial license issued by BESTSOFTT LLC. Includes Edge Worker source, Radar rulesets, idempotent webhook handlers, and Vitest suite.",
    inquiryScope: "Payment & Fraud Defense",
    files: [
      { path: "src/worker.ts", description: "IP/ASN, geo-mismatch & velocity risk scorer" },
      { path: "src/webhooks/stripeRadar.ts", description: "HMAC-verified early fraud warning handler" },
      { path: "radar-rules/production.txt", description: "30+ custom Stripe Radar & 3DS 2.0 rules" },
      { path: "tests/scoring.test.ts", description: "Automated velocity & ASN test suite" },
      { path: "README.md", description: "Edge deployment & Radar import instructions" },
    ],
  },
  {
    id: "privacyGtmSuite",
    title: "Privacy-First Server-Side GTM & PII Hashing Suite",
    telemetryCommand: "sgtm-edge → SHA-256 PII (GDPR/CCPA Safe)",
    summary:
      "First-party server-side tagging container with strict GDPR/CCPA consent gates, deterministic event deduplication, and SHA-256 PII hashing.",
    deliverables: [
      "Dockerized sGTM server container & Cloudflare proxy",
      "GDPR/CCPA consent gate & SHA-256 PII normalizer",
      "Typed Next.js DataLayer SDK with Meta CAPI & GA4",
    ],
    stack: ["Docker", "sGTM", "GDPR/CCPA Consent", "Meta CAPI"],
    packageName: "bestsoftt-privacy-sgtm-v1.4",
    licenseSummary:
      "Enterprise commercial license issued by BESTSOFTT LLC. Includes Docker manifests, Cloudflare proxy worker, sGTM container JSON, and TypeScript SDK.",
    inquiryScope: "Compliance & SOC 2 Audit",
    files: [
      { path: "docker-compose.yml", description: "sGTM tagging server, preview server & Redis" },
      { path: "cloudflare-proxy/worker.ts", description: "First-party edge proxy & HttpOnly cookies" },
      { path: "sdk/piiHasher.ts", description: "SHA-256 PII normalizer & consent validator" },
      { path: "sdk/datalayer.ts", description: "Typed Next.js DataLayer push SDK" },
      { path: "README.md", description: "Docker, Cloudflare & consent setup guide" },
    ],
  },
  {
    id: "dtcSubscriptionEngine",
    title: "DTC Subscription & PCI-Safe Smart Dunning Engine",
    telemetryCommand: "dunning-worker → +62% Rebill Recovery",
    summary:
      "Complete recurring revenue engine built on Stripe Billing v3. Combines a frictionless self-serve subscriber portal with an automated Redis dunning retry worker.",
    deliverables: [
      "Next.js self-serve subscriber portal (skip, swap, cadence)",
      "Node.js + Redis smart dunning retry & card-updater worker",
      "PCI-safe Stripe Billing v3 lifecycle webhooks",
    ],
    stack: ["Next.js", "Node.js", "Stripe Billing v3", "Redis"],
    packageName: "bestsoftt-dtc-dunning-v1.8",
    licenseSummary:
      "Enterprise commercial license issued by BESTSOFTT LLC. Includes React subscriber portal, Redis dunning worker, and idempotent webhook handlers.",
    inquiryScope: "Headless Commerce",
    files: [
      { path: "src/components/SubscriberPortal.tsx", description: "Self-serve skip, swap & cadence portal" },
      { path: "src/workers/dunningRetry.ts", description: "Redis exponential backoff retry worker" },
      { path: "src/api/webhooks/billing.ts", description: "Idempotent Stripe Billing v3 webhook" },
      { path: "README.md", description: "Portal & dunning worker deployment guide" },
    ],
  },
  {
    id: "enterpriseSaasStarter",
    title: "Enterprise Multi-Tenant SaaS, SSO & Audit Trail Starter",
    telemetryCommand: "tenant-iso → SAML SSO + RBAC + Audit Log",
    summary:
      "Production-ready multi-tenant SaaS foundation with strict PostgreSQL organization isolation, SAML/SSO, role-based access control, and immutable audit trails.",
    deliverables: [
      "Next.js 14 + PostgreSQL (Prisma) multi-tenant monorepo",
      "SAML SSO, RBAC permissions & tenant isolation",
      "Immutable audit trail & Stripe subscription sync",
    ],
    stack: ["Next.js 14", "PostgreSQL", "SAML/RBAC", "TypeScript"],
    packageName: "bestsoftt-enterprise-saas-v2.0",
    licenseSummary:
      "Enterprise commercial license issued by BESTSOFTT LLC. Includes Prisma multi-tenant schema, RBAC guard library, SSO handlers, and audit log viewer.",
    inquiryScope: "Enterprise SaaS MVP",
    files: [
      { path: "prisma/schema.prisma", description: "Multi-tenant Org, User, RBAC & AuditLog models" },
      { path: "src/lib/rbac.ts", description: "Typed permission matrix & tenant isolation" },
      { path: "src/lib/auditTrail.ts", description: "Cryptographic append-only audit logger" },
      { path: "src/app/api/stripe/route.ts", description: "App Router Stripe subscription sync" },
      { path: "README.md", description: "Migration, SSO & local dev quickstart" },
    ],
  },
  {
    id: "marketplaceLedgerCore",
    title: "Multi-Vendor Marketplace Core & KYB Split Ledger",
    telemetryCommand: "redis-mutex → 0 Collisions • KYB Verified",
    summary:
      "High-concurrency multi-vendor marketplace engine combining MedusaJS v2 with Stripe Connect split payouts, automated KYB, and Redis Lua-script inventory locks.",
    deliverables: [
      "MedusaJS v2 + Next.js storefront & vendor portal",
      "Automated KYB onboarding & Stripe Connect split ledger",
      "Distributed Redis atomic inventory lock + Docker manifests",
    ],
    stack: ["MedusaJS v2", "Stripe Connect", "Redis Mutex", "Docker"],
    packageName: "bestsoftt-marketplace-core-v2.2",
    licenseSummary:
      "Enterprise commercial license issued by BESTSOFTT LLC. Includes split-payout ledger, Redis Lua mutex, Docker Compose, and Kubernetes HPA manifests.",
    inquiryScope: "Multi-Vendor Marketplace",
    files: [
      { path: "docker-compose.yml", description: "MedusaJS v2, PostgreSQL & Redis Cluster" },
      { path: "src/services/splitLedger.ts", description: "Stripe Connect automated split-payout ledger" },
      { path: "src/services/redisMutex.ts", description: "Distributed Redis Lua-script inventory lock" },
      { path: "k8s/deployment.yaml", description: "Kubernetes Deployment & HPA autoscaling" },
      { path: "README.md", description: "Marketplace architecture & K8s guide" },
    ],
  },
];

export const BESTSOFT_SERVICES_LIST: BestsoftService[] = [
  {
    id: "zeroTrustAuditSprint",
    title: "Zero-Trust Security Audit, Edge WAF & SOC 2 Readiness Sprint",
    timeline: "2–3 WEEKS",
    summary:
      "Comprehensive perimeter hardening, mutual TLS service authentication, Cloudflare WAF deployment, and SIEM audit logging aligned to SOC 2 Type II controls.",
    deliverables: [
      "Cloudflare WAF, DDoS & bot mitigation ruleset deployment",
      "mTLS & OAuth 2.1 / RBAC edge policy enforcement",
      "OWASP Top 10 vulnerability remediation & secret rotation",
      "SOC 2 Type II control mapping & SIEM audit log pipeline",
    ],
    inquiryScope: "Zero-Trust Security & WAF",
  },
  {
    id: "edgeFraudService",
    title: "Global Checkout Architecture & Edge Fraud Defense",
    timeline: "2–3 WEEKS",
    summary:
      "End-to-end payment hardening and edge bot mitigation engineered to cut chargebacks, eliminate card-testing attacks, and recover false declines.",
    deliverables: [
      "Cloudflare Worker + Redis Edge KV pre-scoring middleware",
      "30+ custom Stripe Radar rules with dynamic 3DS 2.0",
      "PCI-DSS Level 1 Stripe Elements & Apple/Google Pay",
      "Idempotent webhook handlers & real-time dispute alerting",
    ],
    inquiryScope: "Payment & Fraud Defense",
  },
  {
    id: "headlessStorefrontService",
    title: "Sub-Second Headless Storefront & Bot Mitigation Build",
    timeline: "3–4 WEEKS",
    summary:
      "Complete headless migration decoupling your catalog into an edge-cached Next.js 14 storefront protected by WAF rate-limiting for sub-800ms TTFB.",
    deliverables: [
      "Next.js 14 App Router + Storefront GraphQL API",
      "Edge WAF scalper-bot & credential-stuffing defense",
      "Optimistic <16ms cart drawer & 1-tap express checkout",
      "100/100 Core Web Vitals & AVIF/WebP media pipeline",
    ],
    inquiryScope: "Headless Commerce",
  },
  {
    id: "enterpriseSaasService",
    title: "Full-Cycle Enterprise SaaS MVP & Compliance Architecture",
    timeline: "4–6 WEEKS",
    summary:
      "Zero-to-one SaaS architecture and product engineering from multi-tenant database schema to production deployment with SSO, RBAC, and audit trails.",
    deliverables: [
      "Multi-tenant PostgreSQL + Prisma schema & RBAC/SSO",
      "Next.js 14 App Router UI & real-time telemetry dashboard",
      "Stripe Billing subscriptions, webhooks & customer portal",
      "CI/CD pipeline, staging environment & production launch",
    ],
    inquiryScope: "Enterprise SaaS MVP",
  },
];

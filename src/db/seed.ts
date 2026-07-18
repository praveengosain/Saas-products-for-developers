import { db } from "./index";
import { categories, products, productLicenses, reviews, coupons } from "./schema";
import { eq } from "drizzle-orm";

export async function seed() {
  console.log("🌱 Seeding PG Tech Tech SaaS Storefront Database...");

  // Check if categories already seeded
  const existingCats = await db.select().from(categories);
  if (existingCats.length > 0) {
    console.log("Database already seeded. Skipping seed.");
    return;
  }

  // Insert Categories
  const insertedCategories = await db.insert(categories).values([
    {
      name: "AI & LLM Infrastructure",
      slug: "ai-llm-infrastructure",
      description: "High-performance vector indices, prompt shields, and LLM orchestration gateways built for production scale.",
      icon: "Cpu",
    },
    {
      name: "DevTools & API Gateways",
      slug: "devtools-api-gateways",
      description: "Blazing fast edge proxies, GraphQL federation engines, and distributed log aggregators.",
      icon: "Terminal",
    },
    {
      name: "Cloud & DevSecOps",
      slug: "cloud-devsecops",
      description: "Zero-trust secrets automation, SOC-2 compliance scanners, and multi-region Kubernetes orchestrators.",
      icon: "ShieldCheck",
    },
    {
      name: "Micro-SaaS & Boilerplates",
      slug: "microsaas-boilerplates",
      description: "Production-ready fullstack Next.js, Auth, Billing, and Microservice starters to launch in hours.",
      icon: "Rocket",
    },
    {
      name: "Data & Telemetry",
      slug: "data-telemetry",
      description: "Low-overhead eBPF agents, distributed task queues, and real-time streaming analytics engines.",
      icon: "Activity",
    },
  ]).returning();

  const catMap: Record<string, number> = {};
  insertedCategories.forEach((c) => {
    catMap[c.slug] = c.id;
  });

  // Seed Products
  const seedProducts = [
    {
      name: "VectorScale AI Engine",
      slug: "vectorscale-ai-engine",
      shortDescription: "Sub-millisecond hybrid vector database with local embedding cache and autonomous agent memory integration.",
      fullDescription: `VectorScale AI Engine is engineered for modern AI platforms that require ultra-fast similarity search, dense-sparse hybrid reranking, and persistent memory context for agentic pipelines. Built in Rust with C++ bindings and native SDKs for TypeScript, Python, and Go.

Key Capabilities:
• Dynamic HNSW index with sub-5ms latency across 10M+ vector dimensions
• Native BM25 + Dense embedding reranker built into index queries
• Built-in disk persistence with automatic background compaction
• Zero-overhead multi-tenant namespace separation
• Instant semantic cache layer reducing LLM API calls by up to 45%`,
      categoryId: catMap["ai-llm-infrastructure"],
      rating: "4.95",
      reviewCount: 48,
      featured: true,
      badge: "Top Rated",
      imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
      additionalImages: [
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80"
      ],
      tags: ["TypeScript", "Python", "Rust", "Vector DB", "AI Agent", "RAG"],
      features: [
        "Sub-millisecond P99 vector search query response",
        "Hybrid Lexical & Semantic Hybrid Reranking",
        "Automated index auto-tuning & sharding",
        "Direct OpenAI, Cohere, and HuggingFace SDK embedding sync",
        "Enterprise RBAC & Zero-Trust Encryption at rest"
      ],
      techStack: [
        { name: "Rust Core", category: "Backend" },
        { name: "TypeScript / Node", category: "SDK" },
        { name: "Python 3.11+", category: "SDK" },
        { name: "gRPC & HTTP/3", category: "Transport" }
      ],
      codeSnippets: [
        {
          lang: "typescript",
          title: "TypeScript / Node.js SDK",
          code: `import { VectorScale } from '@vectorscale/sdk';

const client = new VectorScale({
  apiKey: process.env.VECTORSCALE_KEY,
  environment: 'production-us-east'
});

// Perform hybrid search with automated reranking
const results = await client.index('agent-memory').query({
  vector: [0.024, -0.192, 0.881, ...],
  text: 'Quarterly compliance policy for cloud infra',
  hybridAlpha: 0.75,
  topK: 5,
  filter: { tenantId: 'org_88192' }
});

console.log('Top match score:', results.matches[0].score);`
        },
        {
          lang: "python",
          title: "Python Async Engine",
          code: `from vectorscale import AsyncVectorClient

async with AsyncVectorClient(api_key="vs_live_9921a") as vs:
    res = await vs.search(
        index="documents",
        query_text="Kubernetes deployment config",
        limit=10
    )
    for match in res.matches:
        print(f"[{match.id}] score: {match.score} | payload: {match.payload['title']}")`
        }
      ],
      architectureDiagram: "VectorScale Core -> Edge Memory Cache -> High Density HNSW Graph Index -> Distributed S3 Backup Storage",
      price: 4900, // $49.00
      isAvailable: true,
    },
    {
      name: "LLM Gateway Proxy",
      slug: "llm-gateway-proxy",
      shortDescription: "Multi-Model AI Proxy with dynamic failover, rate-limiting, token cost governance, and prompt guardrails.",
      fullDescription: `Eliminate downtime and control API costs across OpenAI, Anthropic, Google Gemini, and open-source local Ollama models. LLM Gateway Proxy intercepts your requests, applies zero-trust security checks, automatically fails over to secondary providers on high latency, and caches semantic completions.

Features:
• Unified OpenAI-compatible SDK endpoint format
• Automated model fallback fallback routing (e.g., Claude 3.5 Sonnet -> GPT-4o -> Local DeepSeek)
• Built-in Prompt Injection Shield & PII redactions before network dispatch
• Real-time team budget alerts and monthly token spending caps`,
      categoryId: catMap["ai-llm-infrastructure"],
      rating: "4.91",
      reviewCount: 32,
      featured: true,
      badge: "Trending",
      imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=80",
      additionalImages: [
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80"
      ],
      tags: ["TypeScript", "Go", "AI Proxy", "Anthropic", "OpenAI", "Security"],
      features: [
        "100% OpenAI Specification Compatible Drop-in Proxy",
        "Smart Latency & Cost Dynamic Model Fallback Engine",
        "Automatic Masking of Social Security & Credit Card PII",
        "Exact & Semantic Response Caching with TTL controls",
        "Detailed API Usage Dashboards & Cost Attribution"
      ],
      techStack: [
        { name: "Go Engine", category: "Runtime" },
        { name: "Redis / Dragonfly", category: "Cache" },
        { name: "PostgreSQL", category: "Audit Log" }
      ],
      codeSnippets: [
        {
          lang: "typescript",
          title: "OpenAI Client Redirect",
          code: `import OpenAI from 'openai';

// Simply change baseURL to your LLM Gateway Proxy endpoint
const openai = new OpenAI({
  baseURL: 'https://llm-gateway.pgtech.io/v1',
  apiKey: process.env.PG_GATEWAY_TOKEN,
});

const completion = await openai.chat.completions.create({
  model: 'auto-smart-route', // Dynamically routes to fastest/cheapest model!
  messages: [{ role: 'user', content: 'Explain eBPF tracing in Linux' }],
});`
        }
      ],
      price: 2900,
      isAvailable: true,
    },
    {
      name: "HyperGraph Edge API Gateway",
      slug: "hypergraph-edge-api-gateway",
      shortDescription: "Ultra-fast distributed API Proxy & GraphQL Federation Gateway processing 100k+ RPS with sub- millisecond overhead.",
      fullDescription: `HyperGraph is a cloud-native API gateway and GraphQL federation routing layer built for high throughput dev teams. Deployable on Cloudflare Workers, AWS Lambda@Edge, or self-hosted Docker/Kubernetes cluster.

Key Highlights:
• Rate limiting, Token Bucket algorithm, and WAF filter rules at edge nodes
• Automated Schema Stitching & Subgraph GraphQL Query Delegation
• WebSocket and Server-Sent Events (SSE) stateful tunnel management
• Live Metrics exporter for Prometheus, Datadog, and OpenTelemetry`,
      categoryId: catMap["devtools-api-gateways"],
      rating: "4.88",
      reviewCount: 29,
      featured: false,
      badge: "Staff Pick",
      imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80",
      additionalImages: [],
      tags: ["Go", "GraphQL", "API Gateway", "WebSockets", "OpenTelemetry"],
      features: [
        "Sub-millisecond HTTP/3 & gRPC edge proxying",
        "GraphQL Federation 2.0 native router with caching",
        "JWT and OAuth2 introspection with zero backend latency",
        "Prometheus & Grafana dashboard auto-provisioning"
      ],
      techStack: [
        { name: "Go / Envoy", category: "Core" },
        { name: "eBPF", category: "Packet Filtering" }
      ],
      codeSnippets: [
        {
          lang: "json",
          title: "hypergraph.config.json",
          code: `{
  "gateway": {
    "listen": ":8080",
    "cors": { "allowedOrigins": ["https://app.example.com"] },
    "rateLimit": { "requestsPerMinute": 1000, "burst": 50 }
  },
  "supergraph": {
    "subgraphs": [
      { "name": "users", "url": "https://users-svc.internal/graphql" },
      { "name": "billing", "url": "https://billing-svc.internal/graphql" }
    ]
  }
}`
        }
      ],
      price: 3900,
      isAvailable: true,
    },
    {
      name: "VaultShield SOC-2 & Secrets Manager",
      slug: "vaultshield-soc2-secrets-manager",
      shortDescription: "Zero-Trust secrets sync, dynamic short-lived credentials, and continuous automated SOC-2 compliance checker.",
      fullDescription: `VaultShield combines enterprise secrets management with automated cloud security compliance testing. Prevent secret leaks in CI/CD, automatically rotate database passwords every 24 hours, and generate compliance audit evidence for SOC-2 Type II automatically.

Why Security Teams Choose VaultShield:
• Native GitHub Action & GitLab Runner environment secret synchronization
• Instant leak alerts with git hook blocking before commits occur
• Dynamic transient AWS / GCP / Azure token creation for CI jobs
• 150+ automated compliance policies for AWS, Vercel, and Kubernetes`,
      categoryId: catMap["cloud-devsecops"],
      rating: "4.98",
      reviewCount: 56,
      featured: true,
      badge: "Essential",
      imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=80",
      additionalImages: [],
      tags: ["Security", "SOC-2", "Secrets", "AWS", "Docker", "DevOps"],
      features: [
        "Automated Secret Rotation with Zero Downtime Plugins",
        "Local CLI secret injection without committing `.env` files",
        "Continuous SOC-2, ISO 27001, and HIPAA compliance dashboard",
        "Encrypted audit logs exported to S3 or Splunk in real-time"
      ],
      techStack: [
        { name: "Rust", category: "CLI Engine" },
        { name: "HashiCorp Vault Protocol", category: "Compatibility" }
      ],
      codeSnippets: [
        {
          lang: "bash",
          title: "VaultShield CLI",
          code: `# Run local command injecting short-lived environment secrets securely
vaultshield run --env production -- npm start

# Scan git history for accidental token leaks
vaultshield scan --deep ./repo`
        }
      ],
      price: 5900,
      isAvailable: true,
    },
    {
      name: "ShipFast Enterprise SaaS Starter",
      slug: "shipfast-enterprise-saas-starter",
      shortDescription: "The ultimate Next.js 15, React 19, Drizzle ORM, Stripe, & Auth Boilerplate engineered for production launch.",
      fullDescription: `Stop wasting weeks setting up authentication, database migrations, subscription billing, transaction emails, and dark mode UI. ShipFast SaaS Starter gives developers a world-class code base designed according to modern Next.js App Router best practices.

Included Out-of-the-Box:
• Full Next.js 15 (App Router, Server Actions, React 19) codebase
• Drizzle ORM with PostgreSQL schema and pre-configured seed files
• Stripe Subscription webhooks, checkout sessions, and customer portal
• Modern Tailwind CSS v4 setup with dark/light themes & polished components
• Resend email notifications for welcome, invoice, and passwordless logic`,
      categoryId: catMap["microsaas-boilerplates"],
      rating: "4.97",
      reviewCount: 89,
      featured: true,
      badge: "Best Seller",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80",
      additionalImages: [],
      tags: ["Next.js", "React", "TypeScript", "Tailwind", "Stripe", "Drizzle"],
      features: [
        "100% Full Source Code Access on GitHub Repository",
        "Pre-built Multi-tenant Team Workspaces & RBAC Roles",
        "Stripe Subscription & Usage-based Billing Webhooks",
        "Interactive Admin Dashboard & Revenue Analytics",
        "Clean modular architecture with 98+ LightHouse Performance"
      ],
      techStack: [
        { name: "Next.js 15", category: "Framework" },
        { name: "TypeScript", category: "Language" },
        { name: "Tailwind CSS v4", category: "Styling" },
        { name: "Drizzle ORM", category: "Database" }
      ],
      codeSnippets: [
        {
          lang: "typescript",
          title: "Server Action Billing Upgrade",
          code: `import { createCheckoutSession } from "@/lib/stripe";
import { auth } from "@/lib/auth";

export async function upgradePlan(priceId: string) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  const checkoutUrl = await createCheckoutSession({
    userId: session.user.id,
    priceId,
    returnUrl: "/dashboard/billing"
  });

  return { url: checkoutUrl };
}`
        }
      ],
      price: 9900,
      isAvailable: true,
    },
    {
      name: "KubeForge Multi-Cloud Orchestrator",
      slug: "kubeforge-multicloud-orchestrator",
      shortDescription: "GitOps Kubernetes cluster management, automated preview environments, and cloud infrastructure cost optimizer.",
      fullDescription: `Deploy, inspect, and autoscale your application workloads across AWS EKS, Google GKE, Azure AKS, and bare-metal servers through a single unified declarative control plane.

Highlights:
• One-click ephemeral pull request preview environments
• eBPF network map for Kubernetes service discovery and topology
• Spot instance autoscaling with automated node replacement fallback
• Automated Helm release rollback on health check failure`,
      categoryId: catMap["cloud-devsecops"],
      rating: "4.89",
      reviewCount: 21,
      featured: false,
      badge: "DevOps Favorite",
      imageUrl: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&auto=format&fit=crop&q=80",
      additionalImages: [],
      tags: ["Kubernetes", "Docker", "Terraform", "GitOps", "AWS"],
      features: [
        "Declarative YAML / GitOps automated cluster sync",
        "Ephemeral PR preview environment provisioner",
        "Real-time cluster cost analysis & idle resource reaper",
        "eBPF live network topology visualizer"
      ],
      techStack: [
        { name: "Go / Kubernetes Operator", category: "Core" },
        { name: "ArgoCD", category: "GitOps Engine" }
      ],
      codeSnippets: [
        {
          lang: "yaml",
          title: "kubeforge.yaml",
          code: `apiVersion: kubeforge.io/v1alpha1
kind: PreviewEnvironment
metadata:
  name: pr-4021-preview
spec:
  cluster: production-us-west
  source:
    git: git@github.com:acme/web.git
    branch: feature/payment-v2
  replicas: 2
  resources:
    limits: { cpu: "500m", memory: "1Gi" }`
        }
      ],
      price: 7900,
      isAvailable: true,
    },
    {
      name: "DevFlow Background Task Engine",
      slug: "devflow-background-task-engine",
      shortDescription: "Distributed fault-tolerant job queues with delayed execution, automatic retry backoff, and state machines.",
      fullDescription: `Say goodbye to brittle Redis queue setups and crashed background workers. DevFlow handles millions of background async tasks, scheduled crons, and complex state machine workflows with zero lock contention and guaranteed at-least-once delivery.`,
      categoryId: catMap["data-telemetry"],
      rating: "4.93",
      reviewCount: 41,
      featured: false,
      badge: "High Throughput",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80",
      additionalImages: [],
      tags: ["Node.js", "Python", "Go", "Distributed Systems", "Queues"],
      features: [
        "100k+ tasks processed per second with P99 latency < 3ms",
        "Interactive dashboard for payload inspection and replaying dead jobs",
        "Built-in exponential backoff retry algorithms with circuit breaker",
        "CRON expression scheduling with timezone-aware execution"
      ],
      techStack: [
        { name: "Rust Engine", category: "Core" },
        { name: "PostgreSQL / SQLite", category: "Persistence" }
      ],
      codeSnippets: [
        {
          lang: "typescript",
          title: "DevFlow Client",
          code: `import { DevFlow } from '@devflow/sdk';

const devflow = new DevFlow({ apiKey: process.env.DEVFLOW_KEY });

// Define step-by-step state machine task
export const processOrderWorkflow = devflow.defineWorkflow('process-order', async ({ step, payload }) => {
  const payment = await step.run('charge-card', () => chargeStripe(payload));
  await step.run('send-email', () => sendReceipt(payload.email, payment.id));
  await step.sleep('wait-24h', '24h');
  await step.run('follow-up-survey', () => sendSurvey(payload.email));
});`
        }
      ],
      price: 3500,
      isAvailable: true,
    },
    {
      name: "NextPulse Real-Time Telemetry",
      slug: "nextpulse-realtime-telemetry",
      shortDescription: "Ultra lightweight OpenTelemetry tracer and live web vitals metrics suite built specifically for Next.js & Edge runtimes.",
      fullDescription: `Monitor frontend Web Vitals (INP, LCP, CLS), server-side memory leaks, database query spans, and API latency without bloating your client JS bundles. NextPulse script size is under 2.8kB gzipped.`,
      categoryId: catMap["data-telemetry"],
      rating: "4.92",
      reviewCount: 38,
      featured: false,
      badge: "Lightweight",
      imageUrl: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&auto=format&fit=crop&q=80",
      additionalImages: [],
      tags: ["TypeScript", "Next.js", "Monitoring", "OpenTelemetry", "Vercel"],
      features: [
        "Tiny 2.8kB frontend bundle with zero main thread blocking",
        "Distributed tracing across Next.js Server Actions and API routes",
        "Real-time Core Web Vitals breakdown aggregated per country/device",
        "Automatic detection of sluggish PostgreSQL/Drizzle queries"
      ],
      techStack: [
        { name: "TypeScript", category: "Core" },
        { name: "ClickHouse Driver", category: "Database" }
      ],
      codeSnippets: [
        {
          lang: "typescript",
          title: "instrumentation.ts",
          code: `import { registerNextPulse } from '@nextpulse/next';

export function register() {
  registerNextPulse({
    dsn: process.env.NEXTPULSE_DSN,
    sampleRate: 1.0,
    traceDbQueries: true,
  });
}`
        }
      ],
      price: 2900,
      isAvailable: true,
    }
  ];

  for (const prodData of seedProducts) {
    const [insertedProduct] = await db.insert(products).values(prodData).returning();

    // Insert Tiered Licenses for each product
    await db.insert(productLicenses).values([
      {
        productId: insertedProduct.id,
        tierName: "Developer License",
        price: prodData.price,
        billingCycle: "one_time",
        popular: false,
        featuresIncluded: [
          "1 Developer Seat",
          "All Core Features Included",
          "Community Discord Access",
          "Standard GitHub Repo Code Access",
          "1 Year of Software Updates"
        ],
        maxSeats: 1,
        apiLimit: "10,000 req/mo",
      },
      {
        productId: insertedProduct.id,
        tierName: "Team Edition",
        price: prodData.price * 3,
        billingCycle: "one_time",
        popular: true,
        featuresIncluded: [
          "Up to 10 Team Seats",
          "Priority 24/7 SLA Support",
          "Self-Hosted Docker Compose Option",
          "Lifetime Code Updates",
          "Dedicated Discord Tech Channel"
        ],
        maxSeats: 10,
        apiLimit: "500,000 req/mo",
      },
      {
        productId: insertedProduct.id,
        tierName: "Enterprise Unlimited",
        price: prodData.price * 8,
        billingCycle: "yearly",
        popular: false,
        featuresIncluded: [
          "Unlimited Developer Seats",
          "Full Source Code & Architecture White-labeling",
          "Custom SSO & Security Audit Assistance",
          "Dedicated Account Manager & Pair Programming",
          "Custom Contract & Invoice Billing"
        ],
        maxSeats: 999,
        apiLimit: "Unlimited",
      },
    ]);

    // Insert Realistic Developer Reviews
    await db.insert(reviews).values([
      {
        productId: insertedProduct.id,
        authorName: "Alex Chen",
        authorRole: "Principal Staff Engineer",
        company: "Vercel Ecosystem Partner",
        rating: 5,
        title: "Saves us 80+ hours of architectural setup",
        content: `Integrating ${insertedProduct.name} was seamless. The code quality is immaculate with end-to-end TypeScript types and bulletproof error handling. It took our team less than 2 hours to deploy to staging.`,
        verifiedBuyer: true,
        helpfulCount: 24,
      },
      {
        productId: insertedProduct.id,
        authorName: "Sarah Jenkins",
        authorRole: "Head of Infrastructure",
        company: "Datastream AI",
        rating: 5,
        title: "Production-tested quality and incredible speed",
        content: `We tested multiple tools before purchasing the Team License for ${insertedProduct.name}. The bench performance and memory usage beat everything else we tried. Worth every penny!`,
        verifiedBuyer: true,
        helpfulCount: 18,
      },
      {
        productId: insertedProduct.id,
        authorName: "Marcus Vance",
        authorRole: "DevOps Tech Lead",
        company: "CloudCore Systems",
        rating: 4,
        title: "Clean SDKs and great documentation",
        content: `Very thorough documentation with copyable snippets. The API handles high throughput effortless. Only minor wish was more Python async examples, but support replied within 15 minutes.`,
        verifiedBuyer: true,
        helpfulCount: 9,
      }
    ]);
  }

  // Insert Discount Coupons
  await db.insert(coupons).values([
    {
      code: "DEV20",
      discountType: "percent",
      discountValue: 20,
      minPurchase: 0,
      description: "20% discount on all developer products & starters",
      isActive: true,
    },
    {
      code: "LAUNCH50",
      discountType: "fixed",
      discountValue: 5000, // $50 off
      minPurchase: 10000, // $100 min
      description: "$50 off purchases over $100",
      isActive: true,
    },
    {
      code: "COMMUNITY10",
      discountType: "percent",
      discountValue: 10,
      minPurchase: 0,
      description: "10% community developer discount",
      isActive: true,
    }
  ]);

  console.log("✅ Database successfully seeded!");
}

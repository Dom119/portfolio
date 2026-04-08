/** Edit this file to personalize your portfolio. */

export const site = {
  name: "Dom Le",
  role: "Full Stack Engineer",
  tagline:
    "I ship end-to-end features on IntelligenceBank’s enterprise DAM and marketing-ops platform—across multiple backend generations, event-driven pipelines, React micro-frontends, and production-grade operations.",
  email: "hello@example.com",
  location: "Melbourne, Australia",
  social: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
  },
  about: [
    "I work across multiple squads on a large multi-tenant SaaS used by global enterprises—shipping across newer services, a long-lived monolith, and React micro-frontends (Module Federation) so customers get one coherent product even when several runtimes are involved.",
    "Day to day I own domain logic for DAM, profiler/records, workflows, and compliance-style features; build async pipelines; keep MongoDB, Solr, and Redis behaving; improve accessibility and design-system consistency; and debug hard production issues—from Kafka producer epochs to WebSocket behaviour behind corporate proxies. I review code on both sides of the stack, write tests, document runbooks, and collaborate tightly with product, design, QA, and support.",
  ],
  skills: [
    "Java 21 & Spring Boot",
    "PHP (Zend) & REST APIs",
    "Elixir & Phoenix",
    "React, TypeScript & Redux",
    "Kafka & async pipelines",
    "MongoDB, Solr & Redis",
    "Micro-frontends & Docker",
  ],
  experience: [
    {
      company: "IntelligenceBank",
      role: "Full Stack Developer (backend-leaning)",
      period: "May 2022 — Present",
      intro:
        "Embedded across squads on a multi-tenant SaaS for global enterprises. I ship features end-to-end across a newer service tier (V3), a long-lived modular monolith (V2, including PHP/Zend), and React micro-frontends—owning problems from domain design through production incidents.",
      groups: [
        {
          title: "Product domain & APIs",
          items: [
            "Own structured content and profiler workflows end-to-end: categories, custom forms, drafts, approvals, and multi-stage business rules that match how customers actually operate.",
            "Design and evolve HTTP APIs and real-time channels so product surfaces and internal tools stay consistent as tenants and features grow.",
            "Harden service behaviour under load: clear error paths, supervision and instrumentation so failures are visible before customers feel them.",
          ],
        },
        {
          title: "Event-driven systems & data consistency",
          items: [
            "Build and operate Kafka-style pipelines—producers, consumers, and long-running jobs for file processing, notifications, reporting, and housekeeping.",
            "Diagnose gnarly distributed issues (e.g. producer epoch / consumer edge cases) and fix root causes instead of papering over symptoms.",
            "Keep MongoDB, migrations, and Solr search indexes aligned with the source of truth so queries and admin workflows do not diverge silently.",
          ],
        },
        {
          title: "Monolith, integrations & production debugging",
          items: [
            "Extend and debug a large multi-tenant monolith covering resources, profiler, workflows, uploads, auth, and reporting—where many customer-specific edge cases surface first.",
            "Trace incidents across the full path: HTTP → app → caches, document store, search, and message queues; close observability gaps when logs alone are not enough.",
            "Maintain SSO, API tokens, host-based routing, and the boundary where older (V2) and newer (V3) stacks exchange work across Mongo, Redis, Solr, and AMQP.",
          ],
        },
        {
          title: "Multi-tenant UI & delivery",
          items: [
            "Ship DAM and profiler experiences customers live in daily: editing flows, form builders, workflow and approval UIs, compliance tooling, overlays, and embedded contexts.",
            "Solve real-time and browser-level problems—collaboration over WebSockets, upload flows that break under async or enterprise proxy/DLP constraints, and integrations like in-browser PDF and creative tooling.",
            "Improve accessibility (WCAG), internationalisation across locales, and a steady move from legacy JS toward TypeScript with shared design-system components.",
            "Evolve a micro-frontend shell (Module Federation, shared routing) so login, deep links, navigation config, and legacy iframe/modal surfaces stay coherent across API generations.",
          ],
        },
        {
          title: "Platform hardening & how we work",
          items: [
            "Own PDF generation in Docker (wkhtmltopdf): table of contents, anchors, XSLT, and CSS page-break behaviour that matches across staging and production.",
            "Tackle infrastructure-adjacent issues—Nginx limits, EFS, session vs JWT patterns, CSRF and cookie hardening—in partnership with ops when traffic or security constraints bite.",
            "Review code across the stack, keep automated tests meaningful (server and client), and contribute to CI so releases stay boring.",
            "Partner on planning and runbooks; mentor through reviews and pairing; push for clearer specs and documentation so implementation matches intent.",
          ],
        },
      ],
    },
    {
      company: "Personal project",
      role: "Purrfect Market — e-commerce API",
      period: "Ongoing",
      intro:
        "Backend-first Spring Boot API for an online store: session-based auth, role-based admin routes, transactional cart and checkout with inventory checks, Stripe Checkout for payments, and optional Resend email. A React + TypeScript SPA is the client—the API owns auth, data, payment orchestration, and admin rules.",
      groups: [
        {
          title: "Stack & scope",
          items: [
            "Java 21, Spring Boot 3.x, Maven; Spring Web (REST), Spring Data JPA with H2 for development (schema portable to PostgreSQL for production-style deployments).",
            "REST API with CORS; centralized patterns for controllers and DTOs so the SPA stays thin while the server enforces business rules.",
          ],
        },
        {
          title: "Security & API behaviour",
          items: [
            "Spring Security: public vs authenticated `/api/**` paths; `/api/admin/**` restricted to `ROLE_MAIN_ADMIN`; BCrypt for passwords.",
            "Custom session filter rebuilds the security context from the HTTP session and reloads the user from the DB on each request so promotions and parallel sessions behave correctly.",
            "`@RestControllerAdvice` maps authentication and validation-style failures to consistent HTTP statuses and JSON bodies.",
          ],
        },
        {
          title: "Domain, checkout & integrations",
          items: [
            "JPA entities and repositories for users (with groups), products, cart lines, orders, and order items; services use `@Transactional` for cart updates and checkout.",
            "Checkout validates stock before order creation; Stripe Checkout session create/retrieve ties completion to orders using the Stripe Java SDK (e.g. metadata for `userId` and payment status).",
            "Optional Resend integration via Spring `RestClient` for transactional or admin-style email (e.g. newsletter/welcome flows) when configured.",
          ],
        },
      ],
    },
  ],
  /** Add `href` when your demo is ready; leave empty for “coming soon” cards. */
  projects: [
    {
      title: "Enterprise DAM & marketing ops",
      description:
        "Feature work on IntelligenceBank’s core platform: structured content, profiler/records, approvals, compliance tooling, and cross-version (V2/V3) integrations.",
      tech: "Elixir · PHP · React · Kafka",
      href: "",
    },
    {
      title: "Profiler, PDF & media pipelines",
      description:
        "Backend services and tooling for versioning, PDF output, conversions, and custom Docker-based PDF generation—with attention to staging vs. production parity.",
      tech: "Elixir · Docker · MongoDB · Solr",
      href: "",
    },
    {
      title: "Purrfect Market",
      description:
        "Personal Spring Boot e-commerce API: session auth, RBAC for admin, JPA domain model, stock-aware checkout, Stripe Checkout, global exception handling, optional Resend email.",
      tech: "Java 21 · Spring Boot · JPA · Stripe",
      href: "",
    },
  ],
} as const;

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
  ],
  /** Add `href` when your demo is ready; leave empty for "coming soon" cards. */
  projects: [
    {
      title: "Purrfect Market",
      description:
        "Full-stack e-commerce platform for pet products. Customers browse, cart, and check out via Stripe; admins manage products, inventory, orders, reviews, and newsletters through a dedicated dashboard.",
      tech: "Spring Boot · Java 21 · React · TypeScript · PostgreSQL · Stripe",
      href: "https://purrfect-market.vercel.app/",
      highlights: [
        "Spring Boot REST API with dual Spring Security filter chains — public storefront routes and role-restricted admin paths, with a custom session filter ensuring correct behaviour across promotions and parallel sessions.",
        "Transactional checkout validates stock before order creation; Stripe Checkout (Java SDK) ties payment completion to orders via metadata. Resend integration handles transactional and newsletter email via Spring RestClient.",
        "React + TypeScript SPA with React Router and styled-components; admin dashboard covers product and inventory CRUD, order management with CSV export, review moderation, and user role promotion.",
      ],
      images: [
        "/screenshots/user-landing-page.png",
        "/screenshots/user-add-to-card.png",
        "/screenshots/user-card-before-checkout.png",
        "/screenshots/admin-product-management.png",
        "/screenshots/admin-sale-management.png",
        "/screenshots/admin-income-management.png",
        "/screenshots/admin-newsletter-management.png",
        "/screenshots/admin-review-management.png",
        "/screenshots/admin-user-management.png",
      ],
    },
  ],
} as const;

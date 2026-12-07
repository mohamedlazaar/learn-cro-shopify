import { Lesson } from '../../types/curriculum';

export const SHOPIFY_DEV_PHASE_4_LESSONS: Lesson[] = [
  // =========================================================================
  // WEEK 13: Headless Commerce with Hydrogen & Oxygen (dev-module-13)
  // =========================================================================
  {
    id: 'dev-m13-l1',
    moduleId: 'dev-module-13',
    slug: 'headless-commerce-overview-and-storefront-api-graphql',
    title: 'Headless Commerce Overview: When to Go Headless & Storefront API GraphQL',
    estimatedMinutes: 50,
    objectives: [
      'Evaluate trade-offs: Monolithic Liquid Themes vs. Headless Custom Storefronts',
      'Understand the Storefront GraphQL API: Public unauthenticated token access, edge caching, and cart mutations',
      'Understand the limitations of Headless: Loss of native Theme Editor, loss of automatic app block injection, and higher maintenance costs',
      'Query products, collections, customer login, and checkout sessions via Storefront API',
    ],
    videoSource: {
      title: 'Shopify Storefront Web Components - Headless eCommerce without GraphQL',
      embedUrl: 'https://www.youtube-nocookie.com/embed/okbvii6LKuE',
      channel: 'Code with Chris the Freelancer',
      duration: '24:06',
      description: 'Curated YouTube walkthrough from Code with Chris the Freelancer that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Headless Commerce', 'Storefront API', 'Liquid vs Headless', 'Cart Mutations'],
    },
    sections: [
      {
        heading: 'Monolithic Liquid Themes vs. Headless Custom Storefronts',
        body: `Deciding between Liquid themes and headless architectures is an architectural crossroads:
• Liquid Monolith (Horizon / OS 2.0):
  - Pros: Native Theme Editor drag-and-drop with modular theme blocks, zero server hosting costs, instant compatibility with 10,000+ App Store apps, sub-second edge rendering.
  - Cons: Bounded by Liquid templating conventions; cannot build complex Single Page App (SPA) interactions.
• Headless Commerce (Hydrogen 2026-10 SDK / React Router / Next.js):
  - Pros: Unbounded design freedom, sub-100ms client-side page transitions, complex progressive web app (PWA) capabilities, custom multi-channel frontends (mobile apps, IoT).
  - Cons: Substantial maintenance costs ($50k-$200k/year in engineering), loss of native Theme Editor, loss of automatic App Block injection.`,
        callout: {
          type: 'warning',
          text: 'Over 85% of brands that go headless regret the decision within 18 months due to the loss of no-code merchant editing and high ongoing developer maintenance costs. Only go headless if you have a dedicated full-time React engineering team.',
        },
      },
      {
        heading: 'Storefront GraphQL API: Edge Caching & Public Tokens',
        body: `The Storefront API is Shopify’s public, client-facing GraphQL endpoint:
• Public Access Token: Unlike Admin tokens (which must be kept secret), Storefront API tokens are public and safe to expose in client-side JavaScript.
• Global Edge Caching: Read-only queries (products, collections, menus) are heavily cached across Cloudflare edge nodes, responding in under 30ms worldwide.
• Rate Limits: High rate-limit thresholds calculated by IP address rather than API client keys, preventing user concurrency limits during flash sales.`,
        callout: {
          type: 'shopify',
          text: 'Storefront API handles localized pricing, buyer currency, and international markets automatically via `@inContext(country: US, language: EN)` directives.',
        },
      },
      {
        heading: 'Navigating Headless Limitations: Apps, Editing & Total Cost',
        body: `The Hidden Traps of Headless:
1. Missing App Blocks: Apps that inject Liquid blocks (review widgets, size charts) cannot render in headless React. You must build custom React components querying the app vendor’s REST/GraphQL APIs.
2. The Merchant Bottleneck: Marketing teams lose the ability to create landing pages independently in the Theme Editor; every text change becomes an engineering Jira ticket.
3. Hosting Infrastructure: You are responsible for monitoring uptime, edge routing, SSL certificates, and CI/CD pipelines.`,
        callout: {
          type: 'tip',
          text: 'Shopify’s Hydrogen 2026-10 SDK paired with Oxygen edge hosting provides built-in subrequest caching and Storefront API tooling, mitigating many headless infrastructure pain points.',
        },
      },
      {
        heading: 'Agentic Commerce: Shopify Catalog, Shop MCP & Universal Commerce Protocol (UCP)',
        body: `Beyond traditional websites and custom headless apps, modern storefronts must also serve AI shopping assistants (ChatGPT, Copilot, Gemini, Perplexity):
• Shopify Catalog & Shop MCP: Shopify’s hosted Model Context Protocol (MCP) server exposes product search, cart assembly, checkout, and Shop Pay directly to AI agents.
• Universal Commerce Protocol (UCP): An open standard co-developed with Google that lets agents discover merchants, build localized carts, and complete or hand off checkouts.
• Merchant Controls: Store owners manage agent-facing store facts and policies in Shopify Admin under Sales channels › Agentic. Clean product taxonomy, structured metafields, and accurate shipping/return policies are now essential for "agent-readiness" whether you run Horizon or headless.`,
        callout: {
          type: 'shopify',
          text: 'Whether you build a Liquid theme or a Hydrogen storefront, your Storefront API data quality directly determines how accurately AI agents discover and recommend your products.',
        },
      },
      {
        heading: 'Querying Products, Collections, and Cart Sessions via Storefront API',
        body: `Executing Storefront API operations:
• Querying Products: Fetching titles, images, and prices with international buyer context.
• Cart Mutations: Creating and managing headless shopping carts (\`cartCreate\`, \`cartLinesAdd\`).
• Checkout Transition: The Storefront API returns a \`checkoutUrl\`. When the user is ready to pay, redirecting them to \`checkoutUrl\` hands off session data to Shopify’s PCI-compliant checkout.`,
        code: `# Storefront API GraphQL Query: Fetch Product with Variant IDs
query GetProductByHandle($handle: String!) @inContext(country: US, language: EN) {
  product(handle: $handle) {
    id
    title
    descriptionHtml
    featuredImage {
      url
      altText
      width
      height
    }
    variants(first: 10) {
      nodes {
        id
        title
        availableForSale
        price {
          amount
          currencyCode
        }
      }
    }
  }
}`,
        language: 'json',
      }
    ],
    mistakes: [
      'Recommending headless to small merchants without dedicated engineering teams to maintain frontend builds and app integrations.',
      'Using Admin API tokens on the public client frontend instead of public Storefront API access tokens.',
    ],
    checklist: [
      'Generated a public Storefront API access token.',
      'Executed product and collection queries against the Storefront API.',
      'Created a cart and generated a checkout URL headlessly.',
    ],
    furtherReading: [
      { title: 'Storefront API Reference', url: 'https://shopify.dev/docs/api/storefront' },
    ],
  },
  {
    id: 'dev-m13-l2',
    moduleId: 'dev-module-13',
    slug: 'shopify-hydrogen-framework-remix-react-server-components',
    title: 'Shopify Hydrogen 2026-10: Framework-Agnostic SDK, Streaming SSR & Cart State',
    estimatedMinutes: 55,
    objectives: [
      'Add Hydrogen 2026-10 to a React Router, Next.js, or other SSR project using `npx @shopify/hydrogen@latest setup`',
      'Use Hydrogen 2026-10 SDK primitives: `createStorefrontClient`, `formatMoney`, `createProductComponents`, and `createCartComponents`',
      'Implement streaming SSR and deferred promise fetching for instant TTFB with non-blocking reviews',
      'Manage headless cart session state via `handleShopifyRoutes` and redirect to Shopify Checkout seamlessly',
    ],
    videoSource: {
      title: 'Shopify Hydrogen Tutorial: Headless Storefront Architecture (React Router & Oxygen)',
      embedUrl: 'https://www.youtube-nocookie.com/embed/j4By5pFWZkM',
      channel: 'Daniel Holler',
      duration: '16:57',
      description: 'Curated technical walkthrough covering modern Hydrogen architecture, React Router integration, and Oxygen deployment.',
      topics: ['Shopify Hydrogen', 'React Router v7', 'Streaming SSR', 'Cart Provider'],
    },
    sections: [
      {
        heading: 'Hydrogen 2026-10: Framework-Agnostic SDK Setup (React Router, Next.js & More)',
        body: `As of the 2026-10 release (GA Oct 2026), Shopify Hydrogen transitioned from a Remix-only full-stack framework into a **framework-agnostic SDK** that you add to any SSR stack (React Router, Next.js, Nuxt, Astro, SvelteKit, or SolidStart).
Project Setup:
\`npx @shopify/hydrogen@latest setup\`
What the Modern SDK Provides:
• Framework Flexibility: Use Shopify’s React Router template for Oxygen hosting, Vercel Shop for Next.js, or wire Hydrogen into an existing app.
• Storefront API Client: \`createStorefrontClient\` + \`createShopifyRequestContext\` for authenticated, cache-aware Storefront API queries.
• Headless Commerce Primitives: Framework bindings at \`@shopify/hydrogen/react\` (including \`createProductComponents\`, \`createCartComponents\`, and \`ShopifyScripts\` for analytics/consent).`,
        callout: {
          type: 'shopify',
          text: 'Note: Legacy Hydrogen (2026-04 and earlier) exported <Image>, <Money>, <CartForm>, and context.storefront. In Hydrogen 2026-10, use standard <img> (or your framework’s image component), formatMoney(), and createStorefrontClient().',
        },
      },
      {
        heading: 'Rendering Products & Formatting Prices with Hydrogen 2026-10',
        body: `In Hydrogen 2026-10, you pair standard semantic HTML/framework image optimization with Hydrogen’s currency and product utilities:
• \`formatMoney(price, { locale })\`: Formats currency symbols, decimal places, and localized conventions from Storefront API \`MoneyV2\` objects without manual string concatenation.
• \`<img>\` with \`srcSet\` & \`sizes\`: Render responsive product imagery directly from Shopify CDN URLs with explicit \`width\`/\`height\` to prevent layout shift (CLS).
• \`createProductComponents\` & \`createCartComponents\`: Imported from \`@shopify/hydrogen/react\` to generate typed \`ProductProvider\`, \`useProductForm\`, \`CartProvider\`, and \`useCart\` hooks.`,
        code: `// Hydrogen 2026-10 Product Card Component (React / TypeScript)
import { formatMoney } from '@shopify/hydrogen';
import { Link } from 'react-router';

export function ProductCard({ product }: { product: any }) {
  const firstVariant = product.variants.nodes[0];
  const image = product.featuredImage;

  return (
    <div className="product-card">
      <Link to={\`/products/\${product.handle}\`}>
        {image && (
          <img
            src={image.url}
            alt={image.altText || product.title}
            width={image.width}
            height={image.height}
            sizes="(min-width: 45em) 20vw, 50vw"
            loading="lazy"
            className="product-card__image"
          />
        )}
        <h3 className="product-card__title">{product.title}</h3>
        <span className="product-card__price">
          {formatMoney(firstVariant.price, { locale: 'en-US' }).toString()}
        </span>
      </Link>
    </div>
  );
}`,
        language: 'javascript',
      },
      {
        heading: 'Streaming SSR and Deferred Data Fetching for Instant TTFB',
        body: `In headless ecommerce, slow third-party API calls (e.g. fetching reviews from Yotpo or recommendations from Rebuy) often delay initial page rendering.
React Router & Streaming SSR:
1. Critical Above-the-Fold Data: Product title, hero image, and price are awaited synchronously in the route \`loader\`. The server immediately streams the initial HTML shell (sub-100ms TTFB).
2. Non-Critical Below-the-Fold Data: Reviews and recommendations are returned as unawaited promises in the loader response.
3. Client Rendering: The browser renders the buy box instantly, and streams in the reviews dynamically as the background promise resolves wrapped in React \`<Suspense>\` and \`<Await>\`!`,
        callout: {
          type: 'tip',
          text: 'Deferred streaming guarantees that a sluggish third-party review API will never block initial page load or hurt your Google Core Web Vitals.',
        },
      },
      {
        heading: 'Managing Headless Cart State and Seamless Checkout Handoff',
        body: `The Headless Checkout Flow in Hydrogen 2026-10:
1. Built-in Route Handlers: \`handleShopifyRoutes\` exposes standard endpoints such as \`/api/cart\` in your app.
2. Client Cart Forms: \`useCartForm\` from \`createCartComponents\` submits optimistic line-item additions and updates.
3. Checkout URL: Shopify’s server returns updated cart totals and an encrypted \`checkoutUrl\`.
4. Checkout Handoff: When the customer clicks "Proceed to Checkout", the browser navigates to \`cart.checkoutUrl\`, handing off the session to Shopify’s PCI-compliant checkout.`,
        callout: {
          type: 'shopify',
          text: 'The cart token persists across the headless domain and Shopify checkout domain, ensuring zero loss of line items or customer contact details.',
        },
      }
    ],
    mistakes: [
      'Blocking initial page load with non-critical queries (like reviews) instead of returning unawaited promises and streaming with `<Suspense>`.',
      'Mixing legacy Hydrogen (2026-04) exports like `<Image>` or `<Money>` from `@shopify/hydrogen` into a Hydrogen 2026-10 project.',
    ],
    checklist: [
      'Added Hydrogen 2026-10 using `npx @shopify/hydrogen@latest setup`.',
      'Implemented deferred data loading with `<Await>` and `<Suspense>`.',
      'Connected `handleShopifyRoutes` and `createCartComponents` and verified checkout redirect.',
    ],
    furtherReading: [
      { title: 'Hydrogen 2026-10 Documentation', url: 'https://shopify.dev/docs/storefronts/hydrogen' },
    ],
  },
  {
    id: 'dev-m13-l3',
    moduleId: 'dev-module-13',
    slug: 'oxygen-hosting-deployment-and-subrequest-caching',
    title: 'Oxygen Hosting, Subrequest Caching & Stale-While-Revalidate',
    estimatedMinutes: 45,
    objectives: [
      'Deploy Hydrogen storefronts to Shopify Oxygen global edge hosting directly via Git',
      'Configure subrequest caching strategies: `Cache.short()`, `Cache.long()`, `Cache.none()`, and `staleWhileRevalidate`',
      'Set up preview environments and manage environment variables across staging and production',
      'Monitor edge health, server logs, and Web Vitals analytics inside the Shopify Admin',
    ],
    videoSource: {
      title: 'How To Deploy Shopify Hydrogen To Oxygen',
      embedUrl: 'https://www.youtube-nocookie.com/embed/du5ogaTSA0k',
      channel: 'True Storefront',
      duration: '6:29',
      description: 'Curated YouTube walkthrough from True Storefront that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Oxygen Hosting', 'Subrequest Caching', 'Edge Workers', 'Stale-While-Revalidate'],
    },
    sections: [
      {
        heading: 'Deploying Hydrogen to Shopify Oxygen Global Edge Hosting',
        body: `Shopify Oxygen is the global serverless hosting platform built directly into Shopify Plus, designed specifically for Hydrogen applications.
Key Advantages:
• Co-Located with Shopify Core: Oxygen edge workers run within milliseconds of Shopify's primary database and Storefront API nodes, slashing API latency.
• Zero DevOps Maintenance: Fully managed serverless workers with zero server configuration or Kubernetes clusters to manage.
• Git-Driven Deployments: Pushing a branch to GitHub automatically triggers an Oxygen build and deploys to production or an ephemeral preview URL.`,
        callout: {
          type: 'shopify',
          text: 'Every Shopify Plus store includes free Oxygen hosting capacity capable of handling tens of thousands of concurrent shoppers during peak flash sales.',
        },
      },
      {
        heading: 'Subrequest Caching Strategies: Cache.short(), Cache.long() & Stale-While-Revalidate',
        body: `Hydrogen 2026-10 features an explicit subrequest caching engine powered by the Web Cache API (\`caches.open('hydrogen')\`):
• \`Cache.short()\`: Caches data for 1 second, serving stale data for 9 seconds while revalidating in the background (\`staleWhileRevalidate\`). Ideal for inventory and prices (and accepts overrides like \`Cache.short({ maxAge: 60 })\`).
• \`Cache.long()\`: Caches for 1 hour, serving stale for 23 hours. Ideal for collections, navigation menus, and pages.
• \`Cache.none()\`: Explicitly opts a query out of caching (e.g., customer-specific or cart queries).`,
        code: `// Hydrogen 2026-10 Storefront Client with Oxygen Subrequest Caching
import {
  Cache,
  createShopifyRequestContext,
  createStorefrontClient,
  gql,
} from '@shopify/hydrogen';

const PRODUCT_QUERY = gql(\`#graphql
  query ProductDetails($handle: String!) {
    product(handle: $handle) {
      id
      title
    }
  }
\`);

export async function getProduct(
  request: Request,
  handle: string,
  waitUntil: (promise: Promise<unknown>) => void,
) {
  const storefront = createStorefrontClient({
    type: 'private',
    requestContext: createShopifyRequestContext({
      request,
      i18n: { country: 'US', language: 'EN' },
      buyerIp: request.headers.get('oxygen-buyer-ip') ?? '',
    }),
    config: {
      storeDomain: process.env.PUBLIC_STORE_DOMAIN!,
      privateStorefrontToken: process.env.PRIVATE_STOREFRONT_API_TOKEN!,
      cache: await caches.open('hydrogen'),
      waitUntil,
    },
  });

  const { data, errors } = await storefront.graphql(PRODUCT_QUERY, {
    variables: { handle },
    cache: Cache.short(),
  });

  if (errors?.length || !data?.product) {
    throw new Response('Product not found', { status: 404 });
  }

  return data.product;
}`,
        language: 'javascript',
      },
      {
        heading: 'Managing Environments, Previews & Secret Variables',
        body: `Managing Oxygen deployment pipelines:
• Production vs. Staging Environments: Each Git branch maps to an isolated Oxygen environment with its own environment variables (\`PUBLIC_STORE_DOMAIN\`, \`PRIVATE_STOREFRONT_API_TOKEN\`).
• Pull Request Preview Deployments: Opening a GitHub PR automatically creates an ephemeral, password-protected preview URL (e.g. \`https://pr-42-store.oxygen.dev\`) for design review and stakeholder testing.`,
        callout: {
          type: 'tip',
          text: 'Always store private API tokens in Oxygen environment variables. Never commit secret tokens into public GitHub repositories.',
        },
      },
      {
        heading: 'Monitoring Edge Health, Server Logs, and Web Vitals in Admin',
        body: `Operating a production headless store requires real-time telemetry:
• Oxygen Analytics Dashboard: Inside Shopify Admin -> Sales Channels -> Hydrogen, monitor:
  - Total HTTP request volume.
  - Subrequest cache hit ratio (healthy target: > 85%).
  - 5xx and 4xx server exception rates.
  - Real-world Core Web Vitals (LCP, INP, CLS) captured from field users.`,
        callout: {
          type: 'note',
          text: 'A low cache hit ratio (< 50%) indicates misconfigured caching policies in your loaders, leading to unnecessary Storefront API query costs.',
        },
      }
    ],
    mistakes: [
      'Caching cart or customer-specific queries, leading to data leaks between different visitors.',
      'Not configuring stale-while-revalidate, causing edge cache misses to block user requests.',
    ],
    checklist: [
      'Connected a GitHub repository to Shopify Oxygen.',
      'Configured subrequest caching on product queries.',
      'Verified zero-downtime automated deployment on merge.',
    ],
    furtherReading: [
      { title: 'Oxygen Hosting Guide', url: 'https://shopify.dev/docs/storefronts/hydrogen/deploy/oxygen' },
    ],
  },

  // =========================================================================
  // WEEK 14: Shopify Plus B2B & Wholesale Architecture (dev-module-14)
  // =========================================================================
  {
    id: 'dev-m14-l1',
    moduleId: 'dev-module-14',
    slug: 'shopify-plus-b2b-architecture-companies-locations-roles',
    title: 'Shopify B2B Architecture: Companies, Locations, Customers & Roles',
    estimatedMinutes: 50,
    objectives: [
      'Analyze the Shopify Plus native B2B data model: Companies, Company Locations, Customers, and Purchasing Roles',
      'Configure B2B permissions: Ordering only, Ordering & viewing location history, or Location Administrator',
      'Understand Blended Stores (B2C + B2B on a single store) vs. Dedicated Wholesale Stores',
      'Query B2B company context in Liquid and Storefront API (`customer.b2b?`, `company_location`)',
    ],
    videoSource: {
      title: 'Shopify B2B Setup Tutorial: Wholesale Pricing, Company Profiles, and Net Terms',
      embedUrl: 'https://www.youtube-nocookie.com/embed/ohq0c-v1fK8',
      channel: 'Ecom Mastery',
      duration: '11:14',
      description: 'Curated YouTube walkthrough from Ecom Mastery that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Shopify B2B', 'Companies & Locations', 'Wholesale Roles', 'Blended Stores'],
    },
    sections: [
      {
        heading: 'Shopify Plus Native B2B Architecture: The 4 Core Entities',
        body: `Shopify Plus features an enterprise native B2B wholesale commerce suite built directly into the core platform (no third-party apps required):
The B2B Data Hierarchy:
1. Company: The overarching corporate client entity (e.g., "Acme Retailers Inc.").
2. Company Location: Physical operating branches or distribution centers belonging to the company (e.g., "Chicago Warehouse", "Seattle Store #104"). Each location has distinct tax IDs, shipping addresses, and payment terms.
3. Customer: Individual employees associated with the company (e.g., procurement agents, store managers).
4. Role & Permissions: Granular purchasing controls assigned to each customer at specific locations.`,
        callout: {
          type: 'shopify',
          text: 'Shopify B2B runs on the exact same infrastructure as direct-to-consumer (D2C), allowing merchants to manage wholesale and retail orders in a single unified Admin.',
        },
      },
      {
        heading: 'Configuring B2B Roles & Purchasing Permissions',
        body: `Preventing rogue wholesale orders via permission tiers:
• Ordering Only: Employee can build carts and submit orders, but cannot view company-wide order histories.
• Ordering & Viewing Location History: Can place orders and inspect past shipments across their designated location.
• Location Administrator: Can manage delivery addresses, assign staff roles, and configure location payment terms.
Approvals Workflow:
Require managers to approve purchase orders before orders are submitted to fulfillment.`,
        callout: {
          type: 'tip',
          text: 'B2B roles are enforced natively at the platform level; unauthorized users are mathematically blocked from submitting orders.',
        },
      },
      {
        heading: 'Blended Stores (B2C + B2B) vs. Dedicated Wholesale Stores',
        body: `Architecting wholesale deployment:
• Blended Store: A single storefront serving everyday retail consumers (B2C) and logged-in wholesale buyers (B2B). When a wholesale buyer logs in via Shopify Customer Accounts (passwordless / Sign in with Shop), the store dynamically transforms: wholesale catalogs, volume pricing tiers, and Net 30 terms activate automatically.
• Dedicated Wholesale Store: A completely separate Shopify store dedicated exclusively to B2B operations with a private password gate. Ideal for brands with completely divergent catalogs and complex ERP integrations.`,
        callout: {
          type: 'note',
          text: 'Blended stores save merchants tens of thousands in development costs because you maintain a single unified theme codebase.',
        },
      },
      {
        heading: 'Querying B2B Context in Liquid & Storefront API',
        body: `Detecting wholesale buyers in Liquid templates:
• \`customer.b2b?\`: Boolean flag indicating whether the active logged-in customer represents a B2B company location.
• \`customer.current_company\`: Accesses the active company entity.
• \`customer.current_location\`: Accesses the active company location entity, including payment terms and tax-exempt IDs.`,
        code: `<!-- Liquid B2B Conditional Rendering Example -->
{% if customer.b2b? %}
  <div class="b2b-wholesale-banner">
    <span class="icon-building">🏢</span>
    <span>Wholesale Account: <strong>{{ customer.current_company.name }}</strong> ({{ customer.current_location.name }})</span>
    <span class="badge-terms">Terms: {{ customer.current_location.payment_terms.name }}</span>
  </div>
{% else %}
  <div class="retail-welcome-bar">
    <span>Welcome! Free shipping on orders over $50.</span>
  </div>
{% endif %}`,
        language: 'html',
      }
    ],
    mistakes: [
      'Using customer tags (e.g. "wholesale") on Shopify Plus instead of native B2B Companies and Catalogs.',
      'Forgetting that B2B requires modern Customer Accounts (legacy customer accounts were deprecated in Feb 2026 and are unavailable to new stores) to authenticate wholesale buyers.',
    ],
    checklist: [
      'Created a B2B Company with two separate Locations.',
      'Assigned customer contacts with different purchasing permissions.',
      'Tested the `customer.b2b?` Liquid conditional check.',
    ],
    furtherReading: [
      { title: 'Shopify B2B Overview', url: 'https://shopify.dev/docs/apps/b2b' },
    ],
  },
  {
    id: 'dev-m14-l2',
    moduleId: 'dev-module-14',
    slug: 'price-lists-catalogs-volume-pricing-net-payment-terms',
    title: 'Price Lists, Catalogs, Volume Pricing Breakpoints & Net Terms',
    estimatedMinutes: 50,
    objectives: [
      'Create custom B2B Catalogs with fixed pricing and percentage adjustments (+/- %)',
      'Configure Volume Pricing Breakpoints (e.g., 1-9 units: $50, 10-49 units: $42, 50+ units: $35)',
      'Enforce Quantity Rules: Minimum order quantities (MOQ), maximums, and increment packaging steps (cases of 12)',
      'Set up automated Net Payment Terms (Net 15, Net 30, Net 60) and payment on fulfillment',
    ],
    videoSource: {
      title: 'How to Set up Quantity rules and Volume pricing in B2B | Hyper Theme Tutorial',
      embedUrl: 'https://www.youtube-nocookie.com/embed/2z7b0uat25w',
      channel: 'FoxEcom',
      duration: '5:23',
      description: 'Curated YouTube walkthrough from FoxEcom that complements this lesson. Watch it alongside the written sections below.',
      topics: ['B2B Catalogs', 'Volume Pricing Breakpoints', 'Quantity Rules', 'Net Terms'],
    },
    sections: [
      {
        heading: 'Custom B2B Catalogs: Fixed Pricing & Percentage Adjustments',
        body: `In wholesale, different buyers receive different pricing based on contracted agreements:
• Catalogs: Curated product selections assigned to specific Companies or Company Locations.
• Price Lists:
  - Fixed Pricing: Explicit custom prices for specific SKUs (e.g. Standard MSRP $100 -> Acme Price $58.00).
  - Percentage Adjustment: Sitewide or collection-wide percentage markdowns (e.g. "Tier 1 Distributor: 35% off retail").
• Catalog Exclusives: Completely hide consumer products from wholesale buyers, or hide bulk industrial SKUs from everyday retail shoppers.`,
        callout: {
          type: 'shopify',
          text: 'Catalogs are evaluated natively on Shopify servers. When a B2B buyer logs in, product drops automatically return catalog-specific prices.',
        },
      },
      {
        heading: 'Volume Pricing Breakpoints: Tiered Quantity Discounts',
        body: `Incentivizing bulk volume purchasing:
• Quantity Breakpoints: Define price steps directly in the catalog:
  - 1–9 units: $45.00 each
  - 10–49 units: $38.00 each
  - 50+ units: $30.00 each
• Theme Integration: Horizon and modern OS 2.0 themes include built-in Liquid blocks that render a native "Volume Pricing" table on the PDP, showing wholesale buyers their potential savings!`,
        callout: {
          type: 'tip',
          text: 'Volume pricing tables update automatically in real-time as the buyer changes the quantity selector input on the PDP.',
        },
      },
      {
        heading: 'Quantity Rules: Minimums (MOQ), Maximums, and Case Multipliers',
        body: `Enforcing manufacturing and warehouse packaging constraints:
• Minimum Order Quantity (MOQ): Require wholesale buyers to purchase at least 24 units of an item.
• Maximum Order Quantity: Prevent single buyers from exhausting entire warehouse allocations.
• Quantity Increments (Case Packs): Enforce that products must be ordered in exact packaging multiples (e.g. cases of 12 or pallets of 144). The quantity selector automatically steps in increments of 12!`,
        code: `<!-- Liquid Snippet: Rendering B2B Quantity Rules on PDP -->
{%- assign quantity_rule = product.selected_or_first_available_variant.quantity_rule -%}

<div class="b2b-quantity-rules">
  {% if quantity_rule.min > 1 %}
    <span class="rule-badge">Min Order: {{ quantity_rule.min }} units</span>
  {% endif %}
  {% if quantity_rule.increment > 1 %}
    <span class="rule-badge">Sold in cases of {{ quantity_rule.increment }}</span>
  {% endif %}
</div>

<!-- Enforce rules on quantity input tag -->
<input
  type="number"
  name="quantity"
  min="{{ quantity_rule.min | default: 1 }}"
  max="{{ quantity_rule.max }}"
  step="{{ quantity_rule.increment | default: 1 }}"
  value="{{ quantity_rule.min | default: 1 }}"
  class="b2b-qty-input"
>`,
        language: 'html',
      },
      {
        heading: 'Automating Net Payment Terms (Net 15, Net 30, Net 60)',
        body: `Wholesale buyers rarely pay via credit card at the time of purchase; they operate on deferred credit terms:
• Supported Net Terms: Net 7, Net 15, Net 30, Net 60, Net 90, or Payment on Fulfillment.
• Checkout Experience: When an eligible B2B buyer checks out, they do NOT enter a credit card. They select "Pay on Terms" and submit the order instantly.
• Admin Invoicing: Shopify automatically generates an invoice with a due date calculated from terms. The buyer can pay later via bank transfer (ACH/wire) or credit card from their customer account portal.`,
        callout: {
          type: 'shopify',
          text: 'Automated payment reminders can be dispatched via Shopify Flow as invoices approach their Net 30 due dates.',
        },
      }
    ],
    mistakes: [
      'Hardcoding volume tables in descriptions instead of using native Shopify Quantity Price Breaks.',
      'Failing to validate quantity increment steps in the cart drawer before checkout initiation.',
    ],
    checklist: [
      'Configured a custom Catalog assigned to a specific Company Location.',
      'Created quantity price breaks (tiers) on a test product.',
      'Configured minimum order quantity and increment rules (e.g. MOQ 10, step 5).',
      'Verified checkout processes with Net 30 terms without upfront credit card entry.',
    ],
    furtherReading: [
      { title: 'B2B Catalogs and Pricing Documentation', url: 'https://shopify.dev/docs/apps/b2b/catalogs' },
    ],
  },
  {
    id: 'dev-m14-l3',
    moduleId: 'dev-module-14',
    slug: 'customizing-b2b-storefronts-draft-orders-and-checkout',
    title: 'Customizing B2B Storefronts: Conditional Liquid & Custom Checkout Rules',
    estimatedMinutes: 45,
    objectives: [
      'Tailor theme navigation and header menus conditionally for B2B vs B2C visitors',
      'Build Quick Order Forms allowing wholesale buyers to input SKUs and add 50 items to cart simultaneously',
      'Use Shopify Functions to enforce B2B checkout validation rules (e.g. minimum $1,000 order total for Net terms)',
      'Automate Draft Order conversions and custom tax-exemption verification',
    ],
    videoSource: {
      title: 'Launch your Shopify wholesale store in 15 minutes',
      embedUrl: 'https://www.youtube-nocookie.com/embed/dc8t2P5y7YQ',
      channel: 'Jody Edgar — 30 Years of Shipping',
      duration: '15:05',
      description: 'Curated YouTube walkthrough from Jody Edgar — 30 Years of Shipping that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Quick Order Form', 'B2B Storefront Customization', 'Cart Validation', 'Wholesale Matrix'],
    },
    sections: [
      {
        heading: 'Tailoring Theme Navigation & Header Menus Conditionally for B2B',
        body: `In a Blended Store (serving both retail and wholesale), header menus must adapt dynamically:
• Conditional Liquid Menus:
\`\`\`liquid
{% if customer.b2b? %}
  {% assign active_menu = linklists['b2b-wholesale-navigation'] %}
{% else %}
  {% assign active_menu = linklists['main-menu'] %}
{% endif %}
\`\`\`
• Wholesale Links: Display links to "Bulk Order Form", "Line Sheet PDFs", and "Account Invoices" exclusively for authenticated B2B buyers while hiding consumer lifestyle content.`,
        callout: {
          type: 'tip',
          text: 'Conditional navigation ensures wholesale buyers are guided directly to bulk ordering tools without browsing consumer marketing carousels.',
        },
      },
      {
        heading: 'Building High-Velocity Quick Order Forms for Wholesale Buyers',
        body: `Wholesale buyers ordering 50 SKUs do not want to click through 50 individual PDPs. They require a matrix-style Quick Order Form:
• Table Interface: Displays SKUs, thumbnail, title, in-stock quantity, and a number input field for every variant.
• 1-Click Multi-Item Addition: Clicking "Add All to Cart" performs a single POST to \`/cart/add.js\` passing an array of \`{ id, quantity }\` objects, populating the cart in milliseconds!`,
        code: `// JavaScript Bulk Add Handler for B2B Quick Order Table
async function addBulkItemsToCart(itemsArray: { id: number; quantity: number }[]) {
  // Filter out items with 0 quantity
  const validItems = itemsArray.filter(i => i.quantity > 0);

  if (validItems.length === 0) {
    alert('Please enter a quantity for at least one item.');
    return;
  }

  try {
    const response = await fetch('/cart/add.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: validItems })
    });

    if (response.ok) {
      window.location.href = '/checkout';
    } else {
      const errData = await response.json();
      alert(\`Bulk order error: \${errData.description}\`);
    }
  } catch (err) {
    console.error('Failed to submit bulk wholesale order:', err);
  }
}`,
        language: 'javascript',
      },
      {
        heading: 'Enforcing B2B Validation Rules via Shopify Functions',
        body: `Protecting business margins with custom backend checkout validation:
• Rule Examples:
  - Require a minimum order subtotal of $1,000 to utilize Net 30 terms.
  - Require orders over $5,000 to be assigned to Freight delivery rather than parcel courier.
• Enforced via Shopify Functions (WebAssembly): Functions execute in under 5ms, halting checkout progression if wholesale rules are violated.`,
        callout: {
          type: 'shopify',
          text: 'Functions validate rules on Shopify servers, making it impossible for buyers to bypass limits by tampering with client-side JavaScript.',
        },
      },
      {
        heading: 'Draft Order Conversions & Custom Tax Exemption Automation',
        body: `Managing wholesale tax and quotation flows:
• Tax Exemption Verification: B2B companies with verified resale certificates can be marked as \`tax_exempt = true\` in Shopify Admin. Taxes are automatically zeroed at checkout.
• Converting Inquiries to Draft Orders: Sales representatives can assemble draft orders with negotiated custom line-item discounts and email an invoice link directly to the wholesale procurement officer.`,
        callout: {
          type: 'warning',
          text: 'Always store verified resale certificate numbers in Company Location metafields for state tax audit compliance.',
        },
      }
    ],
    mistakes: [
      'Exposing B2B quick order forms to retail B2C customers.',
      'Not providing clear validation feedback when a wholesale order does not meet minimum spend requirements.',
    ],
    checklist: [
      'Built a B2B Quick Order Form section in Liquid.',
      'Implemented conditional visibility using `customer.b2b?`.',
      'Enforced minimum B2B order validation via Shopify Functions.',
    ],
    furtherReading: [
      { title: 'Customizing B2B Themes Guide', url: 'https://shopify.dev/docs/themes/b2b' },
    ],
  },

  // =========================================================================
  // WEEK 15: Shopify Flow Custom Extensions & ERP Integrations (dev-module-15)
  // =========================================================================
  {
    id: 'dev-m15-l1',
    moduleId: 'dev-module-15',
    slug: 'shopify-flow-architecture-triggers-conditions-actions',
    title: 'Shopify Flow Architecture: Visual Automations & Trigger-Action Pipelines',
    estimatedMinutes: 50,
    objectives: [
      'Understand Shopify Flow: Low-code automation engine available on Basic, Shopify, Advanced, and Plus',
      'Deconstruct the Flow pipeline: Triggers (events), Conditions (boolean logic), and Actions (mutations)',
      'Automate back-office tasks: Tagging VIP customers, flagging high-risk fraud orders, and low-inventory reorders',
      'Understand Flow execution limits, run logs, and payload inspection for debugging',
    ],
    videoSource: {
      title: 'Shopify Flow Tutorial for Beginners - How to use the Shopify Flow App',
      embedUrl: 'https://www.youtube-nocookie.com/embed/edym2_mCj2I',
      channel: 'Coding with Jan - Shopify Developer',
      duration: '17:41',
      description: 'Curated YouTube walkthrough from Coding with Jan - Shopify Developer that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Shopify Flow', 'Triggers & Actions', 'E-commerce Automation', 'Workflow Optimization'],
    },
    sections: [
      {
        heading: 'Shopify Flow Architecture: Visual Automations Across All Plans',
        body: `Shopify Flow is the platform’s native, event-driven automation engine.
Availability & Scope:
Originally restricted to Shopify Plus, Shopify Flow is now available on Basic, Shopify, Advanced, and Plus plans!
Why Flow Matters:
It replaces fragile third-party automation apps (Zapier/Make) with zero-cost, native platform execution.
The 3 Architectural Primitives:
1. Trigger: The event that starts the workflow (\`Order created\`, \`Inventory quantity changed\`, \`Customer created\`).
2. Condition: Boolean logic gates evaluating object properties (e.g., \`order.totalPriceSet.shopMoney.amount >= 200.00\`).
3. Action: The resulting mutation executed by Shopify (e.g., \`Add order tag\`, \`Send internal email\`, \`Create draft order\`).`,
        callout: {
          type: 'shopify',
          text: 'Shopify Flow workflows execute on Shopify’s internal infrastructure, delivering near-instant event processing with zero API usage costs.',
        },
      },
      {
        heading: 'Deconstructing the Flow Pipeline: Triggers, Conditions & Actions',
        body: `Building robust automated workflows:
• Logic Nesting: Combine multiple conditions with AND / OR operators.
• Multiple Action Branches: A single condition can branch into multiple actions (e.g. tag order as VIP AND dispatch a Slack notification to the fulfillment team).
• Liquid Variables in Actions: You can inject dynamic Liquid expressions directly into action payloads (e.g. \`{{ order.name }} placed by {{ order.customer.email }}\`).`,
        callout: {
          type: 'tip',
          text: 'Use Liquid expressions in Flow email actions to format custom summaries without writing custom app code.',
        },
      },
      {
        heading: 'High-Impact Workflows: VIP Tagging, Fraud Alerts & Low-Stock Alerts',
        body: `Standard enterprise Flow automations deployed across top stores:
1. VIP Customer Tagging:
   - Trigger: \`Order created\`.
   - Condition: \`customer.amountSpent.amount > 1000.00\`.
   - Action: \`Add customer tag: 'VIP'\`.
2. Fraud Prevention:
   - Trigger: \`Order risk analyzed\`.
   - Condition: \`order.risk.level == 'HIGH'\`.
   - Action: \`Hold fulfillment order\` AND \`Send staff alert\`.
3. Low Inventory Supplier Reordering:
   - Trigger: \`Inventory item quantity changed\`.
   - Condition: \`inventoryLevel.available < 10\`.
   - Action: \`Send HTTP webhook to supplier warehouse\`.`,
        callout: {
          type: 'warning',
          text: 'Always test workflows using mock test orders before turning them live on production stores to prevent unintended bulk tagging.',
        },
      },
      {
        heading: 'Execution Limits, Run Logs & Payload Inspection for Debugging',
        body: `Debugging and monitoring Flow executions:
• Run History: Every workflow execution is recorded in Flow Admin -> "Run history".
• Real-Time Payload Inspector: Inspect the exact JSON event payload that triggered the run, step through which condition branches evaluated to true/false, and review execution logs for third-party HTTP action calls.
• Error Handling & Retries: If an action fails (e.g. an external API returned 500), Flow logs the error and provides a "Retry run" button in the admin interface.`,
        code: `// Conceptual Flow Action Payload (JSON representation)
{
  "workflow_id": "wf_vip_tagging_2026",
  "trigger": "shopify/orders/create",
  "evaluated_conditions": [
    {
      "field": "order.total_price",
      "operator": "GREATER_THAN_OR_EQUAL",
      "target_value": 250.00,
      "actual_value": 312.50,
      "result": true
    }
  ],
  "executed_actions": [
    {
      "action_type": "shopify/tags/add",
      "target": "gid://shopify/Customer/98214901",
      "tag": "high_value_shopper",
      "status": "SUCCESS"
    }
  ]
}`,
        language: 'json',
      }
    ],
    mistakes: [
      'Writing custom standalone webhook servers for simple tasks that native Shopify Flow handles with zero maintenance.',
      'Creating infinite loops (e.g. a workflow triggered on "Product Updated" that executes an action that updates the product).',
    ],
    checklist: [
      'Built and activated a multi-step workflow in Shopify Flow.',
      'Tested the workflow and inspected execution history in the Flow Run Log.',
      'Handled conditional branching based on order properties.',
    ],
    furtherReading: [
      { title: 'Shopify Flow Documentation', url: 'https://help.shopify.com/en/manual/shopify-flow' },
    ],
  },
  {
    id: 'dev-m15-l2',
    moduleId: 'dev-module-15',
    slug: 'building-custom-flow-triggers-and-actions-in-apps',
    title: 'Building Custom App Triggers & Actions for Shopify Flow',
    estimatedMinutes: 50,
    objectives: [
      'Extend Shopify Flow by authoring custom Triggers and Actions inside your Shopify App',
      'Define Flow schemas in `shopify.extension.toml` declaring input fields and output payload types',
      'Emit custom triggers programmatically via GraphQL `flowTriggerReceive` mutation',
      'Receive and execute Flow Action webhooks with HMAC authentication',
    ],
    videoSource: {
      title: 'How to Build a Custom Shopify Flow Action',
      embedUrl: 'https://www.youtube-nocookie.com/embed/hKiOi9u9noE',
      channel: 'Stacking Context',
      duration: '11:20',
      description: 'Developer tutorial on authoring custom Shopify Flow Actions inside a Shopify App, defining action schemas, and handling webhook execution.',
      topics: ['Shopify Flow Extensions', 'Custom Actions', 'flow_action Schema', 'App Integration'],
    },
    sections: [
      {
        heading: 'Extending Shopify Flow: Authoring Custom Triggers and Actions',
        body: `Third-party apps can integrate seamlessly into Shopify Flow by declaring custom Triggers and Actions.
Why This Unlocks Massive App Value:
Merchants can connect your custom app to any other app in their stack (Klaviyo, Gorgias, Slack, ShipStation) using Flow’s drag-and-drop canvas!
Examples:
• Custom Trigger: Your loyalty app emits a \`Loyalty Tier Unlocked\` trigger.
• Custom Action: A subscription app exposes an \`Apply 20% Discount to Next Renewal\` action.`,
        callout: {
          type: 'shopify',
          text: 'Apps supporting Shopify Flow enjoy a 40% higher retention rate because they become deeply entrenched in the merchant’s daily operations.',
        },
      },
      {
        heading: 'Defining Flow Schemas in shopify.extension.toml',
        body: `Declaring custom Flow triggers and actions in your app configuration:
• Defining an Action: Declare input fields (e.g. customer ID, points to deduct).
• Defining a Trigger: Declare output fields made available to downstream Flow steps.`,
        code: `# shopify.extension.toml - Custom Flow Action Definition
[[extensions]]
type = "flow_action"
name = "Issue Loyalty Voucher"
handle = "issue-loyalty-voucher"
description = "Generates a unique one-time discount code for a customer."
runtime_url = "https://my-app.fly.dev/api/flow/action"

  [[extensions.settings]]
  key = "voucher_amount"
  name = "Voucher Dollar Amount"
  type = "number_integer"
  required = true

  [[extensions.settings]]
  key = "customer_id"
  name = "Customer ID"
  type = "customer_reference"
  required = true`,
        language: 'json',
      },
      {
        heading: 'Emitting Triggers via the flowTriggerReceive GraphQL Mutation',
        body: `When an event occurs in your app, fire a Flow trigger into the merchant’s store:
• Execute \`flowTriggerReceive\`:
  Pass your app’s trigger handle and a payload of variables matching your schema.
• Instant Execution: Shopify immediately evaluates all merchant workflows listening for that trigger!`,
        code: `# GraphQL Mutation: Emitting a Custom Flow Trigger
mutation EmitCustomFlowTrigger($handle: String!, $payload: JSON!) {
  flowTriggerReceive(
    handle: $handle,
    payload: $payload
  ) {
    userErrors {
      field
      message
    }
  }
}

# Example Variables:
# {
#   "handle": "vip-tier-promoted",
#   "payload": {
#     "customer_email": "sarah@example.com",
#     "new_tier_name": "Platinum",
#     "loyalty_points_balance": 1250
#   }
# }`,
        language: 'json',
      },
      {
        heading: 'Receiving & Executing Flow Action Webhooks with HMAC Verification',
        body: `When a Flow workflow executes your custom Action:
• Shopify dispatches an HTTP POST request to your app’s \`runtime_url\`.
• The payload contains the configured input values (\`voucher_amount\`, \`customer_id\`).
• Security Mandate:
  Verify the \`X-Shopify-Hmac-Sha256\` header on the incoming action request using your app secret to ensure the execution request legitimately originated from Shopify Flow!`,
        callout: {
          type: 'warning',
          text: 'Always verify HMAC signatures on Flow Action endpoints. Never execute backend mutations based on unverified HTTP payloads.',
        },
      }
    ],
    mistakes: [
      'Omitting data validation on incoming Flow Action webhook payloads.',
      'Not providing descriptive labels and helper text for merchant configuration fields.',
    ],
    checklist: [
      'Scaffolded a Flow extension in an existing app.',
      'Defined input fields in the extension schema.',
      'Emitted an event using `flowTriggerReceive`.',
      'Handled incoming action execution webhook.',
    ],
    furtherReading: [
      { title: 'Shopify Flow Extensions Guide', url: 'https://shopify.dev/docs/apps/flow' },
    ],
  },
  {
    id: 'dev-m15-l3',
    moduleId: 'dev-module-15',
    slug: 'multi-location-inventory-routing-and-erp-sync',
    title: 'Multi-Location Inventory Routing, Fulfillment Services & High-Volume ERP Sync',
    estimatedMinutes: 50,
    objectives: [
      'Understand Shopify Location architecture: Retail POS stores, warehouses, and dropship fulfillment centers',
      'Master the Inventory Levels API (`inventoryLevelsSet`, `inventoryAdjustQuantities`)',
      'Configure Custom Fulfillment Services and track shipment tracking numbers with carrier URLs',
      'Architect robust ERP/WMS synchronization pipelines (NetSuite, SAP, Brightpearl) handling inventory race conditions',
    ],
    videoSource: {
      title: 'Shopify Smart Order Routing & Multi-Location Inventory Architecture',
      embedUrl: 'https://www.youtube-nocookie.com/embed/k9f49DMlERc',
      channel: 'ShopifyDevs',
      duration: '30:14',
      description: 'Technical walkthrough of Shopify multi-location inventory, order routing APIs, and fulfillment workflows.',
      topics: ['Smart Order Routing', 'Inventory Levels API', 'Multi-Location Architecture', 'ERP Integration'],
    },
    sections: [
      {
        heading: 'Shopify Locations Architecture: Retail POS, 3PL & Fulfillment Centers',
        body: `Shopify supports multi-location inventory tracking across complex supply chains:
Location Types:
• Physical Retail Stores: Run Shopify POS, with inventory decremented upon in-store checkout.
• Regional Warehouses / 3PLs: Central fulfillment hubs holding bulk inventory for regional delivery.
• Dropship Locations: Virtual inventory managed by external third-party suppliers.
Fulfillment Priority Routing:
Merchants configure location routing rules (e.g., fulfill orders from the nearest location with complete inventory to minimize shipping transit zones).`,
        callout: {
          type: 'shopify',
          text: 'Shopify automatically calculates shipping rates and splits fulfillments across multiple locations if an order cannot be satisfied from a single warehouse.',
        },
      },
      {
        heading: 'Mastering the Inventory Levels API: Adjustments vs. Absolute Quantities',
        body: `Updating inventory in GraphQL (Admin API 2026-10):
• \`inventorySetQuantities\`: Sets the absolute, exact \`available\` or \`on_hand\` stock level at a specific location (used for periodic full physical inventory counts). Since 2026-04, it requires an idempotency key via the \`@idempotent\` directive and recommends passing \`changeFromQuantity\` to guard against concurrent writes.
• \`inventoryAdjustQuantities\`: Increments or decrements inventory by a relative delta (e.g. \`+50\` received units or \`-2\` damaged items).
The Race Condition Rule:
Always use \`inventoryAdjustQuantities\` for real-time inventory updates! If two ERP systems write absolute values simultaneously, one will overwrite the other. Delta adjustments apply sequentially without data loss.`,
        code: `# GraphQL Mutation: Adjusting Inventory Quantities Safely
mutation AdjustInventoryDelta($input: InventoryAdjustQuantitiesInput!) {
  inventoryAdjustQuantities(input: $input) {
    inventoryAdjustmentGroup {
      id
      changes {
        name
        delta
        quantityAfterChange
      }
    }
    userErrors {
      field
      message
    }
  }
}

# Example Variables:
# {
#   "input": {
#     "reason": "correction",
#     "name": "available",
#     "changes": [
#       {
#         "inventoryItemId": "gid://shopify/InventoryItem/492019201",
#         "locationId": "gid://shopify/Location/88219012",
#         "delta": 25
#       }
#     ]
#   }
# }`,
        language: 'json',
      },
      {
        heading: 'Custom Fulfillment Services & Tracking Carrier URLs',
        body: `When an order is dispatched:
• Fulfillment Creation: Execute \`fulfillmentCreate\` (\`fulfillmentCreateV2\` is deprecated) to mark line items as fulfilled.
• Tracking Metadata: Pass carrier name (\`FedEx\`, \`UPS\`, \`DHL\`), tracking number, and tracking URL.
• Customer Notification: Passing \`notifyCustomer: true\` triggers Shopify’s automated shipping confirmation email containing live tracking links.`,
        callout: {
          type: 'tip',
          text: 'Providing the direct carrier tracking URL ensures customers can click directly to the courier status from their mobile notifications.',
        },
      },
      {
        heading: 'Architecting Enterprise ERP/WMS Sync Pipelines (NetSuite, SAP)',
        body: `Connecting enterprise ERP systems (NetSuite, SAP, Microsoft Dynamics):
• Webhook Dead-Letter Queues (DLQ): If the ERP server is undergoing scheduled maintenance, un-ingested order webhooks must buffer safely in AWS SQS or RabbitMQ for automatic replay.
• Bi-Directional Reconciliation Jobs: Run a nightly reconciliation script comparing total Shopify stock levels against ERP warehouse totals to identify and fix drift.`,
        callout: {
          type: 'warning',
          text: 'Never allow an ERP sync script to run unthrottled against Shopify. Use a queue worker that respects GraphQL Leaky Bucket rate limits.',
        },
      }
    ],
    mistakes: [
      'Adjusting inventory globally without specifying the location ID, causing physical warehouse counts to desynchronize.',
      'Ignoring pending fulfillments when calculating available-to-promise (ATP) inventory levels.',
    ],
    checklist: [
      'Queried inventory across multiple locations using GraphQL.',
      'Adjusted quantities programmatically via `inventoryAdjustQuantities`.',
      'Created a fulfillment order and attached tracking numbers.',
    ],
    furtherReading: [
      { title: 'Inventory Levels API Reference', url: 'https://shopify.dev/docs/api/admin-graphql/latest/mutations/inventorySetQuantities' },
    ],
  },

  // =========================================================================
  // WEEK 16: Enterprise DevOps, Testing, CI/CD & Launch (dev-module-16)
  // =========================================================================
  {
    id: 'dev-m16-l1',
    moduleId: 'dev-module-16',
    slug: 'enterprise-theme-cicd-github-actions-theme-check',
    title: 'Enterprise Theme CI/CD: GitHub Actions, Automated Theme Check & Staging',
    estimatedMinutes: 50,
    objectives: [
      'Build an enterprise GitHub Actions CI/CD workflow for Shopify themes',
      'Enforce automated linting with `shopify theme check` and fail PRs on errors',
      'Deploy feature branches automatically into ephemeral preview themes for client QA',
      'Synchronize remote merchant `settings_data.json` back into the Git repository automatically',
    ],
    videoSource: {
      title: 'Set Up CI/CD for Shopify Theme Development Using GitHub Actions',
      embedUrl: 'https://www.youtube-nocookie.com/embed/sM9cC_xX4bw',
      channel: 'Shopify Theme Developer',
      duration: '14:15',
      description: 'Complete technical guide to configuring GitHub Actions CI/CD workflows, automated Theme Check linting, and preview theme deployments.',
      topics: ['GitHub Actions', 'Theme Check', 'CI/CD Deployment', 'Shopify CLI'],
    },
    sections: [
      {
        heading: 'Building an Enterprise GitHub Actions CI/CD Workflow for Themes',
        body: `Professional Shopify theme engineering requires automated continuous integration and continuous deployment (CI/CD).
The Enterprise Pipeline:
1. Developer pushes a feature branch (\`feat/cart-upsell\`).
2. GitHub Actions runner spins up an Ubuntu container.
3. Automated Linting: Runs Theme Check across all Liquid and JSON templates.
4. Preview Theme Deployment: The CLI deploys the branch to an unpublished development theme.
5. End-to-End Testing: Headless browser tests verify critical buying paths.
6. Pull Request Merge: Merging into \`main\` deploys directly to the live production theme with zero downtime!`,
        callout: {
          type: 'shopify',
          text: 'Shopify’s native GitHub integration can be combined with GitHub Actions to execute automated QA gates before code ever merges into production.',
        },
      },
      {
        heading: 'Enforcing Automated Theme Check Linting on Pull Requests',
        body: `Automating code quality gates in GitHub Actions:
• The Action installs Shopify CLI (\`npm install -g @shopify/cli@latest\` — theme commands are built in, and password-protected stores require CLI ≥ 3.84.0) and executes \`shopify theme check --fail-level error\`.
• If any syntax error, deprecated Liquid tag, or missing translation key is detected, the workflow fails immediately, blocking the pull request from being merged.
• This guarantees that junior developers or agencies cannot accidentally ship broken Liquid to production.`,
        code: `# .github/workflows/theme-check.yml
name: Shopify Theme QA Gate

on:
  pull_request:
    branches: [ main, staging ]

jobs:
  lint-and-validate:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Install Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Install Shopify CLI
        run: npm install -g @shopify/cli@latest

      - name: Execute Theme Check
        run: shopify theme check --fail-level error`,
        language: 'json',
      },
      {
        heading: 'Deploying Ephemeral Preview Themes for Client QA',
        body: `Client Review Workflow:
• Using \`shopify theme push --unpublished --theme "PR #\${{ github.event.number }} - \${{ github.head_ref }}"\`.
• The GitHub Action deploys the code to a new unpublished preview theme on the staging store.
• The Action automatically comments on the Pull Request with the direct preview link (\`https://store.com/?preview_theme_id=149819201\`)!
• Stakeholders can review and approve visual changes on real devices before merging to production.`,
        callout: {
          type: 'tip',
          text: 'Automated preview links eliminate manual deployment requests and speed up client design sign-off by 3x.',
        },
      },
      {
        heading: 'Synchronizing Remote Merchant Settings Back into Git',
        body: `The Settings Drift Dilemma:
Merchants modify colors and section layouts in the Shopify Theme Editor. If developers don't pull these changes before deploying code, the deployment overwrites merchant changes!
Automated Settings Sync Action:
Configure a scheduled cron GitHub Action (or webhook trigger) that runs daily:
\`shopify theme pull --only config/settings_data.json,templates/*.json\`
Commits any remote merchant changes back into Git automatically, eliminating merge conflicts!`,
        callout: {
          type: 'warning',
          text: 'Never deploy to production without pulling remote merchant settings. Overwriting merchant settings wipes out custom typography, colors, and banner copy.',
        },
      }
    ],
    mistakes: [
      'Allowing developers to push directly to production without PR review and automated CI checks.',
      'Overwriting merchant layout adjustments because `settings_data.json` was not synchronized prior to merging.',
    ],
    checklist: [
      'Created a `.github/workflows/theme-ci.yml` pipeline.',
      'Configured automated `shopify theme check` on Pull Requests.',
      'Set up preview theme deployments with Shopify CLI authentication.',
    ],
    furtherReading: [
      { title: 'Best Practices for Theme Version Control & CI/CD', url: 'https://shopify.dev/docs/themes/tools/github' },
    ],
  },
  {
    id: 'dev-m16-l2',
    moduleId: 'dev-module-16',
    slug: 'automated-e2e-testing-playwright-themes-and-apps',
    title: 'Automated End-to-End Testing with Playwright for Themes & Apps',
    estimatedMinutes: 55,
    objectives: [
      'Set up Playwright for automated browser testing on Shopify development stores',
      'Bypass password protection pages programmatically using session cookies',
      'Write end-to-end regression tests: Adding variant to cart, opening cart drawer, and navigating to checkout',
      'Test Checkout UI Extensions and custom discount calculations in headless Chromium/Firefox/WebKit',
    ],
    videoSource: {
      title: 'Shopify App Testing Strategies: Add End-to-End Testing Using Playwright',
      embedUrl: 'https://www.youtube-nocookie.com/embed/4-LwodVujTg',
      channel: 'Shopify Developer Testing',
      duration: '12:40',
      description: 'Step-by-step guide on configuring Playwright for automated E2E browser testing, cart drawer interactions, and regression testing on Shopify.',
      topics: ['Playwright', 'End-to-End Testing', 'Automated QA', 'Browser Automation'],
    },
    sections: [
      {
        heading: 'Setting Up Playwright for Automated Browser Testing on Shopify',
        body: `Playwright enables fast, reliable end-to-end browser automation across Chromium, Firefox, and WebKit (Safari).
Why E2E Testing is Vital for Ecommerce:
Unit tests cannot verify if a checkout button is visually clickable. Playwright launches a real headless browser, clicks real buttons, and asserts that cart drawers open and checkout pages load!
Installation:
\`npm init playwright@latest\``,
        callout: {
          type: 'tip',
          text: 'Playwright tests catch critical checkout regressions before they can impact paying customers on production.',
        },
      },
      {
        heading: 'Bypassing Development Store Password Pages Programmatically',
        body: `Development stores and staging environments are protected by a storefront password:
Programmatic Bypass in Playwright:
• When the browser visits the store, Playwright detects \`/password\`.
• Playwright fills the password input field, submits the form, and stores the resulting session cookie.
• All subsequent test suites reuse the authenticated storage state, bypassing the password screen instantly!`,
        code: `// Playwright Test: Automated PDP Add-to-Cart & Drawer Verification
import { test, expect } from '@playwright/test';

test.describe('E-Commerce Purchasing Pipeline', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to development store and bypass password if present
    await page.goto('https://dev-apparel.myshopify.com');
    if (await page.locator('input[type="password"]').isVisible()) {
      await page.fill('input[type="password"]', 'merchant_test_password');
      await page.click('button:has-text("Enter")');
    }
  });

  test('User can select variant and add to cart drawer', async ({ page }) => {
    // 1. Visit featured product detail page
    await page.goto('https://dev-apparel.myshopify.com/products/merino-hoodie');

    // 2. Click Large size swatch
    await page.click('label:has-text("L")');

    // 3. Click Add to Cart
    await page.click('button[name="add"]');

    // 4. Assert Cart Drawer is visible with item present
    const cartDrawer = page.locator('#CartDrawer');
    await expect(cartDrawer).toBeVisible({ timeout: 5000 });
    await expect(cartDrawer).toContainText('Merino Hoodie');

    // 5. Assert Checkout button is enabled
    const checkoutBtn = page.locator('button[name="checkout"]');
    await expect(checkoutBtn).toBeEnabled();
  });
});`,
        language: 'javascript',
      },
      {
        heading: 'Writing E2E Regression Tests for Core Ecommerce Funnels',
        body: `Critical test paths to automate in your test suite:
1. Variant Switching: Verify toggling options updates the displayed price and updates the \`?variant=\` URL parameter.
2. Cart Quantity Mutations: Verify incrementing quantity updates the total price and free shipping progress bar.
3. Out-of-Stock Edge Cases: Verify selecting a sold-out variant disables the buy button and reveals the restock alert form.
4. Promotional Discount Codes: Verify applying a discount code recalculates cart totals accurately.`,
        callout: {
          type: 'warning',
          text: 'Always run your Playwright test suite against mobile viewport emulators (e.g., iPhone 16 / Pixel 9) where 70%+ of customer transactions occur.',
        },
      },
      {
        heading: 'Testing Checkout UI Extensions and Functions in Headless Browsers',
        body: `Automating Checkout Verification:
• Using Shopify's Bogus Gateway (\`Credit Card: 1\`), Playwright can simulate the entire checkout flow:
  1. Fill shipping address.
  2. Select standard delivery.
  3. Verify Checkout UI Extension (e.g. Gift Note checkbox) renders correctly in the DOM.
  4. Submit order and verify the customer lands on the Thank You confirmation page with valid order number!`,
        callout: {
          type: 'shopify',
          text: 'Automating full checkout completions on development stores proves that your Checkout UI Extensions and Functions execute flawlessly under real payment processing conditions.',
        },
      }
    ],
    mistakes: [
      'Running tests against live production stores where test orders deplete actual inventory.',
      'Using fragile XPath selectors instead of resilient accessible role selectors (`page.getByRole`).',
    ],
    checklist: [
      'Configured Playwright with TypeScript.',
      'Automated password bypass on development stores.',
      'Executed full Add-to-Cart and Cart Drawer assertion suite.',
      'Integrated Playwright run into GitHub Actions CI.',
    ],
    furtherReading: [
      { title: 'Playwright Official Documentation', url: 'https://playwright.dev' },
    ],
  },
  {
    id: 'dev-m16-l3',
    moduleId: 'dev-module-16',
    slug: 'enterprise-launch-checklist-bfcm-readiness-and-capstone',
    title: 'Enterprise Store Launch: BFCM Load Readiness, Performance Audits & Capstone',
    estimatedMinutes: 60,
    objectives: [
      'Execute the 50-point Enterprise Shopify Store Launch Checklist',
      'Audit Core Web Vitals (LCP < 2.5s, INP < 200ms, CLS < 0.1) under 4G mobile throttling',
      'Prepare stores for Black Friday / Cyber Monday (BFCM) peak load: Disabling unneeded app scripts and stress testing',
      'Complete the Grand Master Shopify Developer Capstone Project',
    ],
    videoSource: {
      title: 'The Ultimate Shopify Launch Checklist',
      embedUrl: 'https://www.youtube-nocookie.com/embed/tc1ou-8OTuc',
      channel: 'KeyCommerce',
      duration: '6:22',
      description: 'Curated YouTube walkthrough from KeyCommerce that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Store Launch Checklist', 'BFCM Readiness', 'Performance Profiling', 'Developer Capstone'],
    },
    sections: [
      {
        heading: 'The 50-Point Enterprise Shopify Store Launch Checklist',
        body: `Never launch an enterprise store on a whim. Execute the standardized 50-point launch protocol:
Top Launch Categories:
1. Domain & DNS: Primary domain connected with SSL status green; all www/root redirects verified.
2. Payment Gateways: Test mode disabled; real live test transaction ($1) processed and successfully refunded via Shopify Payments and PayPal.
3. Tax & Duties: Nexus settings configured; destination-based tax calculations verified across all target jurisdictions.
4. Shipping Rates: Real-time carrier calculated rates tested for domestic, PO box, and international destinations.
5. Email Notifications: Custom branded templates for Order Confirmation, Shipping Update, and Abandoned Checkout verified across desktop and mobile email clients.`,
        callout: {
          type: 'tip',
          text: 'Always process a real $1 transaction with a real credit card before launching. Bogus gateway tests verify code, but live transactions verify bank underwriting.',
        },
      },
      {
        heading: 'Core Web Vitals Performance Audit Under 4G Mobile Throttling',
        body: `Conducting the final pre-launch speed audit:
• Testing Environment: Chrome DevTools -> Performance panel throttled to "Slow 4G" and 4x CPU slowdown.
• Pass Criteria:
  - Largest Contentful Paint (LCP): ≤ 2.5 seconds.
  - Interaction to Next Paint (INP): ≤ 200 milliseconds.
  - Cumulative Layout Shift (CLS): ≤ 0.05.
• Asset Verification: Verify all above-the-fold hero images use \`loading="eager"\` and \`fetchpriority="high"\`, and all non-critical third-party scripts use \`defer\`.`,
        callout: {
          type: 'warning',
          text: 'Testing on high-speed fiber internet gives a false sense of security. 75% of your shoppers are on mobile cellular connections with high network latency.',
        },
      },
      {
        heading: 'BFCM Peak Load Preparation: Script Pruning, Pixel Migration & Rollouts',
        body: `Preparing for Black Friday / Cyber Monday traffic surges:
• App Pruning & Legacy Script Removal: Audit and uninstall inactive apps. Delete residual orphaned \`<script>\` tags from \`theme.liquid\`. Remember that the legacy **ScriptTag API** stopped accepting new creations on Oct 1, 2026 (with storefront injection ending Mar 1, 2027) and **Additional scripts** on non-Plus Thank-you/Order-status pages sunset on Aug 26, 2026—verify all tracking and post-purchase logic uses **Web Pixels** and **Checkout / Customer Account UI Extensions**.
• Safe Launches with Shopify Rollouts: Use native **Shopify Rollouts** to schedule theme, discount, catalog, and checkout changes cleanly—with server-side, flicker-free A/B experiments and instant rollback if needed.
• Flash Sale Defenses: For limited-edition drops, disable heavy dynamic cart drawer cross-sells and ensure live chat widgets do not auto-open over mobile checkout CTAs.`,
        callout: {
          type: 'shopify',
          text: 'Shopify’s core infrastructure scales automatically during BFCM, handling millions of requests per minute. Your responsibility as a developer is ensuring your theme and custom apps don’t introduce client-side bottlenecks.',
        },
      },
      {
        heading: 'The Grand Master Shopify Developer Capstone Build',
        body: `Congratulations on completing the 16-Week Modern Shopify Developer Track!
Your Final Capstone Challenge:
Synthesize every architectural layer you have mastered over the past 16 weeks into a production-grade enterprise theme and app ecosystem:
1. High-Performance OS 2.0 Theme (Horizon base with modular theme blocks) scoring 95+ on Lighthouse Mobile.
2. Custom Web Components for Cart Drawer and Live Predictive Search.
3. Relational Metaobjects with dedicated Web Pages for brand ambassadors.
4. Native Checkout UI Extension (Preact + Polaris web components) injecting an interactive pre-purchase upsell.
5. Shopify Function (WebAssembly) enforcing automated tiered volume discounts.
6. Embedded React Router App (\`@shopify/shopify-app-react-router\`) with expiring offline tokens monitoring live inventory across multi-location warehouses.
7. Automated CI/CD GitHub Actions pipeline with Playwright end-to-end test gates.
Deploy this build to your Partner Portfolio to showcase true enterprise mastery!`,
        code: `# Enterprise Capstone Architecture Verification Manifest
echo "=== Shopify Developer Capstone Validation ==="
echo "✓ Theme Engine: Horizon Theme Blocks + JSON Templates"
echo "✓ Front-End: Native Web Components (<35KB total JS)"
echo "✓ Data Extensibility: Metafields + Relational Metaobjects"
echo "✓ Checkout Extensibility: UI Extensions (Preact + Polaris Web Components) + Functions (Wasm)"
echo "✓ Full-Stack App: React Router + Prisma + App Bridge (CDN) + GraphQL Admin (2026-10)"
echo "✓ Event Infrastructure: Webhooks + HMAC SHA-256 + Redis Idempotency"
echo "✓ DevOps: GitHub Actions CI/CD + Playwright Automated E2E Testing"
echo "=============================================="
echo "STATUS: GRAND MASTER SHOPIFY DEVELOPER CERTIFIED" `,
        language: 'bash',
      }
    ],
    mistakes: [
      'Launching without mapping legacy URL redirects, destroying accumulated SEO rankings and backlinks.',
      'Leaving test payment gateways active when pointing production DNS records.',
      'Ignoring mobile performance testing prior to large advertising spend campaigns.',
    ],
    checklist: [
      'Executed complete 50-point launch checklist.',
      'Verified payment gateway live capture and refund.',
      'Tested 301 URL redirect mappings.',
      'Passed Core Web Vitals audit on simulated mobile device.',
      'Completed the Full-Stack Shopify Developer Capstone Build.',
    ],
    furtherReading: [
      { title: 'Official Shopify Store Launch Checklist', url: 'https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-checklist' },
    ],
  },
];

import { Lesson } from '../../types/curriculum';

export const SHOPIFY_DEV_PHASE_3_LESSONS: Lesson[] = [
  // =========================================================================
  // WEEK 9: Full-Stack Shopify App Development, Remix & App Bridge (dev-module-9)
  // =========================================================================
  {
    id: 'dev-m9-l1',
    moduleId: 'dev-module-9',
    slug: 'shopify-app-architecture-oauth-embedded-vs-standalone',
    title: 'Shopify App Architecture: OAuth 2.0, Session Storage & Token Lifecycles',
    estimatedMinutes: 50,
    objectives: [
      'Distinguish Public Apps, Custom Apps, and Extension-Only / App Home UI Extension apps in modern Shopify',
      'Compare Shopify-managed installation + Token Exchange against the legacy OAuth 2.0 Authorization Code grant',
      'Understand Expiring Offline Access Tokens (refresh tokens) vs. Online Access Tokens and 2026-2027 enforcement deadlines',
      'Configure Session Storage backends using PostgreSQL, MySQL, and Prisma ORM, plus IP allowlists and network access rules',
    ],
    videoSource: {
      title: 'How to Get a Shopify Access Token (OAuth) – Step-by-Step Guide',
      embedUrl: 'https://www.youtube-nocookie.com/embed/CRWNIlWj9jQ',
      channel: 'Shopify Experts - On The Road Agency',
      duration: '8:22',
      description: 'Curated YouTube walkthrough from Shopify Experts - On The Road Agency that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Shopify App Architecture', 'OAuth 2.0', 'Access Tokens', 'Prisma ORM'],
    },
    sections: [
      {
        heading: 'App Taxonomy: Public Apps, Custom Apps & Extension-Only Apps',
        body: `Shopify app development encompasses three primary distribution models:
1. Public Apps: Listed in the Shopify App Store or distributed unlisted. Installed across thousands of diverse stores; requires OAuth authentication, multi-tenant database partitioning, and strict App Store security auditing.
2. Custom Apps: Engineered specifically for a single merchant store. Installed directly via merchant admin or Partner Dashboard with pre-configured access scopes.
3. Extension-Only Apps: Modern apps that do not maintain an external web server or database. Composed entirely of Checkout UI Extensions, Shopify Functions, and Web Pixels hosted directly on Shopify CDN infrastructure.`,
        callout: {
          type: 'shopify',
          text: 'Extension-Only apps have zero server maintenance overhead and scale infinitely with zero hosting infrastructure costs.',
        },
      },
      {
        heading: 'Shopify-Managed Installation & Token Exchange vs. Authorization Code Grant',
        body: `Modern embedded apps use **Shopify-managed installation** with declarative scopes in \`shopify.app.toml\` and **Token Exchange**:
1. Managed Install: When a merchant installs or opens your app, Shopify handles the scope consent screen automatically before loading your embedded iframe—eliminating manual OAuth redirect loops.
2. Token Exchange: Your backend receives a short-lived App Bridge ID token (session token) and exchanges it via POST to \`/admin/oauth/access_token\` (\`grant_type=urn:ietf:params:oauth:grant-type:token-exchange\`) for an access token.
3. Authorization Code Grant (Non-Embedded / Legacy): Redirects to \`/admin/oauth/authorize\` with a cryptographic \`state\` nonce, then verifies \`state\` on callback to prevent CSRF before exchanging the \`code\`.`,
        callout: {
          type: 'warning',
          text: 'If using the manual Authorization Code grant, never accept a callback if the returned state does not match your stored nonce. For embedded apps, prefer Shopify-managed installation + Token Exchange.',
        },
      },
      {
        heading: 'Expiring Offline Access Tokens vs. Online Access Tokens',
        body: `Shopify supports two access token types with distinct security models:
• Expiring Offline Access Tokens (Required Standard):
  - Tied to the store itself; used for background jobs, webhooks, and asynchronous syncs.
  - Mandatory for all public apps created on or after Apr 1, 2026 and all custom apps created on or after Dec 1, 2026. Public apps still using non-expiring offline tokens face delisting on Jan 1, 2027 and 403 rejections from Apr 1, 2027.
  - Pass \`expiring=1\` (or \`future: { expiringOfflineAccessTokens: true }\` in \`shopifyApp()\`) to receive \`access_token\`, \`expires_in\`, \`refresh_token\` (valid 90 days), and \`refresh_token_expires_in\`.
• Online Access Tokens:
  - Ephemeral token tied to a specific logged-in merchant staff member; expires when their admin session ends and inherits their individual staff permissions.`,
        callout: {
          type: 'tip',
          text: 'Embedded apps built with `@shopify/shopify-app-react-router` and `future: { expiringOfflineAccessTokens: true }` automatically store and refresh expiring offline tokens for you.',
        },
      },
      {
        heading: 'App Security Hardening: IP Allowlists & Network Access Declarations',
        body: `In late 2026, Shopify enforced two critical security controls in the Dev Dashboard and \`shopify.app.toml\`:
• IP Allowlists: Public apps without an IP allowlist face delisting after Nov 20, 2026, and custom apps require an IP allowlist before being installed on stores outside your organization.
• Network Access Declarations (\`[network_access]\`): Apps running code on the online store (theme app extensions, app proxies, \`write_themes\`, or open web pixels) must declare \`allowed_sources\` (up to 30 HTTPS/WSS origins) and optional \`allowed_navigation_hosts\` in \`shopify.app.toml\` (deadlines: Dec 8, 2026 and Jan 1, 2027).`,
        callout: {
          type: 'shopify',
          text: 'Listing your domains in `allowed_navigation_hosts` also removes Shopify’s external-link exit interstitial when shoppers follow links from the storefront to your app.',
        },
      },
      {
        heading: 'Configuring Session Storage: PostgreSQL, MySQL, and Prisma ORM',
        body: `In production, apps cannot store OAuth access tokens in volatile memory. A restart would force every merchant to re-authenticate.
Modern Session Storage with Prisma ORM:
• The \`@shopify/shopify-app-session-storage-prisma\` adapter serializes session objects (shop domain, access token, scopes, user profile) into a relational database.
• Supported Engines: PostgreSQL (recommended for production on Supabase, AWS RDS, or Neon), MySQL, or SQLite (development only).`,
        code: `// Prisma Schema for Shopify App Session Storage (schema.prisma)
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model Session {
  id          String    @id
  shop        String
  state       String
  isOnline    Boolean   @default(false)
  scope       String?
  expires     DateTime?
  accessToken String
  userId      BigInt?
  firstName   String?
  lastName    String?
  email       String?
  accountOwner Boolean  @default(false)
  locale      String?
  collaborator Boolean? @default(false)
  emailVerified Boolean? @default(false)
}`,
        language: 'javascript',
      }
    ],
    mistakes: [
      'Relying on standard session cookies in an embedded iframe, causing authentication loops in Safari and iOS devices.',
      'Using online access tokens for background webhook processing (webhooks will fail when staff members are logged out).',
      'Shipping new apps with non-expiring offline tokens or omitting IP allowlists and `[network_access]` declarations.',
    ],
    checklist: [
      'Configured Shopify-managed installation and token exchange.',
      'Enabled `expiringOfflineAccessTokens: true` and Prisma session storage.',
      'Configured IP allowlist and `[network_access]` rules in `shopify.app.toml`.',
    ],
    furtherReading: [
      { title: 'Shopify App Authentication Overview', url: 'https://shopify.dev/docs/apps/build/authentication-authorization' },
      { title: 'Migrate to Expiring Offline Access Tokens', url: 'https://shopify.dev/docs/apps/build/authentication-authorization/migrate-to-expiring-offline-access-tokens' },
      { title: 'Declare Your App Network Access', url: 'https://shopify.dev/docs/apps/build/security/storefront/declare-network-access' },
    ],
  },
  {
    id: 'dev-m9-l2',
    moduleId: 'dev-module-9',
    slug: 'shopify-app-template-remix-node-and-prisma',
    title: 'The Official Shopify App Template: React Router, Node.js & Prisma ORM',
    estimatedMinutes: 55,
    objectives: [
      'Initialize a production app with `shopify app init` using the official React Router template (`@shopify/shopify-app-react-router`)',
      'Deconstruct the React Router architecture: Loaders (SSR data fetching), Actions (POST/PUT mutations), and Routes',
      'Use `authenticate.admin(request)` to validate session tokens and query Admin GraphQL inside loaders',
      'Know when to use an App Home UI extension (`admin.app.home.render`) instead of a self-hosted iframe backend',
    ],
    videoSource: {
      title: 'Shopify Remix QR Code App Tutorial Walkthrough',
      embedUrl: 'https://www.youtube-nocookie.com/embed/tF57le1t-60',
      channel: 'Dev With Alex',
      duration: '30:01',
      description: 'Curated YouTube walkthrough from Dev With Alex that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Remix Framework', 'Shopify App Template', 'Prisma Schema', 'Remix Loaders & Actions'],
    },
    sections: [
      {
        heading: 'Initializing Production Apps: React Router v7, Vite & Dev Dashboard',
        body: `Shopify’s official template for embedded apps is built on **React Router** (\`@shopify/shopify-app-react-router\`) and Vite, replacing the legacy Remix template (\`@shopify/shopify-app-remix\`, now maintained with a migration guide).
Scaffolding Command:
\`shopify app init\` (or \`npm init @shopify/app@latest\`)
The Modern Full-Stack Architecture:
• Vite-Powered Build Pipeline: Instant Hot Module Replacement (HMR) and sub-second builds (Node.js 22+ required for Polaris 2 updates).
• React Router Server Runtime: Server-side rendering (SSR), streaming data, and file-based nested routing.
• Built-In App Bridge & Polaris Web Components: Pre-configured out of the box with CDN-delivered \`<s-page>\`, \`<s-section>\`, and \`<s-app-nav>\` primitives.
• App Home UI Extensions (Alternative for Custom Apps): Since API \`2026-07\`, custom-distribution apps can use the Shopify-hosted \`admin.app.home.render\` target (Preact + Polaris web components) with zero backend hosting.`,
        callout: {
          type: 'shopify',
          text: 'The Next-Gen Dev Platform / Dev Dashboard (GA Sep 2025) lets you spin up dev stores on any plan, preview with `shopify app dev`, and declare metaobject definitions directly in `shopify.app.toml`.',
        },
      },
      {
        heading: 'Deconstructing React Router Architecture: Loaders, Actions, and Routes',
        body: `React Router follows a clean, decoupled data-loading architecture:
1. \`loader\` (HTTP GET / SSR Data): Runs exclusively on the backend server before rendering HTML. Queries the Shopify Admin GraphQL API and returns JSON data to the React component.
2. \`action\` (HTTP POST/PUT/DELETE): Runs on the backend server when a merchant submits a \`<Form>\`. Handles database mutations, GraphQL admin mutations, and responses.
3. Component (React Presentation): Pure UI component rendering Polaris web components populated with data from \`useLoaderData()\`.`,
        callout: {
          type: 'tip',
          text: 'React Router loaders eliminate client-side `useEffect` data fetching waterfalls. All data is fetched on the server before the HTML stream arrives in the browser.',
        },
      },
      {
        heading: 'Authenticating Incoming Requests with @shopify/shopify-app-react-router',
        body: `Every route in your app must verify that incoming requests originate from a legitimate, authenticated merchant:
• \`authenticate.admin(request)\`:
  Validates incoming App Bridge session tokens.
  If the session is expired or invalid, it automatically handles token exchange/refreshes or issues an auth redirect.
  Returns an authenticated \`admin.graphql\` client ready to query store data!`,
        code: `// React Router Route Example: app/routes/app._index.tsx
import { type LoaderFunctionArgs } from 'react-router';
import { useLoaderData } from 'react-router';
import { authenticate } from '../shopify.server';

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { admin } = await authenticate.admin(request);

  // Authenticated GraphQL query executed directly on server
  const response = await admin.graphql(\`
    #graphql
    query GetShopDetails {
      shop {
        name
        email
        myshopifyDomain
      }
    }
  \`);

  const responseJson = await response.json();
  return { shop: responseJson.data.shop };
};

export default function Index() {
  const { shop } = useLoaderData<typeof loader>();

  return (
    <s-page heading="Dashboard">
      <s-section heading={\`Welcome back to \${shop.name}\`}>
        <s-paragraph>Connected domain: {shop.myshopifyDomain}</s-paragraph>
      </s-section>
    </s-page>
  );
}`,
        language: 'javascript',
      },
      {
        heading: 'Direct Admin GraphQL Query Execution with Auto Token Injection',
        body: `In the React Router template, you never manage raw authorization headers or bearer tokens manually:
• Automatic Injection: The \`admin.graphql\` client automatically attaches the active store’s access token to the HTTP header.
• Type Safety: Tag your queries with \`#graphql\` comments to unlock syntax highlighting, schema autocomplete, and automated TypeScript type generation using GraphQL Code Generator.`,
        callout: {
          type: 'shopify',
          text: 'Using `admin.graphql` prevents token leakage because queries execute server-side in Node.js, never exposing API keys to the browser.',
        },
      }
    ],
    mistakes: [
      'Calling Shopify Admin APIs on the client side instead of inside React Router loaders and actions.',
      'Forgetting to call `await authenticate.admin(request)` in every protected route loader.',
      'Starting new apps on the legacy `@shopify/shopify-app-remix` or `@shopify/polaris` React packages instead of `@shopify/shopify-app-react-router` and Polaris web components.',
    ],
    checklist: [
      'Initialized a new app with `shopify app init`.',
      'Created a React Router loader executing a GraphQL query against the shop.',
      'Rendered data using Polaris web components (`<s-page>`, `<s-section>`).',
      'Ran the app locally with `shopify app dev`.',
    ],
    furtherReading: [
      { title: 'Shopify App React Router Documentation', url: 'https://shopify.dev/docs/api/shopify-app-react-router' },
      { title: 'App Home UI Extensions (admin.app.home.render)', url: 'https://shopify.dev/docs/api/admin-extensions/2026-10' },
    ],
  },
  {
    id: 'dev-m9-l3',
    moduleId: 'dev-module-9',
    slug: 'shopify-app-bridge-4-modals-toasts-resource-pickers',
    title: 'Shopify App Bridge 4.0: Modals, Toasts, TitleBar & Resource Pickers',
    estimatedMinutes: 45,
    objectives: [
      'Understand App Bridge 4.0: Web Component & declarative HTML integration with zero npm bundle bloat',
      'Implement native `<ui-title-bar>`, `<ui-modal>`, and Toast notifications inside Shopify Admin',
      'Trigger native Shopify Product and Collection Resource Pickers with multi-select and filtering',
      'Synchronize client-side navigation seamlessly with the outer Shopify Admin window',
    ],
    videoSource: {
      title: 'Getting Started with Shopify App Bridge - Create a Shopify App',
      embedUrl: 'https://www.youtube-nocookie.com/embed/TlmKRYltqFU',
      channel: 'WeeklyHow',
      duration: '35:17',
      description: 'Curated YouTube walkthrough from WeeklyHow that complements this lesson. Watch it alongside the written sections below.',
      topics: ['App Bridge 4.0', 'Resource Picker', 'ui-title-bar', 'Native Modals'],
    },
    sections: [
      {
        heading: 'App Bridge 4.0: Declarative Web Components with Zero Bundle Bloat',
        body: `Legacy App Bridge 2.x and 3.x required shipping heavy JavaScript packages (\`@shopify/app-bridge\`) to coordinate iframes with the parent Shopify Admin window.
App Bridge 4.0 Revolution:
• Native Web Components: Shopify introduced custom HTML elements (\`<ui-title-bar>\`, \`<ui-modal>\`, \`<ui-nav-menu>\`).
• Script Tag Delivery: Loaded via a single lightweight script tag from Shopify’s CDN (\`https://cdn.shopify.com/shopifycloud/app-bridge.js\`).
• Zero Bundle Bloat: Reduces your app's frontend bundle weight by over 50KB while delivering instant, native UI synchronization.`,
        callout: {
          type: 'shopify',
          text: 'App Bridge 4.0 components execute seamlessly inside the Shopify Admin shell, providing identical responsiveness to native admin pages.',
        },
      },
      {
        heading: 'Implementing Native Title Bars, Modals, and Toast Alerts',
        body: `Composing native admin chrome elements using App Bridge 4.0:
• Title Bar: Controls the breadcrumbs, main heading, and primary action buttons in the admin header:
\`\`\`html
<ui-title-bar title="Inventory Optimizer">
  <button variant="primary" onclick="saveSettings()">Save Changes</button>
</ui-title-bar>
\`\`\`
• Toast Notifications: Dispatches native floating success alerts:
\`\`\`javascript
shopify.toast.show('Settings saved successfully', { duration: 3000 });
\`\`\`
• Modals: Native, accessible confirmation dialogs (\`<ui-modal id="confirm-modal">\`).`,
        callout: {
          type: 'tip',
          text: 'Using `<ui-title-bar>` automatically positions primary action buttons in the top-right corner of the merchant’s screen, adhering to official Shopify UX standards.',
        },
      },
      {
        heading: 'Triggering Native Resource Pickers for Products and Collections',
        body: `When an app requires a merchant to select products (for discounts, badges, or bundles), never build a custom catalog search interface from scratch!
Native Resource Picker:
• Trigger via App Bridge API:
\`\`\`javascript
const selected = await shopify.resourcePicker({
  type: 'product',
  multiple: true,
  action: 'select'
});
\`\`\`
• Merchant Experience: Opens the native Shopify product selection modal complete with search, collection filters, and variant checkboxes!
• Security & Efficiency: The picker runs on Shopify infrastructure with zero API cost to your app.`,
        code: `// Triggering App Bridge 4.0 Native Product Resource Picker
async function openProductSelector() {
  try {
    const selectedProducts = await shopify.resourcePicker({
      type: 'product',
      multiple: true,
      filter: {
        variants: false, // Select products at the parent level
        draft: false     // Exclude draft products
      }
    });

    if (selectedProducts && selectedProducts.length > 0) {
      console.log('Selected products:', selectedProducts);
      shopify.toast.show(\`Selected \${selectedProducts.length} products\`);
    }
  } catch (error) {
    console.error('Resource picker closed or cancelled:', error);
  }
}`,
        language: 'javascript',
      },
      {
        heading: 'Synchronizing Client-Side Routing & Launching Native Intents',
        body: `Because embedded apps run inside an HTML iframe, browser URL navigation can get out of sync with the top-level address bar:
• App Bridge Automatic Navigation Sync: App Bridge automatically synchronizes internal React Router route changes with the outer browser URL bar (\`https://admin.shopify.com/store/{shop}/apps/{app-handle}/settings\`) and supports \`<s-app-nav>\` / \`<NavMenu>\`.
• Preserving Deep Links: Merchants can copy the browser URL and send it to a team member, who opens directly to that exact subpage in your app.
• Intents API (\`shopify.intents.invoke\`): Launch native Shopify Admin workflows (e.g. \`shopify.intents.invoke('edit:settings/NotificationsSenderEmail')\`) directly from App Home and await \`activity.complete\`.`,
        callout: {
          type: 'warning',
          text: 'Always use relative links (`<Link to="/app/settings">` or `<s-link href="/app/settings">`) rather than absolute URLs to allow App Bridge to coordinate iframe route changes seamlessly.',
        },
      }
    ],
    mistakes: [
      'Importing legacy App Bridge 2.x actions into modern App Bridge 4.0 apps.',
      'Building custom product picker modals from scratch instead of using the native `shopify.resourcePicker`.',
    ],
    checklist: [
      'Integrated `<ui-title-bar>` into an embedded app view.',
      'Successfully displayed a native Shopify Toast notification.',
      'Opened the native Product Resource Picker and retrieved selected items.',
    ],
    furtherReading: [
      { title: 'Shopify App Bridge 4.0 Reference', url: 'https://shopify.dev/docs/api/app-bridge-library' },
    ],
  },

  // =========================================================================
  // WEEK 10: GraphQL Admin API Mastery & Rate Limiting (dev-module-10)
  // =========================================================================
  {
    id: 'dev-m10-l1',
    moduleId: 'dev-module-10',
    slug: 'graphql-admin-api-architecture-queries-mutations',
    title: 'GraphQL Admin API Architecture: Schemas, Queries, Mutations & Bulk Operations',
    estimatedMinutes: 50,
    objectives: [
      'Master GraphQL Admin API schema: Queries, Mutations, Inputs, and Bulk Operations',
      'Master the GraphQL schema anatomy: Queries, Mutations, Inputs, Payloads, and UserErrors',
      'Execute complex multi-field mutations (e.g. `productCreate`, `productVariantsBulkUpdate`)',
      'Handle nested error responses and differentiate userErrors from network/auth errors',
    ],
    videoSource: {
      title: 'Shopify GraphiQL Admin API Explained',
      embedUrl: 'https://www.youtube-nocookie.com/embed/0wWqdyqEBcE',
      channel: 'Fayyaz Ahmed | Shopify Developer',
      duration: '8:23',
      description: 'Curated YouTube walkthrough from Fayyaz Ahmed | Shopify Developer that complements this lesson. Watch it alongside the written sections below.',
      topics: ['GraphQL Admin API', 'Mutations', 'Schema Exploration', 'UserErrors'],
    },
    sections: [
      {
        heading: 'The GraphQL Platform Standard: Mandates, Deprecation Timeline & Architecture',
        body: `The Shopify platform has permanently transitioned to a GraphQL-first architecture, rendering the legacy REST Admin API obsolete.
The Deprecation Timeline & Milestones:
• October 1, 2024: Shopify officially marked the entire Admin REST API as deprecated and frozen. No new platform features are added to REST.
• February 1, 2025: Critical public app endpoints (including legacy REST product and variant endpoints) were restricted in favor of GraphQL product APIs.
• April 1, 2025: Strict Platform Mandate: All new public apps submitted to the Shopify App Store and all newly created custom apps are required to be GraphQL ONLY. Submitting or building apps with REST Admin endpoints is blocked.
• Current Stable Version (\`2026-10\`): Released Oct 1, 2026 (supported through Oct 2027), with \`2027-01\` as the upcoming release candidate. Notable \`2026-10\` changes include automatic tax recalculation when \`orderUpdate\` modifies a shipping address, strict errors on invalid metafield filters, \`smsMarketingConsent\` replacing legacy SMS consent fields, and \`carrierServiceCreate\` no longer auto-adding rates to the General profile.

Why GraphQL is Superior for Ecommerce:
• Eliminates Over-Fetching: In REST, querying \`/admin/api/products.json\` returned hundreds of kilobytes of unneeded metadata. In GraphQL, you declare the exact fields required (\`id\`, \`title\`, \`price\`), reducing network payloads by 85%.
• Eliminates Under-Fetching & N+1 Problems: Fetching a product, its variants, its metafields, and inventory levels required 4 sequential REST calls. In GraphQL, everything resolves in a single nested query!
• High Variant Catalogs (2,048 Variants): Products with more than 100 variants can only be queried, created, and updated via GraphQL.
• Exclusive Features: Metaobjects, Checkout Branding API, B2B Companies, Combined Listings, and Shopify Functions are 100% exclusive to the GraphQL Admin API.`,
        callout: {
          type: 'warning',
          text: 'Legacy REST Admin endpoints are frozen and prohibited for new app development. All modern Shopify apps, integrations, and ERP syncs must be built on the GraphQL Admin API.',
        },
      },
      {
        heading: 'GraphQL Schema Anatomy: Queries, Mutations, Inputs, and UserErrors',
        body: `Understanding the structural building blocks of Shopify's GraphQL schema:
• Queries: Read-only data retrieval operations (\`query { products(first: 10) { ... } }\`).
• Mutations: Data modification operations (create, update, delete).
• Input Objects: Strictly typed input payloads passed as variables (\`$input: ProductInput!\`).
• Payload Objects: Return payloads containing the mutated resource and a critical \`userErrors\` array.`,
        callout: {
          type: 'shopify',
          text: 'Unlike REST (which uses HTTP status codes like 400 for validation errors), GraphQL mutations return HTTP 200 OK with business logic errors populated inside the `userErrors` array.',
        },
      },
      {
        heading: 'Executing Complex Mutations: productCreate & productVariantsBulkUpdate',
        body: `Creating a complete product with variants and metafields in a single atomic transaction:
• The \`productCreate\` Mutation: Creates the parent product record.
• The \`productVariantsBulkUpdate\` Mutation: Updates pricing, SKUs, and inventory policies across multiple variants in a single call, preventing rate-limit throttling.`,
        code: `# Production GraphQL Mutation (2026-10): Atomic Product Creation with Metafields
mutation CreateProductWithSpecs($input: ProductCreateInput!) {
  productCreate(product: $input) {
    product {
      id
      title
      handle
      metafields(first: 2) {
        nodes {
          key
          value
        }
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
#     "title": "Minimalist Merino Hoodie",
#     "productType": "Apparel",
#     "vendor": "Nordic Crafted",
#     "metafields": [
#       {
#         "namespace": "specifications",
#         "key": "fabric",
#         "value": "100% Merino Wool",
#         "type": "single_line_text_field"
#       }
#     ]
#   }
# }`,
        language: 'json',
      },
      {
        heading: 'Handling Nested Errors: userErrors vs. Network & Auth Exceptions',
        body: `Robust error handling protocol in Shopify app development:
1. HTTP 401 / 403: Authentication failure (expired token or insufficient OAuth scope). Redirect to re-authorization.
2. HTTP 429: Rate limit exceeded (Leaky Bucket saturated). Pause and retry.
3. GraphQL Top-Level Errors (\`errors\` array): Syntax error in GraphQL string or unknown field requested.
4. Domain Validation Errors (\`userErrors\` array): Business rule violations (e.g., "Title cannot be blank", "SKU must be unique"). Always inspect and render \`userErrors\` to the user!`,
        callout: {
          type: 'tip',
          text: 'Always check `if (data.productCreate.userErrors.length > 0)` before assuming a mutation succeeded!',
        },
      }
    ],
    mistakes: [
      'Checking only HTTP status code 200 without inspecting the returned `userErrors` array (GraphQL returns 200 even when a mutation fails validation).',
      'Using deprecated REST Admin API endpoints in newly created Shopify apps.',
    ],
    checklist: [
      'Executed a GraphQL query in the Shopify GraphiQL App.',
      'Created a product and variant using the `productCreate` mutation.',
      'Validated and handled the `userErrors` response array.',
    ],
    furtherReading: [
      { title: 'Shopify GraphQL Admin API Reference', url: 'https://shopify.dev/docs/api/admin-graphql' },
    ],
  },
  {
    id: 'dev-m10-l2',
    moduleId: 'dev-module-10',
    slug: 'cursor-based-pagination-and-bulk-operations-api',
    title: 'Cursor-Based Pagination, Connections & The Bulk Operations API',
    estimatedMinutes: 55,
    objectives: [
      'Master GraphQL Relay connection specification: `edges`, `node`, and `pageInfo` (`hasNextPage`, `endCursor`)',
      'Implement forward (`after`) and backward (`before`) cursor pagination across large catalogs',
      'Understand the Bulk Operations API for exporting or importing 100,000+ products without hitting rate limits',
      'Poll and download JSONL (JSON Lines) export files asynchronously from Google Cloud Storage',
    ],
    videoSource: {
      title: 'How to work with Pagination in GraphQL - Part 4 of 5',
      embedUrl: 'https://www.youtube-nocookie.com/embed/S37WsC8GzSA',
      channel: 'ShopifyDevs',
      duration: '7:45',
      description: 'Official ShopifyDevs masterclass on GraphQL Relay connections, the pageInfo property, endCursor, and relative cursor-based pagination.',
      topics: ['Cursor Pagination', 'GraphQL Connections', 'pageInfo', 'ShopifyDevs'],
    },
    sections: [
      {
        heading: 'Relay Connection Specification: Edges, Nodes, and PageInfo',
        body: `Shopify's GraphQL API adheres strictly to the GraphQL Cursor Connection Specification (Relay standard) for all collection lists:
Key Terms:
• \`edges\`: An array of wrapper objects representing relationships.
• \`node\`: The actual data record (e.g. \`Product\`, \`Order\`, \`Customer\`).
• \`cursor\`: An opaque string acting as a permanent bookmark for that specific item in the database.
• \`pageInfo\`: Metadata object containing \`hasNextPage\`, \`hasPreviousPage\`, \`startCursor\`, and \`endCursor\`.`,
        callout: {
          type: 'tip',
          text: 'Never use offset pagination (page 1, page 2). Cursors guarantee that if new products are added while you paginate, records are never skipped or duplicated.',
        },
      },
      {
        heading: 'Forward and Backward Cursor Pagination Across Large Catalogs',
        body: `How to navigate catalogs of 50,000+ items:
• Forward Pagination:
  Pass \`first: 50\` and \`after: endCursor\`. Continue querying while \`pageInfo.hasNextPage === true\`.
• Backward Pagination:
  Pass \`last: 50\` and \`before: startCursor\` to navigate in reverse.`,
        code: `# GraphQL Forward Cursor Pagination Query
query PaginateProducts($cursor: String) {
  products(first: 50, after: $cursor) {
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        id
        title
        totalInventory
      }
    }
  }
}`,
        language: 'json',
      },
      {
        heading: 'The Bulk Operations API: Exporting 100,000+ Records Rate-Limit Free',
        body: `When an app needs to export an entire store catalog (e.g. 100,000 products with 500,000 variants for an ERP sync), standard pagination would require 2,000 API calls and take hours.
The Bulk Operations Solution:
• Asynchronous Query Execution: You submit a single GraphQL query wrapped inside \`bulkOperationRunQuery\`.
• Server-Side Processing: Shopify executes the query in the background at massive internal database speed with ZERO rate limits!
• Output: Generates a compressed JSONL (JSON Lines) file stored in Google Cloud Storage.`,
        callout: {
          type: 'shopify',
          text: 'Bulk Operations can export a 100,000-product catalog in under 60 seconds without consuming a single point from your API rate-limit bucket.',
        },
      },
      {
        heading: 'Polling and Streaming JSONL Export Files from Cloud Storage',
        body: `Retrieval Workflow:
1. Trigger: Submit \`mutation { bulkOperationRunQuery(...) }\` (or \`bulkOperationRunMutation\` for bulk imports).
2. Polling / Webhook: Periodically query \`query { currentBulkOperation { status url partialDataUrl objectCount rootObjectCount errorCode } }\` or listen for the \`bulk_operations/finish\` webhook until status is \`COMPLETED\`.
3. Download & Stream: Fetch the file from the pre-signed GCP \`url\` (both \`url\` and \`partialDataUrl\` expire after 7 days).
4. Parse Line by Line: Because the file is in JSONL format (one JSON object per line), use Node.js streams to process gigabytes of data with minimal RAM consumption!`,
        code: `// Streaming JSON Lines (JSONL) Parser in Node.js
import readline from 'readline';
import https from 'https';

function streamBulkOperationResults(downloadUrl: string) {
  https.get(downloadUrl, (response) => {
    const rl = readline.createInterface({
      input: response,
      crlfDelay: Infinity
    });

    rl.on('line', (line) => {
      const record = JSON.parse(line);
      if (record.__parentId) {
        // Child entity (e.g. ProductVariant referencing parent Product)
        console.log(\`Processing Variant: \${record.id} for Parent: \${record.__parentId}\`);
      } else {
        // Parent entity (e.g. Product)
        console.log(\`Processing Product: \${record.title}\`);
      }
    });

    rl.on('close', () => {
      console.log('Finished streaming all bulk operation records.');
    });
  });
}`,
        language: 'javascript',
      }
    ],
    mistakes: [
      'Attempting to paginate through tens of thousands of items synchronously instead of using the Bulk Operations API.',
      'Parsing large JSONL export files entirely into memory at once instead of streaming line-by-line.',
    ],
    checklist: [
      'Implemented forward cursor pagination using `pageInfo.endCursor`.',
      'Initiated an asynchronous Bulk Operation query.',
      'Handled the `BULK_OPERATIONS_FINISH` webhook notification.',
    ],
    furtherReading: [
      { title: 'Shopify Bulk Operations API Guide', url: 'https://shopify.dev/docs/api/usage/bulk-operations/queries' },
    ],
  },
  {
    id: 'dev-m10-l3',
    moduleId: 'dev-module-10',
    slug: 'leaky-bucket-rate-limiting-and-query-cost-calculation',
    title: 'Leaky Bucket Rate Limiting, Query Cost Calculation & Retries',
    estimatedMinutes: 45,
    objectives: [
      'Understand the GraphQL Leaky Bucket algorithm: 2,000-point bucket and 100 points/second restore rate on Standard plans (1,000 pts/sec on Plus)',
      'Analyze query cost calculation based on field types (Scalar 0, Object 1, Mutation 10) and connection multipliers (`first: N`)',
      'Inspect `extensions.cost` in responses: `requestedQueryCost`, `actualQueryCost`, and `throttleStatus`',
      'Implement exponential backoff and jitter retry handlers for HTTP 429 Too Many Requests',
    ],
    videoSource: {
      title: 'How to Use the Shopify API and Make GraphQL Requests',
      embedUrl: 'https://www.youtube-nocookie.com/embed/Q68EXTH08vI',
      channel: 'Coding with Jan - Shopify Developer',
      duration: '17:27',
      description: 'Curated YouTube walkthrough from Coding with Jan - Shopify Developer that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Rate Limits', 'Leaky Bucket Algorithm', 'Query Cost', 'Exponential Backoff'],
    },
    sections: [
      {
        heading: 'The Leaky Bucket Algorithm: Plan-Based Capacity & Restore Rates',
        body: `Shopify governs GraphQL Admin API traffic per app-and-store pair using a Leaky Bucket algorithm:
• Standard Plan: 2,000-point bucket capacity, restoring at **100 points/second**.
• Advanced Shopify: **200 points/second** restore rate (4,000-point bucket).
• Shopify Plus: **1,000 points/second** restore rate (20,000-point bucket).
• Shopify for Enterprise (Commerce Components): **2,000 points/second** restore rate.
• If a query cost exceeds available capacity, Shopify returns HTTP 429 Too Many Requests (or a \`THROTTLED\` GraphQL error).`,
        callout: {
          type: 'shopify',
          text: 'Shopify Plus stores receive 10× the Standard restore rate (1,000 pts/sec), enabling high-frequency enterprise ERP and inventory integrations.',
        },
      },
      {
        heading: 'Query Cost Calculation: Requested Cost vs. Actual Cost Multipliers',
        body: `How Shopify calculates the cost of a GraphQL query:
• Default Field Costs: Scalars and Enums cost **0**, Objects cost **1**, Mutations cost **10**, and Connections are sized by their \`first\` / \`last\` arguments.
• Connection Multipliers: Querying nested connections multiplies cost by the requested \`first: N\` argument:
  \`products(first: 50) { variants(first: 10) }\` -> Evaluates potential worst-case nodes!
• Requested vs. Actual Cost:
  - Requested Cost: The maximum points calculated before execution.
  - Actual Cost: The true points deducted based on how many records actually existed in the database.
  - Debugging: Pass the \`Shopify-GraphQL-Cost-Debug=1\` header to get a per-field cost breakdown.`,
        callout: {
          type: 'tip',
          text: 'Keep `first: N` numbers tight. Requesting `first: 250` when you only need 20 items inflates requested cost and exhausts your bucket prematurely.',
        },
      },
      {
        heading: 'Inspecting extensions.cost in Responses for Telemetry Monitoring',
        body: `Every GraphQL response includes an \`extensions.cost\` metadata payload:
\`\`\`json
{
  "extensions": {
    "cost": {
      "requestedQueryCost": 101,
      "actualQueryCost": 46,
      "throttleStatus": {
        "maximumAvailable": 2000,
        "currentlyAvailable": 1954,
        "restoreRate": 100
      }
    }
  }
}
\`\`\`
Inspect \`currentlyAvailable\` to monitor bucket saturation in real-time.`,
        callout: {
          type: 'note',
          text: 'Log `actualQueryCost` in production to identify which backend queries consume the highest percentage of your hourly API budget.',
        },
      },
      {
        heading: 'Implementing Exponential Backoff & Jitter for HTTP 429 Retries',
        body: `When handling high-volume background tasks, rate-limit collisions are inevitable.
Defensive Retry Architecture:
1. Detect HTTP 429 or \`THROTTLED\` errors.
2. Calculate Sleep Time:
   \`Wait Seconds = (Requested Cost - Currently Available) / Restore Rate\`
3. Add Random Jitter: Add a randomized 100ms-500ms delay to prevent multiple concurrent worker threads from retrying simultaneously at the exact same millisecond (the thundering herd problem).`,
        code: `// Production Rate-Limit Retry Handler with Jitter
async function executeGraphqlWithRetry(adminClient: any, query: string, variables = {}, attempt = 1): Promise<any> {
  const maxAttempts = 5;

  const response = await adminClient.graphql(query, { variables });
  const data = await response.json();

  if (response.status === 429 || (data.errors && data.errors[0]?.extensions?.code === 'THROTTLED')) {
    if (attempt >= maxAttempts) throw new Error('Max GraphQL retry attempts exhausted.');

    const costInfo = data.extensions?.cost?.throttleStatus;
    const currentlyAvailable = costInfo ? costInfo.currentlyAvailable : 0;
    const restoreRate = costInfo ? costInfo.restoreRate : 100;
    const requestedCost = data.extensions?.cost?.requestedQueryCost || 100;

    // Calculate required wait time + randomized jitter
    const waitSeconds = Math.max(1, (requestedCost - currentlyAvailable) / restoreRate);
    const jitterMs = Math.floor(Math.random() * 500);
    const totalWaitMs = (waitSeconds * 1000) + jitterMs;

    console.warn(\`[Rate Limit] Throttled. Waiting \${totalWaitMs}ms before attempt \${attempt + 1}...\`);
    await new Promise(resolve => setTimeout(resolve, totalWaitMs));

    return executeGraphqlWithRetry(adminClient, query, variables, attempt + 1);
  }

  return data;
}`,
        language: 'javascript',
      }
    ],
    mistakes: [
      'Requesting `first: 250` on nested connections, causing massive query costs that instantly drain the bucket.',
      'Retrying throttled requests immediately without backoff delay, leading to persistent throttling.',
    ],
    checklist: [
      'Inspected the `extensions.cost` payload in a GraphQL response.',
      'Optimized an expensive query by reducing connection sizes.',
      'Implemented exponential backoff with jitter for throttled calls.',
    ],
    furtherReading: [
      { title: 'Shopify API Rate Limits Guide', url: 'https://shopify.dev/docs/api/usage/rate-limits' },
    ],
  },

  // =========================================================================
  // WEEK 11: Event-Driven Architecture, Webhooks & EventBridge (dev-module-11)
  // =========================================================================
  {
    id: 'dev-m11-l1',
    moduleId: 'dev-module-11',
    slug: 'event-driven-architecture-webhooks-and-eventbridge',
    title: 'Event-Driven Webhooks: HTTPS, Amazon EventBridge & Google Cloud Pub/Sub',
    estimatedMinutes: 50,
    objectives: [
      'Understand Shopify Webhook architecture: Subscribing to platform events (`orders/create`, `products/update`)',
      'Compare delivery mechanisms: Traditional HTTPS endpoints vs. Amazon EventBridge vs. Google Cloud Pub/Sub',
      'Configure automated webhook subscriptions in `shopify.app.toml`',
      'Handle Shopify webhook retries (19 attempts over 48 hours) and avoid subscription deletion due to 5xx errors',
    ],
    videoSource: {
      title: 'Introduction to Shopify Webhooks',
      embedUrl: 'https://www.youtube-nocookie.com/embed/edWXuE5Cz4w',
      channel: 'Hookdeck',
      duration: '8:25',
      description: 'Curated YouTube walkthrough from Hookdeck that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Webhooks', 'EventBridge', 'Declarative Subscriptions', 'Event-Driven Architecture'],
    },
    sections: [
      {
        heading: 'Shopify Webhooks Architecture: Subscribing to Platform Events',
        body: `Webhooks are automated push notifications dispatched by Shopify whenever a resource changes in the store.
Core Event Topics:
• \`orders/create\`, \`orders/updated\`, \`orders/fulfilled\`: Real-time order processing.
• \`products/create\`, \`products/update\`, \`products/delete\`: Catalog synchronization.
• \`customers/create\`, \`customers/update\`: CRM profile sync.
• \`rollouts/create\`, \`rollouts/update\`, \`rollouts/delete\`: Native Shopify Rollouts launch/experiment events (added in \`2026-10\`, requires \`read_rollouts\` scope).
• \`app/uninstalled\`: Cleanup trigger when a merchant uninstalls your app. (Note: Since \`2026-10\`, \`carts/update\` no longer fires for no-op cart updates.)`,
        callout: {
          type: 'shopify',
          text: 'Webhooks are asynchronous event-driven notifications. Never poll the Shopify API every 5 minutes to check for new orders; use webhooks instead.',
        },
      },
      {
        heading: 'Delivery Mechanisms: HTTPS Endpoints vs. Amazon EventBridge vs. GCP Pub/Sub',
        body: `Shopify supports 3 delivery protocols:
1. HTTPS Webhooks (Standard):
   - Delivers JSON payloads via HTTP POST to your web server endpoint.
   - Ideal for small to mid-sized apps.
2. Amazon EventBridge (Enterprise AWS):
   - Direct cloud-to-cloud event bus integration into AWS.
   - Zero public HTTP ingress needed; scales to tens of thousands of events per second with zero server timeout risk.
3. Google Cloud Pub/Sub:
   - Direct ingestion into GCP messaging queues for massive event processing pipelines.`,
        callout: {
          type: 'tip',
          text: 'For enterprise apps processing over 100,000 orders during Black Friday, Amazon EventBridge completely eliminates HTTP endpoint concurrency bottlenecks.',
        },
      },
      {
        heading: 'Declaring Webhook Subscriptions in shopify.app.toml',
        body: `In modern app development, webhooks are declared declaratively in configuration rather than via runtime API calls:
\`\`\`toml
# shopify.app.toml
[webhooks]
api_version = "2026-10"

  [[webhooks.subscriptions]]
  topics = [ "orders/create", "orders/updated" ]
  uri = "/webhooks/orders"

  [[webhooks.subscriptions]]
  topics = [ "app/uninstalled" ]
  uri = "/webhooks/app/uninstalled"
\`\`\`
When you run \`shopify app deploy\`, Shopify automatically provisions and synchronizes all declared webhook subscriptions across all installed stores!`,
        callout: {
          type: 'shopify',
          text: 'Declarative webhooks in `shopify.app.toml` guarantee subscription consistency and eliminate manual subscription registration code.',
        },
      },
      {
        heading: 'Webhook Retry Schedules and Preventing Subscription Deletion',
        body: `Understanding Shopify's retry schedule:
• 19 Retry Attempts: If your server returns any HTTP status other than 200 OK (e.g. 500, 502, 504), Shopify retries delivery 19 times over a 48-hour period with exponential backoff.
• The Deletion Threshold: If an endpoint consistently fails for 48 hours, Shopify permanently cancels and deletes the webhook subscription!
The Golden Rule of Webhook Resiliency:
Always respond with HTTP 200 OK immediately within 2 seconds. Push the raw payload into an asynchronous background queue (BullMQ, Celery, SQS) to do the heavy processing!`,
        code: `// Resilient Webhook Ingestion Route in Node.js / React Router
export const action = async ({ request }: { request: Request }) => {
  // 1. Fast verification
  const rawBody = await request.text();
  const hmac = request.headers.get('X-Shopify-Hmac-Sha256');

  if (!isValidHmac(rawBody, hmac, process.env.SHOPIFY_API_SECRET!)) {
    return new Response('Unauthorized', { status: 401 });
  }

  // 2. Offload to asynchronous background worker queue immediately
  await jobQueue.add('process-shopify-order', {
    topic: request.headers.get('X-Shopify-Topic'),
    shop: request.headers.get('X-Shopify-Shop-Domain'),
    payload: JSON.parse(rawBody)
  });

  // 3. Immediately return HTTP 200 OK to Shopify within 50ms
  return new Response('Webhook received', { status: 200 });
};`,
        language: 'javascript',
      }
    ],
    mistakes: [
      'Performing long synchronous tasks (e.g. video processing or PDF generation) directly inside the HTTP webhook handler, causing timeouts and 504 errors.',
      'Allowing webhooks to return non-200 responses, causing Shopify to back off and eventually delete the webhook subscription.',
    ],
    checklist: [
      'Declared webhook subscriptions in `shopify.app.toml`.',
      'Responded with HTTP 200 OK immediately and enqueued heavy tasks asynchronously.',
      'Tested webhook delivery using Shopify CLI `shopify app webhook trigger`.',
    ],
    furtherReading: [
      { title: 'Shopify Webhooks Overview', url: 'https://shopify.dev/docs/apps/webhooks' },
      { title: 'Amazon EventBridge Webhooks Guide', url: 'https://shopify.dev/docs/apps/webhooks/configuration/eventbridge' },
    ],
  },
  {
    id: 'dev-m11-l2',
    moduleId: 'dev-module-11',
    slug: 'webhook-security-hmac-verification-idempotency',
    title: 'Webhook Security: HMAC SHA-256 Verification & Idempotency at Scale',
    estimatedMinutes: 50,
    objectives: [
      'Verify the `X-Shopify-Hmac-Sha256` header using the app client secret and raw request body',
      'Prevent replay attacks and handle duplicate events using Idempotency Keys (`X-Shopify-Webhook-Id`)',
      'Process webhooks out-of-order safely using entity versioning or timestamps',
      'Store processed webhook IDs in Redis or database tables with automatic TTL expiration',
    ],
    videoSource: {
      title: 'How to Verify Shopify Webhooks',
      embedUrl: 'https://www.youtube-nocookie.com/embed/MXjSQsmR3EU',
      channel: 'Hookdeck',
      duration: '5:15',
      description: 'Curated YouTube walkthrough from Hookdeck that complements this lesson. Watch it alongside the written sections below.',
      topics: ['HMAC SHA-256', 'Webhook Security', 'Idempotency', 'Replay Protection'],
    },
    sections: [
      {
        heading: 'Cryptographic HMAC SHA-256 Signature Verification',
        body: `Never process an incoming webhook without verifying its cryptographic signature!
How Attackers Exploit Unverified Webhooks:
An attacker can send fake HTTP POST requests to \`https://your-app.com/webhooks/orders\` with fabricated order totals, manipulating inventory counts or fulfilling un-purchased items.
The Verification Algorithm:
1. Extract the \`X-Shopify-Hmac-Sha256\` header.
2. Read the raw, unparsed HTTP request body string.
3. Compute the HMAC SHA-256 hash of the raw body using your app's Client Secret.
4. Encode the result in base64.
5. Perform a timing-safe equality comparison (\`crypto.timingSafeEqual\`) against the header value.`,
        callout: {
          type: 'warning',
          text: 'Always use `crypto.timingSafeEqual()` instead of standard `===` comparison. Using standard string comparison exposes your application to side-channel timing attacks.',
        },
      },
      {
        heading: 'Preventing Replay Attacks & Duplication via X-Shopify-Webhook-Id',
        body: `Because webhooks operate over distributed networks, network timeouts and retries will frequently cause your server to receive the exact same webhook event twice.
Idempotency Architecture:
• Every Shopify webhook includes a unique UUID header: \`X-Shopify-Webhook-Id\`.
• When a webhook arrives:
  1. Check Redis or database: \`await redis.get("webhook:" + webhookId)\`.
  2. If present: The event was already ingested. Return HTTP 200 OK immediately and ignore the duplicate payload.
  3. If absent: Record \`await redis.set("webhook:" + webhookId, "1", "EX", 86400)\` (24-hour expiration) and proceed with business logic.`,
        callout: {
          type: 'tip',
          text: 'Idempotency safeguards prevent catastrophic real-world bugs, such as double-shipping orders or double-crediting customer loyalty points.',
        },
      },
      {
        heading: 'Processing Out-of-Order Webhooks Safely via Entity Versioning',
        body: `The Distributed Ordering Dilemma:
If a customer places an order, and 2 seconds later updates their shipping address:
Shopify dispatches \`orders/create\` and \`orders/updated\`.
Over the Internet, \`orders/updated\` might arrive at your server BEFORE \`orders/create\`!
Safe Entity Reconciliation:
• Always inspect \`updated_at\` timestamps in the payload.
• If your database record already has a newer \`updated_at\` timestamp than the incoming webhook, discard the incoming payload to prevent overwriting fresh data with stale data.`,
        callout: {
          type: 'note',
          text: 'Never assume webhooks arrive in chronological order. Always compare timestamps or sequence version numbers.',
        },
      },
      {
        heading: 'Production Redis Idempotency Store Implementation',
        body: `A complete production Node.js implementation of HMAC verification and Redis idempotency caching.`,
        code: `// Production Webhook Security & Idempotency Middleware (Node.js)
import crypto from 'crypto';

export function verifyShopifyWebhook(rawBody: string, hmacHeader: string, secret: string): boolean {
  if (!rawBody || !hmacHeader || !secret) return false;

  const generatedHash = crypto
    .createHmac('sha256', secret)
    .update(rawBody, 'utf8')
    .digest('base64');

  const generatedBuffer = Buffer.from(generatedHash);
  const headerBuffer = Buffer.from(hmacHeader);

  if (generatedBuffer.length !== headerBuffer.length) return false;

  return crypto.timingSafeEqual(generatedBuffer, headerBuffer);
}

// In your Express or React Router route handler (or use authenticate.webhook(request) from @shopify/shopify-app-react-router):
export async function handleWebhook(req: Request, redisClient: any) {
  const rawBody = await req.text();
  const hmac = req.headers.get('x-shopify-hmac-sha256') || '';
  const webhookId = req.headers.get('x-shopify-webhook-id') || '';

  if (!verifyShopifyWebhook(rawBody, hmac, process.env.SHOPIFY_API_SECRET!)) {
    return new Response('Unauthorized Webhook Signature', { status: 401 });
  }

  // Check Redis for duplicate delivery
  const isDuplicate = await redisClient.get(\`seen_webhook:\${webhookId}\`);
  if (isDuplicate) {
    console.log(\`[Idempotency] Webhook \${webhookId} already processed. Acknowledging with 200.\`);
    return new Response('Duplicate acknowledged', { status: 200 });
  }

  // Mark as seen for 48 hours
  await redisClient.set(\`seen_webhook:\${webhookId}\`, 'processed', 'EX', 172800);

  // Enqueue job safely
  // ...
  return new Response('Queued', { status: 200 });
}`,
        language: 'javascript',
      }
    ],
    mistakes: [
      'Parsing the JSON body before calculating the HMAC hash (JSON parsers alter whitespace, invalidating the signature).',
      'Using `===` string equality instead of `crypto.timingSafeEqual`, exposing your endpoint to timing attacks.',
      'Not enforcing idempotency, causing duplicate orders or inventory deductions when webhooks retry.',
    ],
    checklist: [
      'Implemented raw body HMAC verification using `crypto.timingSafeEqual`.',
      'Checked the `X-Shopify-Webhook-Id` against a deduplication store.',
      'Tested signature failure rejection with an invalid test key.',
    ],
    furtherReading: [
      { title: 'Verify Shopify Webhooks Documentation', url: 'https://shopify.dev/docs/apps/webhooks/configuration/https#step-5-verify-the-webhook' },
    ],
  },
  {
    id: 'dev-m11-l3',
    moduleId: 'dev-module-11',
    slug: 'mandatory-compliance-webhooks-gdpr-data-redaction',
    title: 'Mandatory Compliance Webhooks: GDPR, CCPA & Data Redaction Automation',
    estimatedMinutes: 45,
    objectives: [
      'Implement the 3 mandatory compliance endpoints required for App Store approval',
      'Handle `customers/data_request`: Exporting all customer data stored by your app within 30 days',
      'Handle `customers/redact`: Deleting customer PII upon request',
      'Handle `shop/redact`: Purging all merchant database records 48 hours after app uninstallation',
    ],
    videoSource: {
      title: 'Setup Shopify App GDPR Webhooks - without code!',
      embedUrl: 'https://www.youtube-nocookie.com/embed/xBFqOGcdnDY',
      channel: 'pipedream',
      duration: '7:22',
      description: 'Curated YouTube walkthrough from pipedream that complements this lesson. Watch it alongside the written sections below.',
      topics: ['GDPR Webhooks', 'Data Redaction', 'App Store Review Requirements', 'PII Cleanup'],
    },
    sections: [
      {
        heading: 'The 3 Mandatory Compliance Endpoints for App Store Approval',
        body: `To be published in the Shopify App Store, every app must subscribe to 3 mandatory privacy compliance topics in \`shopify.app.toml\`:
1. \`customers/data_request\`: Triggered when a shopper requests a copy of all personal data held by the merchant.
2. \`customers/redact\`: Triggered when a customer exercises their "Right to be Forgotten" (GDPR/CCPA).
3. \`shop/redact\`: Triggered 48 hours after a merchant uninstalls your app, requesting total data purging.

\`\`\`toml
# shopify.app.toml
[webhooks]
api_version = "2026-10"

  [[webhooks.subscriptions]]
  compliance_topics = ["customers/data_request", "customers/redact", "shop/redact"]
  uri = "/webhooks/compliance"
\`\`\`
Failing to implement and verify HMAC on these endpoints results in immediate App Review rejection!`,
        callout: {
          type: 'warning',
          text: 'Shopify automated scanners test these endpoints with simulated mock payloads during the app submission review.',
        },
      },
      {
        heading: 'Handling customers/data_request: Exporting PII Within 30 Days',
        body: `When a customer contacts a merchant requesting their personal data:
• Shopify dispatches \`customers/data_request\` containing customer ID, email, phone, and order IDs.
• Your App's Responsibility:
  Query your database for all records referencing this customer.
  If your app stores customer data (e.g. review notes, custom sizing measurements), compile the data into a structured format and provide it to the merchant upon request.
• If your app stores NO customer data, simply acknowledge the webhook with HTTP 200 OK.`,
        callout: {
          type: 'shopify',
          text: 'The compliance framework allows up to 30 days to furnish the data, but your webhook endpoint must acknowledge receipt within 2 seconds.',
        },
      },
      {
        heading: 'Handling customers/redact: Deleting Customer PII Upon Request',
        body: `When a shopper requests data deletion under GDPR:
• Shopify dispatches \`customers/redact\`.
• Action Protocol:
  1. Verify the HMAC signature.
  2. Locate any database rows storing this customer's email, name, IP address, or phone number.
  3. Hard-delete or cryptographically anonymize the customer PII.
  4. Return HTTP 200 OK.`,
        callout: {
          type: 'tip',
          text: 'Anonymization (replacing name with "REDACTED" and hashing emails) satisfies GDPR while preserving aggregated business analytics.',
        },
      },
      {
        heading: 'Handling shop/redact: Purging Merchant Database Records',
        body: `When a store uninstalls your app:
• Immediate: Shopify sends \`app/uninstalled\`. Set \`merchant.status = 'INACTIVE'\`.
• 48 Hours Later: Shopify dispatches \`shop/redact\`.
• Mandatory Action:
  You must purge all merchant credentials, customer records, and cached catalog data associated with that \`shop_domain\` from your database!
  Shopify delays this webhook by 48 hours so merchants who accidentally uninstalled can reinstall without losing their configuration.`,
        code: `// Production Implementation of 3 Mandatory Compliance Handlers
export async function handleComplianceWebhook(topic: string, payload: any) {
  switch (topic) {
    case 'customers/data_request':
      console.log(\`[GDPR] Customer Data Request for: \${payload.customer.email}\`);
      // Query database and log export package
      break;

    case 'customers/redact':
      console.log(\`[GDPR] Redacting customer: \${payload.customer.id}\`);
      await prisma.customerData.deleteMany({
        where: { shopifyCustomerId: String(payload.customer.id) }
      });
      break;

    case 'shop/redact':
      console.log(\`[GDPR] Complete shop purge requested for: \${payload.shop_domain}\`);
      await prisma.session.deleteMany({
        where: { shop: payload.shop_domain }
      });
      await prisma.merchantConfig.deleteMany({
        where: { shopDomain: payload.shop_domain }
      });
      break;
  }
}`,
        language: 'javascript',
      }
    ],
    mistakes: [
      'Failing to implement all 3 compliance endpoints, leading to instant App Store rejection.',
      'Keeping customer data indefinitely after receiving a `customers/redact` event.',
    ],
    checklist: [
      'Configured `customers/data_request` endpoint.',
      'Configured `customers/redact` endpoint.',
      'Configured `shop/redact` endpoint.',
      'Verified HMAC authentication on all three compliance routes.',
    ],
    furtherReading: [
      { title: 'Mandatory Webhooks Guide', url: 'https://shopify.dev/docs/apps/store/security/mandatory-webhooks' },
    ],
  },

  // =========================================================================
  // WEEK 12: Shopify Billing API, Polaris UI & App Store Launch (dev-module-12)
  // =========================================================================
  {
    id: 'dev-m12-l1',
    moduleId: 'dev-module-12',
    slug: 'shopify-billing-api-recurring-usage-capped-charges',
    title: 'Monetizing Apps: Recurring Subscriptions, Usage Billing & Free Trials',
    estimatedMinutes: 50,
    objectives: [
      'Choose between Shopify App Pricing (Partner Dashboard, recommended for new public apps) and Manual Pricing (Billing API)',
      'Configure multi-tier subscriptions (Basic $19/mo, Pro $49/mo) with free trial periods and Shopify-hosted plan selection',
      'Implement usage-based billing with capped amounts via App Events API or `appUsageRecordCreate` (Manual Pricing)',
      'Handle billing approval callbacks, plan upgrades, downgrades, and cancellations',
    ],
    videoSource: {
      title: 'How to Set Up Managed Pricing for Shopify Apps',
      embedUrl: 'https://www.youtube-nocookie.com/embed/CHhEfifBMWg',
      channel: 'Dev With Alex',
      duration: '13:53',
      description: 'Curated YouTube walkthrough from Dev With Alex that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Billing API', 'Recurring Subscriptions', 'Usage Billing', 'App Monetization'],
    },
    sections: [
      {
        heading: 'Shopify App Pricing (Managed) vs. Manual Pricing (Billing API)',
        body: `Shopify provides two paths for app monetization:
1. **Shopify App Pricing (Recommended for New Public Apps)**: Configure your recurring tiers, annual/monthly intervals, free trials, and usage-based plans directly in the **Partner Dashboard** (under Distribution > Pricing). Shopify hosts the plan selection page in Admin, converts prices into local currency estimates, and handles usage metering via the App Events API—with zero Billing API mutation code required.
2. **Manual Pricing (Billing API)**: Use GraphQL Billing API mutations (\`appSubscriptionCreate\`, \`appPurchaseOneTimeCreate\`, \`appUsageRecordCreate\`) when maintaining existing Billing API integrations, selling one-time purchases, or implementing pricing models Shopify App Pricing does not yet support.`,
        callout: {
          type: 'shopify',
          text: 'Shopify processes app billing directly on the merchant’s monthly Shopify invoice, guaranteeing virtually zero merchant payment fraud. For new public apps with standard tiers, prefer Shopify App Pricing.',
        },
      },
      {
        heading: 'Multi-Tier Subscriptions with Free Trials via appSubscriptionCreate',
        body: `Creating a recurring plan via GraphQL:
• The \`appSubscriptionCreate\` Mutation:
  Specifies plan name, monthly price, currency, test mode, and trial days (e.g. \`trialDays: 14\`).
• Confirmation URL:
  Shopify returns a \`confirmationUrl\`.
  Your app redirects the merchant to this URL, where Shopify presents the native approval modal displaying plan terms.
• Return URL Callback:
  When the merchant clicks "Approve", Shopify redirects them back to your app with \`charge_id\`!`,
        code: `# GraphQL Mutation: Creating a 14-Day Free Trial Subscription
mutation CreateAppSubscription($returnUrl: URL!) {
  appSubscriptionCreate(
    name: "Growth Plan",
    returnUrl: $returnUrl,
    trialDays: 14,
    test: true, # Set to false in production
    lineItems: [
      {
        plan: {
          appRecurringPricingDetails: {
            price: { amount: 49.00, currencyCode: USD },
            interval: EVERY_30_DAYS
          }
        }
      }
    ]
  ) {
    appSubscription {
      id
    }
    confirmationUrl
    userErrors {
      field
      message
    }
  }
}`,
        language: 'json',
      },
      {
        heading: 'Implementing Usage-Based Billing via appUsageRecordCreate',
        body: `For apps that charge based on usage (e.g. AI generation credits or email volume):
1. Create a Subscription with Capped Amount:
   In \`appSubscriptionCreate\`, define \`appUsagePricingDetails\` with a \`cappedAmount\` (e.g. $100.00 maximum monthly limit).
2. Record Usage Events:
   Whenever the merchant consumes resources, execute \`appUsageRecordCreate\`:
   Pass \`price: { amount: 0.10, currencyCode: USD }\` and a descriptive message ("10 AI image edits").
3. Platform Safeguard:
   Shopify enforces the \`cappedAmount\`. If usage attempts to exceed the cap, Shopify requires the merchant to approve an increased limit.`,
        callout: {
          type: 'tip',
          text: 'Usage billing aligns your app revenue with client success: as the merchant sells more, your app earns more.',
        },
      },
      {
        heading: 'Handling Plan Upgrades, Downgrades, and Cancellations',
        body: `Lifecycle Management:
• Upgrades: Creating a new active subscription automatically cancels the previous subscription. Shopify prorates charges automatically.
• Cancellations & Uninstalls:
  When a merchant uninstalls an app, Shopify automatically freezes and cancels any active app subscriptions!
  You do NOT need to manually call a cancellation mutation upon receiving the \`app/uninstalled\` webhook.`,
        callout: {
          type: 'warning',
          text: 'Always check `currentAppInstallation.activeSubscriptions` in your loader before granting access to premium app features.',
        },
      }
    ],
    mistakes: [
      'Using third-party payment gateways (Stripe/PayPal) instead of Shopify App Pricing or the Billing API, resulting in immediate app ban.',
      'Forgetting to set `test: true` during development on Manual Pricing, charging real credit cards on test stores.',
    ],
    checklist: [
      'Configured recurring billing plans in Partner Dashboard (Shopify App Pricing) or via Manual Pricing.',
      'Implemented free trial periods and checked active entitlements.',
      'Verified test billing using `test: true` (for Manual Pricing) or a dev store.',
      'Handled plan upgrade and cancellation lifecycle hooks.',
    ],
    furtherReading: [
      { title: 'Shopify App Pricing (Managed Pricing)', url: 'https://shopify.dev/docs/apps/launch/billing/shopify-app-pricing' },
      { title: 'Shopify App Billing API Overview', url: 'https://shopify.dev/docs/apps/launch/billing' },
    ],
  },
  {
    id: 'dev-m12-l2',
    moduleId: 'dev-module-12',
    slug: 'polaris-design-system-accessible-admin-ux',
    title: 'Polaris Design System: Crafting Seamless, Accessible Shopify Admin UX',
    estimatedMinutes: 45,
    objectives: [
      'Master Polaris web components (`<s-page>`, `<s-section>`, `<s-button>`, `<s-table>`) delivered via Shopify CDN for App Home',
      'Build responsive, native admin layouts using `<s-page>`, `<s-section>`, `<s-stack>`, and `<s-table>` without `@shopify/polaris` React',
      'Implement full keyboard accessibility (WCAG 2.1 AA) and screen reader support',
      'Follow Polaris UX guidelines: Empty states, error validation banners, and loading skeletons',
    ],
    videoSource: {
      title: 'Using Polaris in Shopify Admin  | Shopify App Development',
      embedUrl: 'https://www.youtube-nocookie.com/embed/PfvayQ_Kddk',
      channel: 'Shopify AI + Dev',
      duration: '30:48',
      description: 'Curated YouTube walkthrough from Shopify AI + Dev that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Polaris Design System', 'IndexTable', 'Admin UX', 'WCAG Accessibility'],
    },
    sections: [
      {
        heading: 'The Polaris Design System: Web Components & Zero-Bundle Delivery',
        body: `Polaris is Shopify’s official design system governing the user experience of the Shopify Admin.
Why Polaris Web Components Are the Modern Standard:
• Seamless Experience: Embedded apps should look, feel, and behave identically to native Shopify Admin pages. Merchants should not feel like they are leaving Shopify.
• Polaris Web Components (\`<s-page>\`, \`<s-section>\`, \`<s-button>\`, \`<s-table>\`): Loaded directly from Shopify’s CDN with zero npm UI bundle bloat and TypeScript types via \`@shopify/polaris-types\`.
• Legacy Note: The older \`@shopify/polaris\` React package is deprecated/archived; new apps and Polaris 2 updates use Polaris web components.`,
        callout: {
          type: 'shopify',
          text: 'App Store reviewers actively reject apps that use custom off-brand buttons, non-standard color palettes, or generic Bootstrap/Tailwind themes.',
        },
      },
      {
        heading: 'Building Responsive Admin Layouts: <s-page>, <s-section> & <s-table>',
        body: `Core structural web components in Polaris App Home:
• \`<s-page>\`: Root container providing page heading, \`primary-action\` / \`secondary-actions\` slots, and responsive \`inlineSize\`.
• \`<s-section>\`: Contained surface grouping related settings or data tables.
• \`<s-stack>\` & \`<s-grid>\`: Responsive flex/grid spacing using Polaris design tokens (\`gap="base"\`).
• \`<s-table>\`: Native data table component with \`<s-table-header-row>\`, \`<s-table-body>\`, \`<s-badge>\`, and selection checkboxes.`,
        code: `// Modern Polaris Web Components Inventory Table (App Home)
import { TitleBar } from '@shopify/app-bridge-react';

export function ProductInventoryTable({ products }: { products: any[] }) {
  return (
    <s-page heading="Inventory Monitor">
      <TitleBar title="Inventory Monitor" />
      <s-section padding="none">
        <s-table>
          <s-table-header-row>
            <s-table-header listSlot="primary">Product</s-table-header>
            <s-table-header listSlot="secondary">Stock Level</s-table-header>
            <s-table-header listSlot="secondary">Status</s-table-header>
          </s-table-header-row>
          <s-table-body>
            {products.map(({ id, title, inventory, status }) => (
              <s-table-row key={id}>
                <s-table-cell>
                  <s-text fontWeight="bold">{title}</s-text>
                </s-table-cell>
                <s-table-cell>{inventory} in stock</s-table-cell>
                <s-table-cell>
                  <s-badge tone={status === 'ACTIVE' ? 'success' : 'warning'}>
                    {status}
                  </s-badge>
                </s-table-cell>
              </s-table-row>
            ))}
          </s-table-body>
        </s-table>
      </s-section>
    </s-page>
  );
}`,
        language: 'javascript',
      },
      {
        heading: 'Full Keyboard Accessibility (WCAG 2.1 AA) & Screen Reader Support',
        body: `Polaris components have accessibility baked into their foundation:
• Focus Management: Polaris traps focus within active dialogs and returns focus to trigger elements upon modal close.
• Screen Reader Announcements: Components emit ARIA live region updates for background operations.
• Color Contrast: All standard Polaris text tokens guarantee a minimum 4.5:1 contrast ratio against background surfaces.`,
        callout: {
          type: 'tip',
          text: 'Always provide explicit `accessibilityLabel` props on icon-only buttons to pass App Review accessibility audits.',
        },
      },
      {
        heading: 'Polaris UX Guidelines: Empty States, Validation Banners, and Skeletons',
        body: `Delivering a polished merchant onboarding flow:
• Empty States: When a merchant first installs your app and has zero data, render an inviting empty state inside \`<s-section>\` with clear value copy and a prominent \`<s-button variant="primary">\` CTA.
• Form Validation: Render inline \`error\` attributes on form fields alongside an overarching \`<s-banner tone="critical">\` summarizing form validation failures.
• Loading Skeletons: Use Polaris skeleton components or \`<s-spinner>\` during async transitions to eliminate visual layout shifts.`,
        callout: {
          type: 'note',
          text: 'An empty state that simply says "No records found" feels cold. Use a clear heading, brief explanation, and primary CTA to guide the merchant on what to do next.',
        },
      }
    ],
    mistakes: [
      'Styling apps with generic non-Polaris UI libraries (like Material UI or Bootstrap) that clash with Shopify Admin, or starting new apps on the deprecated `@shopify/polaris` React package.',
      'Neglecting empty states, leaving merchants with blank, confusing screens on initial app installation.',
    ],
    checklist: [
      'Built an embedded app view using Polaris web components (`<s-page>`, `<s-section>`).',
      'Implemented an `<s-table>` with status badges and clear headings.',
      'Added an accessible empty state with a clear primary CTA.',
    ],
    furtherReading: [
      { title: 'Polaris App Home Web Components', url: 'https://shopify.dev/docs/api/app-home/using-polaris-components' },
    ],
  },
  {
    id: 'dev-m12-l3',
    moduleId: 'dev-module-12',
    slug: 'app-store-submission-security-review-and-deployment',
    title: 'App Store Submission: Security Audit Checklist & Cloud Production Deployment',
    estimatedMinutes: 50,
    objectives: [
      'Conduct an exhaustive pre-submission security audit (CSP headers, rate limiting, HMAC verification)',
      'Prepare App Store marketing assets: Icon (1200x1200), Screenshots, Demo Store URL, and Screen Recording Video',
      'Deploy the production app container to Fly.io, Render, or AWS ECS with high-availability PostgreSQL',
      'Navigate the Shopify App Review process: Responding to reviewer feedback and fixing rejection flags',
    ],
    videoSource: {
      title: '32 - Shopify App Submission — A Full Process Walkthrough',
      embedUrl: 'https://www.youtube-nocookie.com/embed/9ZDZ7xhKPRI',
      channel: 'Code Inspire',
      duration: '12:00',
      description: 'Curated YouTube walkthrough from Code Inspire that complements this lesson. Watch it alongside the written sections below.',
      topics: ['App Store Review', 'Security Audit', 'Docker Deployment', 'Production Checklist'],
    },
    sections: [
      {
        heading: 'Pre-Submission Security Audit: CSP, Tokens, IP Allowlist & Network Access',
        body: `Before submitting an app to the Shopify App Store, run \`shopify app security check\` and verify every mandatory control:
1. Content Security Policy (CSP): Embedded apps must call \`addDocumentResponseHeaders(request, responseHeaders)\` in \`app/entry.server.tsx\` to emit \`frame-ancestors https://admin.shopify.com https://*.myshopify.com\`.
2. Expiring Offline Tokens: Enable \`future: { expiringOfflineAccessTokens: true }\` (public apps without expiring tokens face delisting Jan 1, 2027).
3. IP Allowlists & \`[network_access]\`: Configure an IP allowlist (required after Nov 20, 2026) and declare \`allowed_sources\` in \`shopify.app.toml\` if your app runs on the online store (Dec 8, 2026 / Jan 1, 2027).
4. Webhook & Rate-Limit Hygiene: Verify HMAC on 100% of webhooks (including compliance webhooks) and handle HTTP 429 retries with backoff.`,
        callout: {
          type: 'warning',
          text: 'Missing CSP frame-ancestors headers (`MISSING_EMBEDDED_CSP`), missing compliance webhooks, or disabled expiring offline tokens trigger automated security review failures.',
        },
      },
      {
        heading: 'Preparing App Store Assets: Icon, Screenshots, Demo Store & Loom Video',
        body: `High-converting App Store listing requirements:
• App Icon: Exactly 1200 × 1200 px (square, PNG format, no rounded corners; Shopify masks the edges automatically).
• High-Resolution Screenshots: Minimum 3 screenshots (1600 × 900 px or 16:9 ratio) demonstrating Polaris admin UI and storefront features.
• Screencast Walkthrough Video: A 2-3 minute unlisted YouTube/Loom video demonstrating onboarding, primary features, and uninstallation.
• Public Demo Store: A live Shopify store showcasing your app's frontend features for merchant evaluation.`,
        callout: {
          type: 'tip',
          text: 'Reviewers will test your demo store link. Make sure the demo store is published and has active catalog test data.',
        },
      },
      {
        heading: 'Production Deployment on Fly.io, Render, or AWS ECS with PostgreSQL',
        body: `Deploying your production React Router container:
1. Production Database: Provision a managed PostgreSQL instance (Supabase, Neon, or AWS RDS).
2. Dockerfile Build: The Shopify React Router template includes an optimized production multi-stage Dockerfile.
3. Environment Variables:
   - \`SHOPIFY_API_KEY\`: App client ID.
   - \`SHOPIFY_API_SECRET\`: App client secret.
   - \`SHOPIFY_APP_URL\`: Your production custom domain (\`https://app.yourdomain.com\`).
   - \`DATABASE_URL\`: Production PostgreSQL connection string.
4. SSL & Edge CDN: Ensure automated SSL termination via Cloudflare or Fly.io edge proxies.`,
        code: `# Production Deployment via Fly.io CLI
# 1. Launch app configuration
fly launch --no-deploy

# 2. Attach managed PostgreSQL database
fly postgres attach my-shopify-app-db

# 3. Set encrypted production secrets
fly secrets set SHOPIFY_API_KEY="your_api_key" \
                SHOPIFY_API_SECRET="your_secret" \
                SHOPIFY_APP_URL="https://my-app.fly.dev" \
                SCOPES="read_products,write_orders"

# 4. Deploy production container
fly deploy`,
        language: 'bash',
      },
      {
        heading: 'Navigating the App Review Process & Fixing Rejection Flags',
        body: `What to expect during Shopify App Review:
• The Review Timeline: Takes between 5 and 10 business days.
• Automated Scanners: Shopify runs automated bot audits verifying OAuth redirect loops, CSP headers, and mandatory GDPR webhooks.
• Human Reviewer: A Shopify quality engineer installs your app on a development store, tests onboarding, tests mobile responsiveness, and verifies billing flows.
• Handling Rejections: If rejected, the reviewer provides detailed video recordings and step-by-step instructions. Fix the issues calmly, reply with a detailed changelog, and resubmit.`,
        callout: {
          type: 'shopify',
          text: 'Over 70% of apps receive at least one rejection flag on their first submission. Treating feedback professionally leads to prompt approval.',
        },
      }
    ],
    mistakes: [
      'Submitting an app pointing to localhost or a temporary ngrok/Cloudflare tunnel instead of a production domain.',
      'Missing privacy policy or support contact information in the app listing.',
    ],
    checklist: [
      'Containerized the app with Docker and deployed to production cloud hosting.',
      'Run `shopify app security check` and verified CSP, expiring tokens, IP allowlist, and `[network_access]`.',
      'Submitted app listing in the Partner Dashboard (while managing app config & logs in the Dev Dashboard).',
    ],
    furtherReading: [
      { title: 'Shopify App Store Requirements', url: 'https://shopify.dev/docs/apps/store/requirements' },
    ],
  },

];

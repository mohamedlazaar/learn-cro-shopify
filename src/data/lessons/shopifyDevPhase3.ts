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
      'Distinguish Public Apps, Custom Apps, and Extension-Only Apps in modern Shopify',
      'Master the OAuth 2.0 Handshake: Authorization Code grant, nonce state validation, and access token exchange',
      'Understand Online vs. Offline Access Tokens and their respective session persistence rules',
      'Configure Session Storage backends using PostgreSQL, MySQL, and Prisma ORM',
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
        heading: 'The OAuth 2.0 Handshake: Grant Flow, Nonces, and Code Exchange',
        body: `When a merchant installs an embedded app:
1. Install Initiation: The merchant clicks "Install" in Admin or visits \`https://your-app.com/auth?shop=client-store.myshopify.com\`.
2. Authorization Request: The app redirects the browser to Shopify:
   \`https://client-store.myshopify.com/admin/oauth/authorize?client_id={API_KEY}&scope=read_products,write_orders&redirect_uri={CALLBACK_URL}&state={CRYPTOGRAPHIC_NONCE}\`
3. Nonce State Validation: When Shopify redirects back to your callback URL with an authorization \`code\` and \`state\`, your server MUST verify that \`state\` matches the session nonce to prevent CSRF attacks.
4. Token Exchange: Your backend performs an authenticated POST to \`/admin/oauth/access_token\` trading the temporary code for a permanent access token.`,
        callout: {
          type: 'warning',
          text: 'Never accept an OAuth callback if the returned state does not match your stored nonce. Skipping nonce verification leaves your app vulnerable to CSRF session hijacking.',
        },
      },
      {
        heading: 'Online vs. Offline Access Tokens & Session Lifecycles',
        body: `Shopify supports two access token types with distinct security models:
• Offline Access Tokens:
  - Permanent access token tied to the store itself.
  - Never expires (until the app is uninstalled).
  - Used for background worker jobs, incoming webhooks, and asynchronous cron synchronization tasks.
• Online Access Tokens:
  - Ephemeral token tied to a specific logged-in merchant staff member.
  - Expires when the user’s admin session terminates.
  - Inherits the individual staff member’s permission constraints (e.g. if the staff user lacks permission to view orders, the online token cannot query orders).`,
        callout: {
          type: 'tip',
          text: 'Embedded admin apps typically acquire an offline token during initial install for background webhooks, and issue online tokens during active merchant dashboard browsing.',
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
    ],
    checklist: [
      'Understood the OAuth 2.0 authorization code flow.',
      'Configured Prisma session storage with SQLite/PostgreSQL.',
      'Verified the distinction between offline and online tokens.',
    ],
    furtherReading: [
      { title: 'Shopify App Authentication Overview', url: 'https://shopify.dev/docs/apps/auth' },
      { title: 'Session Tokens Guide', url: 'https://shopify.dev/docs/apps/auth/oauth/session-tokens' },
    ],
  },
  {
    id: 'dev-m9-l2',
    moduleId: 'dev-module-9',
    slug: 'shopify-app-template-remix-node-and-prisma',
    title: 'The Official Shopify App Template: Remix, Node.js & Prisma ORM',
    estimatedMinutes: 55,
    objectives: [
      'Initialize a production app with `shopify app init --template remix`',
      'Deconstruct the Remix architecture: Loaders (SSR data fetching), Actions (POST/PUT mutations), and Routes',
      'Use `@shopify/shopify-app-remix` to authenticate incoming requests seamlessly',
      'Query the Admin GraphQL API directly inside Remix Loaders with automatic token injection',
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
        heading: 'Initializing Production Apps: Vite, React Router v7 & Remix Evolution',
        body: `Shopify’s official architecture for embedded apps is built on React Router v7 and Vite (the official evolution and unification of Remix).
Scaffolding Command:
\`npm init @shopify/app@latest\` (or \`shopify app init my-merchant-app\`)
The Modern Full-Stack Architecture:
• Vite-Powered Build Pipeline: Instant Hot Module Replacement (HMR) and sub-second builds.
• React Router v7 Server Runtime: Server-side rendering (SSR), streaming data, and file-based nested routing.
• Built-In App Bridge 4.0: Pre-configured out of the box with zero client bundle overhead.
• Native Authentication Helpers: \`@shopify/shopify-app-remix\` and \`@shopify/shopify-app-react-router\` manage token exchange and session validation automatically behind the scenes.`,
        callout: {
          type: 'shopify',
          text: 'The official app template is maintained by Shopify engineers and leverages Vite and React Router v7, ensuring lightning-fast local iteration and seamless Polaris integration.',
        },
      },
      {
        heading: 'Deconstructing Remix Architecture: Loaders, Actions, and Routes',
        body: `Remix follows a clean, decoupled data-loading architecture:
1. \`loader\` (HTTP GET / SSR Data): Runs exclusively on the backend server before rendering HTML. Queries the Shopify Admin GraphQL API and returns JSON props to the React component.
2. \`action\` (HTTP POST/PUT/DELETE): Runs on the backend server when a merchant submits a \`<Form>\`. Handles database mutations, GraphQL admin mutations, and billing requests.
3. Component (React Presentation): Pure UI component rendering Polaris design primitives populated with data from \`useLoaderData()\`.`,
        callout: {
          type: 'tip',
          text: 'Remix eliminates client-side `useEffect` data fetching waterfalls. All data is fetched on the server before the HTML stream arrives in the browser.',
        },
      },
      {
        heading: 'Authenticating Incoming Requests with @shopify/shopify-app-remix',
        body: `Every route in your app must verify that incoming requests originate from a legitimate, authenticated merchant:
• \`authenticate.admin(request)\`:
  Validates incoming App Bridge session tokens.
  If the session is expired or invalid, it automatically handles token refreshes or issues an OAuth redirect.
  Returns an authenticated \`admin.graphql\` client ready to query store data!`,
        code: `// Remix Route Example: app/routes/app._index.tsx
import { json, type LoaderFunctionArgs } from '@remix-run/node';
import { useLoaderData } from '@remix-run/react';
import { Page, Layout, Card, Text } from '@shopify/polaris';
import { authenticate } from '../shopify.server';

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { admin, session } = await authenticate.admin(request);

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
  return json({ shop: responseJson.data.shop });
};

export default function Index() {
  const { shop } = useLoaderData<typeof loader>();

  return (
    <Page title="Dashboard">
      <Layout>
        <Layout.Section>
          <Card>
            <Text as="h2" variant="headingMd">Welcome back to {shop.name}</Text>
            <Text as="p" tone="subdued">Connected domain: {shop.myshopifyDomain}</Text>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}`,
        language: 'javascript',
      },
      {
        heading: 'Direct Admin GraphQL Query Execution with Auto Token Injection',
        body: `In the Remix template, you never manage raw authorization headers or bearer tokens manually:
• Automatic Injection: The \`admin.graphql\` client automatically attaches the active store’s access token to the HTTP header.
• Type Safety: Tag your queries with \`#graphql\` comments to unlock syntax highlighting, schema autocomplete, and automated TypeScript type generation using GraphQL Code Generator.`,
        callout: {
          type: 'shopify',
          text: 'Using `admin.graphql` prevents token leakage because queries execute server-side in Node.js, never exposing API keys to the browser.',
        },
      }
    ],
    mistakes: [
      'Calling Shopify Admin APIs on the client side instead of inside Remix loaders and actions.',
      'Forgetting to call `await authenticate.admin(request)` in every protected route loader.',
    ],
    checklist: [
      'Initialized a new app with `shopify app init`.',
      'Created a Remix loader executing a GraphQL query against the shop.',
      'Rendered data using Polaris layout components.',
      'Ran the app locally with `shopify app dev`.',
    ],
    furtherReading: [
      { title: 'Shopify App Remix Documentation', url: 'https://shopify.dev/docs/api/shopify-app-remix' },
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
        heading: 'Synchronizing Client-Side Routing with the Outer Admin Window',
        body: `Because embedded apps run inside an HTML iframe, browser URL navigation can get out of sync with the top-level address bar:
• App Bridge Automatic Navigation Sync: App Bridge 4.0 automatically synchronizes internal React/Remix route changes with the outer browser URL bar (\`https://admin.shopify.com/store/{shop}/apps/{app-handle}/settings\`).
• Preserving Deep Links: Merchants can copy the browser URL and send it to a team member, who opens directly to that exact subpage in your app.`,
        callout: {
          type: 'warning',
          text: 'Always use relative links (`<Link to="/app/settings">`) rather than absolute URLs to allow App Bridge to coordinate iframe route changes seamlessly.',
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
• Long-Term Sunset: Legacy REST endpoints are in active phase-out; existing apps must migrate to prevent breaking changes.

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
        code: `# Production GraphQL Mutation: Atomic Product Creation with Metafields
mutation CreateProductWithSpecs($input: ProductInput!) {
  productCreate(input: $input) {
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
1. Trigger: Submit \`mutation { bulkOperationRunQuery(...) }\`.
2. Polling: Periodically query \`query { currentBulkOperation { status url errorCode } }\` until status is \`COMPLETED\`.
3. Download & Stream: Fetch the file from the pre-signed GCP \`url\`.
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
      'Understand the GraphQL Leaky Bucket algorithm: 1,000 point bucket capacity and 50 points/second restore rate',
      'Analyze query cost calculation based on requested fields and connection multipliers (`first: N`)',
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
        heading: 'The Leaky Bucket Algorithm: 1,000 Point Capacity & 50 Points/Sec Restore',
        body: `Shopify governs API traffic using a Leaky Bucket rate-limiting algorithm:
The Mechanics:
• The Bucket Capacity: The bucket can hold up to 1,000 cost points (2,000 for Shopify Plus stores).
• Leak (Restore) Rate: The bucket restores points at a constant rate of 50 points per second (100 pts/sec on Plus).
• If a query cost exceeds available capacity, Shopify returns HTTP 429 Too Many Requests.`,
        callout: {
          type: 'shopify',
          text: 'Shopify Plus stores receive double the rate-limit capacity and double the leak rate, enabling high-frequency enterprise integrations.',
        },
      },
      {
        heading: 'Query Cost Calculation: Requested Cost vs. Actual Cost Multipliers',
        body: `How Shopify calculates the cost of a GraphQL query:
• Base Cost: Every query has a base cost of 1 or 2 points.
• Scalar Fields: Primitive fields (\`id\`, \`title\`, \`price\`) have zero or negligible cost.
• Connection Multipliers: Querying connections multiplies cost by the requested \`first: N\` argument.
  \`products(first: 50) { variants(first: 10) }\` -> Multiplier evaluates potential worst-case nodes!
• Requested vs. Actual Cost:
  - Requested Cost: The maximum points calculated before execution.
  - Actual Cost: The true points deducted based on how many records actually existed in the database.`,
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
      "requestedQueryCost": 52,
      "actualQueryCost": 28,
      "throttleStatus": {
        "maximumAvailable": 1000.0,
        "currentlyAvailable": 972.0,
        "restoreRate": 50.0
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
    const restoreRate = costInfo ? costInfo.restoreRate : 50;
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
• \`app/uninstalled\`: Cleanup trigger when a merchant uninstalls your app.`,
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
api_version = "2026-01"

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
        code: `// Resilient Webhook Ingestion Route in Node.js / Remix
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

// In your Express or Remix route handler:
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
        body: `To be published in the Shopify App Store, every single app must register 3 mandatory privacy compliance webhooks in the Partner Dashboard:
1. \`customers/data_request\`: Triggered when a shopper requests a copy of all personal data held by the merchant.
2. \`customers/redact\`: Triggered when a customer exercises their "Right to be Forgotten" (GDPR/CCPA).
3. \`shop/redact\`: Triggered 48 hours after a merchant uninstalls your app, requesting total data purging.
Failing to implement these endpoints results in immediate App Review rejection!`,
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
      'Understand the Shopify Billing API: Recurring Application Charges vs. One-Time Purchases vs. Usage Charges',
      'Create multi-tier subscriptions (Basic $19/mo, Pro $49/mo) with free trial periods',
      'Implement usage-based billing with capped amounts and usage records via `appUsageRecordCreate`',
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
        heading: 'Shopify Billing API Architecture: Recurring, One-Time & Usage Charges',
        body: `Shopify handles all app payments natively through the Billing API:
Three Revenue Models:
1. Recurring Application Charges: Monthly subscriptions (e.g., Basic $19/mo, Growth $49/mo). Shopify handles merchant billing, currency conversion, and dunning cycles.
2. One-Time Purchases: Single lifetime purchases or setup fees.
3. Usage Charges: Metered billing where merchants are charged based on dynamic consumption (e.g. $0.05 per generated order or $0.01 per SMS sent).`,
        callout: {
          type: 'shopify',
          text: 'Shopify processes app billing directly on the merchant’s monthly Shopify invoice, guaranteeing virtually zero merchant payment fraud.',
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
      'Using third-party payment gateways (Stripe/PayPal) instead of the Shopify Billing API, resulting in immediate app ban.',
      'Forgetting to flag `isTest: true` during development, charging real credit cards on test stores.',
    ],
    checklist: [
      'Configured recurring billing plans in the app.',
      'Implemented free trial periods.',
      'Verified test billing using `isTest: true`.',
      'Handled plan upgrade and cancellation lifecycle hooks.',
    ],
    furtherReading: [
      { title: 'Shopify App Billing API Overview', url: 'https://shopify.dev/docs/apps/billing' },
    ],
  },
  {
    id: 'dev-m12-l2',
    moduleId: 'dev-module-12',
    slug: 'polaris-design-system-accessible-admin-ux',
    title: 'Polaris Design System: Crafting Seamless, Accessible Shopify Admin UX',
    estimatedMinutes: 45,
    objectives: [
      'Master the Shopify Polaris design system tokens, typography scales, and component library',
      'Build responsive, native admin layouts using `Page`, `Layout`, `Card`, `BlockStack`, `InlineGrid`, and `IndexTable`',
      'Implement full keyboard accessibility (WCAG 2.1 AA) and screen reader support',
      'Follow Polaris UX guidelines: Empty states, error validation banners, and progress spinners',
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
        heading: 'The Polaris Design System: Philosophy and Core Tokens',
        body: `Polaris is Shopify’s official design system governing the user experience of the Shopify Admin.
Why Polaris is Mandatory:
• Seamless Experience: Embedded apps should look, feel, and behave identically to native Shopify Admin pages. Merchants should not feel like they are leaving Shopify.
• Design Tokens: Polaris provides standardized scales for colors, typography, spacing, elevations, and motion curves.
• Official Library: Use the \`@shopify/polaris\` React component library.`,
        callout: {
          type: 'shopify',
          text: 'App Store reviewers actively reject apps that use custom off-brand buttons, non-standard color palettes, or generic Bootstrap/Tailwind themes.',
        },
      },
      {
        heading: 'Building Responsive Admin Layouts: Page, Layout, Card, and IndexTable',
        body: `Core structural components in Polaris:
• \`Page\`: Root container providing page title, subtitles, breadcrumbs, and primary action buttons.
• \`Layout\` & \`Layout.Section\`: Responsive grid system (\`oneHalf\`, \`oneThird\`, \`secondary\`).
• \`Card\`: Contained surface card grouping related configuration settings.
• \`IndexTable\`: Enterprise data table component featuring multi-row selection, bulk action bars, sortable headers, and pagination controls.`,
        code: `// Production Polaris IndexTable Component
import {
  Page,
  Card,
  IndexTable,
  useIndexResourceState,
  Text,
  Badge
} from '@shopify/polaris';

export function ProductInventoryTable({ products }: { products: any[] }) {
  const resourceName = { singular: 'product', plural: 'products' };
  const { selectedResources, allResourcesSelected, handleSelectionChange } =
    useIndexResourceState(products);

  const rowMarkup = products.map(({ id, title, inventory, status }, index) => (
    <IndexTable.Row id={id} key={id} selected={selectedResources.includes(id)} position={index}>
      <IndexTable.Cell>
        <Text variant="bodyMd" fontWeight="bold" as="span">{title}</Text>
      </IndexTable.Cell>
      <IndexTable.Cell>{inventory} in stock</IndexTable.Cell>
      <IndexTable.Cell>
        <Badge tone={status === 'ACTIVE' ? 'success' : 'attention'}>{status}</Badge>
      </IndexTable.Cell>
    </IndexTable.Row>
  ));

  return (
    <Page title="Inventory Monitor">
      <Card padding="none">
        <IndexTable
          resourceName={resourceName}
          itemCount={products.length}
          selectedItemsCount={allResourcesSelected ? 'All' : selectedResources.length}
          onSelectionChange={handleSelectionChange}
          headings={[{ title: 'Product' }, { title: 'Stock Level' }, { title: 'Status' }]}
        >
          {rowMarkup}
        </IndexTable>
      </Card>
    </Page>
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
        heading: 'Polaris UX Guidelines: Empty States, Validation Banners, and Spinners',
        body: `Delivering a polished merchant onboarding flow:
• Empty States: When a merchant first installs your app and has zero data, render an \`EmptyState\` component with an inviting illustration, clear value proposition, and a prominent primary CTA.
• Form Validation: Render inline error messages beneath text fields alongside an overarching \`Banner tone="critical"\` summarizing form validation failures.
• Loading Skeletons: Use \`SkeletonBodyText\` and \`SkeletonPage\` during data fetching to eliminate visual layout shifts.`,
        callout: {
          type: 'note',
          text: 'An empty state that simply says "No records found" feels cold. Use Polaris EmptyState to guide the merchant on what to do next.',
        },
      }
    ],
    mistakes: [
      'Styling apps with generic non-Polaris UI libraries (like generic Material UI or Bootstrap) that clash with Shopify Admin.',
      'Neglecting empty states, leaving merchants with blank, confusing screens on initial app installation.',
    ],
    checklist: [
      'Built an embedded app view using Polaris layout components.',
      'Implemented an `IndexTable` with multi-select bulk actions.',
      'Added an accessible `EmptyState` component with a clear CTA.',
    ],
    furtherReading: [
      { title: 'Polaris Design System Documentation', url: 'https://polaris.shopify.com' },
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
        heading: 'Pre-Submission Security Audit: CSP Headers, Rate Limiting & HMAC',
        body: `Before submitting an app to the Shopify App Store, you must pass an exhaustive technical security audit:
Mandatory Security Checklist:
1. Content Security Policy (CSP): Embedded apps must set strict \`frame-ancestors https://admin.shopify.com https://*.myshopify.com\` headers to prevent clickjacking attacks.
2. Webhook Verification: 100% of incoming webhooks must verify HMAC signatures.
3. No Leaked Secrets: Confirm API secrets and database connection strings are never exposed in client bundles or public repositories.
4. Rate Limit Throttling: Verify your background jobs handle HTTP 429 retries with backoff.`,
        callout: {
          type: 'warning',
          text: 'Missing CSP frame-ancestors headers is the #1 most common automated rejection flag during initial App Store submission.',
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
        body: `Deploying your production Remix container:
1. Production Database: Provision a managed PostgreSQL instance (Supabase, Neon, or AWS RDS).
2. Dockerfile Build: The Shopify Remix template includes an optimized production multi-stage Dockerfile.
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
      'Verified CSP headers permit embedding inside `admin.shopify.com`.',
      'Recorded a comprehensive app walkthrough demo video for reviewers.',
      'Submitted app listing in the Partner Dashboard.',
    ],
    furtherReading: [
      { title: 'Shopify App Store Requirements', url: 'https://shopify.dev/docs/apps/store/requirements' },
    ],
  },

];

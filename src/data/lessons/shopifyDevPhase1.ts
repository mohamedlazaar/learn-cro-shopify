import { Lesson } from '../../types/curriculum';

export const SHOPIFY_DEV_PHASE_1_LESSONS: Lesson[] = [
  // =========================================================================
  // WEEK 1: Modern Shopify Environment, CLI 3.x & Theme Anatomy (dev-module-1)
  // =========================================================================
  {
    id: 'dev-m1-l1',
    moduleId: 'dev-module-1',
    slug: 'shopify-ecosystem-partner-dashboard-dev-stores',
    title: 'The Shopify Architecture Ecosystem: Partners, Dev Stores & Merchant Admin',
    estimatedMinutes: 35,
    objectives: [
      'Understand Shopify multi-tenant cloud architecture, edge routing, and core data structures',
      'Set up and configure a Shopify Partner organization and test development stores with test data',
      'Distinguish development stores, collaborator accounts, transfer-disabled stores, and live merchant privileges',
      'Understand API rate limits, scopes, and app distribution models in modern Shopify',
    ],
    videoSource: {
      title: 'Create a Development Store in Shopify Partner Account 2025',
      embedUrl: 'https://www.youtube-nocookie.com/embed/oT3WdQY_QwU',
      channel: 'Umair Javed',
      duration: '10:38',
      description: 'Curated YouTube walkthrough from Umair Javed that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Partner Dashboard', 'Development Stores', 'Collaborator Accounts', 'API Access Scopes'],
    },
    sections: [
      {
        heading: 'Shopify Multi-Tenant Cloud Architecture & Core Data Entities',
        body: `Shopify is a globally distributed multi-tenant commerce engine hosted across Google Cloud Platform and Cloudflare edge networks. Every merchant store shares the same containerized core Rails application and MySQL/Vitess data tier, meaning you never modify the database schema directly or manage server infrastructure.

The Core Data Hierarchy:
• Shop: The root tenant container holding store settings, default currency, and primary domain.
• Product & Variants: The merchandising data model where a single Product can contain up to 2,048 Variants via GraphQL APIs (differentiated by up to 3 options like Size, Color, Material).
• Collection: Smart (automated rule-based) or Custom (manually curated) product groupings.
• Customer: Profile record containing contact identities, tax-exempt statuses, and order histories.
• Order & Draft Order: Financial transactions capturing line items, shipping lines, tax lines, and fulfillment states.
• Inventory & Locations: Multi-location stock allocation mapping inventory levels to distinct physical warehouses or retail POS branches.`,
        callout: {
          type: 'shopify',
          text: 'Because Shopify is multi-tenant, all backend data access is mediated through strict APIs (GraphQL Admin API and Storefront API). Developers cannot run raw SQL queries or install custom server modules.',
        },
      },
      {
        heading: 'Configuring Partner Organizations, Dev Dashboard & Dev Stores',
        body: `Professional Shopify developers never develop directly on live merchant stores. You operate within a Shopify Partner Organization and the **Dev Dashboard** (\`dev.shopify.com/dashboard\`, GA since Sep 2025, with unified store/app health monitoring):
1. Creating Development Stores: From the Dev Dashboard (or via CLI with \`shopify store create dev\`), create free development stores on **any Shopify plan** (Basic, Grow, Advanced, or Plus) to match your target production environment.
2. Store Purposes:
   - For a Client: Can be transferred to a merchant upon launch, earning ongoing partner revenue share.
   - For Testing and Building: Permanent sandbox with transfer disabled; ideal for testing Plus features (B2B, Checkout Extensibility, Shopify Functions) and developer previews.
3. Populating Test Data: Enable generated test data during store creation to populate realistic products, customers, and simulated orders, or use Shopify CLI / \`mock.shop\` reference data.`,
        callout: {
          type: 'tip',
          text: 'Never activate a paid plan on a development store before transferring it to the client! Doing so permanently converts the store to a merchant account, forfeiting your recurring partner revenue share.',
        },
      },
      {
        heading: 'Collaborator Accounts vs. Staff Accounts & Transfer Mechanics',
        body: `When taking over existing merchant stores, never ask for owner email and password credentials. Instead, request Collaborator Access:
• Collaborator Accounts:
  - Requested via your Partner Dashboard using the merchant’s 4-digit Collaborator Request Code.
  - Do NOT consume any of the merchant’s limited staff account seats.
  - Granular Security: You can request only the permissions needed (e.g., Themes and Products, excluding financial payouts and customer PII).
• Transfer-Disabled Development Stores:
  - Ideal for testing apps and custom integrations.
  - Pre-enabled with simulated Shopify Plus capabilities, B2B company structures, and test payment gateways (Bogus Gateway).`,
        callout: {
          type: 'warning',
          text: 'Requesting merchant owner credentials violates Shopify Terms of Service and creates severe legal liability if security breaches or unauthorized transactions occur.',
        },
      },
      {
        heading: 'API Rate Limits, Scopes, Auth & App Distribution Models',
        body: `Every interaction with Shopify APIs is bounded by strict governance rules:
• GraphQL-First Standard: The REST Admin API is legacy; all new public apps must use the **GraphQL Admin API** (current stable version: \`2026-10\`). Rate limits use a calculated cost system (leaky bucket) granting 50–100+ cost points per second depending on store plan.
• Declarative Scopes & Token Security: Access scopes (e.g., \`read_products\`, \`write_orders\`) are declared in \`shopify.app.toml\` with Shopify-managed installation. **Expiring offline access tokens** are required for new custom apps (since Dec 1, 2026) and all public apps (delisting starts Jan 1, 2027; non-expiring offline tokens return 403 from Apr 1, 2027). Apps running on the online store must also declare network access in \`shopify.app.toml\`.
• App Distribution Tiers:
  - Custom Apps: Built for a single store, installed directly via merchant admin or Dev Dashboard.
  - Public Apps: Listed in the Shopify App Store, distributed to thousands of merchants, requiring automated and manual App Review approval.`,
        code: `# Checking authentication and creating/inspecting dev stores via CLI
shopify auth login

# Create a new development store from the CLI
shopify store create dev

# Verify connected store domain and theme environment
shopify theme info`,
        language: 'bash',
      }
    ],
    mistakes: [
      'Developing directly on a live production theme without a version-controlled Git branch or local dev server.',
      'Requesting full owner credentials from clients instead of requesting Collaborator Access via Partner Dashboard.',
      'Creating dev stores with real payment gateways instead of the Bogus Gateway or Shopify Payments Test Mode.',
    ],
    checklist: [
      'Created a free Shopify Partner Organization account.',
      'Generated a Development Store with generated mock products and collections.',
      'Verified Collaborator Request code mechanics and permission tiers.',
      'Configured two-factor authentication (2FA) on your developer account.',
    ],
    furtherReading: [
      { title: 'Shopify Dev Dashboard & Getting Started', url: 'https://shopify.dev/docs/apps/getting-started' },
      { title: 'Collaborator Accounts Guide', url: 'https://help.shopify.com/en/manual/your-account/staff-accounts/collaborator-accounts' },
    ],
  },
  {
    id: 'dev-m1-l2',
    moduleId: 'dev-module-1',
    slug: 'shopify-cli-workflow-git-local-theme-development',
    title: 'Shopify CLI 3.x Workflow, Git Version Control & Hot-Reloading',
    estimatedMinutes: 40,
    objectives: [
      'Install and configure Node.js, package managers, and Shopify CLI on macOS/Linux/Windows',
      'Initialize themes with `shopify theme init` and pull existing themes with `shopify theme pull`',
      'Run `shopify theme dev` to create a live local development server with instant Hot Reload',
      'Implement professional Git branching strategy (main -> staging -> feature/xyz) with Shopify GitHub integration',
    ],
    videoSource: {
      title: 'How to use Shopify CLI to develop FASTER (Easy Setup)',
      embedUrl: 'https://www.youtube-nocookie.com/embed/zeZTgOiU0LI',
      channel: 'Bosidev | Shopify Developer',
      duration: '7:03',
      description: 'Curated YouTube walkthrough from Bosidev | Shopify Developer that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Shopify CLI', 'shopify theme dev', 'Hot Reloading', 'Theme Editor Sync'],
    },
    sections: [
      {
        heading: 'Environment Setup: Node.js & Modern Shopify CLI Installation',
        body: `Shopify CLI is the unified developer command center for modern theme, app, and extension engineering. Built on Node.js, it provides full local development server environments, semantic versioning, and automated updates.

System Prerequisites:
• Node.js: Active LTS (**v20.x or v22+**). Verify with \`node -v\`.
• Package Manager: \`npm\`, \`pnpm\`, \`yarn\`, or \`bun\`.
• Git: Version 2.28+ configured with SSH keys.
• Ruby: Not required (modern Shopify CLI bundles Theme Check directly via native WebAssembly binaries).

Installation:
Run \`npm install -g @shopify/cli@latest\` (theme commands are built directly into \`@shopify/cli\`—there is no separate \`@shopify/theme\` plugin). On macOS, you can also use Homebrew: \`brew tap shopify/shopify && brew install shopify-cli\`.
Verify installation with \`shopify version\`. Note that running theme commands on password-protected stores requires **Shopify CLI ≥ 3.84.0** (enforced since Sep 23, 2026).`,
        callout: {
          type: 'tip',
          text: 'Always run `shopify version` before starting a project. Modern Shopify CLI provides real-time JSON contracts, automatic telemetry, and two-way theme editor synchronization.',
        },
      },
      {
        heading: 'Theme Initialization & Pulling: shopify theme init & pull',
        body: `Starting a project or downloading an existing store theme follows two distinct workflows:
1. Initializing from Scratch (Skeleton or Horizon Reference Theme):
   \`shopify theme init my-brand-theme\`
   Without \`--clone-url\`, this creates a copy of Shopify's official **Skeleton theme**. To start from Shopify's flagship **Horizon** reference theme (built on modular \`/blocks\` and Theme Blocks; Dawn is now legacy/reference only), pass \`--clone-url https://github.com/Shopify/horizon.git\`.
2. Pulling an Existing Merchant Theme:
   \`shopify theme pull --store client-store.myshopify.com\`
   The CLI prompts you to select from active live, unpublished, or development themes.
   Selective Pulling: To pull only merchant settings without overwriting your local Liquid code:
   \`shopify theme pull --only config/settings_data.json,templates/*.json\`.`,
        callout: {
          type: 'warning',
          text: 'Never run a blind `shopify theme pull` without committing your current Git working tree. Pulling can overwrite local modifications with remote store files.',
        },
      },
      {
        heading: 'Local Dev Server & Live Hot-Reloading: shopify theme dev',
        body: `When you run \`shopify theme dev --store client-store.myshopify.com\`, the CLI creates a local development proxy server:
1. Secure WebSocket Connection: Authenticates with your store and uploads local files to a temporary, hidden "Development Theme".
2. Local Proxy Server: Spawns at \`http://127.0.0.1:9292\`. When you navigate to this URL, you view the live store populated with real products, but rendered using your local Liquid, CSS, and JS!
3. Hot Reloading: Changes to \`/assets/*.css\` or \`/assets/*.js\` inject into the browser in milliseconds without full page refreshes.
4. Isolated Environment: Your development theme is invisible to public store visitors and other team members, allowing fearless iteration.`,
        code: `# Spin up local development server with specific theme environment
shopify theme dev --store dev-apparel.myshopify.com --theme-editor-sync

# Push current local branch to an unpublished preview theme for QA
shopify theme push --unpublished --theme "Staging: Cart Drawer Refactor"

# Open the theme customizer directly for your local development theme
# (The CLI outputs a unique 127.0.0.1 link containing the preview token)`,
        language: 'bash',
      },
      {
        heading: 'Enterprise Git Branching & Shopify GitHub CI/CD Integration',
        body: `In professional ecommerce agencies, no developer ever pushes code directly to the published theme. Shopify offers native GitHub continuous delivery:
• Main Branch: Connected to the Published Production Theme. Merging a PR into \`main\` automatically triggers a zero-downtime deployment.
• Staging Branch: Connected to an unpublished "Staging" theme for internal QA and client review.
• Feature Branches (\`feat/sticky-cart\`): Developed locally using \`shopify theme dev\`.
Merchant Settings Precaution:
When merchants adjust colors, typography, or section content in the Shopify Theme Editor, changes are saved to \`config/settings_data.json\` and \`templates/*.json\`.
Always pull remote JSON templates before merging code into \`main\` to prevent reverting merchant configurations!`,
        callout: {
          type: 'shopify',
          text: 'Never add `config/settings_data.json` to `.gitignore`. Doing so will wipe out all custom merchant theme settings upon deploying a new theme build.',
        },
      }
    ],
    mistakes: [
      'Editing Liquid files inside the Shopify Admin Code Editor in the browser instead of using Git and Shopify CLI.',
      'Overwriting merchant JSON templates during deployment because remote settings were not pulled first.',
      'Running `shopify theme push --live` directly without staging QA and automated Theme Check validation.',
    ],
    checklist: [
      'Installed Node.js (v20+ / v22+) and verified `shopify version` outputs CLI ≥ 3.84.0.',
      'Successfully spun up `shopify theme dev` and navigated to http://127.0.0.1:9292.',
      'Tested live hot-reloading by modifying a CSS file in `/assets`.',
      'Configured Git repository with a remote GitHub branch connected to an unpublished Shopify theme.',
    ],
    furtherReading: [
      { title: 'Shopify CLI Theme Commands Reference', url: 'https://shopify.dev/docs/themes/tools/cli/commands' },
      { title: 'Shopify GitHub Integration Best Practices', url: 'https://shopify.dev/docs/themes/tools/github' },
    ],
  },
  {
    id: 'dev-m1-l3',
    moduleId: 'dev-module-1',
    slug: 'dawn-theme-directory-structure-settings-schema',
    title: 'Modern Theme Anatomy: Directory Architecture, /blocks & settings_schema.json',
    estimatedMinutes: 45,
    objectives: [
      'Deconstruct the standardized 8 top-level directories of modern themes, including the root /blocks folder',
      'Understand how Theme Blocks enable component-based nested hierarchies up to 8 levels deep',
      'Understand how layout/theme.liquid wraps global storefront rendering',
      'Master config/settings_schema.json to create custom typography, color palettes, and global theme settings',
      'Enforce Theme Check static analysis rules to catch Liquid syntax and accessibility bugs early',
    ],
    videoSource: {
      title: 'Shopify Modern Theme Architecture & Theme Blocks Guide',
      embedUrl: 'https://www.youtube-nocookie.com/embed/ElIk_2hqhTE',
      channel: 'Jason Gandy',
      duration: '1:15:24',
      description: 'Curated technical walkthrough covering modern theme directory structure, Theme Blocks, and settings schema.',
      topics: ['Theme Anatomy', 'Theme Blocks (/blocks)', 'settings_schema.json', 'Theme Check'],
    },
    sections: [
      {
        heading: 'The 8 Top-Level Directories of Modern Themes: Introducing /blocks',
        body: `Every modern Shopify theme (led by Shopify's **Horizon** flagship architecture, which superseded Dawn as the modern standard) adheres to the standardized 8-folder directory structure:
1. \`/blocks\`: Standalone, reusable Theme Blocks (\`slide.liquid\`, \`accordion.liquid\`, \`badge.liquid\`). Unlike legacy flat section blocks, Theme Blocks live in \`/blocks\`, can be reused across any section, can be nested up to 8 levels deep using \`{% content_for 'blocks' %}\`, or rendered statically via \`{% content_for 'block', type: '...', id: '...' %}\` with \`{% doc %}\` headers.
2. \`/layout\`: Wraps global rendering (contains \`theme.liquid\` and optional \`password.liquid\`).
3. \`/templates\`: Defines page schemas. In modern OS 2.0 themes, these are JSON files (\`product.json\`, \`collection.json\`, \`index.json\`), while the **Liquid July '26 developer preview** also lets Liquid templates compose pages directly with \`{% block %}\` and \`{% partial %}\` tags. Note that legacy \`templates/customers/*\` files are deprecated.
4. \`/sections\`: Modular, reusable components that merchants can add, re-order, and customize in the Theme Editor (\`hero-banner.liquid\`, \`product-grid.liquid\`).
5. \`/snippets\`: Lightweight, reusable Liquid chunks rendered via \`{% render 'snippet-name' %}\` (\`price.liquid\`, \`icon-cart.liquid\`), documented with \`{% doc %}\` (LiquidDoc) headers.
6. \`/assets\`: Static CSS, vanilla JavaScript, SVG icons, and font files (\`theme.css\`, \`cart-drawer.js\`).
7. \`/config\`: Global settings definitions (\`settings_schema.json\`) and active merchant values (\`settings_data.json\`).
8. \`/locales\`: Translation JSON dictionaries for multi-language storefronts (\`en.default.json\`, \`fr.json\`).`,
        callout: {
          type: 'tip',
          text: 'The /blocks directory is the single biggest evolution in Shopify theme development. It enables true component-driven UI composition without forcing merchants to duplicate sections.',
        },
      },
      {
        heading: 'Global Storefront Orchestration in layout/theme.liquid',
        body: `\`layout/theme.liquid\` is the master HTML document shell for every storefront page:
• The \`<head>\` Element: Orchestrates meta tags, SEO titles, canonical links, font preloads, and Shopify’s critical \`{{ content_for_header }}\` tag.
• \`{{ content_for_header }}\`: Injects platform-required analytics scripts, Shopify Payments tokens, theme editor preview scripts, and app embeds. Never delete or move this tag!
• Global Structural Containers: Renders global section groups (\`{% sections 'header-group' %}\`), the dynamic page payload (\`{{ content_for_layout }}\`), and global footers (\`{% sections 'footer-group' %}\`).
• Document Footer: Injects deferred theme scripts, modal overlays, and accessibility announcements.`,
        callout: {
          type: 'warning',
          text: 'Placing heavy synchronous `<script src="...">` tags before `{{ content_for_header }}` halts the browser preload scanner, destroying Largest Contentful Paint (LCP).',
        },
      },
      {
        heading: 'Configuring Global Design Tokens in config/settings_schema.json',
        body: `\`config/settings_schema.json\` controls the global "Theme settings" sidebar in the Shopify Customizer. It allows developers to expose brand-wide controls for:
• Typography: Font pickers for headings and body text using Shopify's hosted font library (\`font_picker\`).
• Color Palettes: Color pickers for primary accents, surface backgrounds, and button states (\`color\`).
• Layout Grids: Range sliders for maximum page width, container margins, and border radii (\`range\`).
Values configured by the merchant are written automatically to \`config/settings_data.json\` and accessed in Liquid via \`settings.setting_id\`.`,
        code: `[
  {
    "name": "Brand Colors",
    "settings": [
      {
        "type": "color",
        "id": "color_primary",
        "label": "Primary Accent",
        "default": "#1e3a8a"
      },
      {
        "type": "color",
        "id": "color_background",
        "label": "Page Background",
        "default": "#ffffff"
      }
    ]
  },
  {
    "name": "Typography",
    "settings": [
      {
        "type": "font_picker",
        "id": "font_heading",
        "label": "Heading Font",
        "default": "assistant_n4"
      }
    ]
  }
]`,
        language: 'json',
      },
      {
        heading: 'Enforcing Code Quality with Theme Check Static Analysis',
        body: `Theme Check is Shopify's official linter and static analysis engine for Liquid and JSON templates.
Catching Defects Early:
• Liquid Syntax Errors: Identifies unclosed tags (\`{% if %}\` without \`{% endif %}\`) and deprecated filters.
• Performance Violations: Flags heavy loops inside snippets, unoptimized image tags lacking \`srcset\`, and render-blocking scripts.
• Translation Completeness: Ensures every string in Liquid has a corresponding key in \`locales/en.default.json\`.
Running Theme Check:
Run \`shopify theme check\` from your project root. Integrate Theme Check into your GitHub Actions workflow to block pull requests containing syntax or accessibility regressions.`,
        callout: {
          type: 'shopify',
          text: 'You can install the official Shopify Liquid extension in VS Code to get real-time inline Theme Check linting and autocompletion.',
        },
      }
    ],
    mistakes: [
      'Omitting {{ content_for_header }} in layout/theme.liquid, breaking all Shopify apps and platform tracking.',
      'Hardcoding colors and typography in CSS files instead of referencing settings_schema variables via CSS custom properties.',
      'Using {% include %} instead of {% render %}, causing variable scope pollution and slower rendering speeds.',
    ],
    checklist: [
      'Inspected all 8 theme directories, including `/blocks`, in Horizon or a modern Skeleton-based theme.',
      'Added a custom color and border radius control in config/settings_schema.json.',
      'Validated theme integrity by running `shopify theme check`.',
      'Confirmed {{ content_for_header }} and {{ content_for_layout }} exist in layout/theme.liquid.',
    ],
    furtherReading: [
      { title: 'Shopify Theme Architecture Overview', url: 'https://shopify.dev/docs/themes/architecture' },
      { title: 'Theme Check Linter Documentation', url: 'https://shopify.dev/docs/themes/tools/theme-check' },
    ],
  },

  // =========================================================================
  // WEEK 2: Deep Liquid Engine & High-Performance Templating (dev-module-2)
  // =========================================================================
  {
    id: 'dev-m2-l1',
    moduleId: 'dev-module-2',
    slug: 'deep-liquid-objects-drops-iteration-logic',
    title: 'Deep Liquid: Global Objects, Liquid Drops, Logic & Variable Scopes',
    estimatedMinutes: 50,
    objectives: [
      'Master the 3 Liquid syntaxes: Output {{ }}, Logic Tag {% %}, and Comments {% comment %}',
      'Understand Liquid Drops: Safe object proxies that expose read-only storefront data without SQL or server access',
      'Navigate root global objects: `product`, `collection`, `cart`, `customer`, `shop`, `request`, and `routes`',
      'Differentiate variable scoping rules between `assign`, `capture`, `echo`, and isolated `render` scopes',
    ],
    videoSource: {
      title: 'Complete Shopify Product Object Tutorial All 19 Fields Explained',
      embedUrl: 'https://www.youtube-nocookie.com/embed/JBirmRv06_U',
      channel: 'Fayyaz Ahmed | Shopify Developer',
      duration: '9:18',
      description: 'Curated YouTube walkthrough from Fayyaz Ahmed | Shopify Developer that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Liquid Objects', 'Liquid Drops', 'Variable Scoping', 'Loop Indexing'],
    },
    sections: [
      {
        heading: 'Mastering the 3 Liquid Syntaxes: Output, Tags, and Comments',
        body: `Liquid is a secure, open-source, Ruby-based templating language created by Shopify. It is strictly presentation-tier: it cannot write to databases or execute arbitrary shell commands.
The 3 Syntaxes:
1. Output Syntaxes \`{{ ... }}\`: Evaluates an expression and prints the result to the HTML output. Used for variables, object properties, and filter chains (e.g. \`{{ product.title | upcase }}\`).
2. Logic Tags \`{% ... %}\`: Controls template flow, iteration, and variable assignments (\`if/elsif/else\`, \`for\`, \`case/when\`, \`assign\`, \`render\`). Does not produce visible output by itself.
3. Comments \`{% comment %} ... {% endcomment %}\`: Blocks of code or explanatory notes ignored by the Liquid engine, completely stripped from final HTML output.`,
        callout: {
          type: 'tip',
          text: 'Use whitespace control dashes `{%- ... -%}` and `{{- ... -}}` to strip leading and trailing whitespace from the rendered HTML source code.',
        },
      },
      {
        heading: 'Understanding Liquid Drops: Safe Read-Only Object Proxies',
        body: `In Shopify Liquid, you never query a database. When you reference \`product\` or \`cart\`, you are interacting with a Liquid Drop.
What is a Drop?
A Drop is a read-only Ruby proxy object that safely exposes specific attributes of Shopify’s internal data models while guarding sensitive merchant data.
Drop Characteristics:
• Read-Only: You cannot mutate drop properties in Liquid (e.g. you cannot write \`product.price = 5000\`).
• Lazy Loading: Attributes of a drop are evaluated only when referenced, ensuring optimal template execution speed.
• Context Sensitivity: The \`product\` drop is populated automatically on \`product.json\` templates, but is null on \`/cart\` unless explicitly iterated from \`cart.items\`.`,
        callout: {
          type: 'shopify',
          text: 'Drops prevent SQL injection and data exfiltration vulnerabilities by design. Liquid code cannot access raw database tables, server environmental variables, or customer credit card details.',
        },
      },
      {
        heading: 'Navigating Global Storefront Objects',
        body: `High-performance theme development requires knowing the canonical global Liquid objects:
• \`product\`: Accesses title, price, variants, images, metafields, and availability.
• \`collection\`: Accesses products, pagination, current filters, and collection sorting.
• \`cart\`: Accesses line items, total price, item count, original price, and cart attributes.
• \`customer\`: Contains customer name, email, order count, tags, and default address (only available if logged in).
• \`shop\`: Store identity (name, currency, description, shipping policies).
• \`request\`: Current URL information (\`request.page_type\`, \`request.path\`, \`request.locale\`).
• \`routes\`: Dynamic multi-language URL paths (\`routes.cart_url\`, \`routes.account_login_url\`, \`routes.predictive_search_url\`).`,
        callout: {
          type: 'warning',
          text: 'Never hardcode URLs like `<a href="/cart">`. Always use dynamic route drops: `<a href="{{ routes.cart_url }}">` to support multi-language subfolders (/fr/cart).',
        },
      },
      {
        heading: 'Variable Scoping Rules: assign, capture, echo, and render vs include',
        body: `Understanding scope is critical to preventing variable pollution across large themes:
1. \`assign\`: Creates or overwrites a local variable (\`{% assign has_discount = true %}\`).
2. \`capture\`: Buffers complex multi-line string or HTML output into a variable (\`{% capture full_address %}{{ customer.city }}, {{ customer.country }}{% endcapture %}\`).
3. \`echo\`: Outputs expressions inside logic tags (\`{% echo product.title %}\`).
4. Isolated Scope with \`{% render %}\` & LiquidDoc (\`{% doc %}\`):
   Variables defined in the parent template are NOT passed into rendered snippets automatically!
   You must pass variables explicitly: \`{% render 'price', product: product, use_variant: true %}\`.
   This guarantees that snippet variables never accidentally overwrite parent variables. Use \`{% doc %}\` headers (\`@param\`, \`@description\`, \`@example\`) at the top of snippets and static blocks so Theme Check and IDE tooling can validate parameter names and types.`,
        code: `<!-- Liquid Variable Scoping and Snippet Isolation Example -->
{% assign featured_badge = 'Best Seller' %}

<!-- Parent variable explicitly passed into snippet -->
{% render 'product-card', 
   product: product, 
   badge_label: featured_badge, 
   show_vendor: settings.show_vendor 
%}

<!-- 
Legacy: {% include 'product-card' %} is DEPRECATED! 
Include shared global scope, creating severe variable pollution bugs. 
Always use {% render %} in modern themes.
-->`,
        language: 'html',
      }
    ],
    mistakes: [
      'Using {% include %} instead of {% render %}, causing memory overhead and unpredictable variable scope contamination.',
      'Hardcoding URLs like "/cart" or "/collections" instead of dynamic platform routes (routes.cart_url).',
      'Attempting to perform synchronous HTTP API requests inside Liquid (Liquid cannot execute network requests).',
    ],
    checklist: [
      'Wrote code using `assign`, `capture`, and `echo`.',
      'Demonstrated variable isolation using `{% render %}` with explicit parameters.',
      'Used `routes.cart_url` and `routes.predictive_search_url` in storefront navigation.',
      'Iterated over collections using `for` with `forloop.first`, `forloop.last`, and `forloop.index`.',
    ],
    furtherReading: [
      { title: 'Shopify Liquid Objects Documentation', url: 'https://shopify.dev/docs/api/liquid/objects' },
      { title: 'Liquid Basics & Tag References', url: 'https://shopify.dev/docs/api/liquid/tags' },
    ],
  },
  {
    id: 'dev-m2-l2',
    moduleId: 'dev-module-2',
    slug: 'liquid-filters-string-array-money-mutators',
    title: 'Liquid Filters, Data Mutation, Currency Formatting & Complex Arrays',
    estimatedMinutes: 45,
    objectives: [
      'Master Liquid filter pipelines: chaining output through multiple transformations',
      'Transform strings, dates, and JSON using `strip_html`, `truncatewords`, `date`, and `json`',
      'Work with array filters: `map`, `where`, `sort`, `reverse`, `compact`, and `join`',
      'Implement Shopify currency formatting with `money`, `money_without_trailing_zeros`, and multi-currency formatting',
    ],
    videoSource: {
      title: 'Shopify Design Tutorials - Liquid Filters',
      embedUrl: 'https://www.youtube-nocookie.com/embed/-FXz_VDouzE',
      channel: 'Web Hosting Reviews',
      duration: '10:28',
      description: 'Curated YouTube walkthrough from Web Hosting Reviews that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Liquid Filters', 'Array Operations', 'Currency Formatting', 'JSON Filter'],
    },
    sections: [
      {
        heading: 'Liquid Filter Pipelines: Chaining Data Transformations',
        body: `Liquid filters are methods that take an input on the left of the pipe \`|\`, perform a transformation, and return the modified value.
Chaining Filters:
You can chain multiple filters sequentially:
\`{{ product.title | strip_html | truncatewords: 8 | upcase }}\`
Execution Order:
Filters evaluate from left to right. In the example above, HTML tags are stripped first, the string is truncated to 8 words second, and the remaining text is transformed to uppercase last.`,
        callout: {
          type: 'tip',
          text: 'Filter chaining is computationally inexpensive in Liquid because transformations run in compiled C/Ruby memory without database round-trips.',
        },
      },
      {
        heading: 'String, Date & JSON Transformation Filters',
        body: `Essential utility filters for storefront manipulation:
• Strings:
  - \`strip_html\`: Strips HTML tags from rich text descriptions.
  - \`truncatewords: 20\`: Truncates string to word count with an ellipsis.
  - \`handleize\` / \`handle\`: Converts text to a clean URL-friendly slug (\`"Men's Running Shoes" -> "mens-running-shoes"\`).
  - \`escape\`: Encodes HTML entities to prevent Cross-Site Scripting (XSS).
• Dates:
  - \`date: '%B %d, %Y'\`: Formats timestamps (\`"October 18, 2026"\`).
• JSON Serialization:
  - \`json\`: Serializes Liquid objects into valid JSON strings. Invaluable for hydrating JavaScript components with product or variant metadata!`,
        callout: {
          type: 'warning',
          text: 'Always pipe user-supplied text through `escape` or use the `json` filter when outputting data inside HTML attributes or `<script>` tags to prevent XSS vulnerabilities.',
        },
      },
      {
        heading: 'Array Manipulation: map, where, sort, reverse, and compact',
        body: `Liquid provides robust array operations without requiring raw loops:
• \`map\`: Extracts a specific property from an array of objects.
  \`{% assign variant_prices = product.variants | map: 'price' %}\`
• \`where\`: Filters objects matching a key/value condition.
  \`{% assign in_stock_variants = product.variants | where: 'available', true %}\`
• \`sort\`: Orders objects by an attribute (\`product.variants | sort: 'price'\`).
• \`reverse\`: Inverts array order.
• \`compact\`: Strips \`nil\` (null) values from an array.
• \`join\`: Merges array elements into a string (\`tags | join: ', '\`).`,
        code: `<!-- Liquid Array Filtering: In-Stock Variants Extractor -->
{% assign available_variants = product.variants | where: 'available', true %}
{% assign available_titles = available_variants | map: 'title' %}

<p class="available-sizes-hint">
  In stock right now: {{ available_titles | join: ', ' }}
</p>`,
        language: 'html',
      },
      {
        heading: 'Shopify Currency Formatting: money Filters & Multi-Currency',
        body: `Shopify stores prices in cents/integers (e.g. $78.00 is represented as \`7800\`). Never divide by 100 manually; always use native money filters:
• \`{{ product.price | money }}\`: Formats according to the merchant’s HTML currency setting (e.g., \`"$78.00"\`).
• \`{{ product.price | money_without_trailing_zeros }}\`: Strips cents if zero (e.g., \`"$78"\` instead of \`"$78.00"\`).
• \`{{ product.price | money_with_currency }}\`: Appends currency code for clarity (e.g., \`"$78.00 USD"\`).
Multi-Currency with Shopify Markets:
Liquid automatically converts prices based on the customer’s active localized Market (\`localization.country.currency\`). The money filters automatically apply correct international symbols and comma/period formatting.`,
        callout: {
          type: 'shopify',
          text: 'Multi-currency stores using Shopify Markets do NOT require separate codebases. The `money` filter automatically handles currency symbol placement, decimal commas, and rounding rules.',
        },
      }
    ],
    mistakes: [
      'Outputting raw unescaped JSON into HTML attributes instead of using the `escape` filter or `<script type="application/json">`.',
      'Hardcoding "$" in price output rather than relying on `{{ variant.price | money }}` which supports multi-currency.',
      'Performing multiple nested array iterations when a single `where` and `map` filter combination achieves the same result.',
    ],
    checklist: [
      'Chained multiple string filters in a live Liquid snippet.',
      'Used `map` and `where` to extract and filter variant data.',
      'Serialized a complex Liquid object into valid JSON with `| json`.',
      'Correctly formatted prices with multi-currency filters.',
    ],
    furtherReading: [
      { title: 'Liquid Filter Reference Guide', url: 'https://shopify.dev/docs/api/liquid/filters' },
      { title: 'Money Filters in Shopify', url: 'https://shopify.dev/docs/api/liquid/filters/money-filters' },
    ],
  },
  {
    id: 'dev-m2-l3',
    moduleId: 'dev-module-2',
    slug: 'liquid-performance-optimization-avoiding-execution-limits',
    title: 'Liquid Performance Optimization: Execution Limits, AST & DOM Minimization',
    estimatedMinutes: 50,
    objectives: [
      'Understand Shopify Liquid render time limits, node depth limits, and 49-iteration nesting bottlenecks',
      'Optimize heavy `for` loops and eliminate O(N^2) algorithms in collections and navigation menus',
      'Implement `paginate` tags correctly across large collections and customer order histories',
      'Measure Liquid render times using Theme Inspector for Chrome and Shopify Profiler',
    ],
    videoSource: {
      title: 'Performance First on Shopify',
      embedUrl: 'https://www.youtube-nocookie.com/embed/TsoSZIWZRWs',
      channel: 'ShopifyDevs',
      duration: '21:50',
      description: 'Curated YouTube walkthrough from ShopifyDevs that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Liquid Performance', 'Theme Inspector', 'Pagination', 'Execution Limits'],
    },
    sections: [
      {
        heading: 'Liquid Execution Limits, AST Complexity & The 49-Nesting Limit',
        body: `Shopify enforces strict limits on Liquid template rendering to protect multi-tenant infrastructure:
• Render Timeout: A page must finish rendering within a few seconds, or Shopify returns a 504 Gateway Timeout.
• Loop Nesting Limit: Liquid permits a maximum nesting depth of loops and tags.
• The 49-Iteration Snare: Iterating large collections inside nested loops triggers exponential AST (Abstract Syntax Tree) expansion.
Understanding these architectural constraints separates junior theme builders from senior Shopify engineers who design resilient enterprise themes.`,
        callout: {
          type: 'warning',
          text: 'A template that exceeds Liquid execution complexity limits will trigger platform 504 errors during high-traffic events like Black Friday / Cyber Monday.',
        },
      },
      {
        heading: 'Eliminating O(N^2) Algorithms in Collections & Navigation Menus',
        body: `The most common performance crime in custom themes is nested loop iterations:
The Anti-Pattern (O(N^2)):
\`\`\`liquid
{% for product in collection.products %}
  {% for link in linklists.main-menu.links %}
    {% if link.title == product.type %} ... {% endif %}
  {% endfor %}
{% endfor %}
\`\`\`
If a collection has 50 products and the menu has 40 links, Liquid evaluates 2,000 comparisons!
The Solution (O(N)):
Pre-process collections and arrays outside the loop using array filters like \`map\` and \`where\`, or restructure data hierarchies so comparisons happen in a single pass.`,
        callout: {
          type: 'tip',
          text: 'Never query `collections.all.products` in a loop! Iterating over every product across a 10,000-item catalog will immediately crash theme rendering.',
        },
      },
      {
        heading: 'Proper Pagination Architecture with the {% paginate %} Tag',
        body: `Shopify restricts access to arrays like \`collection.products\` or \`customer.orders\` to a maximum of 50 items per page, and caps total Liquid/Storefront pagination at **25,000 items** (enforced since Jun 2025).
Pagination Rules:
• The \`{% paginate %}\` tag must wrap the target array loop directly.
• Valid limit ranges: 1 to 50 items (\`{% paginate collection.products by 24 %}\`).
• Paginate Drop Properties: Exposes \`paginate.pages\`, \`paginate.current_page\`, \`paginate.next\`, and \`paginate.previous\`.
• Pagination Snippets: Use standard navigation controls or integrate Ajax "Load More" patterns using the Section Rendering API.`,
        code: `<!-- High-Performance Paginated Collection Loop -->
{% paginate collection.products by 24 %}
  <div class="product-grid">
    {% for product in collection.products %}
      {% render 'product-card', product: product %}
    {% else %}
      <p>No products found in this collection.</p>
    {% endfor %}
  </div>

  {% if paginate.pages > 1 %}
    <nav class="pagination" role="navigation" aria-label="Pagination">
      {{ paginate | default_pagination: next: 'Next →', previous: '← Prev' }}
    </nav>
  {% endif %}
{% endpaginate %}`,
        language: 'html',
      },
      {
        heading: 'Measuring Liquid Render Time with Theme Inspector for Chrome',
        body: `Never guess which Liquid template or snippet is causing slow Time to First Byte (TTFB). Profile it with data:
• Shopify Theme Inspector for Chrome: An official Chrome DevTools extension that profiles Liquid execution.
• How to Profile:
  1. Install the extension.
  2. Navigate to your store with \`?profile_liquid=true\` appended to the URL (requires merchant admin login).
  3. The extension generates a Flame Graph detailing exact render time (in milliseconds) for every section, snippet, and loop on the page.
• Optimization Target: Total Liquid render time across all sections combined should remain under 150ms.`,
        callout: {
          type: 'shopify',
          text: 'The Flame Graph reveals the exact line of code responsible for bottlenecks. Over 80% of slow TTFB issues are caused by un-paginated collection loops or redundant snippet renders.',
        },
      }
    ],
    mistakes: [
      'Querying `all_products[item_handle]` inside a `for` loop, causing severe N+1 Liquid execution latency.',
      'Iterating through every product tag in an unindexed search instead of using Shopify Search & Discovery filter drops.',
      'Attempting to display more than 50 products on a single collection page without pagination.',
    ],
    checklist: [
      'Installed Shopify Theme Inspector extension in Chrome.',
      'Generated a flame graph of a collection page and analyzed render time.',
      'Implemented clean pagination with `{% paginate collection.products by 24 %}`.',
      'Refactored any O(N^2) nested loops into O(N) array lookups.',
    ],
    furtherReading: [
      { title: 'Shopify Theme Inspector for Chrome', url: 'https://shopify.dev/docs/themes/tools/theme-inspector' },
      { title: 'Best Practices for Liquid Performance', url: 'https://shopify.dev/docs/themes/best-practices/performance' },
    ],
  },

  // =========================================================================
  // WEEK 3: Online Store 2.0, JSON Templates & Section Groups (dev-module-3)
  // =========================================================================
  {
    id: 'dev-m3-l1',
    moduleId: 'dev-module-3',
    slug: 'online-store-2-json-templates-section-architecture',
    title: 'Online Store 2.0 Architecture: JSON Templates & Dynamic Section Schemas',
    estimatedMinutes: 50,
    objectives: [
      'Deconstruct the architectural shift from legacy Liquid templates to modern JSON templates',
      'Understand how `templates/*.json` stores layout order, section IDs, and block settings',
      'Author robust Section Schemas with `name`, `tag`, `class`, `settings`, `blocks`, and `presets`',
      'Implement dynamic blocks and block limits for flexible merchant page builders',
    ],
    videoSource: {
      title: 'How to use JSON Templates with Shopify Themes',
      embedUrl: 'https://www.youtube-nocookie.com/embed/bbd8zLhtONA',
      channel: 'ShopifyDevs',
      duration: '23:15',
      description: 'Curated YouTube walkthrough from ShopifyDevs that complements this lesson. Watch it alongside the written sections below.',
      topics: ['JSON Templates', 'Section Schema', 'Block Types', 'Presets'],
    },
    sections: [
      {
        heading: 'The Paradigm Shift: From Legacy Liquid to OS 2.0 JSON Templates',
        body: `Prior to Online Store 2.0 (launched at Unite 2021), page templates were static Liquid files (\`product.liquid\`, \`page.liquid\`). Merchants could only add dynamic sections to the homepage (\`index.liquid\`), while product and collection pages had rigid, hardcoded layouts.

Online Store 2.0 & Modern Evolution:
• Every page template is a structured JSON document: \`product.json\`, \`collection.json\`, \`cart.json\`, \`page.json\` (legacy \`templates/customers/*\` files are deprecated—customer accounts now operate independently of themes with the \`<shopify-account>\` component in the header).
• Sections Everywhere: Merchants can add, delete, and re-order dynamic sections on ANY page of the storefront directly in the Theme Editor.
• Separation of Concerns: Liquid code defines the section or \`/blocks\` component, while the JSON template defines the arrangement and merchant configuration.
• Liquid-First Composition (Developer Preview): Introduced in the **Liquid July '26 developer preview**, \`{% block %}\` and \`{% partial %}\` tags also allow Liquid templates (\`templates/*.liquid\`) to compose reusable theme blocks and refreshable regions directly in Liquid alongside JSON templates.`,
        callout: {
          type: 'shopify',
          text: 'JSON templates turn Shopify into a flexible visual page builder without requiring bloated third-party page-builder apps.',
        },
      },
      {
        heading: 'Deconstructing templates/*.json: Section IDs, Order, and Block State',
        body: `A JSON template is an organized dictionary with two primary top-level keys:
1. \`sections\`: An object where each key is a unique instance ID (e.g. \`"main"\`, \`"featured_collection_1"\`), containing:
   - \`type\`: Maps to the Liquid file in \`/sections\` (e.g. \`"main-product"\`).
   - \`settings\`: The merchant's configured values for that section.
   - \`blocks\`: Optional child block components with their own settings and ordering.
2. \`order\`: An array of string keys defining the vertical rendering order of sections on the page:
   \`["main", "image_with_text", "reviews_section"]\`.`,
        code: `// Example templates/product.json schema
{
  "sections": {
    "main": {
      "type": "main-product",
      "blocks": {
        "title": { "type": "title", "settings": {} },
        "price": { "type": "price", "settings": {} },
        "buy_buttons": { "type": "buy_buttons", "settings": { "show_dynamic_checkout": true } }
      },
      "block_order": ["title", "price", "buy_buttons"],
      "settings": {
        "enable_sticky_info": true
      }
    },
    "recommendations": {
      "type": "product-recommendations",
      "settings": {
        "heading": "You May Also Like"
      }
    }
  },
  "order": ["main", "recommendations"]
}`,
        language: 'json',
      },
      {
        heading: 'Authoring Robust Section Schemas: Settings, Tags, and Presets',
        body: `Every section in \`/sections/*.liquid\` can define a \`{% schema %}\` JSON block at the bottom of the file.
Core Schema Keys:
• \`name\`: Human-readable label displayed in the Theme Editor sidebar.
• \`tag\`: HTML wrapper tag (\`section\`, \`article\`, \`header\`, \`footer\`). Defaults to \`div\`.
• \`class\`: Custom CSS classes applied to the wrapper element.
• \`settings\`: Array of configurable inputs (color, text, image_picker, range, select).
• \`blocks\`: Child elements merchants can add, delete, and re-order within the section.
• \`presets\`: Default starter configuration enabling merchants to discover and add the section to their pages from the "Add section" modal.`,
        callout: {
          type: 'tip',
          text: 'A section without a `presets` array in its schema cannot be added to a page by a merchant. Presets are what registers the section in the Theme Editor library.',
        },
      },
      {
        heading: 'Implementing Dynamic Blocks and Block Limits in Sections',
        body: `Blocks allow merchants to customize the internal components of a section:
• Block Types: You can define multiple block types (e.g. \`slide\`, \`testimonial\`, \`faq_item\`).
• \`max_blocks\`: Enforce design constraints by capping the number of items (e.g. \`max_blocks: 6\` on a hero slider).
• Iterating Blocks in Liquid:
\`\`\`liquid
{% for block in section.blocks %}
  <div class="block-item" {{ block.shopify_attributes }}>
    <h3>{{ block.settings.heading }}</h3>
  </div>
{% endfor %}
\`\`\`
• \`{{ block.shopify_attributes }}\`: Critical attribute that enables the Theme Editor to highlight and focus the block in real-time when the merchant clicks it in the admin sidebar.`,
        callout: {
          type: 'warning',
          text: 'Always include `{{ block.shopify_attributes }}` on block wrappers! Without it, Theme Editor deep-linking and inline inspector clicks will not work.',
        },
      }
    ],
    mistakes: [
      'Omitting `{{ block.shopify_attributes }}` on block wrapper tags, breaking the Theme Editor real-time click-to-edit inspector.',
      'Forgetting to declare `"presets"` in the section schema, which prevents the section from being added via the "Add section" button.',
      'Putting Liquid variables inside the `{% schema %}` tag (schema must be static, valid JSON without Liquid tags).',
    ],
    checklist: [
      'Converted a legacy .liquid template into a modern .json template.',
      'Created a dynamic section with customizable settings, block types, and block limits.',
      'Added `{{ block.shopify_attributes }}` to ensure Theme Customizer live inspector functionality.',
      'Included presets so the section appears in the Theme Editor library.',
    ],
    furtherReading: [
      { title: 'JSON Templates Documentation', url: 'https://shopify.dev/docs/themes/architecture/templates/json-templates' },
      { title: 'Section Schema Reference', url: 'https://shopify.dev/docs/themes/architecture/sections/section-schema' },
    ],
  },
  {
    id: 'dev-m3-l2',
    moduleId: 'dev-module-3',
    slug: 'section-groups-header-footer-aside-architecture',
    title: 'Section Groups: Architecting Header, Footer & Aside Global Layers',
    estimatedMinutes: 40,
    objectives: [
      'Understand Section Groups: JSON-driven global regions rendered across all pages',
      'Build `sections/header-group.json` and `sections/footer-group.json`',
      'Implement `aside` and overlay section groups for announcement bars, age gates, and cookie banners',
      'Render section groups inside `layout/theme.liquid` using `{% sections %}` tags',
    ],
    videoSource: {
      title: 'Shopify Theme Development Course #Lesson5 | Create Header and Footer Section Groups',
      embedUrl: 'https://www.youtube-nocookie.com/embed/629O3HwlWdU',
      channel: 'Genius Maker',
      duration: '12:24',
      description: 'Curated YouTube walkthrough from Genius Maker that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Section Groups', 'header-group.json', 'footer-group.json', 'Global Layouts'],
    },
    sections: [
      {
        heading: 'Section Groups: Architecting Global Layout Layers',
        body: `In early OS 2.0, headers and footers were hardcoded static sections in \`layout/theme.liquid\`. Merchants could not add announcement bars or newsletter drawers around them without editing Liquid code.
Enter Section Groups (Shopify Winter '23):
• Section Groups are JSON-driven container templates located in \`/sections/*.json\` (e.g. \`header-group.json\`, \`footer-group.json\`).
• They allow merchants to add, remove, and re-order sections globally across the entire storefront header and footer areas directly in the Theme Editor.`,
        callout: {
          type: 'shopify',
          text: 'Section Groups eliminate the need for third-party announcement bar and cookie notification apps. In modern headers, also include the `<shopify-account>` web component (a Theme Store requirement since Jul 30, 2026) so customers can sign in passwordlessly or with Shop without leaving the storefront.',
        },
      },
      {
        heading: 'Building sections/header-group.json and footer-group.json',
        body: `Header and Footer group schemas define global layout instances:
• \`header-group.json\`:
  Contains sections for Announcement Bar, Main Navigation Header, and Predictive Search Bar.
• \`footer-group.json\`:
  Contains sections for Newsletter Signup, Main Footer Links, Copyright Bar, and Currency/Language Selectors.
By separating these into section groups, a merchant can easily test 2 different announcement banners or rearrange footer columns without touching code.`,
        code: `// sections/header-group.json
{
  "name": "Header Group",
  "type": "header",
  "sections": {
    "announcement_bar": {
      "type": "announcement-bar",
      "settings": { "text": "Free Shipping on Orders Over $75" }
    },
    "main_header": {
      "type": "header",
      "settings": { "sticky_header_type": "on-scroll-up" }
    }
  },
  "order": ["announcement_bar", "main_header"]
}`,
        language: 'json',
      },
      {
        heading: 'Implementing Aside & Overlay Groups: Age Gates, Modals & Banners',
        body: `Beyond headers and footers, Section Groups support an \`aside\` type:
• Overlay Architecture: Used for storewide flyouts like Age Verification Modals, Cookie Consent Banners, and Slide-Out Cart Drawers.
• Global Inclusion: Once defined, the overlay section group renders on every page layout without cluttering individual template JSON files.
• Dynamic Merchant Customization: The compliance officer can update legal copy in the Age Gate modal via the Theme Editor without developer intervention.`,
        callout: {
          type: 'tip',
          text: 'Using `aside` section groups for the Cart Drawer ensures the drawer HTML is rendered consistently across all page templates.',
        },
      },
      {
        heading: 'Rendering Section Groups Inside layout/theme.liquid',
        body: `To activate section groups in your theme, replace legacy \`{% section 'header' %}\` tags in \`layout/theme.liquid\` with the plural \`{% sections %}\` tag:
\`\`\`liquid
<body class="gradient">
  {% sections 'header-group' %}

  <main id="MainContent" class="content-for-layout focus-none" role="main" tabindex="-1">
    {{ content_for_layout }}
  </main>

  {% sections 'footer-group' %}
  {% sections 'overlay-group' %}
</body>
\`\`\`
This single tag tells Shopify’s edge server to parse the corresponding JSON file and render all assigned sections in order.`,
        callout: {
          type: 'warning',
          text: 'Notice the plural: `{% sections %}` for group JSON files, versus `{% section %}` (singular) for individual Liquid sections.',
        },
      }
    ],
    mistakes: [
      'Using `{% section %}` (singular) instead of `{% sections %}` (plural) when rendering section groups in layout/theme.liquid.',
      'Assigning invalid "type" values in section group JSON files (valid types are only "header", "footer", and "aside").',
      'Hardcoding announcement bars inside the header section instead of using a modular section group.',
    ],
    checklist: [
      'Created `sections/header-group.json` with an announcement bar and main navigation header.',
      'Created `sections/footer-group.json` with multi-column links and newsletter signup.',
      'Rendered both groups in `layout/theme.liquid` using `{% sections %}`.',
      'Verified that merchants can reorder and add sections in the header and footer in the Theme Customizer.',
    ],
    furtherReading: [
      { title: 'Section Groups Architecture Guide', url: 'https://shopify.dev/docs/themes/architecture/section-groups' },
      { title: 'Theme Layout and Master Files', url: 'https://shopify.dev/docs/themes/architecture/layouts' },
    ],
  },
  {
    id: 'dev-m3-l3',
    moduleId: 'dev-module-3',
    slug: 'app-blocks-and-app-embed-blocks-architecture',
    title: 'App Blocks & App Embed Blocks: Zero-Code Clean App Integrations',
    estimatedMinutes: 45,
    objectives: [
      'Understand how App Blocks eliminate theme code pollution and orphaned snippets',
      'Distinguish App Blocks (injected into specific sections) from App Embed Blocks (global scripts)',
      'Add `{% content_for "blocks" %}` or `@app` blocks into section schemas',
      'Test app embed toggles and deep links in the Theme Customizer',
    ],
    videoSource: {
      title: 'How to build your Shopify theme app extension | App Embed Blocks and App Blocks',
      embedUrl: 'https://www.youtube-nocookie.com/embed/Cj4wesLFPis',
      channel: 'Ilias Haddad - Software Developer',
      duration: '32:46',
      description: 'Curated YouTube walkthrough from Ilias Haddad - Software Developer that complements this lesson. Watch it alongside the written sections below.',
      topics: ['App Blocks', 'App Embed Blocks', 'Theme App Extensions', 'Target Architecture'],
    },
    sections: [
      {
        heading: 'App Blocks: Eliminating Theme Code Pollution and Orphaned Snippets',
        body: `The historical curse of Shopify theme development was "code rot." When merchants installed apps for product reviews, back-in-stock alerts, or size charts, the apps injected spaghetti code, arbitrary script tags, and snippets into \`theme.liquid\`.
When the merchant uninstalled the app, the code remained behind, permanently degrading store speed and causing console errors.

The App Block Revolution:
• App Blocks (part of Theme App Extensions) are self-contained Liquid components hosted on Shopify's CDN.
• Zero Core Code Mutation: The app never modifies your theme's Liquid files.
• Clean Uninstallation: If the merchant uninstalls the app, Shopify automatically unbinds the block, leaving your theme 100% clean with zero orphaned code!`,
        callout: {
          type: 'shopify',
          text: 'All modern Shopify App Store apps must use Theme App Extensions (App Blocks & App Embeds) and Web Pixels. Legacy ScriptTag API mutations (`scriptTagCreate`/`scriptTagUpdate`) have errored since Oct 1, 2026, and Shopify stops injecting script tags into storefronts on Mar 1, 2027.',
        },
      },
      {
        heading: 'App Blocks vs. App Embed Blocks: In-Page vs. Global Functionality',
        body: `Apps integrate into themes through two distinct mechanisms:
1. App Blocks (In-Page Components):
   - Intended for specific visual components (e.g. Star Ratings, Size Guide, Instagram Feed).
   - Rendered within a specific section's layout where the merchant chooses to position it.
2. App Embed Blocks (Global Scripts & Overlays):
   - Intended for background services and floating widgets (e.g. Live Chat bubble, Analytics Pixel, Currency Switcher).
   - Injected globally into \`{{ content_for_header }}\`.
   - Controlled via the "App embeds" tab in the Theme Editor sidebar.`,
        callout: {
          type: 'tip',
          text: 'App Embed blocks can be activated and deactivated with a single toggle in the Theme Editor without modifying theme templates.',
        },
      },
      {
        heading: 'Theme Blocks & App Blocks: {"type": "@theme"}, {"type": "@app"} & content_for "blocks"',
        body: `In modern theme architecture, sections no longer need rigid switch/case statements for every block type. By enabling Theme Blocks and App Blocks, sections become composable layout containers:
\`\`\`json
{
  "name": "Product Buy Box",
  "blocks": [
    { "type": "@theme" },
    { "type": "@app" }
  ],
  "presets": [{ "name": "Product Buy Box" }]
}
\`\`\`
Dynamic Block Rendering with \`{% content_for 'blocks' %}\`:
Instead of manual \`{% for block in section.blocks %}\` loops, you render nested blocks cleanly:
\`\`\`liquid
<div class="product-buy-box">
  {% content_for 'blocks' %}
</div>
\`\`\`
The \`closest\` Context Prefix:
Because blocks can be nested up to 8 levels deep across different parents, Liquid provides the \`closest\` object prefix to access the nearest resource context dynamically:
\`\`\`liquid
<h3>{{ closest.product.title }}</h3>
<p>{{ closest.collection.title }}</p>
\`\`\`
This architecture allows merchants to nest App Blocks, badges, and accordions inside custom containers without a single line of custom Liquid glue code.`,
        code: `<!-- Modern Composable Section with Nested Theme Blocks & App Blocks -->
<div class="composable-section">
  <!-- Renders all assigned @theme and @app child blocks up to 8 levels deep -->
  {% content_for 'blocks' %}
</div>

<!-- Standalone Block: /blocks/accordion.liquid -->
{% schema %}
{
  "name": "Accordion Item",
  "blocks": [
    { "type": "@theme" },
    { "type": "@app" }
  ],
  "settings": [
    { "type": "text", "id": "heading", "label": "Accordion Title" }
  ]
}
{% endschema %}
<details class="accordion-item" {{ block.shopify_attributes }}>
  <summary>{{ block.settings.heading }}</summary>
  <div class="accordion-content">
    {% content_for 'blocks' %}
  </div>
</details>`,
        language: 'html',
      },
      {
        heading: 'Testing App Embed Toggles & Deep Links in the Theme Customizer',
        body: `When building apps or integrating extensions, developers provide Deep Links to streamline merchant onboarding:
• Direct Theme Customizer Deep Linking:
  An app can redirect the merchant directly into their Theme Editor with the app embed pre-activated:
  \`https://admin.shopify.com/store/{shop}/themes/current/editor?context=apps&activateAppId={uuid}/app-embed\`
• Verification Protocol:
  1. Verify the embed toggle activates without console errors.
  2. Confirm the embed unmounts cleanly when the toggle is switched off.
  3. Ensure no render-blocking scripts execute before the main DOM is interactive.`,
        callout: {
          type: 'warning',
          text: 'Always test app embeds with ad blockers enabled to ensure that if a tracking pixel is blocked, the storefront layout does not crash.',
        },
      }
    ],
    mistakes: [
      'In legacy section-block loops, forgetting to render `{% render block %}` inside the `{% when "@app" %}` case (note: modern `{% content_for "blocks" %}` renders `@app` and `@theme` blocks automatically).',
      'Omitting `{"type": "@app"}` from section schemas, preventing merchants from adding review stars or installment calculators.',
      'Manually editing theme files to install app scripts instead of using App Embeds.',
    ],
    checklist: [
      'Added `{"type": "@app"}` support to product and cart section schemas.',
      'Verified that third-party app blocks render properly in the theme.',
      'Tested enabling and disabling an App Embed Block in the Theme Editor.',
      'Confirmed zero orphaned code remains upon app uninstallation.',
    ],
    furtherReading: [
      { title: 'Theme App Extensions & App Blocks', url: 'https://shopify.dev/docs/apps/online-store/theme-app-extensions' },
      { title: 'App Blocks in Section Schemas', url: 'https://shopify.dev/docs/themes/architecture/sections/section-schema#blocks' },
    ],
  },

  // =========================================================================
  // WEEK 4: Front-End Interactivity, Ajax Cart API & Predictive Search (dev-module-4)
  // =========================================================================
  {
    id: 'dev-m4-l1',
    moduleId: 'dev-module-4',
    slug: 'web-components-vanilla-javascript-shopify-themes',
    title: 'Modern Front-End in Themes: Web Components & Lightweight JavaScript',
    estimatedMinutes: 50,
    objectives: [
      'Understand why modern Shopify themes (Horizon and Dawn) use native Web Components instead of heavy frameworks (React/Vue/jQuery)',
      'Build reusable Custom Elements extending `HTMLElement` with connectedCallback and event delegation',
      'Manage component lifecycle, state synchronization, and DOM updates without virtual DOM overhead',
      'Protect Core Web Vitals (LCP, INP, CLS) by minimizing JavaScript execution time on storefronts',
    ],
    videoSource: {
      title: 'How to Create Web Components in  Shopify Theme | #Lesson16',
      embedUrl: 'https://www.youtube-nocookie.com/embed/IHETrCacd_U',
      channel: 'Genius Maker',
      duration: '38:24',
      description: 'Curated YouTube walkthrough from Genius Maker that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Web Components', 'Custom Elements', 'Core Web Vitals', 'INP Optimization'],
    },
    sections: [
      {
        heading: 'Why Modern Shopify Themes Reject React/Vue in Favor of Web Components',
        body: `In 2021, Shopify rebuilt its reference theme Dawn around native browser Custom Elements (Web Components), and its modern flagship **Horizon** continues this architecture—alongside platform-managed web components like \`<shopify-account>\`.
The Architectural Rationale:
• Zero Framework Overhead: React and Vue require shipping a 40KB–120KB runtime library over mobile networks before executing any UI logic. Web Components run on native browser C++ APIs.
• Progressive Enhancement: The server renders complete, accessible HTML via Liquid. Custom Elements gently hydrate interactivity on top. If JavaScript fails or is blocked, the HTML remains fully functional.
• Unmatched Core Web Vitals: Eliminating virtual DOM reconcilers drastically cuts Total Blocking Time (TBT) and Interaction to Next Paint (INP).`,
        callout: {
          type: 'tip',
          text: 'Keeping your theme JavaScript footprint lean (under ~35KB gzipped, as pioneered by Dawn) helps storefronts consistently hit Core Web Vitals targets.',
        },
      },
      {
        heading: 'Building Reusable Custom Elements: connectedCallback & Event Delegation',
        body: `Creating a native Web Component in a Shopify theme:
1. Define class extending \`HTMLElement\`:
\`\`\`javascript
class QuantityInput extends HTMLElement {
  connectedCallback() {
    this.input = this.querySelector('input');
    this.changeEvent = new Event('change', { bubbles: true });
    this.querySelectorAll('button').forEach(btn => 
      btn.addEventListener('click', this.onButtonClick.bind(this))
    );
  }

  onButtonClick(event) {
    event.preventDefault();
    const isPlus = event.currentTarget.name === 'plus';
    this.input.stepUp(isPlus ? 1 : -1);
    this.input.dispatchEvent(this.changeEvent);
  }
}
customElements.define('quantity-input', QuantityInput);
\`\`\`
2. Semantic HTML Usage:
\`\`\`html
<quantity-input class="quantity">
  <button name="minus">-</button>
  <input type="number" value="1" min="1">
  <button name="plus">+</button>
</quantity-input>
\`\`\` `,
        callout: {
          type: 'shopify',
          text: 'Custom Elements provide automatic encapsulation. As soon as the custom element is injected into the DOM, its `connectedCallback()` executes automatically without manual querySelectors.',
        },
      },
      {
        heading: 'Component Lifecycle, State Synchronization & DOM Updates',
        body: `Managing component communication without Redux or Pinia:
• Custom DOM Events: Emit synthetic custom events (\`this.dispatchEvent(new CustomEvent('cart:updated', { bubbles: true, detail: data }))\`).
• Publish/Subscribe (PubSub) Architecture: Lightweight event buses (such as Dawn's \`pubsub.js\`) let independent components (e.g. Add-to-Cart form and Cart Drawer) communicate seamlessly without tight coupling.
• Lifecycle Cleanup: Always remove global event listeners in \`disconnectedCallback()\` to prevent memory leaks when sections are re-rendered in the Theme Editor.`,
        callout: {
          type: 'note',
          text: 'Event delegation on parent containers (`document.addEventListener`) reduces memory footprint compared to attaching hundreds of listeners to individual product cards.',
        },
      },
      {
        heading: 'Protecting Core Web Vitals (LCP, INP, CLS) in Storefront JavaScript',
        body: `Target Core Web Vitals thresholds at the 75th percentile (p75) of field data are **LCP ≤ 2.5s**, **INP ≤ 200ms** (FID was retired in Mar 2024), and **CLS ≤ 0.1**. How to guarantee blazing-fast performance:
• Defer All Theme Scripts: Place \`<script src="..." defer></script>\` in \`<head>\`.
• Eliminate Layout Shifts (CLS): Reserve container dimensions with CSS \`aspect-ratio\` and min-heights before JavaScript evaluates.
• Minimize Interaction to Next Paint (INP): Avoid long synchronous JavaScript execution on user clicks. Defer non-critical analytics tracking using \`requestIdleCallback()\` or \`setTimeout(..., 0)\` so the browser can immediately paint the visual tap feedback.`,
        code: `// Production Custom Element: Slide-Out Drawer Component
class SlideOutDrawer extends HTMLElement {
  constructor() {
    super();
    this.overlay = this.querySelector('.drawer-overlay');
    this.closeBtn = this.querySelector('.drawer-close');
  }

  connectedCallback() {
    this.closeBtn?.addEventListener('click', () => this.close());
    this.overlay?.addEventListener('click', () => this.close());
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen()) this.close();
    });
  }

  open() {
    this.setAttribute('open', '');
    document.body.classList.add('overflow-hidden');
    this.querySelector('button, [href], input')?.focus();
  }

  close() {
    this.removeAttribute('open');
    document.body.classList.remove('overflow-hidden');
  }

  isOpen() {
    return this.hasAttribute('open');
  }
}
customElements.define('slide-out-drawer', SlideOutDrawer);`,
        language: 'javascript',
      }
    ],
    mistakes: [
      'Importing bulky JavaScript libraries (jQuery, lodash) for simple UI tasks like accordions or quantity toggles.',
      'Failing to remove event listeners in `disconnectedCallback` on dynamic elements, creating memory leaks.',
      'Manipulating DOM elements before `connectedCallback` fires.',
    ],
    checklist: [
      'Created a native Web Component extending `HTMLElement`.',
      'Registered the custom element with `customElements.define`.',
      'Rendered the component cleanly in a Liquid section without layout shift.',
      'Verified performance impact in Chrome DevTools Performance panel.',
    ],
    furtherReading: [
      { title: 'MDN Web Components Overview', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_components' },
      { title: 'Shopify Theme Architecture & JavaScript', url: 'https://shopify.dev/docs/storefronts/themes/architecture' },
    ],
  },
  {
    id: 'dev-m4-l2',
    moduleId: 'dev-module-4',
    slug: 'shopify-cart-ajax-api-and-section-rendering-api',
    title: 'The Shopify Cart AJAX API & Section Rendering API Mastery',
    estimatedMinutes: 50,
    objectives: [
      'Master the 5 core Ajax endpoints: `/cart/add.js`, `/cart/change.js`, `/cart/update.js`, `/cart/clear.js`, and `/cart.js`',
      'Understand the Section Rendering API to fetch dynamically updated server-rendered Liquid HTML without page reload',
      'Build a frictionless slide-out Cart Drawer with real-time item updates, free-shipping threshold bar, and error handling',
      'Handle inventory limits, line item properties, selling plan allocation (subscriptions), and discount codes',
    ],
    videoSource: {
      title: 'Breakdown the Dawn Cart using AJAX API  +  Section Rendering API',
      embedUrl: 'https://www.youtube-nocookie.com/embed/y36M8-8XZWk',
      channel: 'Shopify AI + Dev',
      duration: '9:02',
      description: 'Curated YouTube walkthrough from Shopify AI + Dev that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Cart AJAX API', 'Section Rendering API', 'Cart Drawer', 'Line Item Properties'],
    },
    sections: [
      {
        heading: 'Mastering the 5 Shopify Cart AJAX API Endpoints',
        body: `Shopify provides a rock-solid, session-authenticated REST endpoint suite for cart manipulation:
1. \`GET /cart.js\`: Returns the complete cart state as a JSON object (item count, line items, original/discounted price, active attributes).
2. \`POST /cart/add.js\`: Adds one or more line item variants to the cart.
3. \`POST /cart/change.js\`: Modifies the quantity of an existing line item via its line index (1-based) or line item \`key\`. Setting \`quantity: 0\` removes the item.
4. \`POST /cart/update.js\`: Updates multiple line item quantities simultaneously or mutates global cart \`attributes\` (gift notes, delivery instructions).
5. \`POST /cart/clear.js\`: Empties all items from the cart.`,
        callout: {
          type: 'tip',
          text: 'Always prefix Ajax API calls with `window.Shopify.routes.root` (e.g. `window.Shopify.routes.root + \'cart/change.js\'`) for multi-language/Markets support, and target line items using their unique `key` rather than numeric line index to avoid race-condition bugs.',
        },
      },
      {
        heading: 'The Section Rendering API: Dynamic Server-Side HTML Fetching',
        body: `The Section Rendering API is one of Shopify's most powerful storefront features.
The Problem It Solves:
In legacy themes, when a user added an item to the cart via Ajax, the developer had to either write complex client-side template engines or reload the entire page to update the cart drawer.
How Section Rendering Works:
1. Make an AJAX call to \`/cart/add.js\` or \`/cart/change.js\`.
2. Append \`?sections=cart-drawer,cart-icon-bubble\` to the request payload.
3. Shopify’s server evaluates the liquid files on the server and returns the updated cart JSON along with freshly rendered HTML strings for each requested section!
4. The client simply replaces \`drawer.innerHTML = response.sections['cart-drawer']\`.`,
        callout: {
          type: 'shopify',
          text: 'Section Rendering guarantees that server-side currency conversions, automatic discounts, Shopify Functions, and inventory caps are 100% accurate without maintaining parallel JavaScript templates. (In the Liquid July \'26 developer preview, `{% partial %}` also enables refreshing named Liquid regions.)',
        },
      },
      {
        heading: 'Building a Frictionless Slide-Out Cart Drawer Architecture',
        body: `Architecture of a high-converting cart drawer:
• Optimistic UI Feedback: Immediately animate the drawer open while the AJAX request completes in the background.
• Free Shipping Threshold Gamification: Calculate remaining spend in real-time and animate a progress bar.
• Accessible Focus Trapping: When the drawer opens, trap keyboard focus within the drawer to satisfy WCAG AA accessibility standards.
• Defensive Error Handling: Gracefully display localized error messages if a customer requests more inventory than is physically available in stock.`,
        code: `// Production Section Rendering API Cart Mutation Function
async function updateCartDrawerQuantity(lineItemKey, quantity) {
  try {
    const response = await fetch(\`\${window.Shopify.routes.root}cart/change.js\`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: lineItemKey,
        quantity: quantity,
        sections: 'cart-drawer,cart-icon-bubble'
      })
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || 'Unable to update inventory.');
      return;
    }

    // Replace drawer HTML with fresh server-rendered Liquid output
    const drawerContainer = document.querySelector('#CartDrawer');
    if (drawerContainer && data.sections['cart-drawer']) {
      drawerContainer.innerHTML = data.sections['cart-drawer'];
    }

    // Update cart counter badge in header
    const bubbleContainer = document.querySelector('.cart-count-bubble');
    if (bubbleContainer && data.sections['cart-icon-bubble']) {
      bubbleContainer.innerHTML = data.sections['cart-icon-bubble'];
    }
  } catch (error) {
    console.error('Cart Ajax failure:', error);
  }
}`,
        language: 'javascript',
      },
      {
        heading: 'Handling Inventory Limits, Line Item Properties & Selling Plans',
        body: `Real-world ecommerce carts require handling complex metadata:
• Line Item Properties: Custom values attached to a line item (e.g. Engraving Text, Gift Wrapping). Prefacing a property key with an underscore (e.g. \`_bundle_id\`) hides it from the customer while preserving it for backend fulfillment apps.
• Selling Plan Allocations: Subscription contracts (e.g. "Deliver every 30 days — Save 15%"). Passed during \`/cart/add.js\` via the \`selling_plan\` ID.
• Out-of-Stock Handling: Catch HTTP 422 Unprocessable Entity responses when inventory is depleted and present helpful restock notifications.
• Webhook Note: Since Oct 2026, the \`carts/update\` webhook no longer fires for no-op cart updates (e.g., submitting identical quantities or attributes), reducing unnecessary backend noise.`,
        callout: {
          type: 'warning',
          text: 'If an inventory error occurs, never leave the user hanging on an infinite loading spinner. Always catch network rejections and display clear user-friendly notifications.',
        },
      }
    ],
    mistakes: [
      'Omitting the `Accept: application/json` header, causing Shopify to respond with an unexpected HTTP 302 redirect.',
      'Re-building cart drawer HTML with complex client-side JavaScript templates instead of using the Section Rendering API.',
      'Ignoring HTTP 422 inventory errors, leaving customers with unresponsive buttons when items are out of stock.',
    ],
    checklist: [
      'Built a working asynchronous Add to Cart flow with `/cart/add.js`.',
      'Used the `sections` parameter to request updated server-rendered Liquid HTML.',
      'Updated the cart icon count bubble in real-time.',
      'Handled out-of-stock and maximum inventory limit errors gracefully.',
    ],
    furtherReading: [
      { title: 'Shopify Cart AJAX API Reference', url: 'https://shopify.dev/docs/api/ajax/reference/cart' },
      { title: 'Section Rendering API Guide', url: 'https://shopify.dev/docs/api/section-rendering' },
    ],
  },
  {
    id: 'dev-m4-l3',
    moduleId: 'dev-module-4',
    slug: 'predictive-search-api-live-variant-switching',
    title: 'Predictive Search API, Live Variant Switching & URL State Management',
    estimatedMinutes: 45,
    objectives: [
      'Implement real-time autocomplete search using Shopify Predictive Search API (`/search/suggest.json`)',
      'Implement debouncing and `AbortController` to prevent race conditions during rapid typing',
      'Build live variant switching on PDPs updating price, availability, media gallery, and browser URL history',
      'Synchronize variant parameters using `window.history.replaceState` without full page refreshes',
    ],
    videoSource: {
      title: 'Shopify Dev Tips: Predictive Search',
      embedUrl: 'https://www.youtube-nocookie.com/embed/Eo-Id-mpRuM',
      channel: 'Sam',
      duration: '13:46',
      description: 'Curated YouTube walkthrough from Sam that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Predictive Search', 'AbortController', 'Variant Switching', 'History API'],
    },
    sections: [
      {
        heading: 'Shopify Predictive Search API Architecture: /search/suggest.json',
        body: `The Predictive Search API delivers real-time autocomplete results as users type into the search bar:
• Endpoint: \`/search/suggest.json?q={query}&resources[type]=product,collection,page,article&resources[limit]=6\`
• Platform Intelligence: Shopify’s search engine automatically handles typo tolerance, singular/plural matching, and relevance ranking across product titles, tags, and descriptions.
• Fast & Cached: Queries are cached globally at Cloudflare edge nodes, returning JSON payloads in under 50ms.`,
        callout: {
          type: 'shopify',
          text: 'Predictive search also supports returning rendered HTML sections directly via `${window.Shopify.routes.root}search/suggest?sections=predictive-search`, allowing pure Liquid formatting of search dropdown cards.',
        },
      },
      {
        heading: 'Preventing Race Conditions with Debouncing & AbortController',
        body: `When a user rapidly types "running shoes" (13 keystrokes in 2 seconds), firing 13 simultaneous network requests causes severe race conditions:
• The Race Condition Bug: Request #10 (for "running sho") might resolve AFTER Request #13 (for "running shoes"), overwriting the dropdown with outdated results!
The Dual Defense:
1. Debounce (300ms): Wait until the user pauses typing before dispatching the request.
2. \`AbortController\`: Whenever a new keystroke occurs, abort any currently pending fetch request immediately.`,
        code: `// Production Predictive Search Engine with AbortController
class PredictiveSearchEngine {
  constructor() {
    this.abortController = null;
    this.debounceTimer = null;
  }

  handleInput(query, callback) {
    clearTimeout(this.debounceTimer);

    if (query.trim().length < 2) {
      callback([]);
      return;
    }

    // Cancel previously running request to prevent race conditions
    if (this.abortController) {
      this.abortController.abort();
    }
    this.abortController = new AbortController();

    this.debounceTimer = setTimeout(async () => {
      try {
        const url = \`\${window.Shopify.routes.root}search/suggest.json?q=\${encodeURIComponent(query)}&resources[type]=product&resources[limit]=5\`;
        const res = await fetch(url, { signal: this.abortController.signal });
        const data = await res.json();
        callback(data.resources.results.products);
      } catch (err) {
        if (err.name !== 'AbortError') console.error('Search error:', err);
      }
    }, 300);
  }
}`,
        language: 'javascript',
      },
      {
        heading: 'Live Variant Switching: Price, Media Gallery, and Availability',
        body: `When a shopper selects a color or size on the PDP, the page must update instantly:
1. Listen for Option Change: Swatch or dropdown change events evaluate the newly selected option combinations (\`Color: Black\`, \`Size: Large\`).
2. Variant Matching: Look up the corresponding variant object in \`product.variants\` JSON to obtain the unique variant ID.
3. DOM Mutation:
   - Update price and strikethrough compare-at price.
   - Update availability badge ("In Stock" vs "Sold Out").
   - Scroll media gallery to the featured image assigned to that variant (\`variant.featured_media.id\`).
   - Enable/disable the Add to Cart button.`,
        callout: {
          type: 'tip',
          text: 'Pair variant switching with a loading indicator on the media gallery to reassure users while high-resolution variant imagery loads.',
        },
      },
      {
        heading: 'URL State Management via window.history.replaceState',
        body: `When a customer toggles between variants on a PDP, the browser URL must update to include the variant ID parameter:
\`window.history.replaceState({}, '', '?variant=' + selectedVariantId);\`
Why URL Synchronization is Essential:
• Shareability: If a customer shares the link with a friend or bookmarks the page, it opens with the exact selected color and size pre-selected!
• Cart & Checkout Consistency: Ensures analytics pixels and referral trackers attribute conversions to the exact SKU selected.
• Clean History: Use \`replaceState()\` rather than \`pushState()\` so that clicking the browser "Back" button returns the user to the collection catalog rather than stepping through 10 individual variant clicks.`,
        callout: {
          type: 'warning',
          text: 'Using `pushState` for every variant click traps the user in an infinite back-button loop. Always use `replaceState` for variant toggles.',
        },
      }
    ],
    mistakes: [
      'Sending a fetch request on every single keypress without debouncing, hammering the store with requests and hitting rate limits.',
      'Allowing out-of-order network responses (race conditions) to overwrite newer search results due to missing AbortController.',
      'Reloading the entire page when a variant is selected instead of updating DOM state dynamically.',
    ],
    checklist: [
      'Implemented debounced input handling with a 300ms threshold.',
      'Used `AbortController` to cancel stale in-flight search requests.',
      'Connected Predictive Search with a dedicated Liquid search section.',
      'Synchronized variant selection with `window.history.replaceState`.',
    ],
    furtherReading: [
      { title: 'Shopify Predictive Search API Documentation', url: 'https://shopify.dev/docs/api/ajax/reference/predictive-search' },
      { title: 'Managing Variant State on Product Pages', url: 'https://shopify.dev/docs/themes/architecture/templates/product' },
    ],
  },

];

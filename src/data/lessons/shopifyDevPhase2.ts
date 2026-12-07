import { Lesson } from '../../types/curriculum';

export const SHOPIFY_DEV_PHASE_2_LESSONS: Lesson[] = [
  // =========================================================================
  // WEEK 5: Custom Data Modeling: Metafields & Metaobjects (dev-module-5)
  // =========================================================================
  {
    id: 'dev-m5-l1',
    moduleId: 'dev-module-5',
    slug: 'metafields-2-type-system-definitions-validation',
    title: 'Metafields 2.0: Type System, Definitions & Validation Constraints',
    estimatedMinutes: 45,
    objectives: [
      'Master the Metafields 2.0 architecture: Namespaces, Keys, and Type Definitions',
      'Explore core types: `single_line_text_field`, `number_integer`, `date`, `file_reference`, `product_reference`, `json`, and `dimension`',
      'Set up strict validation rules (minimum values, regex patterns, allowed values) in Shopify Admin and via GraphQL',
      'Pin metafields to merchant resource forms for effortless catalog entry workflows',
    ],
    videoSource: {
      title: 'Shopify Metafields Explained (2026 Tutorial)',
      embedUrl: 'https://www.youtube-nocookie.com/embed/3-1BbHcLgXw',
      channel: 'Learn with Robbin',
      duration: '18:47',
      description: 'Curated YouTube walkthrough from Learn with Robbin that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Metafields 2.0', 'Type System', 'Validation Rules', 'Product References'],
    },
    sections: [
      {
        heading: 'Metafields 2.0 Architecture: Namespaces, Keys, and Type Definitions',
        body: `Shopify Metafields 2.0 provides a strictly typed, native custom data layer for extending core platform resources (products, variants, collections, customers, orders).
The Structure of a Metafield:
• Namespace: A logical grouping container (e.g., \`custom\`, \`specifications\`, \`seo_meta\`).
• Key: The specific variable identifier within that namespace (e.g., \`care_instructions\`, \`fabric_weight\`).
• Type Definition: The formal data type constraint enforced by Shopify's database schema.
Accessing Metafields in Liquid:
\`{{ product.metafields.namespace.key.value }}\`
Always append \`.value\` to access the parsed, typed content rather than the raw Liquid drop wrapper.`,
        callout: {
          type: 'shopify',
          text: 'Metafields 2.0 introduced formal definitions. Unlike legacy untyped string metafields, modern metafields are validated against strict schema rules upon entry in the Shopify Admin.',
        },
      },
      {
        heading: 'Exploring Core Metafield Types: Text, Numbers, References, and Dimensions',
        body: `Choosing the correct type definition unlocks native Shopify rendering filters and admin widgets:
• \`single_line_text_field\` & \`multi_line_text_field\`: Simple strings and multiline notes.
• \`number_integer\` & \`number_decimal\`: Numeric values allowing calculations and range filtering in collections.
• \`file_reference\`: Uploaded PDFs (manuals, spec sheets) or secondary brand imagery.
• \`product_reference\` & \`variant_reference\`: Relational links connecting one product to another (e.g. complementary item pairings).
• \`json\`: Arbitrary structured JSON objects for complex multi-variable configurations.
• \`dimension\` & \`weight\`: Measurements containing both a numeric magnitude and unit (e.g., \`value: 12.5\`, \`unit: "cm"\`).`,
        callout: {
          type: 'tip',
          text: 'Using `product_reference` or `list.product_reference` lets merchants select related products using Shopify’s visual picker rather than manually typing error-prone SKU handles.',
        },
      },
      {
        heading: 'Enforcing Validation Constraints in Admin & GraphQL Admin API',
        body: `Metafield definitions can enforce strict data integrity rules directly in the database:
• Minimum & Maximum Values: Enforce numeric limits (e.g. \`min: 1\`, \`max: 100\`).
• Character Length Limits: Prevent text overflow by capping string lengths.
• Regular Expression Constraints: Enforce formatting patterns (e.g., requiring a valid ISBN or hex color code).
• Preset Choices (Enum): Restrict inputs to an allowed list (e.g. \`["Cotton", "Polyester", "Wool"]\`).`,
        code: `# GraphQL Mutation: Creating a Strictly Validated Metafield Definition
mutation CreateValidatedMetafieldDefinition {
  metafieldDefinitionCreate(definition: {
    name: "Material Composition",
    namespace: "specifications",
    key: "material",
    type: "single_line_text_field",
    ownerType: PRODUCT,
    validations: [
      {
        name: "choices",
        value: "["Organic Cotton", "Merino Wool", "Recycled Nylon", "Linen"]"
      }
    ]
  }) {
    createdDefinition {
      id
      namespace
      key
    }
    userErrors {
      field
      message
    }
  }
}`,
        language: 'json',
      },
      {
        heading: 'Pinning Metafields to Merchant Resource Entry Forms',
        body: `When a metafield definition is created, it is hidden by default under the "Metafields" collapsible accordion at the very bottom of the product page in the Shopify Admin.
Pinning for Merchant Efficiency:
• In Shopify Admin -> Settings -> Custom data -> Products, click the pin icon next to the definition.
• Pinned metafields appear prominently in the primary product editing form directly alongside title, description, and media!
• This streamlines daily merchandising workflows and prevents catalog operators from missing required technical specifications.`,
        callout: {
          type: 'note',
          text: 'A maximum of 20 metafield definitions can be pinned per resource type in the Shopify Admin interface.',
        },
      }
    ],
    mistakes: [
      'Omitting the `.value` accessor on reference metafields (e.g. product, file, or collection references require `.value` to access the underlying Drop).',
      'Using arbitrary strings for structured data like dimensions instead of native dimension or measurement types.',
      'Hardcoding custom data in the product description HTML instead of using structured metafields.',
    ],
    checklist: [
      'Created a pinned Metafield definition with validation rules in the Admin.',
      'Created a single-line text and a product reference metafield.',
      'Accessed both metafields in Liquid using the `.value` accessor where appropriate.',
      'Connected a theme block to a metafield dynamic source in the Theme Editor.',
    ],
    furtherReading: [
      { title: 'Shopify Metafields Documentation', url: 'https://shopify.dev/docs/apps/custom-data/metafields' },
      { title: 'Metafields Liquid Reference', url: 'https://shopify.dev/docs/api/liquid/objects/metafield' },
    ],
  },
  {
    id: 'dev-m5-l2',
    moduleId: 'dev-module-5',
    slug: 'metaobjects-deep-dive-custom-entities-and-web-pages',
    title: 'Metaobjects Deep Dive: Custom Data Entities, Relational Data & Web Pages',
    estimatedMinutes: 50,
    objectives: [
      'Understand Metaobjects: User-defined multi-field data entities with independent schemas',
      'Build relational data structures (e.g., Designer Profiles, FAQs, Recipes, Store Locations)',
      'Create Metaobject Web Pages with SEO metadata, custom URL handles, and dedicated templates',
      'Query and render Metaobjects in Liquid via `metaobjects[type][handle]` and product reference lists',
    ],
    videoSource: {
      title: 'How to use Shopify Metaobjects',
      embedUrl: 'https://www.youtube-nocookie.com/embed/QodbszNa7cI',
      channel: 'Coding with Jan - Shopify Developer',
      duration: '19:21',
      description: 'Curated YouTube walkthrough from Coding with Jan - Shopify Developer that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Metaobjects', 'Custom Post Types', 'Relational Schemas', 'Metaobject Pages'],
    },
    sections: [
      {
        heading: 'Metaobjects Architecture: Custom Relational Data Entities',
        body: `While Metafields attach custom fields to existing Shopify objects, Metaobjects allow developers to invent entirely new custom data models from scratch.
What is a Metaobject?
A user-defined schema containing multiple structured fields. Examples include:
• Brand Ambassador / Creator Profiles (photo, bio, Instagram handle, favorite products).
• Size Charts & Fit Guides (measurements table, model height, brand-specific sizing).
• Store Locations (address, latitude/longitude, opening hours, manager phone).
• Ingredients & Material Sourcing (icon, certification, environmental impact score).`,
        callout: {
          type: 'shopify',
          text: 'Metaobjects act as a headless CMS embedded directly inside the Shopify Admin, eliminating the need for external database integrations like Airtable or Contentful.',
        },
      },
      {
        heading: 'Building Relational Data Models with Metaobject References',
        body: `The true power of Metaobjects lies in relational linking:
1. Define the Metaobject Definition (e.g., \`creator_profile\`).
2. Populate Metaobject Entries in Admin -> Content -> Metaobjects (e.g., "Sarah Jenkins", "Marcus Vance").
3. Add a Metafield on the Product: Create a product metafield with type \`metaobject_reference\` pointing to \`creator_profile\`.
4. Link on the Product: On the "Merino Hoodie" product, select "Sarah Jenkins" as the featured creator.
5. In Liquid, accessing the product automatically gives you full relational access to the creator’s bio, image, and social links!`,
        callout: {
          type: 'tip',
          text: 'Updating an entry in Content -> Metaobjects updates every single product across the store that references that entry instantaneously.',
        },
      },
      {
        heading: 'Metaobject Web Pages: SEO Metadata, URL Handles & Custom Templates',
        body: `Shopify allows Metaobjects to publish their own dedicated web pages with unique URLs!
Enabling Web Pages:
• In the Metaobject definition, toggle "Web pages" under Capabilities.
• Configure Page URL Handle: e.g., \`/pages/creators/sarah-jenkins\`.
• Assign SEO Fields: Select which metaobject fields populate the HTML \`<title>\` and \`<meta name="description">\`.
• Dedicated Theme Template: Shopify creates an alternate template in \`/templates/metaobject/creator_profile.json\` dedicated to rendering this custom post type!`,
        callout: {
          type: 'warning',
          text: 'Ensure your metaobject template defines canonical link tags and Open Graph metadata in `<head>` to maximize SEO indexation.',
        },
      },
      {
        heading: 'Querying and Rendering Metaobjects in Liquid',
        body: `There are two primary ways to access metaobjects in Liquid:
1. Via Product Reference:
   \`{{ product.metafields.custom.designer.value.name }}\`
   \`{{ product.metafields.custom.designer.value.avatar | image_url: width: 200 | image_tag }}\`
2. Global Directory Querying:
   Iterate all entries of a specific metaobject definition using the global \`shop.metaobjects\` drop:
   \`{% for designer in shop.metaobjects.designer.values %}\`
   This enables building directory indexes (e.g., "All Brand Ambassadors" or "Store Locator Grid") without creating mock products.`,
        code: `<!-- Liquid Rendering: Product Metaobject Relational Link -->
{% assign creator = product.metafields.custom.featured_creator.value %}

{% if creator %}
  <div class="creator-spotlight-card">
    <div class="creator-avatar">
      {{ creator.photo | image_url: width: 120, height: 120 | image_tag: alt: creator.full_name, loading: 'lazy' }}
    </div>
    <div class="creator-details">
      <span class="badge-curator">Curated By</span>
      <h3 class="creator-name">{{ creator.full_name }}</h3>
      <p class="creator-bio">{{ creator.short_bio }}</p>
      {% if creator.instagram_handle != blank %}
        <a href="https://instagram.com/{{ creator.instagram_handle }}" class="social-link" target="_blank" rel="noopener">
          @{{ creator.instagram_handle }}
        </a>
      {% endif %}
    </div>
  </div>
{% endif %}`,
        language: 'html',
      }
    ],
    mistakes: [
      'Creating redundant metafields on every product instead of a single reusable Metaobject referenced across hundreds of products.',
      'Forgetting to configure the "Web pages" feature on Metaobjects when public landing pages are required.',
      'Omitting `.value` when traversing image or file references inside a Metaobject.',
    ],
    checklist: [
      'Defined a Metaobject schema with at least 4 distinct field types.',
      'Created 3 entries of the Metaobject in the Shopify Admin.',
      'Referenced the Metaobject from a product metafield.',
      'Rendered the relational data cleanly in a product template section.',
    ],
    furtherReading: [
      { title: 'Shopify Metaobjects Architecture Guide', url: 'https://shopify.dev/docs/apps/custom-data/metaobjects' },
      { title: 'Creating Metaobject Web Pages', url: 'https://shopify.dev/docs/apps/custom-data/metaobjects/web-pages' },
    ],
  },
  {
    id: 'dev-m5-l3',
    moduleId: 'dev-module-5',
    slug: 'dynamic-sources-and-theme-editor-metafield-integration',
    title: 'Theme Editor Dynamic Sources: No-Code Custom Data for Merchants',
    estimatedMinutes: 40,
    objectives: [
      'Connect section settings and block settings directly to Metafields via Dynamic Sources',
      'Configure schema setting types that support dynamic sources (`text`, `richtext`, `image_picker`, `url`)',
      'Provide fallback default values when a product lacks a configured metafield value',
      'Test multi-variant metafields to dynamically swap specs when customers change variants',
    ],
    videoSource: {
      title: 'Using Dynamic Content & Metafields in Shopify',
      embedUrl: 'https://www.youtube-nocookie.com/embed/IvIcce6ORxU',
      channel: 'Three Acres Shopify Agency',
      duration: '4:05',
      description: 'Curated YouTube walkthrough from Three Acres Shopify Agency that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Dynamic Sources', 'Theme Editor', 'Fallback Values', 'Variant Metafields'],
    },
    sections: [
      {
        heading: 'Connecting Section Settings Directly to Metafields via Dynamic Sources',
        body: `Dynamic Sources bridge merchant-configured custom data and Theme Editor visual layouts.
How Dynamic Sources Work:
In the Theme Editor, whenever a setting supports dynamic sources, a "Connect dynamic source" database icon appears in the top-right corner of the input field.
Clicking the icon allows the merchant to bind that setting directly to any product, variant, or collection metafield!
Example:
Instead of typing a static headline in an "Image with Text" section on the PDP, the merchant connects the headline to \`product.metafields.specifications.care_title\`.
Now, every product page renders its own unique specification title dynamically using a single unified section!`,
        callout: {
          type: 'tip',
          text: 'Dynamic sources eliminate the need to create 50 separate JSON templates for different products. One template dynamically populates data from metafields.',
        },
      },
      {
        heading: 'Configuring Schema Setting Types That Support Dynamic Sources',
        body: `Not all section schema setting types support dynamic sources. As a theme developer, you must use compatible types:
Supported Types:
• \`text\`: Binds to \`single_line_text_field\`, \`number_integer\`, \`date\`.
• \`richtext\`: Binds to \`multi_line_text_field\`, \`richtext\`.
• \`image_picker\`: Binds to \`file_reference\` (image types).
• \`url\`: Binds to page references or file URLs.
• \`video\`: Binds to uploaded video file references.
If you use unsupported setting types (like \`select\` or \`radio\`), the dynamic source connection icon will not appear in the merchant Theme Editor.`,
        callout: {
          type: 'shopify',
          text: 'Shopify automatically validates type matching. An `image_picker` setting can only be connected to file references containing image MIME types.',
        },
      },
      {
        heading: 'Providing Robust Fallbacks for Missing Metafield Data',
        body: `What happens when a merchant creates a new product and forgets to populate a metafield?
If your theme code does not handle nil checks, the storefront renders ugly empty white gaps or broken markup.
Defensive Liquid Fallbacks:
\`\`\`liquid
{% assign care_guide = product.metafields.custom.care_instructions.value | default: 'Wash cold, hang dry.' %}
<div class="product-care-info">
  <p>{{ care_guide }}</p>
</div>
\`\`\`
Conditional Wrapper Suppression:
If an entire accordion block depends on a metafield, wrap the entire container in an \`{% if product.metafields.custom.size_guide != blank %}\` check so the empty container is completely omitted from the DOM.`,
        callout: {
          type: 'warning',
          text: 'Never render an empty HTML container if the underlying metafield is blank. Empty borders and missing image icons look broken to customers.',
        },
      },
      {
        heading: 'Testing Multi-Variant Metafields and Dynamic Spec Swapping',
        body: `Metafields can be attached to individual Product Variants (e.g., variant-specific battery life, material finish, or dimensions).
Real-Time Variant Spec Swapping:
1. In Liquid, output variant metafield data into a hidden JSON script tag or data attributes on the variant options.
2. When the user changes variants in the UI (e.g. switching from 13-inch to 15-inch laptop), the JavaScript variant listener parses the selected variant’s metafields and updates the specification table instantly without page reload!`,
        code: `<!-- Liquid Snippet: Variant-Specific Metafield Hydration -->
<script type="application/json" id="variant-metafields-json">
  {
    {% for variant in product.variants %}
      "{{ variant.id }}": {
        "battery_life": {{ variant.metafields.specs.battery_life.value | json | default: '"10 Hours"' }},
        "weight_grams": {{ variant.metafields.specs.weight.value | json | default: '"1,400g"' }}
      }{% unless forloop.last %},{% endunless %}
    {% endfor %}
  }
</script>

<script>
// On variant change event:
document.addEventListener('variant:change', (event) => {
  const variantId = event.detail.variant.id;
  const metaLookup = JSON.parse(document.getElementById('variant-metafields-json').textContent);
  const specs = metaLookup[variantId];
  if (specs) {
    document.querySelector('.spec-battery').textContent = specs.battery_life;
    document.querySelector('.spec-weight').textContent = specs.weight_grams;
  }
});
</script>`,
        language: 'html',
      }
    ],
    mistakes: [
      'Hardcoding content in section templates instead of exposing customizable settings that support dynamic sources.',
      'Not providing fallback styling when a dynamic source evaluates to blank or null.',
    ],
    checklist: [
      'Created a section setting connected to a dynamic source.',
      'Tested fallback rendering when the metafield is empty.',
      'Verified variant-level metafield updates upon variant selection.',
    ],
    furtherReading: [
      { title: 'Dynamic Sources in Shopify Themes', url: 'https://shopify.dev/docs/themes/architecture/settings/dynamic-sources' },
    ],
  },

  // =========================================================================
  // WEEK 6: Customer Accounts, Privacy & Customer Consent API (dev-module-6)
  // =========================================================================
  {
    id: 'dev-m6-l1',
    moduleId: 'dev-module-6',
    slug: 'new-customer-accounts-vs-classic-accounts',
    title: 'New Customer Accounts vs. Classic Accounts: Authentication, SSO & B2B',
    estimatedMinutes: 45,
    objectives: [
      'Analyze architectural differences between Classic Accounts (multipass, liquid) and New Customer Accounts (passwordless OTP, OAuth, web worker extensions)',
      'Configure passwordless authentication, one-time passcodes (OTP), and Google SSO',
      'Enable self-serve returns, order editing, and B2B company location switching in New Customer Accounts',
      'Implement authentication redirect URLs using `shopify.customer.account` APIs',
    ],
    videoSource: {
      title: 'How to Enable and Customize Shopify Customer Accounts (New Account System)',
      embedUrl: 'https://www.youtube-nocookie.com/embed/-Rre177EjIo',
      channel: 'Ecom Mastery',
      duration: '9:45',
      description: 'Curated YouTube walkthrough from Ecom Mastery that complements this lesson. Watch it alongside the written sections below.',
      topics: ['New Customer Accounts', 'Passwordless Auth', 'Self-Serve Returns', 'SSO'],
    },
    sections: [
      {
        heading: 'Classic Accounts vs. New Customer Accounts Architecture',
        body: `Shopify supports two fundamentally distinct customer account systems:
1. Classic Customer Accounts (Legacy):
   - Hosted on \`yourstore.com/account\`.
   - Uses traditional email and password login or Multipass SSO (Shopify Plus).
   - Rendered using Liquid templates (\`customers/account.liquid\`, \`customers/login.liquid\`).
2. New Customer Accounts (Modern Platform Standard):
   - Hosted on \`shopify.com/authentication/{shop_id}\`.
   - Passwordless One-Time Passcode (OTP) sent via email or 1-tap Google SSO.
   - Built on a modern Single Page Application architecture.
   - Extended using sandboxed Customer Account UI Extensions (Web Workers), NOT Liquid!`,
        callout: {
          type: 'shopify',
          text: 'All new Shopify features—including B2B company location management and native self-serve order returns—are exclusively available on New Customer Accounts.',
        },
      },
      {
        heading: 'Configuring Passwordless OTP Authentication and Google SSO',
        body: `Password fatigue is the #1 reason customers abandon account creation during checkout:
• One-Time Passcode (OTP) Mechanics:
  When a customer enters their email, Shopify dispatches a 6-digit cryptographic security code. Entering the code authenticates the session immediately with zero forgotten-password reset loops.
• Google One-Tap SSO:
  Customers can log in with a single tap using their existing Google browser credentials.
• Security & Fraud Protection:
  Passwordless authentication completely neutralizes credential-stuffing attacks and brute-force password cracking on merchant stores.`,
        callout: {
          type: 'tip',
          text: 'Enabling New Customer Accounts typically reduces customer service password-reset tickets by over 90%.',
        },
      },
      {
        heading: 'Native Self-Serve Returns, Order Editing & B2B Company Switching',
        body: `New Customer Accounts deliver enterprise self-service capabilities natively:
• Self-Serve Return Requests: Customers can initiate return workflows, select reason codes, and download return labels directly from their order history without emailing customer support.
• Real-Time Order Editing: Customers can update shipping addresses or cancel unfulfilled orders within a merchant-configured grace window.
• B2B Company Location Switching: B2B wholesale buyers representing multiple branch locations can seamlessly toggle between assigned locations to view location-specific catalogs and payment terms.`,
        callout: {
          type: 'warning',
          text: 'Classic Accounts do NOT support native self-serve returns. Attempting to build custom return forms in classic Liquid templates requires maintaining complex third-party app middleware.',
        },
      },
      {
        heading: 'Authentication Redirects & Customer Account API Navigation',
        body: `Routing customers to account portals from custom theme components:
• Canonical Route Helpers: Always use dynamic Liquid routes:
  \`{{ routes.account_url }}\` -> Automatically resolves to the merchant’s active account portal.
  \`{{ routes.account_login_url }}\` -> Directs to the OTP login screen.
• Return-To Redirection:
  Append \`?return_to=/checkout\` to automatically return the authenticated customer back to their cart or checkout flow upon successful code verification.`,
        code: `<!-- Liquid Navigation Component for Customer Accounts -->
<div class="header__account-actions">
  {% if customer %}
    <a href="{{ routes.account_url }}" class="account-link">
      <span class="icon-user" aria-hidden="true"></span>
      <span>Hi, {{ customer.first_name | default: 'Account' }}</span>
    </a>
  {% else %}
    <a href="{{ routes.account_login_url }}?return_to={{ request.path | url_encode }}" class="account-link">
      <span>Log In</span>
    </a>
  {% endif %}
</div>`,
        language: 'html',
      }
    ],
    mistakes: [
      'Trying to edit Liquid templates for stores configured with New Customer Accounts (New Accounts use UI Extensions, not Liquid).',
      'Forgetting to update store navigation links to point to the new customer account URL.',
    ],
    checklist: [
      'Enabled New Customer Accounts in a development store.',
      'Tested the passwordless 6-digit OTP login flow.',
      'Configured self-serve return rules in the Admin.',
      'Identified extension points for custom developer additions.',
    ],
    furtherReading: [
      { title: 'New Customer Accounts Overview', url: 'https://shopify.dev/docs/apps/customer-accounts' },
      { title: 'Customer Accounts API Reference', url: 'https://shopify.dev/docs/api/customer' },
    ],
  },
  {
    id: 'dev-m6-l2',
    moduleId: 'dev-module-6',
    slug: 'customer-account-ui-extensions-deep-dive',
    title: 'Customer Account UI Extensions: Building Custom Profile Tabs & Loyalty Portals',
    estimatedMinutes: 50,
    objectives: [
      'Scaffold Customer Account UI Extensions using Shopify CLI (`shopify app generate extension`)',
      'Understand extension targets: `customer-account.order-status.*`, `customer-account.profile.*`, and full-page extensions',
      'Use pre-built Shopify UI Components (`BlockStack`, `InlineStack`, `Banner`, `Button`, `TextField`)',
      'Fetch customer loyalty points and tier rewards via secure App Proxy backend calls',
    ],
    videoSource: {
      title: 'Shopify Customer Account UI Extensions Tutorial - Using The Customer Account API',
      embedUrl: 'https://www.youtube-nocookie.com/embed/LDqbU6wrFGU',
      channel: 'Stacking Context - Shopify Development Tutorials',
      duration: '30:25',
      description: 'Curated YouTube walkthrough from Stacking Context - Shopify Development Tutorials that complements this lesson. Watch it alongside the written sections below.',
      topics: ['UI Extensions', 'Extension Targets', 'Shopify UI Components', 'Customer Accounts'],
    },
    sections: [
      {
        heading: 'Scaffolding Customer Account UI Extensions via Shopify CLI',
        body: `Because New Customer Accounts do not use Liquid templates, extending them requires Customer Account UI Extensions.
CLI Generation Workflow:
1. In your Shopify App directory, run:
   \`shopify app generate extension --template customer_account_ui_extension\`
2. Select your extension type:
   - Block Extension: Injected into existing profile or order status pages.
   - Full-Page Extension: Creates an entirely new dedicated page tab in the customer portal (e.g. \`/account/loyalty-rewards\`).
3. Technology Stack: Built using React/Preact and compiled by the Shopify CLI into sandboxed Web Worker bundles.`,
        callout: {
          type: 'shopify',
          text: 'Customer Account UI Extensions run in secure sandboxed workers, ensuring high performance, zero DOM tampering, and automatic mobile responsiveness.',
        },
      },
      {
        heading: 'Understanding Extension Targets: Order Status, Profile & Full-Page Views',
        body: `Extension Targets define where your code renders within the account portal:
• \`customer-account.order-status.block.render\`: Injects content into the order detail view (e.g. Live Courier GPS Tracking, Re-Order Button).
• \`customer-account.profile.block.render\`: Injects content into the customer profile dashboard (e.g. VIP Loyalty Points Banner).
• \`customer-account.page.render\`: Renders a complete independent page tab (e.g. Custom Subscription Management Portal).`,
        callout: {
          type: 'tip',
          text: 'Target definitions are configured in `shopify.extension.toml`. You can configure a single extension package to render across multiple distinct targets.',
        },
      },
      {
        heading: 'Composing Interfaces with Accessible Shopify UI Components',
        body: `UI Extensions do not permit raw HTML tags (\`<div>\`, \`<button>\`). You compose your interface using Shopify’s accessible, design-system primitives:
• Layout: \`BlockStack\` (vertical stack), \`InlineStack\` (horizontal row), \`Grid\`.
• Typography: \`Heading\`, \`Text\`, \`TextBlock\`.
• Controls: \`Button\`, \`TextField\`, \`ChoiceList\`, \`Checkbox\`.
• Feedback: \`Banner\`, \`SkeletonText\`, \`ProgressIndicator\`.
These components automatically inherit the merchant’s checkout and account branding typography and colors!`,
        code: `// Customer Account UI Extension: VIP Loyalty Portal Block
import {
  reactExtension,
  BlockStack,
  InlineStack,
  Heading,
  Text,
  Button,
  Banner
} from '@shopify/ui-extensions-react/customer-account';

export default reactExtension(
  'customer-account.profile.block.render',
  () => <LoyaltyTierCard />
);

function LoyaltyTierCard() {
  return (
    <Banner status="info">
      <BlockStack spacing="tight">
        <InlineStack inlineAlignment="space-between">
          <Heading level={3}>Gold Tier VIP Member</Heading>
          <Text appearance="accent" emphasis="bold">450 Points Available</Text>
        </InlineStack>
        <Text>You are only 50 points away from unlocking a $25 reward voucher!</Text>
        <Button to="/collections/all" kind="primary">Shop to Earn More</Button>
      </BlockStack>
    </Banner>
  );
}`,
        language: 'javascript',
      },
      {
        heading: 'Fetching Customer Data via Secure App Proxy Backend Calls',
        body: `To display proprietary data (e.g. reward points, warranty registrations) inside an extension:
• App Proxies: Securely route HTTP requests from the storefront through Shopify’s proxy (\`https://yourstore.com/apps/loyalty-proxy/points\`) to your backend server.
• Automatic Verification: Shopify cryptographically signs the proxy request with an \`hmac\` query parameter containing the authenticated \`logged_in_customer_id\`.
• Zero Password Risk: Your extension never transmits API keys or auth tokens from the client browser.`,
        callout: {
          type: 'warning',
          text: 'Always verify the `hmac` signature on your backend server before returning sensitive customer loyalty or order data.',
        },
      }
    ],
    mistakes: [
      'Attempting to access raw `window` or `document` DOM APIs inside the Web Worker sandbox.',
      'Using unapproved CSS stylesheets instead of Shopify UI Extension design tokens.',
    ],
    checklist: [
      'Scaffolded a Customer Account UI Extension using Shopify CLI.',
      'Targeted an order action menu target.',
      'Tested the extension locally using `shopify app dev`.',
      'Deployed the extension to an unpublished dev store.',
    ],
    furtherReading: [
      { title: 'Customer Account UI Extensions Guide', url: 'https://shopify.dev/docs/api/customer-account-ui-extensions' },
    ],
  },
  {
    id: 'dev-m6-l3',
    moduleId: 'dev-module-6',
    slug: 'shopify-customer-privacy-api-and-cookie-consent',
    title: 'Customer Privacy API, GDPR/CCPA Compliance & Consent Management',
    estimatedMinutes: 45,
    objectives: [
      'Understand Shopify Customer Privacy API specifications and global compliance frameworks (GDPR, CCPA, CPRA)',
      'Inspect and control consent states via `window.Shopify.customerPrivacy`',
      'Block third-party tracking pixels (Meta, TikTok, GA4) until explicit opt-in consent is granted',
      'Implement native consent banner integration with OneTrust, Cookiebot, or custom banners',
    ],
    videoSource: {
      title: 'How to Add Cookie Consent to Shopify | Complete Setup Guide',
      embedUrl: 'https://www.youtube-nocookie.com/embed/Nfgb6QHtxdQ',
      channel: 'WebSensePro',
      duration: '11:22',
      description: 'Curated YouTube walkthrough from WebSensePro that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Customer Privacy API', 'GDPR Compliance', 'Consent Management', 'Web Pixels'],
    },
    sections: [
      {
        heading: 'Customer Privacy API Specifications & Global Compliance Mandates',
        body: `Data protection regulations (GDPR in Europe, CCPA/CPRA in California, LGPD in Brazil) impose severe legal penalties for unauthorized tracking of consumers.
Shopify's Unified Privacy Architecture:
• Native Customer Privacy API: A standardized browser API (\`window.Shopify.customerPrivacy\`) governing consent state across all analytics, marketing pixels, and personalization scripts.
• 4 Privacy Signals:
  1. \`analytics\`: Permission to track behavioral usage (GA4, Hotjar).
  2. \`marketing\`: Permission to run retargeting ads and conversion pixels (Meta CAPI, TikTok).
  3. \`preferences\`: Permission to store persistent preferences (currency, localized language).
  4. \`sale_of_data\`: California CCPA opt-out declaration.`,
        callout: {
          type: 'shopify',
          text: 'Shopify’s native privacy API integrates directly with Shopify Markets, automatically applying GDPR opt-in rules in Europe and CCPA opt-out rules in California.',
        },
      },
      {
        heading: 'Inspecting & Mutating Consent States via window.Shopify.customerPrivacy',
        body: `Interacting with the privacy engine via JavaScript:
• Checking Consent:
  \`window.Shopify.customerPrivacy.analyticsProcessingAllowed()\` -> Returns boolean.
  \`window.Shopify.customerPrivacy.marketingAllowed()\` -> Returns boolean.
• Setting Visitor Consent:
  \`window.Shopify.customerPrivacy.setTrackingConsent(true, () => console.log('Consent stored!'));\`
• Listening for Changes:
  Listen for the \`visitorConsentCollected\` DOM event to initialize tracking pixels dynamically the exact moment a customer clicks "Accept All" on a consent banner.`,
        callout: {
          type: 'tip',
          text: 'Never write custom cookies to track consent. Always call `setTrackingConsent()` so Shopify can coordinate consent with checkout and third-party Web Pixels.',
        },
      },
      {
        heading: 'Blocking Third-Party Tracking Pixels Until Explicit Opt-In',
        body: `The #1 compliance violation on Shopify stores is executing Google Tag Manager or Meta pixels before the user accepts cookies.
Defensive Implementation:
• Web Pixels API: Modern Web Pixels configured in Shopify Admin automatically honor the Customer Privacy API without custom code!
• Legacy Script Tag Gatekeeping: If running custom scripts, wrap initialization in a consent check.
If \`!Shopify.customerPrivacy.analyticsProcessingAllowed()\`, halt script execution immediately.`,
        code: `// Privacy-Gated Analytics Loader Pattern
function initAnalyticsSafely() {
  const cp = window.Shopify?.customerPrivacy;

  if (!cp) {
    console.warn('Customer Privacy API not initialized.');
    return;
  }

  if (cp.analyticsProcessingAllowed()) {
    console.log('[Analytics] Consent confirmed. Initializing Google Analytics.');
    loadGa4Script();
  } else {
    console.log('[Analytics] Awaiting visitor consent before loading tracking scripts.');
    // Listen for real-time consent grant event
    document.addEventListener('visitorConsentCollected', (event) => {
      if (cp.analyticsProcessingAllowed()) {
        loadGa4Script();
      }
    });
  }
}

function loadGa4Script() {
  // Safe script tag injection logic
}

initAnalyticsSafely();`,
        language: 'javascript',
      },
      {
        heading: 'Integrating Consent Management Platforms (OneTrust, Cookiebot, Native)',
        body: `Merchants frequently use enterprise Consent Management Platforms (CMPs) like OneTrust, Cookiebot, or Ketch:
• CMP Integration: High-end CMPs integrate with Shopify’s Customer Privacy API via standard callback bridges.
• Native Shopify Banner: For zero-dependency simplicity, Shopify provides a native privacy banner configured in Admin -> Settings -> Customer Privacy that has zero script bloat and zero layout shift.`,
        callout: {
          type: 'warning',
          text: 'Third-party CMP banners that inject 200KB of external JavaScript can devastate Interaction to Next Paint (INP). Audit CMP performance before client deployment.',
        },
      }
    ],
    mistakes: [
      'Hardcoding Facebook Pixel or GA4 tracking scripts in `layout/theme.liquid` that fire unconditionally prior to consent.',
      'Ignoring the `visitorConsentCollected` event, preventing pixels from capturing events immediately after the user accepts cookies.',
    ],
    checklist: [
      'Verified presence of `window.Shopify.customerPrivacy`.',
      'Implemented conditional script execution using `marketingAllowed()` and `analyticsProcessingAllowed()`.',
      'Registered a listener for `visitorConsentCollected`.',
      'Tested compliance using Chrome DevTools with EU IP simulation.',
    ],
    furtherReading: [
      { title: 'Shopify Customer Privacy API Documentation', url: 'https://shopify.dev/docs/api/consent-tracking' },
    ],
  },

  // =========================================================================
  // WEEK 7: Checkout Extensibility & Checkout UI Extensions (dev-module-7)
  // =========================================================================
  {
    id: 'dev-m7-l1',
    moduleId: 'dev-module-7',
    slug: 'checkout-extensibility-paradigm-checkout-liquid-deprecation',
    title: 'The Checkout Extensibility Architecture: UI Extensions, Custom Targets & Branding API',
    estimatedMinutes: 50,
    objectives: [
      'Master the architectural principles of Checkout Extensibility across the entire purchase funnel',
      'Analyze the security, upgradeability, and performance advantages of Sandboxed Web Workers',
      'Understand the 4 Extensibility pillars: UI Extensions, Functions, Web Pixels, and Branding API',
      'Configure the Checkout Branding API to match merchant typography, colors, and border radiuses via GraphQL',
    ],
    videoSource: {
      title: 'How to edit your Shopify checkout page (Checkout Extensibility)',
      embedUrl: 'https://www.youtube-nocookie.com/embed/UkRpd3BWOG0',
      channel: 'Christopher Dodd - Shopify Developer',
      duration: '7:53',
      description: 'Curated YouTube walkthrough from Christopher Dodd - Shopify Developer that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Checkout Extensibility', 'Branding API', 'UI Extension Targets', 'Security Sandbox'],
    },
    sections: [
      {
        heading: 'Checkout Extensibility: Security Sandboxing, Shop Pay Parity & Sub-Second Loads',
        body: `Checkout Extensibility is Shopify's modern, enterprise-grade architecture for checkout customization:
Architectural Guarantees:
• Universal Funnel Coverage: Developers build extensions across Information, Shipping, Payment steps (\`purchase.checkout.block.render\`), the Thank You page (\`purchase.thank-you.block.render\`), and New Customer Account Order Status pages (\`customer-account.order-status.block.render\`).
• Bulletproof Security: Extensions execute in isolated Web Worker threads, preventing third-party scripts from accessing raw customer payment inputs and completely neutralizing client-side skimming vulnerabilities.
• Guaranteed Upgrade Safety: Custom extensions render declaratively using Shopify Preact component primitives; Shopify can update the underlying checkout DOM without breaking developer extensions.
• Seamless Accelerated Checkouts: Extensions run natively across mobile, desktop, and Shop Pay accelerated checkouts without introducing layout shifts or mobile latency.`,
        callout: {
          type: 'shopify',
          text: 'Checkout Extensibility delivers 99.99% uptime during peak holiday events like Black Friday, processing billions with sub-second page loads.',
        },
      },
      {
        heading: 'Sandboxed Web Workers: Security, Upgradeability & Speed',
        body: `The architectural foundation of Checkout Extensibility is the Sandboxed Web Worker:
• Isolated Execution: Your extension code runs in a separate browser thread isolated from the main window.
• Zero Direct DOM Access: Extensions cannot access \`document.querySelector\`, \`window.localStorage\`, or raw payment inputs, completely neutralizing client-side credit card skimming attacks.
• Future-Proof Architecture: Because extensions render via Shopify's declarative Preact component primitives, Shopify can refactor the underlying checkout DOM without breaking your extension code.`,
        callout: {
          type: 'shopify',
          text: 'Checkout Extensibility delivers 99.99% uptime during peak holiday events like Black Friday, processing over $4 billion with sub-second page loads.',
        },
      },
      {
        heading: 'The 4 Pillars of Checkout Extensibility',
        body: `Modern checkout development is divided into 4 specialized pillars:
1. Checkout UI Extensions: Visual components (upsells, delivery instructions, trust badges) rendered in designated extension slots.
2. Shopify Functions: High-performance backend rules (discounts, shipping customization, payment filtering) running compiled WebAssembly.
3. Web Pixels API: Sandboxed behavioral telemetry subscribing to checkout events without blocking checkout execution.
4. Checkout Branding API: Declarative GraphQL API to control fonts, colors, border radii, and visual accents across the checkout funnel.`,
        callout: {
          type: 'tip',
          text: 'Mastering these 4 pillars positions you as an elite Shopify Plus engineer commanding top-tier agency and consulting rates.',
        },
      },
      {
        heading: 'Configuring Checkout Branding API via GraphQL Mutations',
        body: `The Checkout Branding API provides deep visual customization of checkout typography, buttons, and form inputs via GraphQL:
• Color Schemes: Backgrounds, surface cards, primary action buttons, error text states.
• Typography: Primary headings and body typography matching the main storefront.
• Spatial Geometry: Custom border-radius tokens (\`none\`, \`small\`, \`base\`, \`large\`, \`fully_rounded\`).`,
        code: `# GraphQL Mutation: Customizing Checkout Visual Branding
mutation UpdateCheckoutBranding($checkoutProfileId: ID!) {
  checkoutBrandingUpsert(
    checkoutProfileId: $checkoutProfileId,
    checkoutBrandingInput: {
      designSystem: {
        colors: {
          schemes: {
            scheme1: {
              base: {
                background: "#FAFAFA",
                text: "#18181B"
              },
              primaryButton: {
                background: "#0284C7",
                text: "#FFFFFF"
              }
            }
          }
        },
        typography: {
          primary: {
            shopifyFontGroup: {
              name: "Inter"
            }
          }
        },
        cornerRadius: {
          base: 8
        }
      }
    }
  ) {
    checkoutBranding {
      id
    }
    userErrors {
      field
      message
    }
  }
}`,
        language: 'json',
      }
    ],
    mistakes: [
      'Attempting to inject raw DOM elements or unverified external scripts into checkout.',
      'Trying to inject custom CSS directly into checkout (all styling must follow the Branding API or UI extension tokens).',
    ],
    checklist: [
      'Understood the Web Worker sandboxing model of Checkout Extensibility.',
      'Executed a GraphQL mutation against the Checkout Branding API.',
      'Verified that One-Page Checkout updates styles automatically.',
    ],
    furtherReading: [
      { title: 'Checkout Extensibility Documentation', url: 'https://shopify.dev/docs/apps/checkout' },
      { title: 'Checkout Branding API Guide', url: 'https://shopify.dev/docs/api/admin-graphql/latest/mutations/checkoutBrandingUpsert' },
    ],
  },
  {
    id: 'dev-m7-l2',
    moduleId: 'dev-module-7',
    slug: 'building-checkout-ui-extensions-targets-components',
    title: 'Building Checkout UI Extensions: Targets, Components & Real-Time Validation',
    estimatedMinutes: 55,
    objectives: [
      'Scaffold a Checkout UI Extension using `shopify app generate extension`',
      'Navigate key Extension Targets: `purchase.checkout.block.render`, `purchase.checkout.shipping-option-list.render-after`, etc.',
      'Master UI Extension components: `Banner`, `BlockStack`, `ChoiceList`, `Checkbox`, `SkeletonText`',
      'Implement blocking validations: Halt checkout progression if custom conditions (e.g. age verification, gift message limit) fail',
    ],
    videoSource: {
      title: 'How to customise CHECKOUT as a Shopify Developer with UI Extensions (Full beginner tutorial)',
      embedUrl: 'https://www.youtube-nocookie.com/embed/VqrAqwhbZPA',
      channel: 'Bosidev | Shopify Developer',
      duration: '34:45',
      description: 'Curated YouTube walkthrough from Bosidev | Shopify Developer that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Checkout UI Extensions', 'Extension Targets', 'Blocking Validation', 'React Extension'],
    },
    sections: [
      {
        heading: 'Scaffolding Checkout UI Extensions via Shopify CLI',
        body: `Generating a Checkout UI Extension:
1. Run \`shopify app generate extension --template checkout_ui_extension\`.
2. Name your extension (e.g. \`pdp-gift-message-checkout\`).
3. Select your preferred language: TypeScript or JavaScript.
4. Inspect \`shopify.extension.toml\`: This configuration file declares the extension target, API version, and merchant settings schema.`,
        callout: {
          type: 'shopify',
          text: 'Always use TypeScript for Checkout UI Extensions. Shopify provides complete `@shopify/ui-extensions-react/checkout` type definitions with strict prop validation.',
        },
      },
      {
        heading: 'Navigating Key Extension Targets Across the Checkout Funnel',
        body: `Extension Targets specify the exact slot where your extension mounts:
• \`purchase.checkout.block.render\`: A versatile block that merchants can drag-and-drop anywhere in the checkout flow using the visual Checkout Editor.
• \`purchase.checkout.shipping-option-list.render-after\`: Renders directly below the available shipping methods (ideal for delivery instructions or rush processing notes).
• \`purchase.checkout.payment-method-list.render-after\`: Renders beneath payment options (ideal for payment security reassurances).
• \`purchase.thank-you.block.render\`: Renders on the post-purchase Thank You / Order Confirmation page.`,
        callout: {
          type: 'tip',
          text: 'Using `purchase.checkout.block.render` gives merchants complete freedom to reposition your extension anywhere within the checkout layout.',
        },
      },
      {
        heading: 'Composing Interfaces with Core UI Extension Components',
        body: `UI Extensions render using native Shopify declarative components:
• Layout: \`BlockStack\`, \`InlineLayout\`, \`Grid\`.
• Interactive: \`Checkbox\`, \`ChoiceList\`, \`Select\`, \`TextField\`, \`Button\`.
• Reassurance: \`Banner\` (with \`info\`, \`warning\`, \`critical\` statuses), \`Icon\`, \`Badge\`.
• State Hooks:
  - \`useCartLines()\`: Accesses all line items in the active cart.
  - \`useShippingAddress()\`: Accesses the customer's delivery destination.
  - \`useApplyAttributeChange()\`: Writes custom metadata to the order.`,
        code: `// Checkout UI Extension: Delivery Instructions Field
import {
  reactExtension,
  BlockStack,
  TextField,
  useApplyAttributeChange,
  useAttributes
} from '@shopify/ui-extensions-react/checkout';

export default reactExtension('purchase.checkout.block.render', () => <DeliveryNoteApp />);

function DeliveryNoteApp() {
  const applyAttributeChange = useApplyAttributeChange();
  const attributes = useAttributes();
  const currentNote = attributes.find(a => a.key === 'Delivery Instructions')?.value || '';

  return (
    <BlockStack spacing="tight">
      <TextField
        label="Delivery Notes or Gate Code (Optional)"
        value={currentNote}
        onChange={(val) => {
          applyAttributeChange({
            type: 'updateAttribute',
            key: 'Delivery Instructions',
            value: val
          });
        }}
      />
    </BlockStack>
  );
}`,
        language: 'javascript',
      },
      {
        heading: 'Implementing Blocking Validations with Buyer Journey Interceptors',
        body: `In certain business models (alcohol delivery, custom engraving, minimum age verification), you must halt checkout progression if criteria are unmet:
• The \`useBuyerJourneyIntercept\` Hook:
  Allows your extension to intercept the customer clicking "Pay now" or "Continue to shipping".
  Return \`{ behavior: 'block', reason: 'You must confirm you are 21 years of age or older.' }\`.
• Real-Time Error Display:
  Shopify highlights your extension and displays a native error banner, preventing payment processing until the customer resolves the validation requirement!`,
        callout: {
          type: 'warning',
          text: 'Blocking validations require the `block_progress` capability declared in `shopify.extension.toml`. Use sparingly: unnecessary checkout blocking damages conversion rates.',
        },
      }
    ],
    mistakes: [
      'Trying to read plain-text payment card data inside UI extensions (Shopify strictly blocks extensions from payment field access for PCI-DSS compliance).',
      'Failing to handle async network timeouts during blocking validations, causing checkout buttons to hang indefinitely.',
    ],
    checklist: [
      'Scaffolded a Checkout UI extension with Shopify CLI.',
      'Used `useApplyAttributeChange` to store order custom attributes.',
      'Tested the extension in the Shopify Checkout Editor.',
      'Added responsive fallback loading states using `SkeletonText`.',
    ],
    furtherReading: [
      { title: 'Checkout UI Extension Targets', url: 'https://shopify.dev/docs/api/checkout-ui-extensions/targets' },
      { title: 'Checkout UI Components Library', url: 'https://shopify.dev/docs/api/checkout-ui-extensions/components' },
    ],
  },
  {
    id: 'dev-m7-l3',
    moduleId: 'dev-module-7',
    slug: 'dynamic-line-item-upsells-and-cart-transformations',
    title: 'One-Click Line Item Upsells & Cart Line Item Transformations',
    estimatedMinutes: 50,
    objectives: [
      'Implement one-click pre-purchase upsells inside the checkout cart summary column',
      'Use `useApplyCartLinesChange` to add, update, and remove line items during active checkout',
      'Query product catalog recommendations in real-time via Storefront GraphQL API',
      'Ensure zero layout shift and handle stock shortages during upsell addition',
    ],
    videoSource: {
      title: 'Building High-Converting Upsell Shopify Checkout Extension',
      embedUrl: 'https://www.youtube-nocookie.com/embed/R-MpiIbZsU4',
      channel: 'Fayyaz Ahmed | Shopify Developer',
      duration: '9:31',
      description: 'Curated YouTube walkthrough from Fayyaz Ahmed | Shopify Developer that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Checkout Upsells', 'useApplyCartLinesChange', 'Storefront API', 'Line Item Manipulation'],
    },
    sections: [
      {
        heading: '1-Click Pre-Purchase Upsells in the Checkout Sidebar',
        body: `The checkout Order Summary column is the highest-converting real estate in ecommerce for impulse add-ons:
Why It Converts:
• Tokenized Context: The customer is already committed to the purchase and has entered their shipping information.
• High Attachment Products: Low-consideration items ($3-$15) like Warranty Protection, Cleaning Kits, or Mystery Samples convert at 18%+ attachment rates.
• Instant 1-Click Addition: Clicking "Add" immediately mutates the checkout total without reloading the page.`,
        callout: {
          type: 'tip',
          text: 'A $3 shipping protection item offered in the checkout sidebar adds pure high-margin profit to every transaction.',
        },
      },
      {
        heading: 'Cart Mutations via useApplyCartLinesChange',
        body: `To add or remove line items dynamically within a Checkout UI Extension:
• Use the \`useApplyCartLinesChange()\` Hook:
\`\`\`javascript
const applyCartLinesChange = useApplyCartLinesChange();

// Add an upsell item:
await applyCartLinesChange({
  type: 'addCartLine',
  merchandiseId: 'gid://shopify/ProductVariant/449102918',
  quantity: 1
});

// Remove an upsell item:
await applyCartLinesChange({
  type: 'removeCartLine',
  id: lineItemKey,
  quantity: 1
});
\`\`\`
This hook handles recalculating order totals, taxes, and shipping rates on Shopify servers automatically.`,
        callout: {
          type: 'shopify',
          text: '`useApplyCartLinesChange` communicates directly with Shopify’s checkout backend with sub-50ms latency.',
        },
      },
      {
        heading: 'Querying Catalog Recommendations via Storefront API GraphQL',
        body: `Rather than hardcoding a static upsell SKU, query dynamic recommendations:
• The \`useApi()\` Hook: Provides authenticated access to the Storefront API from within the extension.
• Querying Recommendations: Fetch recommendations based on the primary product in the cart:
  \`query { productRecommendations(productId: $id) { id title featuredImage { url } variants(first: 1) { nodes { id price { amount } } } } }\`
This ensures upsells remain contextually relevant across different product categories.`,
        code: `// Production Checkout UI Extension: 1-Click Warranty Upsell
import {
  reactExtension,
  BlockStack,
  InlineLayout,
  Text,
  Button,
  useApplyCartLinesChange,
  useCartLines
} from '@shopify/ui-extensions-react/checkout';

export default reactExtension('purchase.checkout.block.render', () => <WarrantyUpsell />);

function WarrantyUpsell() {
  const applyCartLinesChange = useApplyCartLinesChange();
  const cartLines = useCartLines();
  const WARRANTY_VARIANT_ID = 'gid://shopify/ProductVariant/4491029182910';

  const hasWarranty = cartLines.some(l => l.merchandise.id === WARRANTY_VARIANT_ID);

  return (
    <BlockStack spacing="tight" padding="tight">
      <InlineLayout columns={['fill', 'auto']} blockAlignment="center">
        <BlockStack spacing="none">
          <Text emphasis="bold">1-Year Extended Warranty</Text>
          <Text appearance="subdued">Comprehensive accidental damage cover for $9.00</Text>
        </BlockStack>
        <Button
          kind={hasWarranty ? 'secondary' : 'primary'}
          loading={false}
          onPress={async () => {
            if (hasWarranty) {
              const line = cartLines.find(l => l.merchandise.id === WARRANTY_VARIANT_ID);
              if (line) await applyCartLinesChange({ type: 'removeCartLine', id: line.id, quantity: 1 });
            } else {
              await applyCartLinesChange({ type: 'addCartLine', merchandiseId: WARRANTY_VARIANT_ID, quantity: 1 });
            }
          }}
        >
          {hasWarranty ? 'Remove' : '+ Add ($9)'}
        </Button>
      </InlineLayout>
    </BlockStack>
  );
}`,
        language: 'javascript',
      },
      {
        heading: 'Ensuring Zero Layout Shift and Handling Stock Depletions',
        body: `Defensive engineering rules for checkout upsells:
• Reserve Container Dimensions: Use \`SkeletonText\` placeholders while catalog recommendations load over the network to prevent Cumulative Layout Shift (CLS).
• Out-of-Stock Defenses: Check \`variant.availableForSale\` before presenting an item. If stock depletes mid-session, disable the add button and present an informative badge.
• Single-Add Idempotency: Disable the button immediately upon click to prevent double-click submissions.`,
        callout: {
          type: 'warning',
          text: 'Never display an out-of-stock product in a checkout upsell. If a customer attempts to add an unavailable item, checkout halts with an error.',
        },
      }
    ],
    mistakes: [
      'Not validating whether the upsell item is already present in the cart, allowing duplicate warranty lines.',
      'Attempting to add draft or unavailable variants, throwing uncaught cart line exceptions.',
    ],
    checklist: [
      'Implemented `useApplyCartLinesChange` for dynamic additions.',
      'Prevented duplicate line additions by checking current cart lines.',
      'Verified totals update instantly in the order summary column.',
    ],
    furtherReading: [
      { title: 'Cart Line Mutation Hook in Checkout', url: 'https://shopify.dev/docs/api/checkout-ui-extensions/apis/cartlines' },
    ],
  },

  // =========================================================================
  // WEEK 8: Shopify Functions & WebAssembly (Wasm) Backend Logic (dev-module-8)
  // =========================================================================
  {
    id: 'dev-m8-l1',
    moduleId: 'dev-module-8',
    slug: 'shopify-functions-architecture-wasm-replacing-ruby-scripts',
    title: 'Shopify Functions Architecture: High-Performance WebAssembly (<5ms SLA)',
    estimatedMinutes: 50,
    objectives: [
      'Understand Shopify Functions: Custom backend business logic compiled to WebAssembly (Wasm)',
      'Master the serverless WebAssembly architecture and sub-5ms execution model of Functions',
      'Understand the Function Execution Lifecycle: GraphQL Input Query -> Wasm Execution -> Output Result',
      'Set up the Rust / JavaScript Function toolchain and the Javy JavaScript-to-Wasm compiler',
    ],
    videoSource: {
      title: 'Shopify Functions Masterclass: WebAssembly Architecture & Implementation Guide',
      embedUrl: 'https://www.youtube-nocookie.com/embed/gvl_qcTY6GQ',
      channel: 'Coding with Jan - Shopify Developer',
      duration: '16:06',
      description: 'Technical deep dive into Shopify Functions, WebAssembly compilation via Javy, GraphQL input schemas, and execution pipelines.',
      topics: ['Shopify Functions', 'WebAssembly (Wasm)', 'Javy Compiler', 'GraphQL Input Queries'],
    },
    sections: [
      {
        heading: 'Shopify Functions: Custom Backend Business Logic in WebAssembly',
        body: `Shopify Functions represent the modern backend compute layer of the Shopify platform.
What is a Function?
A function is custom developer business logic that executes inside Shopify's core backend during order processing and checkout.
Key APIs Supported:
• Product Discounts & Order Discounts: Custom volume tiers, bundles, BOGO logic.
• Cart Transform API: Native bundling, dynamically expanding component items, and swapping variant items in real-time inside the cart and checkout without fragile theme code hacks.
• Cart & Checkout Validation: Enforcing order minimums, max purchase quotas, and regulatory purchasing restrictions.
• Delivery Customization: Renaming, re-ordering, or hiding shipping methods dynamically.
• Payment Customization: Hiding or re-ordering payment gateways (e.g. conditionally hiding Cash on Delivery for high-risk orders).`,
        callout: {
          type: 'shopify',
          text: 'Shopify Functions execute with an astonishing sub-5 millisecond latency SLA and can process millions of operations during peak flash sales without breaking.',
        },
      },
      {
        heading: 'The Power of WebAssembly: Sub-5ms Execution & Deterministic Commerce',
        body: `Shopify Functions compile directly to lightweight WebAssembly (Wasm) bytecode:
• Ultra-Fast Execution: Wasm binaries execute within Shopify's global edge infrastructure with an average runtime of under 2ms (and an 11ms hard execution ceiling).
• Zero Cold Starts: Unlike traditional cloud lambdas, WebAssembly modules instantiate instantaneously without initialization lag.
• Omnichannel Availability: Functions run universally across One-Page Checkout, Shop Pay accelerated checkout, point-of-sale, and headless storefronts.
• Deterministic Isolation: Functions run in a secure, sandboxed runtime with strict memory boundaries and zero network access, guaranteeing that custom backend logic cannot crash checkout.`,
        callout: {
          type: 'shopify',
          text: 'Shopify Functions are available across Shopify Plus and standard plans, powering Discounts, Bundles (Cart Transform), Validations, and Delivery/Payment Customizations.',
        },
      },
      {
        heading: 'The Function Execution Lifecycle: Input Query -> Wasm -> Output Result',
        body: `Every Shopify Function follows an immutable 3-step execution pipeline:
1. GraphQL Input Query (\`run.graphql\`):
   You write a GraphQL query declaring the exact data your function needs (e.g. cart lines, customer tags, order total).
2. WebAssembly Execution (\`run.ts\` or \`run.rs\`):
   Shopify feeds the JSON result of your input query into your compiled Wasm binary. Your code executes in an isolated sandbox with zero network calls allowed.
3. Structured Output (\`run.json\`):
   Your code returns a structured instruction payload (e.g., "Apply 15% discount to Line Item #2"). Shopify’s core engine applies the instructions immediately.`,
        callout: {
          type: 'tip',
          text: 'Functions are pure, deterministic functions: given the exact same input query, they always produce the exact same output result.',
        },
      },
      {
        heading: 'Setting Up the Rust & JavaScript Toolchains with Javy Compiler',
        body: `Shopify Functions can be authored in Rust or TypeScript/JavaScript:
• The Rust Toolchain:
  Provides the smallest Wasm binaries (< 50KB) and highest raw computational speed. Requires \`cargo\` and \`wasm32-wasi\` target.
• The TypeScript Toolchain with Javy:
  Shopify created Javy (an embedded QuickJS WebAssembly compiler). You write standard TypeScript, and Javy compiles it into a lightweight, fully compliant Wasm binary!
Running Function Tests:
Use the \`shopify app function run\` CLI command to feed mock JSON inputs into your function and inspect stdout output locally.`,
        code: `# Scaffold a new Shopify Function via CLI
shopify app generate extension --template product-discount

# Navigate into function directory
cd extensions/volume-discount

# Build and compile TypeScript into WebAssembly via Javy
npm run build

# Test function locally using mock input JSON
shopify app function run < input.json`,
        language: 'bash',
      }
    ],
    mistakes: [
      'Trying to use Node.js specific libraries (fs, net, axios) inside a Shopify Function (Functions run in sandboxed Wasm, not Node.js).',
      'Forgetting to run `shopify app function build` to recompile the Wasm binary after modifying TypeScript code.',
    ],
    checklist: [
      'Installed the Shopify CLI function toolchain.',
      'Understood the GraphQL Input Query -> Wasm -> Output pipeline.',
      'Verified sub-5ms execution constraints.',
    ],
    furtherReading: [
      { title: 'Shopify Functions Overview', url: 'https://shopify.dev/docs/apps/functions' },
      { title: 'Functions API Reference', url: 'https://shopify.dev/docs/api/functions' },
    ],
  },
  {
    id: 'dev-m8-l2',
    moduleId: 'dev-module-8',
    slug: 'building-custom-discount-functions-volume-tiered-pricing',
    title: 'Building Custom Discount Functions: Volume Tiered & BOGO Pricing',
    estimatedMinutes: 55,
    objectives: [
      'Scaffold a Product Discount Function using `shopify app generate extension --template product-discount`',
      'Write business logic for volume-based tiered discounts (Buy 3 get 10%, Buy 5 get 20%)',
      'Compile and test Function logic using the Shopify Function Runner CLI',
      'Deploy the function and activate it in the Shopify Merchant Admin Discounter UI',
    ],
    videoSource: {
      title: 'Shopify Discounts: One Code, Different Amounts Per Collection - Shopify Functions',
      embedUrl: 'https://www.youtube-nocookie.com/embed/n7bOh2pXgP8',
      channel: 'Code Inspire',
      duration: '5:14',
      description: 'Curated YouTube walkthrough from Code Inspire that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Discount Functions', 'Volume Discounts', 'Function Runner', 'TypeScript Wasm'],
    },
    sections: [
      {
        heading: 'Scaffolding a Product Discount Function via Shopify CLI',
        body: `Creating a custom discount function:
1. Run \`shopify app generate extension --template product-discount\`.
2. Inspect the generated directory structure:
   - \`src/run.graphql\`: Defines what cart data is requested from Shopify.
   - \`src/run.ts\`: Contains the business logic.
   - \`shopify.extension.toml\`: Extension configuration and metadata.
3. Configure the GraphQL Input: Declare which cart line fields are needed (quantity, variant ID, price).`,
        callout: {
          type: 'shopify',
          text: 'Functions can read Merchant Configuration stored in metafields, allowing store managers to configure discount percentages directly in the Admin UI.',
        },
      },
      {
        heading: 'Writing Business Logic for Volume-Based Tiered Discounts',
        body: `Volume tier requirements:
• Buy 3+ items: Get 10% off.
• Buy 5+ items: Get 20% off.
The Function evaluates the total eligible quantity across all cart line items and builds a target discount array.`,
        code: `// Production Shopify Function: Volume Tiered Discount Logic (TypeScript)
export function run(input) {
  const totalQuantity = input.cart.lines.reduce((sum, line) => sum + line.quantity, 0);

  let discountPercentage = 0;
  if (totalQuantity >= 5) {
    discountPercentage = 20.0;
  } else if (totalQuantity >= 3) {
    discountPercentage = 10.0;
  }

  if (discountPercentage === 0) {
    return { discountApplicationStrategy: 'FIRST', discounts: [] };
  }

  const targets = input.cart.lines.map(line => ({
    cartLine: { id: line.id }
  }));

  return {
    discountApplicationStrategy: 'FIRST',
    discounts: [
      {
        targets,
        value: {
          percentage: { value: discountPercentage }
        },
        message: \`Volume Savings: \${discountPercentage}% Off (\${totalQuantity} items)\`
      }
    ]
  };
}`,
        language: 'javascript',
      },
      {
        heading: 'Testing Function Logic Using Function Runner CLI',
        body: `Never deploy a function without unit testing edge cases:
• Test Single Items: Verify 1 item receives 0% discount.
• Test Exact Thresholds: Verify 3 items receive 10%, 4 items receive 10%, 5 items receive 20%.
• Test Zero Quantity & Empty Carts: Ensure empty arrays return clean empty discount structures without crashing the Wasm runtime.
• Inspect Execution Logs: Use \`shopify app function run\` to test raw JSON inputs and verify return structures against Shopify's GraphQL schema specifications.`,
        callout: {
          type: 'tip',
          text: 'Automate your function testing with Jest or Vitest to run regression test suites before every Git commit.',
        },
      },
      {
        heading: 'Deploying and Activating Functions in Shopify Merchant Admin UI',
        body: `Deploying to Production:
1. Run \`shopify app deploy\` to push your compiled Wasm binary to Shopify's global edge infrastructure.
2. Register the Discount in Admin:
   Navigate to Shopify Admin -> Discounts -> "Create discount".
   Your custom app discount appears natively in the list of available discount types!
3. Merchant Experience:
   Merchants can configure active dates, customer eligibility rules, and combineability settings natively in the Shopify UI, powered entirely by your custom Wasm backend!`,
        callout: {
          type: 'shopify',
          text: 'Shopify Functions integrate directly into the native Admin Discounts UI, giving merchants a familiar interface while running your custom code.',
        },
      }
    ],
    mistakes: [
      'Returning empty objects instead of the exact typed schema for `FunctionRunResult`.',
      'Not handling multiple discount targets when orders qualify for multiple rules.',
    ],
    checklist: [
      'Built a functioning Product Discount Function.',
      'Verified logic with local mock input using `shopify app function test`.',
      'Confirmed the discount banner renders in the checkout summary.',
    ],
    furtherReading: [
      { title: 'Product Discount Functions API', url: 'https://shopify.dev/docs/api/functions/reference/product-discounts' },
    ],
  },
  {
    id: 'dev-m8-l3',
    moduleId: 'dev-module-8',
    slug: 'cart-delivery-customization-and-validation-functions',
    title: 'Cart & Delivery Customizations, Payment Filtering & Validation Functions',
    estimatedMinutes: 50,
    objectives: [
      'Build Payment Customization Functions to hide Cash on Delivery (COD) for high-risk orders or specific cart values',
      'Build Delivery Customization Functions to rename, re-order, or hide shipping methods based on customer postal codes',
      'Build Cart Validation Functions to enforce maximum order limits or require minimum quantities for B2B orders',
      'Halt checkout progression with native, localized validation error messages displayed to customers',
    ],
    videoSource: {
      title: 'Shopify Functions API: Shopify Payment Customization API Extension',
      embedUrl: 'https://www.youtube-nocookie.com/embed/Wud2U3V8p1Q',
      channel: 'Ilias Haddad - Software Developer',
      duration: '26:16',
      description: 'Curated YouTube walkthrough from Ilias Haddad - Software Developer that complements this lesson. Watch it alongside the written sections below.',
      topics: ['Payment Customization', 'Delivery Customization', 'Cart Validation', 'Checkout Rules'],
    },
    sections: [
      {
        heading: 'Payment Customization Functions: Hiding High-Risk Gateways',
        body: `Cash on Delivery (COD) and Buy Now Pay Later (BNPL) options carry significant fraud and return risks.
Payment Customization Capabilities:
• Hide Payment Method: Hide Cash on Delivery if the order total exceeds $200 or if the customer has a history of high return rates.
• Re-Order Payment Methods: Move accelerated wallets (Shop Pay) to the top position for mobile users.
• Rename Methods: Dynamically rename a gateway (e.g. "Bank Transfer - 5% Surcharge").`,
        code: `// Production Payment Customization Function: Hide COD for Large Orders
export function run(input) {
  const cartTotal = parseFloat(input.cart.cost.totalAmount.amount);
  const HIDE_THRESHOLD = 200.0;

  if (cartTotal <= HIDE_THRESHOLD) {
    return { operations: [] }; // No mutations needed
  }

  const codPaymentMethod = input.paymentMethods.find(method => 
    method.name.toLowerCase().includes('cash on delivery')
  );

  if (!codPaymentMethod) {
    return { operations: [] };
  }

  return {
    operations: [
      {
        hide: {
          paymentMethodId: codPaymentMethod.id
        }
      }
    ]
  };
}`,
        language: 'javascript',
      },
      {
        heading: 'Delivery Customization Functions: Postal Code & Weight Routing',
        body: `Customizing shipping methods in checkout:
• Postal Code Filtering: Hide "Next Day Delivery" for remote island or military (APO/FPO) postal codes.
• Cart Weight Thresholds: If total cart weight exceeds 30kg, rename "Standard Courier" to "Freight Delivery" and hide express tiers.
• Re-Ordering Methods: Automatically pre-select the merchant’s preferred carbon-neutral shipping method.`,
        callout: {
          type: 'tip',
          text: 'Delivery customization functions replace expensive third-party shipping rate calculator apps with native, sub-5ms Wasm evaluation.',
        },
      },
      {
        heading: 'Cart Validation Functions: Enforcing Order Caps & B2B Rules',
        body: `Validating orders before payment processing begins:
• Maximum Quantity Limits: Prevent resellers from clearing limited-edition sneaker inventory by capping orders at 2 pairs per customer.
• B2B Minimum Spend Requirements: Halt checkout if a wholesale customer attempts to checkout with under $500 in goods.
• Package Weight Restrictions: Restrict hazardous material products from shipping via air parcel tiers.`,
        callout: {
          type: 'warning',
          text: 'Cart Validation Functions run inside checkout. If a validation error is returned, Shopify blocks the customer from completing the order.',
        },
      },
      {
        heading: 'Halting Checkout Progression with Native Localized Error Messages',
        body: `When a validation condition fails, return clear, helpful feedback:
• Error Structure:
\`\`\`json
{
  "errors": [
    {
      "localizedMessage": "Wholesale orders require a minimum order value of $500.00.",
      "target": "cart"
    }
  ]
}
\`\`\`
• Customer Experience: Shopify renders a native, accessible error banner at the top of checkout, clearly communicating the requirement without confusing technical jargon.`,
        callout: {
          type: 'shopify',
          text: 'Cart validation errors appear natively in Shopify’s checkout interface and support multi-language translations.',
        },
      }
    ],
    mistakes: [
      'Hardcoding payment method IDs instead of inspecting method names or types dynamically in the input query.',
      'Blocking checkout with Cart Validation without clear error messaging instructing the customer how to resolve the issue.',
    ],
    checklist: [
      'Created a Payment Customization Function hiding specific gateways.',
      'Created a Delivery Customization Function sorting express rates first.',
      'Tested Cart Validation displaying custom error alerts on checkout.',
    ],
    furtherReading: [
      { title: 'Payment Customization Functions Reference', url: 'https://shopify.dev/docs/api/functions/reference/payment-customization' },
      { title: 'Delivery Customization Functions Reference', url: 'https://shopify.dev/docs/api/functions/reference/delivery-customization' },
    ],
  },

];

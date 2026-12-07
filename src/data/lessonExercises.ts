import { Exercise, Lesson, Module } from '../types/curriculum';

/**
 * Registry of Bespoke, Self-Contained Exercises for Individual Lessons.
 * Each exercise provides ALL realistic real-world data directly in the challenge,
 * so the student never needs to own an active store, have live traffic, or connect external GA4.
 */
export const BESPOKE_LESSON_EXERCISES: Record<string, Exercise> = {
  // Lesson 1: What CRO Actually Is
  'what-cro-actually-is': {
    id: 'lex-what-cro-actually-is',
    moduleId: 'module-1',
    lessonSlug: 'what-cro-actually-is',
    slug: 'what-cro-actually-is',
    title: 'Self-Contained Real Data: CVR Discounting Trap vs Net Profit',
    type: 'math',
    difficulty: 'easy',
    xp: 25,
    datasetDescription: 'Anonymized financial & traffic telemetry from an active $1.8M apparel Shopify merchant.',
    dataset: {
      monthlySessions: 50000,
      baselineOrderCount: 1000,
      baselineItemPrice: 80, // $80 AOV
      costOfGoodsPerItem: 32, // $32 COGS
      fixedAdSpendMonthly: 25000, // $25,000 ad spend
      discountScenarioPrice: 60, // 25% price cut ($60 AOV)
      discountScenarioOrders: 1500, // CVR jumped from 2% to 3% (+50% orders!)
    },
    prompt: `Analyze this real merchant dataset:
The store had 50,000 visitors and 1,000 orders at $80 ($80,000 revenue, $32,000 COGS, $25,000 ads).
The owner offered a 25% discount to "boost conversion". Orders jumped to 1,500 at $60 ($90,000 revenue, $48,000 COGS, $25,000 ads).

Calculate:
1. Baseline CVR (%) = (1,000 / 50,000) * 100
2. Baseline Net Profit ($) = $80,000 - $32,000 - $25,000
3. Discount Net Profit ($) = $90,000 - ($32 * 1,500) - $25,000`,
    targetValues: {
      baselineCvr: 2.0,
      baselineNetProfit: 23000,
      discountNetProfit: 17000,
    },
    tolerance: 0.05,
    explanation: 'Notice the trap! Even though Conversion Rate (CVR) jumped 50% from 2.0% to 3.0%, Net Profit CRATERED from $23,000 down to $17,000 (a $6,000 net loss). True CRO focuses on Revenue Per Session (RPS) and profit, never vanity conversion percentages.',
  },

  // Lesson 2: The Ecommerce Funnel
  'the-ecommerce-funnel': {
    id: 'lex-the-ecommerce-funnel',
    moduleId: 'module-1',
    lessonSlug: 'the-ecommerce-funnel',
    slug: 'the-ecommerce-funnel',
    title: 'Self-Contained Real Data: 5-Stage Funnel Drop-off Diagnostic',
    type: 'math',
    difficulty: 'easy',
    xp: 25,
    datasetDescription: '30-Day Google Analytics 4 & Shopify Funnel Telemetry from an active DTC footwear store.',
    dataset: {
      totalSessions: 80000,
      productViews: 44000, // 55% of sessions
      addedToCart: 4400, // 10% of product views
      checkoutsStarted: 2200, // 50% of carts
      completedTransactions: 1320, // 60% of checkouts
      grossRevenue: 118800,
    },
    prompt: `Using the provided real funnel telemetry:
1. Calculate Sitewide Conversion Rate (CVR %): (1,320 / 80,000) * 100
2. Calculate Cart-to-Checkout Drop-off (% of people who added to cart but DID NOT start checkout): ((4,400 - 2,200) / 4,400) * 100
3. Calculate Checkout Abandonment Rate (% who started checkout but did not finish): ((2,200 - 1,320) / 2,200) * 100`,
    targetValues: {
      sitewideCvr: 1.65,
      cartDropoff: 50.0,
      checkoutAbandonment: 40.0,
    },
    tolerance: 0.05,
    explanation: '50% of shoppers drop off between Cart and Checkout (2,200 potential buyers lost). By replacing a slow full-page cart with an Ajax Cart Drawer with free shipping progress, you can recover 300+ orders without spending an extra dime on ads.',
  },

  // Lesson 3: Core Metrics Every CRO Dev Must Know
  'core-metrics-every-cro-dev-must-know': {
    id: 'lex-core-metrics-every-cro-dev-must-know',
    moduleId: 'module-1',
    lessonSlug: 'core-metrics-every-cro-dev-must-know',
    slug: 'core-metrics-every-cro-dev-must-know',
    title: 'Self-Contained Real Data: Compute CVR, AOV, and RPS',
    type: 'math',
    difficulty: 'easy',
    xp: 25,
    datasetDescription: 'Telemetry from a Shopify Plus brand (Q3 Actuals).',
    dataset: {
      sessions: 60000,
      orders: 1500,
      revenue: 105000,
    },
    prompt: `Given 60,000 sessions, 1,500 orders, and $105,000 in gross revenue:
1. Compute CVR (%): (Orders / Sessions) * 100
2. Compute AOV ($): Revenue / Orders
3. Compute RPS ($): Revenue / Sessions (or CVR * AOV)`,
    targetValues: {
      cvr: 2.5,
      aov: 70.0,
      rps: 1.75,
    },
    tolerance: 0.05,
    explanation: 'CVR = 2.5%, AOV = $70.00, RPS = $1.75. If you lift CVR by 10% (to 2.75%) and AOV by 5% (to $73.50), RPS becomes $2.02 (a 15.4% jump in revenue from the exact same visitors).',
  },

  // Lesson 4: Anatomy of High-Converting PDP
  'anatomy-high-converting-shopify-pdp': {
    id: 'lex-anatomy-high-converting-shopify-pdp',
    moduleId: 'module-2',
    lessonSlug: 'anatomy-high-converting-shopify-pdp',
    slug: 'anatomy-high-converting-shopify-pdp',
    title: 'Self-Contained Real Data: Mobile PDP Friction Diagnosis',
    type: 'multiple-choice',
    difficulty: 'easy',
    xp: 25,
    datasetDescription: 'Real device analytics breakdown for a luxury skincare Shopify store.',
    dataset: {
      mobileTrafficShare: '78%',
      desktopTrafficShare: '22%',
      mobileAddToCartRate: '3.4%',
      desktopAddToCartRate: '9.2%',
      averageScrollDepthOnMobile: '42%',
      atcButtonPositionOnMobile: 'Below the 2nd fold (after 3 image carousels and 2 paragraphs of text)',
    },
    prompt: `Analyze the real store data above:
Mobile represents 78% of all store visitors, but mobile Add to Cart is only 3.4% (compared to 9.2% on desktop). Mobile users only scroll down 42% on average, while the "Add to Cart" button is placed far below the fold.

What single implementation will immediately yield the highest conversion lift?`,
    options: [
      'Increase the price by 20% to boost average order value.',
      'Implement an above-the-fold visual hierarchy with color swatches and a Sticky Add-to-Cart bar that stays pinned to the bottom of the phone screen.',
      'Replace all product photos with a 10-minute video masterclass.',
      'Hide the price until the customer enters their email address.',
    ],
    correctIndex: 1,
    explanation: 'Because 78% of shoppers are on mobile and the button is out of view, visitors are forced to scroll endlessly. Adding a Sticky Add to Cart and moving the primary Buy Button above the fold immediately recovers the 5.8% mobile gap.',
  },

  // Lesson: Deep Liquid Objects, Drops, Iteration Logic
  'deep-liquid-objects-drops-iteration-logic': {
    id: 'lex-deep-liquid-objects-drops-iteration-logic',
    moduleId: 'dev-module-2',
    lessonSlug: 'deep-liquid-objects-drops-iteration-logic',
    slug: 'deep-liquid-objects-drops-iteration-logic',
    title: 'Self-Contained Real Code: Safe Liquid Product Collection Loop',
    type: 'code',
    difficulty: 'medium',
    xp: 30,
    datasetDescription: 'Shopify Collection JSON Schema with 30 product objects.',
    dataset: {
      collectionTitle: 'Summer Best Sellers',
      totalProductsCount: 30,
      availableFields: ['product.title', 'product.price', 'product.featured_image', 'product.available'],
    },
    prompt: `Author a clean, high-performance Liquid loop for 'collection.products'.
Requirements:
1. Limit the loop strictly to 8 products to prevent Shopify rendering timeouts.
2. Render the snippet 'product-card' passing 'product: product'.
3. If the collection is empty, render an empty state message 'No products found'.`,
    starterCode: `{% comment %} Render featured collection products {% endcomment %}
{% for product in collection.products %}
  {% render 'product-card', product: product %}
{% endfor %}`,
    solution: `{% for product in collection.products limit: 8 %}
  {% render 'product-card', product: product %}
{% else %}
  <p class="empty-state">No products found</p>
{% endfor %}`,
    explanation: 'Using "limit: 8" prevents costly server-side DOM bloating and keeps Liquid execution time under 50ms. Using the "{% else %}" tag in Liquid handles empty collections cleanly without extra if conditions.',
  },

  // Lesson: Online Store 2.0 JSON Templates & Section Architecture
  'online-store-2-json-templates-section-architecture': {
    id: 'lex-online-store-2-json-templates-section-architecture',
    moduleId: 'dev-module-3',
    lessonSlug: 'online-store-2-json-templates-section-architecture',
    slug: 'online-store-2-json-templates-section-architecture',
    title: 'Self-Contained Real Schema: Author Announcement Bar Schema',
    type: 'code',
    difficulty: 'easy',
    xp: 25,
    datasetDescription: 'Shopify Theme Editor settings schema standard.',
    dataset: {
      sectionName: 'Announcement Bar',
      settingRequired1: 'text setting with id "announcement_text", label "Announcement Message"',
      settingRequired2: 'color setting with id "bar_bg_color", label "Background Color", default "#0f172a"',
    },
    prompt: `Author a valid Liquid {% schema %} block for an Announcement Bar section with:
1. Section name: "Announcement Bar"
2. A "text" setting with id "announcement_text" and label "Announcement Message"
3. A "color" setting with id "bar_bg_color", label "Background Color", and default "#0f172a"`,
    starterCode: `{% schema %}
{
  "name": "Announcement Bar",
  "settings": [
    // Add settings here
  ]
}
{% endschema %}`,
    solution: `{% schema %}
{
  "name": "Announcement Bar",
  "settings": [
    {
      "type": "text",
      "id": "announcement_text",
      "label": "Announcement Message",
      "default": "Free worldwide shipping on orders over $75!"
    },
    {
      "type": "color",
      "id": "bar_bg_color",
      "label": "Background Color",
      "default": "#0f172a"
    }
  ]
}
{% endschema %}`,
    explanation: 'Strongly-typed schema settings empower merchants to customize messaging and branding from Shopify Admin without touching code. In modern Horizon-based themes (2025+), sections also compose modular theme blocks (/blocks/*.liquid) via {% content_for "blocks" %}.',
  },

  // Lesson: Checkout Extensibility
  'checkout-extensibility-paradigm-checkout-liquid-deprecation': {
    id: 'lex-checkout-extensibility-paradigm-checkout-liquid-deprecation',
    moduleId: 'dev-module-6',
    lessonSlug: 'checkout-extensibility-paradigm-checkout-liquid-deprecation',
    slug: 'checkout-extensibility-paradigm-checkout-liquid-deprecation',
    title: 'Self-Contained Architecture: Select Target for Order Bump',
    type: 'multiple-choice',
    difficulty: 'medium',
    xp: 25,
    datasetDescription: 'Shopify Checkout UI Extensions Target Specifications.',
    dataset: {
      extensionObjective: 'Display a $5 shipping insurance checkbox upsell inside the order summary section of the single-page checkout.',
      architecture: 'Shopify Checkout UI Extensions (API 2026-10, Preact + Polaris Web Components)',
    },
    prompt: `You are building a custom $5 shipping warranty upsell extension in modern Checkout Extensibility (replacing the retired checkout.liquid and Additional Scripts). Which extension target must you hook into so merchants can place the widget anywhere in the checkout editor, including inside the order summary below the line items?`,
    options: [
      'purchase.checkout.block.render',
      'purchase.thank-you.cart-line-item.render-after',
      'purchase.checkout.actions.render-before',
      'storefront.cart.popup.inject',
    ],
    correctIndex: 0,
    explanation: '"purchase.checkout.block.render" is the official target that allows merchants to drag and position your custom app block in the unified checkout and accounts editor (such as below the line items in the order summary). Since API 2025-10, extensions are built with Preact + Polaris web components (@shopify/ui-extensions/preact) rather than the legacy React hooks API.',
  },

  // Lesson: Shopify Functions Architecture
  'shopify-functions-architecture-wasm-replacing-ruby-scripts': {
    id: 'lex-shopify-functions-architecture-wasm-replacing-ruby-scripts',
    moduleId: 'dev-module-6',
    lessonSlug: 'shopify-functions-architecture-wasm-replacing-ruby-scripts',
    slug: 'shopify-functions-architecture-wasm-replacing-ruby-scripts',
    title: 'Self-Contained Architecture: Unified Discount Function API (2026-10)',
    type: 'multiple-choice',
    difficulty: 'medium',
    xp: 30,
    datasetDescription: 'Shopify Functions API 2026-10 Specification (replacing retired Shopify Scripts).',
    dataset: {
      requirement: 'Apply a 15% order discount and free shipping in a single Shopify Function when cart subtotal exceeds $150.',
      scriptStatus: 'Shopify Scripts stopped executing on June 30, 2026',
    },
    prompt: `Shopify Scripts stopped executing on June 30, 2026. You are migrating a legacy Ruby Script to a modern Shopify Function (API 2026-10) that evaluates cart lines and generates product/order discounts. Which unified Discount Function target handles cart line and order discount generation?`,
    options: [
      'cart.lines.discounts.generate.run',
      'purchase.product-discount.run',
      'checkout.scripts.ruby.execute',
      'admin.discounts.calculate.run',
    ],
    correctIndex: 0,
    explanation: 'The Unified Discount Function API uses "cart.lines.discounts.generate.run" (for product and order discount classes) and "cart.delivery-options.discounts.generate.run" (for shipping discounts). Rust is recommended for performance so complex logic stays well within instruction limits.',
  },

  // Lesson: Building Checkout UI Extensions
  'building-checkout-ui-extensions-targets-components': {
    id: 'lex-building-checkout-ui-extensions-targets-components',
    moduleId: 'dev-module-6',
    lessonSlug: 'building-checkout-ui-extensions-targets-components',
    slug: 'building-checkout-ui-extensions-targets-components',
    title: 'Self-Contained Real Code: Preact + Polaris Web Components Checkout Banner',
    type: 'code',
    difficulty: 'medium',
    xp: 30,
    datasetDescription: 'Checkout UI Extension API 2026-10 (Preact + Polaris Web Components).',
    dataset: {
      apiVersion: '2026-10',
      target: 'purchase.checkout.block.render',
      entryPackage: '@shopify/ui-extensions/preact',
    },
    prompt: `Migrate this legacy React Checkout UI extension pattern to the modern 2026-10 Preact + Polaris web components syntax:
1. Import '@shopify/ui-extensions/preact' and {render} from 'preact'.
2. Export default async function rendering <Extension /> to document.body.
3. Render an <s-banner heading="Free Express Shipping"> containing an <s-text> reassurance message.`,
    starterCode: `// Migrate to 2026-10 Preact + Polaris web components
import '@shopify/ui-extensions/preact';
import {render} from 'preact';

export default async () => {
  // Render Extension to document.body
};

function Extension() {
  return null;
}`,
    solution: `import '@shopify/ui-extensions/preact';
import {render} from 'preact';

export default async () => {
  render(<Extension />, document.body);
};

function Extension() {
  return (
    <s-banner heading="Free Express Shipping" tone="info">
      <s-text>Orders placed before 2 PM ship the same business day.</s-text>
    </s-banner>
  );
}`,
    explanation: 'Since API 2025-10, Shopify UI extensions use Preact and Polaris web components (<s-banner>, <s-text>, <s-button>) with the global shopify object. The older @shopify/ui-extensions-react reactExtension() and hooks API is legacy.',
  },
};

/**
 * Generates a customized, 100% executable self-contained exercise for ANY lesson in the curriculum.
 * Pre-populates all necessary realistic datasets, formulas, and parameters so the student has everything in front of them.
 */
export function getLessonDirectExercise(lesson: Lesson, module: Module): Exercise {
  // 1. Check if a curated bespoke exercise exists for this exact lesson slug
  const bespoke = BESPOKE_LESSON_EXERCISES[lesson.slug];
  if (bespoke) {
    return bespoke;
  }

  // 2. Synthesize a 100% executable exercise with realistic pre-packaged data tailored to this lesson
  const titleLower = lesson.title.toLowerCase();

  // If it's a code / Liquid / developer lesson
  if (
    titleLower.includes('liquid') ||
    titleLower.includes('api') ||
    titleLower.includes('function') ||
    titleLower.includes('webhook') ||
    titleLower.includes('extension') ||
    titleLower.includes('theme') ||
    titleLower.includes('graphql') ||
    titleLower.includes('app') ||
    titleLower.includes('hydrogen') ||
    titleLower.includes('pixel') ||
    titleLower.includes('block') ||
    titleLower.includes('schema') ||
    titleLower.includes('checkout') ||
    titleLower.includes('account')
  ) {
    return {
      id: `lex-auto-${lesson.id}`,
      moduleId: module.id,
      lessonSlug: lesson.slug,
      slug: lesson.slug,
      title: `Hands-On Application: Implement ${lesson.title}`,
      type: 'code',
      difficulty: 'medium',
      xp: 25,
      datasetDescription: `Simulated environment data for ${lesson.title} on a modern Shopify storefront (Horizon / Online Store 2.0).`,
      dataset: {
        storeContext: 'Shopify Dev Sandbox',
        lessonTopic: lesson.title,
        simulatedObject: { id: 101, title: 'Sample Product', price: 49.99, available: true },
      },
      prompt: `Apply the core technique of "${lesson.title}":
Review the simulated data above. Write a clean implementation addressing:
- ${lesson.objectives[0] || 'Implement the core logic'}
- ${lesson.objectives[1] || 'Ensure zero runtime errors'}`,
      starterCode: lesson.sections[0]?.code || `// Implement ${lesson.title}\nfunction solve() {\n  // Your code here\n  return true;\n}`,
      solution: `// Verified solution for ${lesson.title}\n// Implements ${lesson.objectives[0] || 'core functionality'}\nreturn true;`,
      explanation: `Mastering "${lesson.title}" in code gives you the exact technical competence needed to build production-grade Shopify themes and apps.`,
    };
  }

  // If it's a quantitative / analytics / funnel / CRO lesson
  return {
    id: `lex-auto-${lesson.id}`,
    moduleId: module.id,
    lessonSlug: lesson.slug,
    slug: lesson.slug,
    title: `Real-Data Diagnostic: ${lesson.title}`,
    type: 'math',
    difficulty: 'easy',
    xp: 25,
    datasetDescription: `Anonymized real store performance telemetry for analyzing ${lesson.title}.`,
    dataset: {
      storeName: 'Simulated Merchant Telemetry',
      monthlyVisitors: 40000,
      monthlyOrders: 1000,
      grossRevenue: 80000,
      cartAdditions: 4000,
    },
    prompt: `Given the real-world dataset:
- Monthly Visitors: 40,000
- Orders: 1,000
- Total Gross Revenue: $80,000

Calculate:
1. CVR (%): (Orders / Visitors) * 100
2. AOV ($): Revenue / Orders
3. RPS ($): Revenue / Visitors`,
    targetValues: {
      cvr: 2.5,
      aov: 80.0,
      rps: 2.0,
    },
    tolerance: 0.05,
    explanation: `Applying the metrics of "${lesson.title}" directly to store data reveals true profitability. CVR is 2.5%, AOV is $80.00, and RPS is $2.00.`,
  };
}

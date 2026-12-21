import { Lesson } from '../../../types/curriculum';

const LESSONS: Lesson[] = [
  // =========================================================================
  // LESSON 1: The Intent Spectrum: Searchers vs Browsers & Revenue Multipliers
  // =========================================================================
  {
    id: 'm22-l1',
    moduleId: 'module-22',
    slug: 'intent-spectrum-searchers-vs-browsers-multipliers',
    title: 'The Intent Spectrum: Searchers vs Browsers & Revenue Multipliers',
    estimatedMinutes: 25,
    objectives: [
      'Explain why on-site searchers convert at a much higher rate than passive browsers and how to calculate their revenue share.',
      'Design a high-visibility search bar for desktop and mobile using ergonomic touch targets and helpful placeholder copy.',
      'Configure Google Analytics 4 (GA4) to track both standard URL-based searches and AJAX search drawers.',
      'Spot and fix common search-bar friction traps before launching a storefront redesign.',
    ],
    videoSource: {
      title: 'Double Your Conversion Rate In 5 Minutes? (Shopify CRO)',
      embedUrl: 'https://www.youtube-nocookie.com/embed/UWUboZmRMaQ',
      channel: 'Spencer Pawliw',
      duration: '5:22',
      description: 'Curated technical CRO masterclass from Spencer Pawliw covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['Double Your Conversion Rate In 5 Minutes? (Shopify CRO)'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Think of a physical hardware store. Most people walking through the front door are just browsing the aisles to get ideas. A smaller group walks straight up to the help desk and asks, *"Where are your 10mm waterproof wall anchors?"* Who is more likely to leave with a paid receipt in the next five minutes?

On an ecommerce website, the **on-site search bar** is that help desk. **Purchase intent** means how ready a visitor is to buy right now. Visitors sit on an **intent spectrum**:
- **Passive browsers** land from social ads or blogs. They are still exploring and comparing options.
- **Active searchers** already know the problem they want to solve or the exact item they want to buy.

Across most ecommerce stores with mid-to-large catalogs, only a minority of visitors use the search bar, yet those searchers often convert **2x to 4x higher** than non-searchers and generate a surprisingly large share of total store revenue. Your job as a **CRO (Conversion Rate Optimization — improving a site so more visitors buy)** practitioner is to make that help desk impossible to miss and effortless to use.`,
        callout: {
          type: 'tip',
          text: 'Before redesigning your search bar, check your own store analytics first. Segment sessions into "Used Site Search" vs. "Did Not Use Site Search" to see your exact conversion multiplier.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why do visitors who use the on-site search bar typically convert at a much higher rate than passive browsers?',
          options: [
            'Search users are automatically shown lower prices than regular visitors.',
            'Using search signals higher purchase intent—the shopper already knows what product or problem they want to solve.',
            'Search results pages always load faster than homepage banners.',
            'Shopify prioritizes search traffic in checkout queues.',
          ],
          correctIndex: 1,
          explanation: 'Typing a query takes effort. Shoppers who type into search have moved past casual browsing and are actively trying to find and buy a specific item.',
          hint: 'Think about the hardware store analogy: who walks straight to the help desk?',
        },
      },
      {
        heading: 'The revenue multiplier math (why small search lifts pay big)',
        body: `Because searchers buy at a much higher rate, even a modest lift in search usage or search conversion rate can move overall store revenue noticeably.

**Worked Example — Illustrative Revenue Impact:**
Suppose an online outdoor gear store gets **50,000 monthly sessions** with an Average Order Value (**AOV** — the average dollar amount spent per order) of **$100**.
- **Browsers (85% of traffic = 42,500 sessions):** convert at **1.8%** → 765 orders → **$76,500**
- **Searchers (15% of traffic = 7,500 sessions):** convert at **5.4%** (3x browsers) → 405 orders → **$40,500**
- **Total Baseline:** 1,170 orders → **$117,000/month**. Notice that just 15% of visitors drove **34.6% of total revenue**!

Now suppose the team replaces a hidden magnifying-glass icon with a prominent search bar and improves search relevance. Two things happen (illustrative scenario):
1. Search adoption rises from 15% to **20%** (10,000 searchers; 40,000 browsers).
2. Searcher conversion rate climbs from 5.4% to **6.0%**.

Let’s recalculate:
- Browsers: 40,000 × 1.8% = 720 orders ($72,000)
- Searchers: 10,000 × 6.0% = 600 orders ($60,000)
- **New Total:** 1,320 orders → **$132,000/month** (+**$15,000/month** without spending a single extra dollar on ads).`,
        callout: {
          type: 'note',
          text: 'The numbers above are an illustrative example to show the math. Always pull your real session split, conversion rate, and AOV from GA4 before forecasting a lift for a client.',
        },
        practice: {
          type: 'calculation',
          question: 'A store has 20,000 monthly sessions and a $50 AOV. 10% of visitors (2,000) use search and convert at 6%. The other 90% (18,000) convert at 2%. What percentage of total orders come from searchers?',
          options: [
            '10%',
            '20%',
            '25%',
            '33%',
          ],
          correctIndex: 2,
          explanation: 'Searchers generate 2,000 × 6% = 120 orders. Browsers generate 18,000 × 2% = 360 orders. Total orders = 480. Searchers account for 120 / 480 = 25% of all orders despite being only 10% of traffic.',
          hint: 'Calculate orders for searchers, orders for browsers, add them together, then divide searcher orders by total orders.',
        },
      },
      {
        heading: 'Designing a visible, friction-free search bar',
        body: `Many minimalist themes hide the search bar behind a tiny 16px magnifying-glass icon tucked in the far corner of the header. On desktop, that forces a high-intent buyer to hunt for the icon, click once to open an overlay, and only then start typing.

Here is how to architect a high-converting search bar across devices:
1. **Desktop & Tablet:** Display an **open, rectangular input field** directly in the primary header (not hidden behind an icon) if your catalog has more than ~20 products. Give it clear border contrast so the eye spots it in under a second.
2. **Mobile:** Screen space is tight, so either place a slim full-width search bar directly below the top logo/cart row, or make the header search button at least **44 × 44px** (Apple HIG / WCAG 2.2 AAA enhanced target size) or **48 × 48px** (Android Material Design). Set the input's CSS \`font-size\` to **16px** so iOS Safari does not auto-zoom the page when tapped.
3. **Actionable placeholder copy:** Replace lazy \`"Search..."\` text with a prompt that teaches shoppers what they can search for (products, ingredients, SKUs, or problems).

**Worked Example — Before vs. After Search Input Markup:**`,
        code: `<!-- BEFORE: Hidden icon + vague placeholder + tiny mobile font -->
<button class="icon-btn" style="width:20px;height:20px;">🔍</button>
<input type="text" placeholder="Search..." style="font-size:13px;" />

<!-- AFTER: Accessible, mobile-safe, intent-guiding search form -->
<form action="/search" method="get" role="search" class="header-search">
  <label for="SiteSearch" class="visually-hidden">Search products</label>
  <input
    id="SiteSearch"
    type="search"
    name="q"
    placeholder="Search formulas, ingredients, or skin concerns..."
    autocomplete="off"
    style="min-height: 48px; font-size: 16px;"
  />
  <button type="submit" aria-label="Submit search" style="min-width: 48px; min-height: 48px;">
    Search
  </button>
</form>`,
        language: 'html',
        callout: {
          type: 'warning',
          text: 'Always use type="search" and name="q" on Shopify stores. Using type="search" gives mobile keyboards a helpful "Search" key, and name="q" matches both Shopify search URLs and GA4 Enhanced Measurement.',
        },
        practice: {
          type: 'scenario',
          question: 'A luxury skincare store with 350 SKUs hides its search bar inside the mobile hamburger menu (requiring two taps to reach). Desktop uses a 16px icon. What should you recommend first?',
          options: [
            'Keep it hidden inside the hamburger menu so the header stays minimalist.',
            'Expose an open search input on desktop and put an always-visible search bar (or 48px tap target) in the mobile header with helpful placeholder copy.',
            'Remove the search bar completely so shoppers are forced to browse collections.',
            'Move the search bar to the page footer so it does not distract from the hero banner.',
          ],
          correctIndex: 1,
          explanation: 'With 350 SKUs, high-intent shoppers rely heavily on search. Making the search bar immediately visible on desktop and one tap (or already open) on mobile removes major friction.',
          hint: 'High-intent shoppers should never have to hunt through menus just to type a product name.',
        },
      },
      {
        heading: 'Tracking site search accurately in GA4',
        body: `You cannot optimize what you cannot measure. In **Google Analytics 4 (GA4)**, a built-in feature called **Enhanced Measurement** can automatically track site searches with the \`view_search_results\` event—no custom code required—**as long as the search updates the page URL** with a standard query parameter.

By default, GA4 watches URLs for five query parameters: \`q\`, \`s\`, \`search\`, \`query\`, and \`keyword\`. Shopify uses \`/search?q=serum\`, so GA4 automatically logs:
- **Event name:** \`view_search_results\`
- **Parameter \`search_term\`:** the exact text the shopper typed (e.g., \`"vitamin c serum"\`)
- **Parameter \`unique_search_term\`:** \`1\` if that term is new in the current session.

**The big catch:** Modern Shopify themes often use **AJAX (asynchronous JavaScript)** predictive search drawers where shoppers type, click a product right from the dropdown, and *never load* \`/search?q=...\`. Because the URL never changed, GA4 Enhanced Measurement misses those searches completely!

**Worked Example — Tracking AJAX Predictive Search Clicks in GA4:**`,
        code: `// Fire GA4's recommended 'search' event when a shopper clicks a predictive result
function trackPredictiveSearchClick(query, clickedProductTitle) {
  if (typeof window.gtag !== 'function') return;

  window.gtag('event', 'search', {
    search_term: query.trim().toLowerCase(),
    search_type: 'predictive_dropdown',
    selected_item: clickedProductTitle,
  });
}

// Verify in GA4 Admin > DebugView before publishing to live traffic`,
        language: 'javascript',
        callout: {
          type: 'shopify',
          text: 'In GA4, go to Admin > Data streams > your Web stream > Enhanced measurement (gear icon) > Site search to verify that "q" is listed. Then test both full search submits and predictive dropdown clicks in GA4 DebugView.',
        },
        practice: {
          type: 'code',
          question: 'Your Shopify store uses an AJAX predictive search drawer. Shoppers type "boots" and click a product directly inside the dropdown without pressing Enter. Why is GA4 Enhanced Measurement not recording a view_search_results event?',
          options: [
            'GA4 Enhanced Measurement does not support the letter "q" as a query parameter.',
            'Enhanced Measurement only fires automatically when a page loads with a search query parameter in the URL; AJAX drawers that do not change the URL require manual event tracking.',
            'GA4 blocks all search tracking on Shopify stores for privacy reasons.',
            'The event only fires when a shopper searches at least three times in one session.',
          ],
          correctIndex: 1,
          explanation: 'GA4 Enhanced Measurement watches the URL string for parameters like ?q=... If an AJAX drawer lets users jump straight to a product page without navigating to /search?q=..., you must fire a manual GA4 event via gtag or GTM.',
          hint: 'Ask yourself: did the browser URL ever contain /search?q=boots?',
        },
      },
      {
        heading: 'Common traps (and how the pros avoid them)',
        body: `Even experienced teams fall into subtle traps when optimizing site search:

1. **Trap 1: Designing for tiny catalogs vs. large catalogs the same way.**
   If a brand sells only 3 hero products, a giant search bar in the header wastes space and looks awkward. Pros match search prominence to catalog size: minimalist or omitted under ~10 SKUs; prominent and open once you cross ~25–30+ SKUs.
2. **Trap 2: Treating placeholder text as a label.**
   Placeholder text disappears as soon as a shopper starts typing and fails screen-reader accessibility. Always include a real \`<label>\` (visually hidden with CSS if needed) and clear \`aria-label\` attributes.
3. **Trap 3: Ignoring mobile keyboard ergonomics.**
   Using \`type="text"\` instead of \`type="search"\` or forgetting \`font-size: 16px\` causes awkward iOS zooming and hides the native "Search" submit key on mobile keyboards.
4. **Trap 4: Looking only at total search volume, not search conversion rate.**
   Pros build a simple two-row scorecard in GA4: *Searchers vs. Non-Searchers* (sessions, conversion rate, revenue per session, and AOV). If searchers convert *lower* than browsers, your search engine is broken—fixing it becomes your #1 CRO priority.`,
        callout: {
          type: 'warning',
          text: 'If your analytics show that site searchers convert LOWER than browsers, stop running homepage A/B tests and audit your search relevance and zero-results rate immediately.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'You review a store’s GA4 scorecard and see that non-searchers convert at 2.4%, while site searchers convert at 1.1%. What does this most strongly indicate?',
          options: [
            'Site search is working normally because browsers always convert higher.',
            'Your search experience is likely broken (poor relevance, high zero-results rate, or slow UX) and should be audited immediately.',
            'You should delete the search bar to raise your overall conversion rate.',
            'Your Average Order Value is too low for GA4 to measure accurately.',
          ],
          correctIndex: 1,
          explanation: 'Searchers have high purchase intent and should convert noticeably higher than browsers. When they convert lower, it is a red flag that search is failing to return relevant products.',
          hint: 'Compare what SHOULD happen with high-intent searchers against what IS happening here.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `**Key Recap:**
- **Search equals intent:** Shoppers who type into search are actively looking to buy and often convert 2x–4x higher than passive browsers.
- **Visibility drives adoption:** For stores with 25–30+ products, show an open search bar on desktop and an easy-to-tap (44–48px) search bar or trigger on mobile with \`font-size: 16px\`.
- **Guide the shopper:** Use specific placeholder copy that hints at product types, concerns, or SKUs instead of generic \`"Search..."\`.
- **Measure both paths:** Verify GA4 Enhanced Measurement (\`view_search_results\` on \`?q=\`) AND manually track AJAX predictive-search clicks so you never fly blind.

**Try It Yourself (10-Minute Audit):**
1. Open your favorite online store (or your own Shopify dev store) on a real smartphone.
2. Count how many taps it takes from the homepage to start typing a search query.
3. Check the placeholder text: does it tell you *what* you can search for?
4. Open Chrome DevTools on desktop, inspect the search \`<input>\`, and check whether \`type="search"\`, \`name="q"\`, and \`font-size >= 16px\` are set. Write down two concrete fixes you would test first.`,
        practice: {
          type: 'scenario',
          question: 'During a 10-minute mobile audit, you tap the search input on an iPhone and the entire page zooms in awkwardly, cutting off the right half of the header. What is the fastest CSS fix?',
          options: [
            'Disable pinch-to-zoom for the entire website using user-scalable=no.',
            'Set the search input font-size to at least 16px.',
            'Change the input type from search to email.',
            'Hide the header whenever the keyboard opens.',
          ],
          correctIndex: 1,
          explanation: 'iOS Safari automatically zooms in on form inputs with a computed font-size smaller than 16px. Setting font-size: 16px stops the unwanted zoom while preserving accessibility.',
          hint: 'Recall the iOS Safari minimum font size rule for form inputs.',
        },
      },
    ],
    visualExample: {
      id: 'm22-l1-search-bar',
      badge: 'Header Discovery CRO',
      title: 'Hidden Magnifying Glass vs. Prominent Intent-Guiding Search Bar',
      brandScenario: 'A 400-SKU skincare brand saw only 7% of visitors using search because the search input was hidden behind a 16px icon in the top-right corner.',
      hypothesis: 'Replacing the hidden search icon with a visible, high-contrast search bar and helpful placeholder prompts will increase search adoption and lift revenue per session.',
      visualType: 'search',
      metrics: [
        { label: 'Search Adoption Rate', before: '7.2%', after: '16.8%', lift: '+133%', isPositive: true },
        { label: 'Searcher Conversion Rate', before: '4.1%', after: '5.3%', lift: '+29%', isPositive: true },
        { label: 'Overall Store Revenue / Session', before: '$2.15', after: '$2.48', lift: '+15.3%', isPositive: true },
      ],
      baseline: {
        title: 'Minimalist Hidden Search Icon',
        tag: 'Control',
        description: 'Search is collapsed into a tiny 16px icon next to the cart, requiring extra clicks and offering no guidance.',
        elements: [
          { label: 'Header Nav', subtext: 'Shop | About | Blog | 🔍 (16px) | 🛒', type: 'text', variant: 'neutral' },
          { label: 'Click-to-Open Overlay', subtext: 'Placeholder: "Search..." (13px font)', type: 'alert', variant: 'warning' },
          { label: 'Mobile Access', subtext: 'Buried inside hamburger menu (2 taps)', type: 'pill', variant: 'danger' },
        ],
        critiqueOrBenefits: [
          'High-intent shoppers overlook the tiny 16px icon.',
          'Generic "Search..." placeholder gives no hint about ingredients or concerns.',
          '13px font triggers jarring auto-zoom on iOS Safari.',
        ],
      },
      optimized: {
        title: 'Open High-Contrast Search Bar',
        tag: 'Variant',
        description: 'Immediately visible input field with 48px touch height, 16px font, and specific placeholder prompt.',
        elements: [
          { label: 'Search Bar (Always Visible)', subtext: '"Search serums, ingredients, or skin concerns..."', type: 'button', variant: 'primary', highlight: true },
          { label: 'Touch & Font Ergonomics', subtext: '48px height • 16px font • type="search"', type: 'badge', variant: 'success' },
          { label: 'GA4 Tracking Active', subtext: 'Logs ?q= and predictive dropdown clicks', type: 'stat_card', variant: 'info' },
        ],
        critiqueOrBenefits: [
          'Instant visual affordance cuts time-to-search in half.',
          'Placeholder educates shoppers that they can search by concern (e.g., "redness").',
          'Full GA4 visibility captures both Enter submits and dropdown clicks.',
        ],
      },
      keyTakeaways: [
        'For catalogs with 25–30+ products, treat the search bar as a primary revenue tool, not visual clutter.',
        'Always pair 48px tap targets with 16px font size on mobile search inputs.',
        'Illustrative metrics above show how lifting search adoption compounds with higher searcher conversion rates.',
      ],
      developerNotes: 'Use semantic <form role="search" action="{{ routes.search_url }}"> in Shopify Liquid so the form automatically respects multi-language storefront locales.',
    },
    deepDive: {
      title: 'Building a Search Intent Scorecard & Business Case',
      overview: 'Before requesting engineering hours to overhaul site search, senior CRO practitioners quantify the exact revenue gap between searchers and browsers in GA4. This turns a "design opinion" into a clear financial priority.',
      realWorldScenario: 'A DTC supplements brand with 180 SKUs was spending $15,000/month redesigning homepage hero banners with flat results. A 20-minute GA4 segment check revealed that only 8% of mobile visitors used search (it was hidden inside the menu), yet those searchers converted at 3.8x the site average. Moving the search bar directly under the mobile header became their highest-ROI sprint of the quarter.',
      technicalPlaybook: [
        'Create two GA4 Exploration segments: "Sessions with Site Search" (view_search_results OR custom predictive search event) and "Sessions without Site Search".',
        'Compare Sessions, Ecommerce Conversion Rate, Average Order Value (AOV), and Revenue per Session side by side, split by Mobile vs. Desktop.',
        'Inspect the header DOM on both desktop and a physical smartphone: measure touch-target height (>= 44–48px), input font-size (>= 16px), and tap count to start typing.',
        'Replace collapsed icons with an open input on desktop and an exposed slim bar (or prominent 48px button) on mobile, using intent-guiding placeholder text.',
        'Verify both URL-based searches (?q=) and AJAX predictive clicks in GA4 DebugView before launching an A/B test.',
      ],
      clientPitchTip: 'Show the client one table with two rows: Searchers vs. Browsers. When a founder sees that 12% of their traffic already drives 35% of their revenue, approving a search UX sprint takes five minutes.',
    },
    mistakes: [
      'Hiding the search input behind two separate taps inside the mobile hamburger menu.',
      'Relying only on GA4 Enhanced Measurement when an AJAX search drawer lets shoppers click products without changing the URL.',
      'Using a generic "Search..." placeholder and sub-16px font size that triggers iOS Safari auto-zoom.',
    ],
    checklist: [
      'Make the search bar permanently visible on desktop for catalogs with 25–30+ SKUs.',
      'Ensure mobile search touch targets are at least 44–48px tall with a 16px input font size.',
      'Use specific placeholder text that prompts product categories, ingredients, or problems.',
      'Verify GA4 view_search_results (?q=) and manual AJAX predictive search events in DebugView.',
    ],
    furtherReading: [
      { title: 'Google Analytics Help: Enhanced Measurement Events (Site Search)', url: 'https://support.google.com/analytics/answer/9216061' },
      { title: 'Google Developers: GA4 Recommended Events Reference', url: 'https://developers.google.com/analytics/devguides/collection/ga4/reference/events' },
      { title: 'Baymard Institute: Ecommerce Search UX Research', url: 'https://baymard.com/blog' },
    ],
    simpleEnglish: {
      coreIdea: 'People who use your search bar already know what they want, so they buy much more often than casual browsers. Making the search bar easy to see, easy to tap, and properly tracked in GA4 is one of the fastest ways to grow store revenue.',
      simplifiedTerms: [
        {
          term: 'Purchase Intent',
          simpleMeaning: 'How close a visitor is to actually buying something right now.',
          analogy: 'Like the difference between window-shopping at a mall versus walking in with a shopping list in your hand.',
        },
        {
          term: 'Enhanced Measurement (GA4)',
          simpleMeaning: 'A built-in Google Analytics 4 switch that automatically tracks common actions like page scrolls and URL-based site searches.',
          analogy: 'Like an automatic motion sensor light—it works on its own, unless someone enters through a side door (AJAX) where there is no sensor.',
        },
        {
          term: 'Touch Target',
          simpleMeaning: 'The invisible tappable box around a button or icon on a touchscreen.',
          analogy: 'Like the size of a doorbell button—too tiny and you keep missing it with your thumb.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'On-site searchers are high-intent buyers who act like shoppers walking straight to a store help desk.' },
        { heading: 'The revenue multiplier math (why small search lifts pay big)', simpleSummary: 'Even a small boost in search usage and search conversion rate can add major revenue without extra ad spend.' },
        { heading: 'Designing a visible, friction-free search bar', simpleSummary: 'Keep desktop search open, use 44–48px mobile tap targets and 16px fonts, and write helpful placeholder prompts.' },
        { heading: 'Tracking site search accurately in GA4', simpleSummary: 'GA4 tracks ?q= searches automatically, but AJAX search drawers need a small manual gtag event.' },
        { heading: 'Common traps (and how the pros avoid them)', simpleSummary: 'Match search size to catalog size, include real labels, and watch for broken search when searchers convert lower than browsers.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Audit a live store on your phone in 10 minutes to check tap count, placeholder copy, and font size.' },
      ],
      keyTakeaway: 'Never hide your store’s highest-converting tool behind a tiny icon—make search obvious, mobile-friendly, and tracked end-to-end.',
    },
  },

  // =========================================================================
  // LESSON 2: Predictive Autocomplete & Algorithmic Search UX in Liquid & JS
  // =========================================================================
  {
    id: 'm22-l2',
    moduleId: 'module-22',
    slug: 'predictive-autocomplete-algorithmic-search-liquid',
    title: 'Predictive Autocomplete & Algorithmic Search UX in Liquid & JS',
    estimatedMinutes: 30,
    objectives: [
      'Compare Shopify’s Predictive Search JSON endpoint and Section Rendering HTML endpoint to pick the right architecture.',
      'Prevent race conditions and wasted network calls using debouncing and AbortController in JavaScript.',
      'Design rich autocomplete dropdowns with thumbnails, prices, query suggestions, and collection matches.',
      'Prepare a Shopify catalog for AI-powered semantic search, Generative Engine Optimization (GEO), and Agentic Commerce (UCP / Shop MCP).',
    ],
    videoSource: {
      title: 'Creatine UX Audit | CRO Strategies | Shopify Converstion Plan 2026',
      embedUrl: 'https://www.youtube-nocookie.com/embed/Ut2k83JHn6k',
      channel: 'dev9363',
      duration: '14:50',
      description: 'Curated technical CRO masterclass from dev9363 covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['Creatine UX Audit', 'CRO Strategies', 'Shopify Converstion Plan 2026'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine asking a friendly bookstore clerk, *"Do you have that book about atomic—"* and before you even finish the sentence, they point to *Atomic Habits*, show you the price, and mention the self-improvement shelf right next to it.

That is **predictive search** (also called **type-ahead autocomplete**). As a shopper types into the search bar, a dropdown immediately suggests matching products, collections, and query completions—with photos and prices—before the user even hits Enter.

Good predictive search does three things at once:
1. **Cuts typing effort on mobile** (where typos happen constantly).
2. **Proves you carry what they want** in under a second.
3. **Shortcuts the funnel** by sending high-intent shoppers straight from keystroke to the Product Detail Page (PDP), skipping the search results page entirely.`,
        callout: {
          type: 'tip',
          text: 'Always show product thumbnails and prices inside the predictive dropdown. Plain text links force shoppers to guess whether an item fits their style or budget.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'What is the main conversion advantage of rich predictive autocomplete compared to a basic search box that only works after pressing Enter?',
          options: [
            'It prevents shoppers from ever visiting collection pages.',
            'It reduces mobile typing errors and lets shoppers jump directly to a matching product page with visual and price confirmation.',
            'It forces every visitor to create an account before viewing prices.',
            'It replaces the need for product descriptions on the PDP.',
          ],
          correctIndex: 1,
          explanation: 'Predictive search reduces typing friction, catches typos early, and provides instant visual + price confirmation so shoppers can click straight to the product.',
          hint: 'Think about the bookstore clerk analogy: how does instant feedback help a shopper?',
        },
      },
      {
        heading: 'Shopify’s native Predictive Search API (JSON vs. Section HTML)',
        body: `Many stores still pay hundreds of dollars a month for heavy third-party search apps when **Shopify’s native Predictive Search API** already covers most small-to-midsize catalogs for free.

Shopify gives you two ways to call the same fast, locale-aware endpoint:
1. **Raw JSON (\`/{locale}/search/suggest.json\`):** Best for headless storefronts (like Hydrogen/React) or custom JS rendering. You request \`resources[type]=product,collection,page,article,query\` and build the HTML in JavaScript.
2. **Server-rendered HTML (\`/{locale}/search/suggest?q=...&section_id=predictive-search\`):** Best for standard Liquid themes (like Dawn). Shopify renders your \`sections/predictive-search.liquid\` template on the server using the \`predictive_search\` Liquid object and sends back ready-to-inject HTML!

**Important platform details:**
- By default, Shopify caps predictive search at **10 total results** across requested types to keep responses fast.
- Always build URLs using \`window.Shopify?.routes?.root || '/'\` instead of hardcoding \`/search/suggest\`, so multi-language Shopify Markets (like \`/fr/search/suggest\`) return translated products.

**Worked Example — Comparing the two requests:**
- *JSON approach:* \`GET /search/suggest.json?q=hoodie&resources[type]=product,collection,query&resources[limit]=4\`
- *Section Rendering approach:* \`GET /search/suggest?q=hoodie&section_id=predictive-search\` (then call \`response.text()\` and inject into the drawer).`,
        callout: {
          type: 'shopify',
          text: 'If you are editing a standard Liquid theme, prefer the section_id approach! It keeps currency formatting, sale badges, and translated labels in one Liquid template instead of duplicating formatting logic in JavaScript.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why should you prefix predictive search fetch URLs with window.Shopify?.routes?.root instead of hardcoding "/search/suggest.json"?',
          options: [
            'Hardcoded URLs are blocked by Chrome CORS policies.',
            'Using routes.root preserves the active storefront locale (like /de/ or /fr/) so international shoppers get translated results.',
            'It doubles the default 10-item result cap to 20 items.',
            'It automatically enables Google Analytics tracking.',
          ],
          correctIndex: 1,
          explanation: 'Stores using Shopify Markets serve localized storefronts under path prefixes such as /fr/ or /es/. Using Shopify.routes.root ensures predictive search queries the right language.',
          hint: 'Think about what happens when a French shopper visits /fr/ on a multi-market store.',
        },
      },
      {
        heading: 'Debouncing and AbortController: stopping race conditions',
        body: `If you fire a \`fetch()\` request on every single keypress, typing \`"boots"\` fires **5 separate requests**: \`"b"\`, \`"bo"\`, \`"boo"\`, \`"boot"\`, and \`"boots"\`.

That creates a classic bug called a **race condition** (when two asynchronous tasks finish in the wrong order). If the slow response for \`"boo"\` arrives *after* the fast response for \`"boots"\`, your UI overwrites the boots results with "books" or "boilers"!

Pros solve this with two lightweight JavaScript tools:
1. **Debouncing:** Wait until the user pauses typing for **200–300ms** before firing a request.
2. **\`AbortController\`:** A built-in browser API that cancels any previous in-flight \`fetch()\` request as soon as a newer query starts.

**Worked Example — Clean, Race-Condition-Free Predictive Search Class:**`,
        code: `// High-Performance Shopify Predictive Search Client
class PredictiveSearch {
  constructor(inputSelector, resultsSelector) {
    this.input = document.querySelector(inputSelector);
    this.resultsContainer = document.querySelector(resultsSelector);
    this.abortController = null;
    this.debounceTimer = null;

    if (this.input && this.resultsContainer) {
      this.input.addEventListener('input', () => this.onInput());
    }
  }

  onInput() {
    // 1. Debounce: wait 250ms after the shopper stops typing
    clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => this.fetchResults(), 250);
  }

  async fetchResults() {
    const query = this.input.value.trim();
    if (query.length < 2) {
      this.resultsContainer.innerHTML = '';
      return;
    }

    // 2. Abort any earlier request still in flight
    if (this.abortController) this.abortController.abort();
    this.abortController = new AbortController();

    try {
      const root = window.Shopify?.routes?.root || '/';
      const url = \`\${root}search/suggest.json?q=\${encodeURIComponent(query)}&resources[type]=product,query&resources[limit]=4\`;
      const res = await fetch(url, { signal: this.abortController.signal });
      if (!res.ok) throw new Error(\`HTTP \${res.status}\`);

      const data = await res.json();
      this.render(data.resources.results);
    } catch (err) {
      // Ignore intentional aborts; log real network errors
      if (err.name !== 'AbortError') console.error('Predictive search failed:', err);
    }
  }

  render({ products = [], queries = [] }) {
    if (!products.length && !queries.length) {
      this.resultsContainer.innerHTML = '<p class="ps-empty">No quick matches. Press Enter to see all results.</p>';
      return;
    }
    this.resultsContainer.innerHTML = products.map((p) => \`
      <a href="\${p.url}" class="ps-item">
        <img src="\${p.image || ''}" alt="\${p.title}" width="52" height="52" loading="lazy" />
        <div>
          <strong>\${p.title}</strong>
          <span>\${p.price}</span>
        </div>
      </a>
    \`).join('');
  }
}`,
        language: 'javascript',
        callout: {
          type: 'warning',
          text: 'Always check if (err.name !== "AbortError") inside your catch block. Aborting a stale fetch intentionally throws an AbortError—that is expected behavior, not a crash!',
        },
        practice: {
          type: 'code',
          question: 'A shopper types "jacket" quickly. Without AbortController, the server response for "jac" arrives 120ms after the response for "jacket" and replaces the dropdown with the wrong items. What is this bug called and how do you fix it?',
          options: [
            'Memory leak — fix by calling window.location.reload() after each search.',
            'Race condition — fix by combining a 200–300ms debounce with AbortController.abort() on superseded requests.',
            'CORS error — fix by switching from GET to POST.',
            'Syntax error — fix by wrapping JSON.parse() in a setTimeout.',
          ],
          correctIndex: 1,
          explanation: 'A race condition occurs when an older network request resolves after a newer one. Debouncing reduces total requests, and AbortController cancels stale in-flight fetches.',
          hint: 'Two network responses are "racing" to paint the screen, and the slower, older one wins.',
        },
      },
      {
        heading: 'AI Semantic Search, GEO, and Agentic Commerce (2026)',
        body: `Traditional keyword search only matches exact words. If a shopper types *"waterproof coat for rainy commute"* and your product title says *"All-Weather Shell Parka"*, old keyword matching fails.

By 2026, discovery happens across **three layers**—not just your search box:
1. **Native Semantic Search (Inside Shopify):** Shopify’s search engine uses **semantic matching** (understanding meaning and intent, not just exact letters). Because Shopify’s language models now handle common synonyms automatically, Shopify even retired legacy manual synonym groups in the Search & Discovery app. Natural, descriptive product titles and descriptions matter more than ever.
2. **Generative Engine Optimization (GEO):** **GEO** means structuring your store so AI assistants (like Gemini, ChatGPT, and Perplexity) can accurately recommend your products. Clean **JSON-LD structured data** (\`Product\`, \`Offer\`, \`AggregateRating\`, \`MerchantReturnPolicy\`) and clear HTML headings let AI crawlers read your price, stock, and return policy without guessing.
3. **Agentic Commerce (UCP & Shop MCP):** AI shopping agents can now search catalogs, build carts, and start checkout directly using the open **Universal Commerce Protocol (UCP)** (co-developed by Shopify and Google) and Shopify’s **Shop MCP / UCP MCP** endpoints (\`https://{shop}/api/ucp/mcp\`).

**Worked Example — Making a Product "Agent-Ready":**
- *Before:* Title: \`"The Nomad V2"\`. Description: \`"Built for adventure."\`. Missing return policy schema and empty metafields.
- *After:* Title: \`"Nomad V2 Waterproof Commuter Backpack (28L, 16-inch Laptop)"\`. Metafields populated for material, capacity, and waterproof rating, plus complete JSON-LD \`Product\` + \`MerchantReturnPolicy\` markup. Both on-site semantic search and external AI agents can now match it to *"28L waterproof laptop bag"*.`,
        callout: {
          type: 'note',
          text: 'For ultra-complex multi-attribute natural language queries (e.g., "stainless steel lunchbox with 3 compartments under $25") on massive catalogs, teams may still layer dedicated AI search engines on top of Shopify.',
        },
        practice: {
          type: 'scenario',
          question: 'A merchant asks why their product named "Cloud Nine" never shows up when shoppers or AI assistants search for "lightweight breathable running shoes." What is the best fix?',
          options: [
            'Stuff 50 hidden white-text keywords at the bottom of the footer.',
            'Enrich the product title, description, structured metafields, and JSON-LD Product schema with clear descriptive attributes like "lightweight breathable running shoes."',
            'Disable predictive search so shoppers must use the main menu.',
            'Create 100 duplicate product pages with different titles.',
          ],
          correctIndex: 1,
          explanation: 'Both Shopify’s semantic search and external AI shopping agents (GEO / UCP) rely on clear, structured product titles, descriptions, metafields, and JSON-LD data to understand what an item actually is.',
          hint: 'How do semantic search engines and AI agents know what "Cloud Nine" actually is?',
        },
      },
      {
        heading: 'How the pros polish autocomplete UX',
        body: `Fast code is only half the battle. Here are four UX details senior CRO engineers always include in a predictive search drawer:

1. **Multi-resource layout:** Show **Query Suggestions** (2–4 auto-completed phrases) and **Collections** in a slim left column, and **Product Cards** (thumbnail, title, price, and compare-at sale price) in the main area.
2. **Keyboard navigation & accessibility:** Shoppers on desktop use \`ArrowDown\`, \`ArrowUp\`, \`Enter\`, and \`Escape\` to pick suggestions. Mark the container with \`role="listbox"\` and \`aria-live="polite"\` so screen readers announce updated counts.
3. **Always include a "View all results for '...'" footer button:** Because predictive search caps results (default 10), shoppers must have an obvious way to view the full filterable search results page.
4. **Prevent layout shift & broken images:** Always set explicit \`width\` and \`height\` on thumbnails and fall back gracefully if a product has no featured image.`,
        callout: {
          type: 'tip',
          text: 'In your predictive dropdown, hide out-of-stock products or push them to the bottom using resources[options][unavailable_products]=last (or hide) so high-intent shoppers do not click dead ends.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why should every predictive search dropdown include a prominent "View all results for [query]" button at the bottom?',
          options: [
            'Because Shopify requires it by law on all themes.',
            'Because predictive search only shows a capped preview (default up to 10 items), so shoppers need a clear path to see and filter the full set of matches.',
            'Because clicking a product thumbnail does not work on Safari.',
            'Because it resets the user’s shopping cart.',
          ],
          correctIndex: 1,
          explanation: 'Predictive search is a fast preview, not the entire catalog. Shoppers looking to compare 30 matching jackets need a clear link to the full filterable search results page.',
          hint: 'Remember the default result cap of Shopify’s Predictive Search API.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `**Key Recap:**
- **Pick the right Shopify endpoint:** Use \`/search/suggest?section_id=predictive-search\` for Liquid themes (server-rendered HTML) or \`/search/suggest.json\` for custom JS/headless builds, always prefixed with \`Shopify.routes.root\`.
- **Protect the UI from race conditions:** Combine a **200–300ms debounce** with \`AbortController\` so old responses never overwrite newer ones.
- **Make results scannable:** Display thumbnails, live prices, query completions, and a "View all results" link, and support keyboard navigation.
- **Think beyond keywords:** Clean titles, structured metafields, and JSON-LD power Shopify’s native semantic search, GEO, and Agentic Commerce (UCP / Shop MCP).

**Try It Yourself (15-Minute DevTools Check):**
1. Open any live Shopify store and open **Chrome DevTools → Network tab** (filter by \`Fetch/XHR\`).
2. Type a 6-letter word slowly, then quickly, into the store’s search bar.
3. Observe how many \`suggest\` requests fire. Are earlier requests canceled (\`status: canceled\`)? Is there a ~250ms delay between typing and fetching?
4. Inspect the dropdown DOM: does it show thumbnails, prices, and a "View all results" link? Note any bug you spot.`,
        practice: {
          type: 'scenario',
          question: 'In Chrome DevTools Network tab, you type "sneakers" (8 letters) into a store’s search bar and see 8 separate suggest.json requests all completing with status 200. What two optimizations are missing?',
          options: [
            'Lazy loading and CSS Grid.',
            'Input debouncing and AbortController request cancellation.',
            'JSON-LD schema and Google Analytics Enhanced Measurement.',
            'HTTPS encryption and image compression.',
          ],
          correctIndex: 1,
          explanation: 'Seeing one request per keystroke means there is no debounce delay, and seeing all earlier requests finish with 200 instead of being canceled means AbortController is not aborting stale fetches.',
          hint: 'Look at the two JavaScript mechanisms we used to stop unnecessary and overlapping requests.',
        },
      },
    ],
    deepDive: {
      title: 'Migrating from Paid Search Apps to Native Predictive Search + Agentic Readiness',
      overview: 'Many Shopify stores pay $300–$1,000/month for third-party search widgets that inject 250KB+ of blocking JavaScript and hurt Largest Contentful Paint (LCP). For stores under ~5,000 products per collection, Shopify’s native Predictive Search API paired with Section Rendering often delivers faster load times and equal or better conversion.',
      realWorldScenario: 'A home-goods brand with 1,200 SKUs had a third-party search script adding 600ms of Total Blocking Time on mobile. By switching to Shopify’s native /search/suggest?section_id=predictive-search with a 250ms debounce, AbortController, and cleaned-up product metafields + JSON-LD, mobile page speed improved and search-to-PDP click-through rate rose while saving $4,800/year in app fees.',
      technicalPlaybook: [
        'Audit your current search app’s JS bundle size and whether you actually use enterprise features (like complex multi-currency numeric sliders or >25 filters).',
        'Create a lightweight sections/predictive-search.liquid template that renders predictive_search.resources.queries, collections, and products with fixed image dimensions.',
        'Build a vanilla JS Web Component (<predictive-search>) using Shopify.routes.root, a 250ms debounce, AbortController, and an in-memory cache Map keyed by query string.',
        'Add full keyboard navigation (ArrowUp/Down, Enter, Escape) and ARIA listbox attributes for accessibility.',
        'Validate your Product, Offer, AggregateRating, and MerchantReturnPolicy JSON-LD and review Shopify Admin Agentic / UCP readiness so AI assistants parse your catalog cleanly.',
      ],
      clientPitchTip: 'Frame this as a double win: faster mobile load times (better Core Web Vitals) AND lower recurring SaaS costs, while making their catalog ready for AI shopping agents.',
    },
    mistakes: [
      'Firing a network request on every single keypress without a 200–300ms debounce.',
      'Forgetting AbortController, allowing slower earlier responses to overwrite newer search results.',
      'Showing text-only autocomplete rows without thumbnails, prices, or a "View all results" link.',
    ],
    checklist: [
      'Prefix predictive search calls with window.Shopify?.routes?.root for multi-locale support.',
      'Debounce input events by 200–300ms and cancel stale requests with AbortController.',
      'Render thumbnails (with width/height), prices, query suggestions, and a "View all results" CTA.',
      'Audit product titles, metafields, and JSON-LD schema for semantic search, GEO, and UCP/MCP discovery.',
    ],
    furtherReading: [
      { title: 'Shopify Dev: Predictive Search API Reference', url: 'https://shopify.dev/docs/api/ajax/reference/predictive-search' },
      { title: 'Shopify Dev: Section Rendering API', url: 'https://shopify.dev/docs/api/ajax/section-rendering' },
      { title: 'Shopify Dev: Universal Commerce Protocol (UCP)', url: 'https://shopify.dev/docs/agents/ucp' },
    ],
    simpleEnglish: {
      coreIdea: 'Predictive search shows matching products with photos and prices while the shopper is still typing. Using Shopify’s built-in API with debouncing and AbortController keeps it fast, accurate, and ready for both human shoppers and AI agents.',
      simplifiedTerms: [
        {
          term: 'Debouncing',
          simpleMeaning: 'Waiting a short moment (like 250 milliseconds) after someone stops typing before sending a request.',
          analogy: 'Like an elevator waiting two seconds for everyone to step inside before closing the doors.',
        },
        {
          term: 'Race Condition',
          simpleMeaning: 'A bug where an older, slower request finishes after a newer request and displays outdated data.',
          analogy: 'Like sending two text messages—"Meet at 5" then "Actually 6"—and the first text arrives late, confusing your friend.',
        },
        {
          term: 'Universal Commerce Protocol (UCP)',
          simpleMeaning: 'An open standard co-developed by Shopify and Google that lets AI shopping assistants search catalogs, build carts, and start checkout.',
          analogy: 'Like a universal power plug adapter so any AI assistant can connect cleanly to any participating online store.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Predictive autocomplete cuts mobile typing and sends high-intent shoppers straight to products.' },
        { heading: 'Shopify’s native Predictive Search API (JSON vs. Section HTML)', simpleSummary: 'Choose suggest.json for custom JS/headless or section_id for Liquid themes, and always use Shopify.routes.root.' },
        { heading: 'Debouncing and AbortController: stopping race conditions', simpleSummary: 'Wait 250ms before fetching and abort previous in-flight requests so stale results never overwrite the screen.' },
        { heading: 'AI Semantic Search, GEO, and Agentic Commerce (2026)', simpleSummary: 'Clean titles, metafields, and JSON-LD help Shopify semantic search, AI assistants (GEO), and UCP/MCP agents find your products.' },
        { heading: 'How the pros polish autocomplete UX', simpleSummary: 'Include thumbnails, prices, keyboard navigation, ARIA attributes, and a "View all results" button.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Inspect a live Shopify store in Chrome DevTools Network tab to check debouncing and request cancellation.' },
      ],
      keyTakeaway: 'Great autocomplete feels instant—debounce every keystroke, cancel stale fetches, show rich product previews, and keep your catalog data structured for AI discovery.',
    },
  },

  // =========================================================================
  // LESSON 3: Faceted Filter Architecture & Shopify Search & Discovery App
  // =========================================================================
  {
    id: 'm22-l3',
    moduleId: 'module-22',
    slug: 'faceted-filter-architecture-search-discovery',
    title: 'Faceted Filter Architecture & Shopify Search & Discovery App',
    estimatedMinutes: 25,
    objectives: [
      'Distinguish faceted filtering from simple sorting and explain why shoppers need both.',
      'Plan a storefront filter setup within Shopify Search & Discovery’s documented limits (25 filters, 5,000-product collections).',
      'Implement seamless AJAX collection filtering using Shopify’s Section Rendering API and history.pushState.',
      'Design accessible mobile filter drawers with live item counts, active filter pills, and one-tap reset.',
    ],
    videoSource: {
      title: 'Full Guide: Shopify Search & Discovery App (2025) - Filters, Search, Recommendations & Upsells',
      embedUrl: 'https://www.youtube-nocookie.com/embed/TjzV7Ll-Uy0',
      channel: 'Upsellcom ex ReConvert',
      duration: '13:36',
      description: 'Curated technical CRO masterclass from Upsellcom ex ReConvert covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['Full Guide: Shopify Search & Discovery App (2025)', 'Filters', 'Search', 'Recommendations & Upsells'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine walking into a shoe warehouse with 600 pairs stacked on shelves. If a clerk says, *"I can sort them from cheapest to most expensive,"* you still have to dig through hundreds of shoes that are not even in your size!

That is the difference between **sorting** and **faceted filtering**:
- **Sorting** only changes the *order* of the same list (e.g., Price: Low to High, Best Selling, Newest).
- **Faceted filtering** lets shoppers narrow the list across multiple independent traits (called **facets**) at the same time—such as **In Stock** + **Size 10** + **Black** + **Under $120**.

When faceted filtering is fast and clear, shoppers feel in control and find their exact match in seconds. When it reloads the whole page on every click, hides out-of-stock surprises, or wipes out selections when you hit Back, shoppers get frustrated and leave.`,
        callout: {
          type: 'tip',
          text: 'Always include an "In Stock / Availability" filter near the top—and consider defaulting or highlighting available sizes—so shoppers do not fall in love with a sold-out product.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'How does faceted filtering differ from simple sorting on a collection page?',
          options: [
            'Sorting removes out-of-stock products, while faceted filtering only reorders them.',
            'Faceted filtering narrows a product list across multiple independent attributes (like size, color, and price) at once, whereas sorting only changes the display order of the same list.',
            'Faceted filtering only works on desktop browsers, while sorting works on mobile.',
            'They are two different names for the exact same feature.',
          ],
          correctIndex: 1,
          explanation: 'Sorting changes order (e.g., cheapest first) without hiding irrelevant items. Faceted filtering removes items that do not match the shopper’s chosen attributes.',
          hint: 'Think about the shoe warehouse: reordering 600 shoes vs. showing only Size 10 Black shoes.',
        },
      },
      {
        heading: 'Shopify Search & Discovery: capabilities and hard limits',
        body: `Shopify’s free **Search & Discovery** app powers native **Storefront Filtering** on both collection and search results pages. You can build filters from:
- **Standard fields:** Availability, Category, Price, Product Type, Tags, and Vendor.
- **Custom data:** Product Options (Size, Color), Product/Variant **Metafields** (custom data fields like *Waterproof Rating* or *Skin Type*), Category Metafields, and **Metaobject** references (great for visual color swatches!).
- **Filter Value Grouping:** Combine messy values like \`"Navy"\`, \`"Midnight"\`, and \`"Cobalt"\` into one clean \`"Blue"\` filter option (up to 200 values per group, 1,000 groups store-wide).

Before architecting your filters, know Shopify’s **two critical platform limits**:
1. **The 25-Filter Cap:** You can configure a maximum of **25 active filters** store-wide (and each filter source can only be mapped once).
2. **The 5,000-Product Collection Limit:** Shopify automatically hides storefront filters on any collection containing **more than 5,000 products**.

**Worked Example — Solving a Messy Color Filter:**
An apparel brand had 42 different color names in their catalog (\`"Sky"\`, \`"Teal"\`, \`"Denim"\`, \`"Ocean"\`, etc.), creating an unreadable 42-checkbox filter list. Using **Filter Value Grouping** in Shopify Search & Discovery, they grouped all 42 shades into **8 core color families** (Black, White, Blue, Green, Red, Brown, Grey, Multi) with visual swatches—cutting filter clutter by 80% without renaming a single SKU.`,
        callout: {
          type: 'shopify',
          text: 'If your "All Products" collection has 7,000 SKUs, Shopify will silently hide all storefront filters on it! Split large collections into focused sub-collections under 5,000 products, or upgrade to a dedicated search/filter engine.',
        },
        practice: {
          type: 'scenario',
          question: 'A hardware store uploads 6,200 products into its "Shop All" collection. Suddenly, all storefront filters disappear from that page, even though they still work on smaller collections. Why?',
          options: [
            'Shopify limits each store to 5,000 total products across the whole catalog.',
            'Shopify automatically disables native storefront filters on any single collection containing more than 5,000 products.',
            'The store forgot to enable GA4 Enhanced Measurement.',
            'Storefront filters only work on search pages, not collection pages.',
          ],
          correctIndex: 1,
          explanation: 'Shopify’s native storefront filtering has a documented 5,000-product limit per collection. Exceeding 5,000 items causes filters to hide automatically on that collection.',
          hint: 'Check the two documented platform limits for Shopify Search & Discovery.',
        },
      },
      {
        heading: 'AJAX filtering with Section Rendering API & pushState',
        body: `In older themes, checking \`"Size: M"\` triggered a full-page reload—flashing white, scrolling back to the top, and forcing the user to wait before clicking \`"Color: Black"\`.

Modern Shopify themes use **URL-driven AJAX filtering** powered by the **Section Rendering API**:
1. Shopify’s filter inputs automatically generate clean URL query parameters (like \`?filter.v.option.size=M&filter.v.availability=1\`).
2. JavaScript intercepts the form \`change\` event, appends \`&section_id=main-collection-product-grid\`, and fetches **only that section’s updated HTML**.
3. It swaps the product grid and active filter pills in place—no white flash!
4. Crucially, it calls \`window.history.pushState()\` to update the browser address bar so shoppers can share filtered links, bookmark them, or hit the **Back** button from a product page and land right back on their filtered grid!

**Worked Example — Fast AJAX Filter Update with URL Sync:**`,
        code: `// Seamless Shopify Collection Filtering via Section Rendering API
async function applyCollectionFilters(formElement, sectionId = 'main-collection-product-grid') {
  const params = new URLSearchParams(new FormData(formElement));
  const cleanQuery = params.toString();
  const displayUrl = \`\${window.location.pathname}\${cleanQuery ? '?' + cleanQuery : ''}\`;
  const fetchUrl = \`\${displayUrl}\${cleanQuery ? '&' : '?'}section_id=\${sectionId}\`;

  // 1. Update browser URL so Back button & sharing preserve filters
  window.history.pushState({ path: displayUrl }, '', displayUrl);

  // 2. Show subtle loading state on grid
  const grid = document.getElementById('CollectionProductGrid');
  grid?.setAttribute('aria-busy', 'true');

  try {
    const res = await fetch(fetchUrl);
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    const html = await res.text();

    // 3. Parse returned section HTML and swap only the grid + filter counts
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const updatedGrid = doc.getElementById('CollectionProductGrid');
    if (grid && updatedGrid) {
      grid.innerHTML = updatedGrid.innerHTML;
    }
  } finally {
    grid?.removeAttribute('aria-busy');
  }
}`,
        language: 'javascript',
        callout: {
          type: 'warning',
          text: 'Always listen for the browser popstate event too! When a shopper hits the Back button after pushState(), popstate lets you re-fetch the previous URL’s filters so the page stays in sync.',
        },
        practice: {
          type: 'code',
          question: 'Why should your AJAX filter script call window.history.pushState() after fetching the updated product grid?',
          options: [
            'Without pushState(), Shopify’s Section Rendering API returns a 404 error.',
            'It updates the browser URL so shoppers can bookmark, share, or return to their exact filtered results when clicking the Back button from a product page.',
            'It speeds up image compression inside the product grid.',
            'It bypasses Shopify’s 25-filter store-wide limit.',
          ],
          correctIndex: 1,
          explanation: 'If you swap the DOM via AJAX without updating the URL, clicking a product and then pressing Back resets all the shopper’s filters—a huge source of frustration.',
          hint: 'Imagine filtering by Size 9 and Red, clicking a shoe, and then pressing your browser’s Back button.',
        },
      },
      {
        heading: 'Mobile filter drawers and common traps',
        body: `Desktop sidebars do not fit on a 390px phone screen. On mobile, filters live inside a **slide-over drawer** (or bottom sheet) triggered by a prominent **"Filter & Sort"** button.

Here are the traps that break mobile filtering—and how pros fix them:
1. **Trap 1: Hiding how many products match before closing the drawer.**
   If a shopper selects 3 checkboxes and taps "Apply" only to land on an empty screen, they feel tricked. Pros show live product counts next to each option (e.g., \`Black (14)\`) AND update the sticky drawer CTA dynamically: **"Show 14 Products"**.
2. **Trap 2: Making active filters hard to see or remove.**
   Once the drawer closes, show removable **active filter pills** right above the product grid (e.g., \`Size: M ×\` \`Under $100 ×\` \`Clear all\`) so shoppers never forget why only 6 items are showing.
3. **Trap 3: Breaking sort on broad searches (Baymard’s Faceted Sorting issue).**
   If someone searches *"TV"* and sorts by *Price: Low to High*, cheap $9 HDMI cables flood the top of the page. Encourage scoping by category or product type first so price sorting stays relevant.
4. **Trap 4: Too many ungrouped filters.**
   Order your facets by what shoppers care about most (typically: Availability, Price, Size, Color, Category/Use-case) and collapse secondary filters by default.`,
        callout: {
          type: 'note',
          text: 'In Shopify Liquid, every filter value already provides value.count (how many products match) and filter.active_values (the currently applied pills)—no custom math needed!',
        },
        practice: {
          type: 'scenario',
          question: 'A mobile shopper opens a filter drawer, selects "Size: XL", "Color: Green", and "Under $40", taps "Apply", and lands on a blank "0 products found" screen. What UX improvement prevents this dead end?',
          options: [
            'Remove the Price filter on mobile completely.',
            'Display live matching item counts next to filter options and on the drawer CTA button (e.g., "Show 0 Results" disabled or updated live as they tap).',
            'Automatically redirect them to the homepage whenever 0 items match.',
            'Force a full-page reload after every single checkbox tap.',
          ],
          correctIndex: 1,
          explanation: 'Live counts inside the drawer give instant feedback before the shopper closes it, preventing frustrating zero-result surprises.',
          hint: 'How can the shopper know a combination has 0 matches BEFORE tapping Apply?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `**Key Recap:**
- **Filter vs. Sort:** Sorting changes order; faceted filtering narrows by multiple independent attributes at once.
- **Know Shopify’s native limits:** Up to **25 active filters** store-wide, automatic filter hiding on collections over **5,000 products**, and **Filter Value Grouping** to clean up messy color/size labels.
- **Keep it snappy and stateful:** Use Shopify’s **Section Rendering API** for no-reload AJAX updates and \`history.pushState\` + \`popstate\` so Back navigation preserves filters.
- **Design for thumbs:** Show live item counts, a dynamic "Show X Results" button in the mobile drawer, active filter pills, and a one-tap "Clear all".

**Try It Yourself (10-Minute Filter Stress Test):**
1. Visit a clothing or electronics store on your phone and open a large collection.
2. Apply two filters (for example, Size + Color), click into a product page, and then tap your browser’s **Back** button.
3. Did your two filters stay applied, or did the page reset?
4. Look above the product grid: can you remove a single filter with one tap via an active pill, or do you have to reopen the entire filter drawer?`,
        practice: {
          type: 'multiple-choice',
          question: 'Which Liquid property lets you display how many matching products exist for a specific filter option in Shopify’s native storefront filters?',
          options: [
            'collection.total_inventory',
            'value.count on each filter.values item',
            'shop.products_count',
            'cart.item_count',
          ],
          correctIndex: 1,
          explanation: 'Shopify’s native filter object exposes value.count for every option inside filter.values, making it easy to show live counts like "Large (12)".',
          hint: 'Look at the Liquid note in the previous section.',
        },
      },
    ],
    deepDive: {
      title: 'Architecting Clean Storefront Filters with Metafields & Metaobjects',
      overview: 'Storefront filtering is only as good as the underlying product data. Most broken filter bars are not a CSS problem—they are a data hygiene problem caused by inconsistent product tags and ungrouped variant names.',
      realWorldScenario: 'A specialty coffee equipment store had 180 messy product tags powering their filters ("pour-over", "Pour Over", "pourover"). Migrating to structured Product Metafields (Brew Method, Capacity, Material) and Metaobject color swatches inside Shopify Search & Discovery cut their filter list from 90 cluttered tags to 6 crisp facets and lifted collection-to-PDP clicks significantly.',
      technicalPlaybook: [
        'Audit your top 5 collections and list the 4–6 attributes shoppers actually use to decide (e.g., Availability, Price, Size, Color, Material, Use-Case).',
        'Replace unstructured product tags with typed Product or Variant Metafields (list of single-line text or Metaobject references for visual swatches).',
        'Configure up to 25 store-wide filters in the Shopify Search & Discovery app and use Filter Value Grouping to merge shade or size variations.',
        'Verify no filtered collection exceeds 5,000 products; if "Shop All" exceeds 5,000, route users into sub-collections or evaluate a third-party search/filter provider.',
        'Implement Section Rendering API updates with history.pushState, popstate handling, active filter pills, and a sticky mobile "Show X Results" button.',
      ],
      clientPitchTip: 'Explain that clean metafield filters pay off twice: they make collection pages dramatically easier for human shoppers to filter AND they give AI search/shopping agents clean structured attributes.',
    },
    mistakes: [
      'Triggering a full-page reload on every filter checkbox click instead of using the Section Rendering API.',
      'Forgetting history.pushState and popstate, causing the Back button to wipe out all selected filters.',
      'Exceeding Shopify’s 5,000-product collection limit or leaving dozens of ungrouped color/tag names in the filter list.',
    ],
    checklist: [
      'Keep store-wide filters within Shopify’s 25-filter cap and collections under 5,000 products.',
      'Group messy color or attribute values using Filter Value Grouping in Shopify Search & Discovery.',
      'Update product grids asynchronously via Section Rendering API and sync URLs with history.pushState.',
      'Show live item counts, removable active filter pills, and a clear "Clear all" control on mobile and desktop.',
    ],
    furtherReading: [
      { title: 'Shopify Dev: Storefront Filtering Architecture', url: 'https://shopify.dev/docs/themes/navigation-search/filtering' },
      { title: 'Shopify Help Center: Search & Discovery App', url: 'https://help.shopify.com/en/manual/online-store/search-and-discovery' },
      { title: 'Shopify Dev: Section Rendering API', url: 'https://shopify.dev/docs/api/ajax/section-rendering' },
    ],
    simpleEnglish: {
      coreIdea: 'Faceted filters let shoppers narrow a big catalog by size, color, price, and availability all at once. Using Shopify Search & Discovery with fast AJAX updates (Section Rendering API) keeps shoppers moving toward checkout without frustrating reloads.',
      simplifiedTerms: [
        {
          term: 'Faceted Filtering',
          simpleMeaning: 'Narrowing a product list using multiple separate checkboxes or ranges at the same time (like Size + Color + In Stock).',
          analogy: 'Like using a sieve with multiple layers so only the exact size and color of marbles you want fall through.',
        },
        {
          term: 'Section Rendering API',
          simpleMeaning: 'A Shopify feature that lets JavaScript fetch fresh HTML for just one piece of a page (like the product grid) instead of reloading the whole site.',
          analogy: 'Like swapping just one photo inside a picture frame instead of buying a brand-new frame every time.',
        },
        {
          term: 'history.pushState',
          simpleMeaning: 'A browser JavaScript method that updates the URL in the address bar without forcing a full page reload.',
          analogy: 'Like dropping a breadcrumb on the trail so you can always step back to the exact spot you were standing.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Sorting only reorders products, while faceted filtering narrows them down to what actually fits.' },
        { heading: 'Shopify Search & Discovery: capabilities and hard limits', simpleSummary: 'Stay within 25 store-wide filters and 5,000 products per collection, and group messy values cleanly.' },
        { heading: 'AJAX filtering with Section Rendering API & pushState', simpleSummary: 'Swap only the product grid HTML without a page reload, and keep the URL updated for Back-button support.' },
        { heading: 'Mobile filter drawers and common traps', simpleSummary: 'Show live matching counts inside the drawer and removable active filter pills above the grid.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Stress-test a real mobile store by applying two filters, clicking a product, and tapping Back.' },
      ],
      keyTakeaway: 'Fast, stateful faceted filters turn overwhelming catalogs into effortless shopping—never reload the whole page or lose the user’s filters on Back.',
    },
  },

  // =========================================================================
  // LESSON 4: Zero-Results Page Recovery: Turning Dead Ends into Revenue
  // =========================================================================
  {
    id: 'm22-l4',
    moduleId: 'module-22',
    slug: 'zero-results-page-recovery-strategies',
    title: 'Zero-Results Page Recovery: Turning Dead Ends into Revenue',
    estimatedMinutes: 25,
    objectives: [
      'Explain why blank "No Results" pages cause high abandonment and why generic "search tips" alone fail.',
      'Apply Baymard Institute’s 5 proven recovery strategies to turn empty search states into shopping pathways.',
      'Build a conversion-focused Shopify Liquid zero-results template with persisted queries, category pills, and best sellers.',
      'Log zero-result search terms in GA4 to uncover catalog gaps, title fixes, and merchandising opportunities.',
    ],
    videoSource: {
      title: 'Search CRO Workshop with Klevu and Nick Branco from Vaimo (Search Conversion Rate Optimization)',
      embedUrl: 'https://www.youtube-nocookie.com/embed/r314Ssbc5T4',
      channel: 'Klevu AI',
      duration: '39:47',
      description: 'Curated technical CRO masterclass from Klevu AI covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['Search CRO Workshop with Klevu and Nick Branco from Vaimo (Search Conversion Rate Optimization)'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine walking into a bakery and asking for a *"choclate crossant"*. If the baker stares blankly and says, *"0 matches. Check your spelling and try again,"* you will walk right out the door to the café next door.

Yet according to large-scale ecommerce UX research by the **Baymard Institute**, roughly **50% to 68% of online stores** treat their **"No Results" page** as a cold dead end—showing an empty screen and generic tips like *"Try fewer keywords."*

A **zero-results page** is what appears when a shopper’s search returns 0 matching products. Shoppers rarely blame themselves when they see it; they assume your store does not sell what they want and bounce to Google or Amazon. Your goal is to turn that dead end into a **recovery interface** that keeps the shopping session alive.`,
        callout: {
          type: 'warning',
          text: 'Baymard’s usability testing shows that generic "Search Tips" alone fail because they dump 100% of the troubleshooting work back onto a frustrated shopper.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'According to Baymard Institute UX research, why do generic "Search Tips" (like "Check your spelling") fail when used alone on a No Results page?',
          options: [
            'Shoppers cannot read bulleted lists on mobile screens.',
            'They leave the page as a dead end and put all the mental effort of fixing the query back onto the shopper.',
            'Google penalizes SEO rankings for pages that contain search tips.',
            'Shopify themes do not allow text paragraphs on search templates.',
          ],
          correctIndex: 1,
          explanation: 'Generic advice without clickable recovery options forces shoppers to guess how your search engine works. Most will simply leave instead of guessing.',
          hint: 'Think about the bakery analogy: who is doing the work to save the sale?',
        },
      },
      {
        heading: 'Baymard’s 5 proven zero-results recovery strategies',
        body: `Instead of showing a blank wall, high-converting stores combine **five proven recovery paths** documented by Baymard Institute:

1. **Keep the original query editable in the search box:** Never clear what the user typed! Keeping \`{{ search.terms }}\` inside the input lets them fix a single typo (\`"caferacer"\` → \`"cafe racer"\`) in two seconds without retyping.
2. **Offer alternate queries or spelling suggestions:** Show clickable broader keyword chips (e.g., *"Try: Leather Jackets, Riding Boots, Waxed Canvas"*).
3. **Link directly to relevant top categories:** If a hyper-specific query fails (*"red waterproof wool beanie size S"*), give one-click pills to broader parent categories (**Winter Hats**, **Accessories**, **Cold Weather Gear**).
4. **Display popular or best-selling products:** Immediately render 4–8 proven best sellers with photos, prices, and ratings so the shopper sees appealing products instead of white space.
5. **Offer a human support pathway:** Some zero-result searches are actually support questions (*"track my order"*, *"return label"*, *"wholesale"*). Include a clear link to your Help Center or Live Chat.

**Worked Example — Before vs. After Copy:**
- *Before (Cold & Blaming):* \`"0 results found for 'waterprof boots'. Your search did not match any products. Check your spelling."\`
- *After (Helpful & Actionable):* \`"We couldn’t find an exact match for 'waterprof boots' — edit your search above, jump into our Boots or Rain Gear collections, or explore our top-rated best sellers below."\` `,
        callout: {
          type: 'tip',
          text: 'Never clear the search input on a zero-results page! Preserving the failed query is one of the highest-impact, lowest-effort fixes in search UX.',
        },
        practice: {
          type: 'scenario',
          question: 'A shopper searches for "organic lavender hand cream travel size" and gets 0 results because the store sells it as "Mini Lavender Hand Balm". Which combination of elements best recovers this session?',
          options: [
            'Clear the search bar, display "Invalid query", and show a newsletter signup popup.',
            'Keep their query editable in the search bar, show clickable category pills ("Hand Care", "Travel Minis"), render 4 best-selling items, and offer a chat/help link.',
            'Automatically redirect them to the 404 error page.',
            'Show a 10-paragraph essay explaining how keyword matching works.',
          ],
          correctIndex: 1,
          explanation: 'Keeping the query editable lets them shorten it to "lavender hand", while category pills and best sellers give immediate one-click paths back into shopping.',
          hint: 'Combine Baymard’s recovery strategies: editable input + categories + best sellers + support.',
        },
      },
      {
        heading: 'Building the zero-results recovery template in Shopify Liquid',
        body: `In Shopify’s \`templates/search.json\` (and its main search section), Liquid gives you \`search.performed\` (whether a search ran) and \`search.results_count\` (how many items matched). When \`search.results_count == 0\`, render a dedicated recovery snippet instead of an empty grid.

**Worked Example — Production-Ready Liquid Recovery Snippet:**`,
        code: `{% comment %} snippets/search-zero-results.liquid {% endcomment %}
<section class="search-recovery" aria-live="polite">
  <h2>We couldn't find an exact match for "{{ search.terms | escape }}"</h2>
  <p>Edit your search above, jump into a popular category, or browse customer favorites below.</p>

  {%- comment -%} 1. Keep the failed query persisted and editable {%- endcomment -%}
  <form action="{{ routes.search_url }}" method="get" role="search" class="search-recovery__form">
    <label for="RecoverySearch" class="visually-hidden">Edit your search</label>
    <input
      id="RecoverySearch"
      type="search"
      name="q"
      value="{{ search.terms | escape }}"
      style="min-height: 48px; font-size: 16px;"
    />
    <button type="submit">Search again</button>
  </form>

  {%- comment -%} 2. Quick-link category pills {%- endcomment -%}
  <div class="search-recovery__categories">
    <span>Popular categories:</span>
    <a href="/collections/best-sellers" class="pill">Best Sellers</a>
    <a href="/collections/new-arrivals" class="pill">New Arrivals</a>
    <a href="/collections/sale" class="pill">Sale</a>
  </div>

  {%- comment -%} 3. Best-sellers fallback grid {%- endcomment -%}
  {% assign fallback = collections['best-sellers'] %}
  {% if fallback != blank and fallback.products_count > 0 %}
    <div class="search-recovery__grid">
      <h3>Trending Right Now</h3>
      <div class="product-grid">
        {% for product in fallback.products limit: 4 %}
          {% render 'product-card', product: product %}
        {% endfor %}
      </div>
    </div>
  {% endif %}

  {%- comment -%} 4. Support fallback for non-product queries {%- endcomment -%}
  <p class="search-recovery__help">
    Looking for order tracking, returns, or sizing help?
    <a href="/pages/contact">Chat with our support team</a>.
  </p>
</section>`,
        language: 'liquid',
        callout: {
          type: 'shopify',
          text: 'Always pipe {{ search.terms | escape }} when echoing user input into HTML! Escaping prevents broken markup and Cross-Site Scripting (XSS) security bugs.',
        },
        practice: {
          type: 'code',
          question: 'Why does the Liquid snippet use value="{{ search.terms | escape }}" inside the recovery search input?',
          options: [
            'To delete the user’s query automatically after 3 seconds.',
            'To keep the user’s original query editable while safely escaping special HTML characters to prevent XSS attacks.',
            'To translate the search query into Spanish automatically.',
            'To force Shopify to hide out-of-stock products.',
          ],
          correctIndex: 1,
          explanation: 'Pre-filling value="{{ search.terms | escape }}" satisfies Baymard’s query-persistence guideline while escaping quotes or script tags for security.',
          hint: 'There are two reasons: one is UX (editing), and one is security (| escape).',
        },
      },
      {
        heading: 'Mining zero-results logs in GA4 (the hidden merchandising goldmine)',
        body: `A zero-results page is not just a UX problem—it is **free customer research**. Every failed search tells you in your customer’s exact words what they wanted to buy from you.

Standard GA4 Enhanced Measurement tracks \`search_term\`, **but it does NOT know whether that search returned 50 products or 0 products**. You fix that in five lines of JavaScript on your search template by sending a custom event (or parameter) whenever \`search.results_count == 0\`.

**Worked Example — Logging Zero-Result Queries to GA4:**`,
        code: `{% if search.performed and search.results_count == 0 %}
<script>
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'search_zero_results', {
      search_term: {{ search.terms | downcase | json }},
      results_count: 0
    });
  }
</script>
{% endif %}`,
        language: 'liquid',
        callout: {
          type: 'note',
          text: 'Register search_term as a custom dimension in GA4 if needed, then review your top 20 zero-result terms once a month. You will uncover three immediate wins: (1) missing product descriptors to add to titles/descriptions, (2) product boost rules in Shopify Search & Discovery (up to 10 search terms per boost), and (3) new products customers are begging you to stock!',
        },
        practice: {
          type: 'scenario',
          question: 'After logging search_zero_results in GA4 for 30 days, you discover 140 shoppers searched for "return policy" and 95 searched for "magnesium glycinate" (which you sell under the brand name "CalmNight Capsules"). What two actions should you take?',
          options: [
            'Block those two keywords from the search bar.',
            'Ensure your Return Policy page is indexed in search (or link it on the recovery page), and add "magnesium glycinate" to the CalmNight Capsules product description/title and Search & Discovery boosts.',
            'Delete the CalmNight Capsules product page.',
            'Turn off GA4 Enhanced Measurement so those searches stop showing up.',
          ],
          correctIndex: 1,
          explanation: 'Zero-result logs reveal both support-intent queries (which need help links/pages indexed) and vocabulary mismatches (where adding the customer’s exact term to product data or boosts immediately recovers sales).',
          hint: 'Remember: zero-result queries show the exact words customers use that your store failed to match.',
        },
      },
      {
        heading: 'Common traps (and how the pros do it)',
        body: `Watch out for these three subtle zero-results traps:

1. **Trap 1: Legacy manual synonym checklists.**
   Older Shopify guides tell you to open Shopify Search & Discovery and manually type hundreds of synonym groups. Remember that **Shopify retired manual synonym groups** in Search & Discovery because its native language models handle common synonyms automatically. Today, pros fix stubborn vocabulary gaps by adding natural customer language into product titles, descriptions, and **Product Boosts** (up to 10 terms per boost rule), or by upgrading to a dedicated search app for niche industry jargon.
2. **Trap 2: Scoped search dead ends.**
   If a store lets users search inside a single category (e.g., *"Search inside Shoes"*) and a shopper types *"socks"*, they get 0 results even though the store sells 40 pairs of socks! Pros default to searching the **entire catalog** or automatically broaden scope when a scoped search returns 0 hits.
3. **Trap 3: Hardcoding a fallback collection that goes empty.**
   If your Liquid snippet pulls from \`collections['summer-sale']\` and your merchandiser empties that collection in October, your recovery grid turns blank again. Always point fallbacks to an evergreen collection like \`best-sellers\` and guard it with \`{% if fallback.products_count > 0 %}\`.`,
        callout: {
          type: 'tip',
          text: 'Check your store’s zero-results rate monthly: (Zero-Result Searches ÷ Total Searches) × 100. Aim to keep it under ~3–5% through clean titles, semantic matching, and regular log audits.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'A shopper is browsing your "Winter Coats" collection and uses a scoped search box that only searches inside Winter Coats. They type "gloves" and see 0 results, even though you sell gloves. What is the best fix?',
          options: [
            'Tell the shopper to go back to the homepage before searching.',
            'Default site search to the entire catalog (or automatically expand the search to all products when a scoped query returns 0 results).',
            'Move all gloves into the Winter Coats collection permanently.',
            'Hide the search bar on collection pages.',
          ],
          correctIndex: 1,
          explanation: 'Baymard’s research highlights scoped search confusion as a major cause of false zero-results pages. Searching the full catalog by default—or auto-expanding on zero hits—prevents unnecessary dead ends.',
          hint: 'Why did the search fail when the store actually sells gloves?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `**Key Recap:**
- **Never show a blank dead end:** Roughly half to two-thirds of stores fail here; turning zero results into a recovery page is easy CRO low-hanging fruit.
- **Use Baymard’s 5 recovery paths:** Persist the editable query, offer alternate terms, link to broad categories, display best sellers, and include a support/chat link.
- **Code safely in Liquid:** Always escape \`{{ search.terms | escape }}\` and point fallback grids to an evergreen collection like \`best-sellers\`.
- **Mine failed queries in GA4:** Fire a custom \`search_zero_results\` event whenever \`search.results_count == 0\` and audit the top terms every month.

**Try It Yourself (5-Minute Dead-End Test):**
1. Go to any ecommerce store (or your own Shopify store) and type a deliberate gibberish query like \`"xzq99"\` and press Enter.
2. Check five things: (a) Is \`"xzq99"\` still editable in the search box? (b) Are there clickable category links? (c) Are best-selling products shown? (d) Is there a support/help link? (e) Is the tone helpful rather than blaming?
3. Score the store out of 5 and note which element is missing.`,
        practice: {
          type: 'calculation',
          question: 'Your store recorded 4,000 total site searches last month, and 320 of them triggered the search_zero_results event. What is your zero-results rate?',
          options: [
            '0.8%',
            '4.0%',
            '8.0%',
            '12.5%',
          ],
          correctIndex: 2,
          explanation: 'Zero-results rate = (320 ÷ 4,000) × 100 = 8.0%. That is above a healthy ~3–5% target, signaling clear room to improve product naming, boosts, and recovery UX.',
          hint: 'Divide zero-result searches by total searches, then multiply by 100.',
        },
      },
    ],
    visualExample: {
      id: 'm22-l4-zero-results',
      badge: 'Search Recovery CRO',
      title: 'Blank Dead-End Screen vs. 5-Path Zero-Results Recovery Page',
      brandScenario: 'An outdoor apparel store had a 9.4% zero-results rate driven by typos ("waterprof", "caferacer") and non-product searches ("returns"), losing most of those visitors immediately.',
      hypothesis: 'Replacing the blank "0 results" message with an editable search input, category pills, best-seller cards, and a support link will cut search exit rate and recover lost revenue.',
      visualType: 'search',
      metrics: [
        { label: 'Zero-Results Page Exit Rate', before: '74%', after: '38%', lift: '-49%', isPositive: true },
        { label: 'Recovery Click-Through Rate', before: '11%', after: '46%', lift: '+318%', isPositive: true },
        { label: 'Recovered Conversion Rate', before: '0.4%', after: '2.1%', lift: '+425%', isPositive: true },
      ],
      baseline: {
        title: 'Sterile Dead-End Page',
        tag: 'Control',
        description: 'Clears the search input and displays only a curt message with zero clickable next steps.',
        elements: [
          { label: 'Empty Heading', subtext: '"No results found for \'waterprof jacket\'."', type: 'alert', variant: 'danger' },
          { label: 'Blank Search Box', subtext: 'Original query cleared — user must retype everything', type: 'text', variant: 'warning' },
          { label: 'Generic Tip', subtext: '"Check your spelling or try different keywords."', type: 'text', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Forces shoppers to retype from scratch.',
          'Offers zero products or categories to keep browsing.',
          'Fails to log failed terms to GA4 for merchandising fixes.',
        ],
      },
      optimized: {
        title: 'Guided Recovery Interface',
        tag: 'Variant',
        description: 'Keeps the query editable and surrounds the shopper with high-converting fallback pathways.',
        elements: [
          { label: 'Editable Query Input', subtext: 'Pre-filled: "waterprof jacket" [Search again]', type: 'button', variant: 'primary', highlight: true },
          { label: 'Category Quick-Pills', subtext: 'Rain Jackets • Waterproof Boots • Best Sellers', type: 'pill', variant: 'info' },
          { label: 'Trending Best Sellers Grid', subtext: '4 top-rated products with prices & ratings', type: 'stat_card', variant: 'success' },
          { label: 'Support Pathway', subtext: 'Need returns, sizing, or tracking? Chat with us →', type: 'badge', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Shoppers fix typos in 2 seconds without retyping.',
          'Best-seller grid and category pills keep purchase momentum alive.',
          'Custom GA4 search_zero_results event feeds monthly catalog improvements.',
        ],
      },
      keyTakeaways: [
        'Never treat a zero-results page as a dead end—design it like a mini-homepage for high-intent shoppers.',
        'Always escape {{ search.terms | escape }} when pre-filling the search input in Liquid.',
        'Illustrative metrics above show how turning dead ends into recovery hubs recaptures high-intent traffic.',
      ],
      developerNotes: 'Fire gtag("event", "search_zero_results", { search_term: ... }) inside an {% if search.performed and search.results_count == 0 %} Liquid block so you can audit failed terms monthly.',
    },
    deepDive: {
      title: 'Running a Monthly Zero-Results Audit Loop',
      overview: 'Building a recovery template saves sessions today, but auditing zero-results logs prevents those dead ends from happening tomorrow. Senior CRO teams run a 30-minute monthly loop connecting GA4 data to Shopify Search & Discovery.',
      realWorldScenario: 'A kitchenware brand logged 1,100 zero-result searches in a single month. Exporting the top 30 terms from GA4 revealed that 22% were shoppers searching for "cast iron skillet" when the brand only titled its item "Heritage Iron Frying Pan", and another 15% were searching for "warranty". Updating product copy and adding a warranty help link cut their zero-results rate by more than half in two weeks.',
      technicalPlaybook: [
        'Deploy the search_zero_results GA4 event inside your Liquid search template when search.results_count == 0.',
        'Build a GA4 Exploration report listing search_term sorted by Event Count for search_zero_results.',
        'Bucket the top 30 failed terms into four groups: (A) Vocabulary mismatches, (B) Out-of-stock / discontinued items, (C) Support/policy queries, (D) True catalog gaps.',
        'Fix Group A by updating product titles/descriptions and configuring Shopify Search & Discovery Product Boosts (up to 10 terms per rule); fix Group C by indexing FAQ/policy pages or linking them on the recovery page.',
        'Share Group D (true catalog gaps) with the product/merchandising team as validated demand for future launches.',
      ],
      clientPitchTip: 'Bring a printed list of the store’s top 15 zero-result searches to a client call—watching a founder see real customers typing product names they actually sell (but failed to match) immediately justifies search CRO.',
    },
    mistakes: [
      'Showing a blank page with only generic "check your spelling" tips and zero product or category links.',
      'Clearing the shopper’s failed search query from the input field instead of keeping it editable.',
      'Failing to log zero-result searches in GA4, throwing away free customer-language and demand data.',
    ],
    checklist: [
      'Keep {{ search.terms | escape }} pre-filled and editable in the zero-results search input.',
      'Display 3–5 broad category quick-link pills and a 4-product evergreen best-sellers grid.',
      'Include a clear customer support / help center link for non-product queries.',
      'Log search_zero_results in GA4 and review the top 20 failed terms every month.',
    ],
    furtherReading: [
      { title: 'Baymard Institute: Ecommerce Search & No Results UX Research', url: 'https://baymard.com/blog' },
      { title: 'Shopify Help Center: Search & Discovery App', url: 'https://help.shopify.com/en/manual/online-store/search-and-discovery' },
      { title: 'Google Developers: GA4 Recommended Events Reference', url: 'https://developers.google.com/analytics/devguides/collection/ga4/reference/events' },
    ],
    simpleEnglish: {
      coreIdea: 'A blank "No results found" page makes high-intent shoppers leave immediately. Turn it into a helpful recovery page with an editable search box, category links, best sellers, and support—and track failed searches in GA4 to fix the root cause.',
      simplifiedTerms: [
        {
          term: 'Zero-Results Rate',
          simpleMeaning: 'The percentage of site searches that return 0 matching products.',
          analogy: 'Like counting how many times customers ask a store clerk for something and get told "we don’t have it."',
        },
        {
          term: 'Query Persistence',
          simpleMeaning: 'Keeping the exact words the shopper just typed inside the search box so they can fix a typo without retyping.',
          analogy: 'Like a spellchecker highlighting one wrong letter instead of erasing your entire paragraph.',
        },
        {
          term: 'XSS (Cross-Site Scripting) Escaping',
          simpleMeaning: 'Cleaning user-typed text (with Liquid’s | escape filter) so browsers display it safely as plain text instead of running malicious code.',
          analogy: 'Like putting a letter behind glass so people can read it safely without anything inside jumping out.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Most stores treat No Results pages as cold dead ends; turn them into helpful recovery hubs.' },
        { heading: 'Baymard’s 5 proven zero-results recovery strategies', simpleSummary: 'Keep the query editable, suggest alternatives, link categories, show best sellers, and offer support.' },
        { heading: 'Building the zero-results recovery template in Shopify Liquid', simpleSummary: 'Render a safe, escaped Liquid snippet with evergreen best sellers whenever search.results_count == 0.' },
        { heading: 'Mining zero-results logs in GA4 (the hidden merchandising goldmine)', simpleSummary: 'Fire a custom search_zero_results event to discover vocabulary gaps, support needs, and new product demand.' },
        { heading: 'Common traps (and how the pros do it)', simpleSummary: 'Avoid scoped-search traps, empty fallback collections, and outdated manual synonym checklists.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Test a live store with a gibberish search like "xzq99" and score its recovery page out of 5.' },
      ],
      keyTakeaway: 'Every zero-results page is a chance to save a sale today and fix a catalog blind spot tomorrow.',
    },
  },

  // =========================================================================
  // LESSON 5: Visual Category Taxonomy & Mobile Megamenu Navigation
  // =========================================================================
  {
    id: 'm22-l5',
    moduleId: 'module-22',
    slug: 'visual-category-taxonomy-mobile-megamenus',
    title: 'Visual Category Taxonomy & Mobile Megamenu Navigation',
    estimatedMinutes: 25,
    objectives: [
      'Design a clear, customer-first category taxonomy (information architecture) that avoids internal brand jargon.',
      'Apply Nielsen Norman Group (NN/g) guidelines to build scannable desktop mega menus with proper hover delays and column grouping.',
      'Adapt complex desktop navigation into ergonomic mobile drawers and visual horizontal category pills.',
      'Eliminate navigation anti-patterns like hidden desktop menus, over-split categories, and 4-level nested mobile trees.',
    ],
    videoSource: {
      title: 'How To Setup Navigation & Megamenu in Premium Shopify Theme',
      embedUrl: 'https://www.youtube-nocookie.com/embed/_h9wHp4HA3A',
      channel: 'spacing tech',
      duration: '16:10',
      description: 'Curated technical CRO masterclass from spacing tech covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['How To Setup Navigation & Megamenu in Premium Shopify Theme'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Think about walking into a well-organized supermarket. Big signs hang over every aisle—**Produce**, **Dairy**, **Bakery**—often with a simple picture next to the word. You do not have to guess what *"Shelf System Alpha"* means, and you do not have to open four doors just to find milk.

On an ecommerce site, that aisle structure is your **information architecture (IA)** and **category taxonomy** (the tree of product categories and subcategories).

When navigation relies on walls of plain text or clever internal brand names, shoppers have to stop, read carefully, and think hard. When navigation combines **plain-English labels** with **visual category thumbnails** (tiny photos of a jacket, boot, or backpack), the human brain recognizes the right aisle in a fraction of a second.`,
        callout: {
          type: 'tip',
          text: 'Use customer language, not brand poetry. "Waterproof Rain Jackets" beats "Apex Storm Series" every time—for both human scanners and Google SEO.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why does visual navigation (pairing clear category names with small product thumbnails) outperform text-only link lists for many ecommerce stores?',
          options: [
            'Images automatically translate text into other languages.',
            'Shoppers recognize product silhouettes visually in a fraction of a second, reducing reading effort and guesswork.',
            'Text links are not clickable on modern iPhones.',
            'Visual thumbnails double the number of filters Shopify allows.',
          ],
          correctIndex: 1,
          explanation: 'Visual recognition is much faster than reading and decoding a long text list—especially for apparel, furniture, and accessories where shape and style matter.',
          hint: 'Think about spotting a picture of a boot vs. reading 20 text links in a row.',
        },
      },
      {
        heading: 'Category taxonomy rules (avoiding the over-splitting trap)',
        body: `Good navigation starts *before* you write a single line of CSS. Research from the **Baymard Institute** highlights two massive taxonomy mistakes that hurt ecommerce stores:
- **79% of sites** mistakenly split closely related products into separate categories instead of keeping them together and letting shoppers use filters (for example, splitting *"Running Shoes"*, *"Marathon Shoes"*, and *"Jogging Shoes"* into three tiny categories so shoppers can never compare them in one list).
- Roughly **51% of sites** dump more than ~10 ungrouped links into a single dropdown menu, creating an overwhelming wall of text.

**How to build a clean taxonomy:**
1. **Validate with real shoppers:** Run a quick **card-sorting** exercise (ask 5–10 customers to group your products into piles and name each pile) instead of copying your internal warehouse org chart.
2. **Keep top-level navigation focused:** Aim for **5–7 primary top-level items** on desktop (e.g., *Men, Women, Footwear, Gear, Sale*).
3. **Front-load distinctive keywords:** Under a *"Shoes"* heading, write *"Running"*, *"Trail"*, *"Casual"*—NOT *"Men’s Running Shoes"*, *"Men’s Trail Shoes"*, *"Men’s Casual Shoes"* (repeating the same prefix destroys scannability).

**Worked Example — Cleaning Up a Confusing Menu:**
- *Before:* \`Collections | Apex Line | Essentials | Lifestyle | Accessories | More...\` (vague brand jargon; shoppers have no idea where jackets live).
- *After:* \`Jackets | Tops | Bottoms | Boots | Bags | Sale\` (instant clarity in 1 second).`,
        callout: {
          type: 'note',
          text: 'If a shopper could reasonably look for a product in two places (for example, "Waterproof Hiking Boots" under both Footwear and Outdoor Gear), it is okay to list that subcategory in both branches—just link to the same canonical collection URL.',
        },
        practice: {
          type: 'scenario',
          question: 'An athletic brand splits its leggings into four separate top-level categories: "Yoga Leggings", "Pilates Leggings", "Gym Leggings", and "Lounge Leggings". Shoppers complain it is hard to compare styles. What taxonomy fix does Baymard recommend?',
          options: [
            'Add four more categories for every fabric color.',
            'Combine them into one unified "Leggings" category and use faceted filters (Activity, Fabric, Length) so shoppers can view all options together or narrow down as needed.',
            'Hide all leggings inside the search bar only.',
            'Rename the categories using internal factory SKU codes.',
          ],
          correctIndex: 1,
          explanation: 'Baymard’s research shows that splitting closely related items into overly narrow categories prevents comparison shopping. A unified category plus clean filters solves the problem.',
          hint: 'Think about categories vs. filters: when should an attribute be a filter instead of a separate aisle?',
        },
      },
      {
        heading: 'Desktop mega menus: Nielsen Norman Group best practices',
        body: `For stores with large, multi-tier catalogs, **Nielsen Norman Group (NN/g)** research confirms that **mega menus** (large, two-dimensional dropdown panels) work remarkably well because they expose 2–3 levels of categories all at once—relying on **recognition** instead of forcing users to click blindly and remember where things are.

To build a mega menu that converts instead of annoys, follow NN/g’s core rules:
1. **Never hide desktop navigation behind a hamburger icon:** Desktop screens have plenty of room; hiding global nav reduces discoverability and hides the breadth of your catalog.
2. **Group vertically in columns with clear subheadings:** Arrange links down columns with bold section headers rather than wide horizontal rows.
3. **Add a slight hover delay (~150–250ms):** Without a hover delay, simply moving your mouse from the logo to the hero button accidentally flashes a giant menu across the screen.
4. **Keep top-level labels clickable:** Hovering opens the mega menu, while clicking *"Women"* directly still takes the shopper to the main Women’s landing page.
5. **Avoid sideways cascading fly-outs and complex widgets:** Keep everything inside one clean static panel—no mini forms, carousels, or fragile hover-right submenus.
6. **Use imagery purposefully:** One or two clean featured collection tiles (e.g., *"New Rainwear"*) help guide attention—just keep images lightweight so the panel opens instantly.`,
        callout: {
          type: 'warning',
          text: 'Never make a desktop mega menu cover 100% of the viewport height. Leave part of the underlying page visible so shoppers stay oriented and know they have not navigated to a new page.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why does Nielsen Norman Group recommend adding a slight hover delay (around 150–250ms) to desktop mega menus?',
          options: [
            'To give Shopify extra time to charge the customer’s credit card.',
            'To prevent the mega menu from flashing open accidentally whenever a shopper’s cursor sweeps across the header on its way to the page content.',
            'Because CSS hover states do not work without a 250ms delay.',
            'To force desktop users to tap the screen instead of using a mouse.',
          ],
          correctIndex: 1,
          explanation: 'A short hover-intent delay ensures the menu opens only when the shopper deliberately pauses on a navigation item, preventing jarring accidental popups.',
          hint: 'Imagine moving your mouse diagonally from the top-left logo down to a product photo.',
        },
      },
      {
        heading: 'Mobile navigation ergonomics & visual category pills',
        body: `Hover does not exist on touchscreens, and a 4-column desktop mega menu is unusable on a 390px phone. On mobile, nesting menus 4 levels deep (\`Shop → Women → Outerwear → Rain → Shells\`) causes endless tapping and back-tracking.

Modern mobile CRO uses a **flattened 2-level architecture** paired with **visual horizontal category pills** directly above collection grids and inside the mobile drawer:
- **In the mobile drawer:** Show top-level categories with clear tap-friendly rows (at least **48px tall**) and visual thumbnail tiles for your top 4–6 revenue-driving categories. Keep critical destinations within **2–3 taps**.
- **On collection pages:** Add a horizontally scrollable row of **visual category pills** (circular or rounded-square product thumbnails + short label) right at the top so mobile shoppers can jump between sibling subcategories (*Jackets*, *Vests*, *Fleece*, *Rainwear*) with one thumb swipe!

**Worked Example — Mobile Visual Category Pill Strip (Liquid + CSS):**`,
        code: `{% comment %} snippets/visual-category-pills.liquid {% endcomment %}
<nav class="cat-pills" aria-label="Shop by category">
  {% for link in linklists['featured-categories'].links %}
    {% assign col = link.object %}
    <a href="{{ link.url }}" class="cat-pill">
      {% if col.featured_image %}
        <img
          src="{{ col.featured_image | image_url: width: 120 }}"
          alt="{{ link.title | escape }}"
          width="56"
          height="56"
          loading="lazy"
        />
      {% endif %}
      <span>{{ link.title }}</span>
    </a>
  {% endfor %}
</nav>

<style>
  .cat-pills {
    display: flex;
    gap: 12px;
    overflow-x: auto;
    padding: 12px 16px;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
  }
  .cat-pill {
    flex: 0 0 auto;
    min-width: 76px;
    min-height: 48px; /* Comfortable thumb target */
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    text-decoration: none;
    scroll-snap-align: start;
  }
  .cat-pill img {
    border-radius: 50%;
    object-fit: cover;
  }
</style>`,
        language: 'liquid',
        callout: {
          type: 'tip',
          text: 'Let the last visible category pill peek slightly off the right edge of the mobile screen! That visual "bleed" signals to shoppers that the row scrolls horizontally without needing ugly scrollbar arrows.',
        },
        practice: {
          type: 'code',
          question: 'In the CSS for .cat-pills above, why is flex: 0 0 auto combined with overflow-x: auto on the parent container?',
          options: [
            'To hide all category pills on screens smaller than 600px.',
            'To keep each visual category pill from shrinking or wrapping onto multiple messy lines, creating a smooth horizontally scrollable strip on mobile.',
            'To force the browser to reload the page whenever the user swipes.',
            'To disable touch scrolling on iOS Safari.',
          ],
          correctIndex: 1,
          explanation: 'Setting flex: 0 0 auto prevents items from squishing together, while overflow-x: auto enables natural horizontal thumb-swiping across categories.',
          hint: 'What happens to flex items on a narrow mobile screen if flex-shrink is not set to 0?',
        },
      },
      {
        heading: 'Common traps (and how the pros do it)',
        body: `Before shipping a navigation update, check for these four classic traps:

1. **Trap 1: Desktop/mobile parity gaps.**
   Teams sometimes add a seasonal category (like *"Gift Sets"* or *"Outlet"*) to the desktop mega menu and forget to add it to the mobile drawer. Always audit both menus side by side—mobile is usually your largest traffic source!
2. **Trap 2: Hover-only interactions that break on tablets.**
   iPads and touch laptops cannot hover. Make sure tapping a top-level item on touch devices cleanly toggles the panel (or provides a clear chevron/accordion button) without trapping the user.
3. **Trap 3: Overstuffing the header with 12 top-level links.**
   When everything is in the top bar, nothing stands out—and links wrap awkwardly onto two rows on 1280px laptops. Keep primary top-level links to 5–7 clear buckets.
4. **Trap 4: Forgetting breadcrumbs on deep category pages.**
   Shoppers frequently land directly on a deep product or collection page from Google or social ads. Clear **breadcrumbs** (\`Home / Women / Outerwear / Rain Jackets\`) orient them immediately and let them step up one level in a single click.`,
        callout: {
          type: 'note',
          text: 'Measure navigation health in GA4 or a heatmap tool (like Microsoft Clarity): if a top-level menu item gets under 1% of clicks, either its label is unclear or it belongs in the footer instead of prime header real estate.',
        },
        practice: {
          type: 'scenario',
          question: 'You check Microsoft Clarity click maps on a desktop store and discover that a top-level nav item called "The Atelier" gets almost zero clicks, while shoppers repeatedly type "custom engraving" into the search bar. What is the best fix?',
          options: [
            'Make "The Atelier" font size twice as large.',
            'Rename the menu item to plain customer language like "Custom Engraving" (or place it clearly under Services/Gifts) so shoppers instantly understand what it is.',
            'Remove the search bar so shoppers are forced to click "The Atelier".',
            'Delete the custom engraving service.',
          ],
          correctIndex: 1,
          explanation: 'Low clicks on a jargon label combined with high search volume for the plain-English term is classic proof of a taxonomy naming mismatch.',
          hint: 'Compare what the brand calls the page vs. what shoppers are actually typing.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `**Key Recap:**
- **Use customer language:** Organize categories around how shoppers think (validated by card-sorting and search logs), not internal company jargon.
- **Avoid over-splitting:** Keep closely related items in one unified category and let faceted filters do the narrowing.
- **Follow NN/g mega-menu rules on desktop:** Keep global nav visible, group vertically in columns, front-load keywords, add a ~150–250ms hover delay, and keep top-level links clickable.
- **Optimize for mobile thumbs:** Flatten deep menus to 2–3 taps with 48px tap targets, add visual horizontal category pills, and check desktop/mobile parity.

**Try It Yourself (10-Minute Navigation Audit):**
1. Open an online store on desktop and sweep your cursor quickly from the logo to the main hero button. Does a mega menu flash open accidentally?
2. Count the top-level menu items and check for any brand jargon a first-time visitor would not understand.
3. Open the same store on your phone: count how many taps it takes to reach a specific subcategory (e.g., *Men’s Waterproof Boots*), and check whether visual category pills appear above the product grid.`,
        practice: {
          type: 'multiple-choice',
          question: 'Which navigation pattern is considered a major desktop anti-pattern by Nielsen Norman Group for standard ecommerce stores?',
          options: [
            'Grouping links vertically in columns with clear subheadings.',
            'Hiding the entire global navigation behind a mobile-style hamburger icon on desktop screens.',
            'Adding breadcrumbs to product and collection pages.',
            'Keeping top-level category labels clickable.',
          ],
          correctIndex: 1,
          explanation: 'NN/g research shows that hiding global navigation behind a hamburger icon on desktop hurts discoverability and hides the store’s product range.',
          hint: 'Out of sight means out of mind—especially when you have plenty of desktop width.',
        },
      },
    ],
    visualExample: {
      id: 'm22-l5-visual-taxonomy',
      badge: 'Mobile Navigation CRO',
      title: 'Deep Text-Only Mobile Menu vs. Visual Category Pills + Flattened Drawer',
      brandScenario: 'An apparel brand had a 4-level text-only mobile menu using internal collection names ("Apex", "Core", "Studio"), causing high bounce rates on mobile landing pages.',
      hypothesis: 'Replacing jargon labels with plain-English categories and adding a horizontally scrollable visual category pill strip above collection grids will increase category depth and product views per session.',
      visualType: 'collection',
      metrics: [
        { label: 'Mobile Category-to-PDP Rate', before: '24%', after: '36%', lift: '+50%', isPositive: true },
        { label: 'Average Taps to Product', before: '4.6 taps', after: '2.2 taps', lift: '-52%', isPositive: true },
        { label: 'Mobile Collection Bounce Rate', before: '54%', after: '41%', lift: '-24%', isPositive: true },
      ],
      baseline: {
        title: '4-Level Text-Only Menu',
        tag: 'Control',
        description: 'Requires opening a drawer and tapping through 4 nested text menus filled with vague brand names.',
        elements: [
          { label: 'Mobile Header', subtext: '☰ Menu (all categories hidden inside)', type: 'text', variant: 'neutral' },
          { label: 'Nested Path', subtext: 'Shop → Collections → Apex Line → Shells', type: 'alert', variant: 'warning' },
          { label: 'Zero Visual Cues', subtext: 'Plain 13px text rows with tight 32px spacing', type: 'pill', variant: 'danger' },
        ],
        critiqueOrBenefits: [
          'First-time visitors do not know what "Apex Line" means.',
          '4 nested levels create high touch friction and mis-taps.',
          'Shoppers cannot quickly switch to sibling categories from a collection page.',
        ],
      },
      optimized: {
        title: 'Visual Category Pills + 2-Level Drawer',
        tag: 'Variant',
        description: 'Plain-English category pills with circular product thumbnails sit right above the grid for one-thumb browsing.',
        elements: [
          { label: 'Visual Pill Strip (Scrollable)', subtext: '🧥 Jackets • 🥾 Boots • 🎒 Bags • 🧢 Hats →', type: 'button', variant: 'primary', highlight: true },
          { label: 'Flattened Mobile Drawer', subtext: 'Top 5 categories with 56px thumbnails & 48px rows', type: 'badge', variant: 'success' },
          { label: 'Breadcrumbs Active', subtext: 'Home / Outerwear / Rain Jackets', type: 'stat_card', variant: 'info' },
        ],
        critiqueOrBenefits: [
          'Visual thumbnails let shoppers recognize categories instantaneously.',
          'One-thumb horizontal swipe switches subcategories without reopening the menu.',
          'Plain-English labels match customer mental models and search queries.',
        ],
      },
      keyTakeaways: [
        'Pair plain-English labels with lightweight visual thumbnails so shoppers recognize categories at a glance.',
        'Keep mobile navigation flat (2–3 taps max) with 48px touch targets.',
        'Illustrative metrics above demonstrate how reducing navigation taps lifts mobile product discovery.',
      ],
      developerNotes: 'Use loading="lazy" and Shopify’s image_url: width: 120 filter on category pill thumbnails so the strip adds virtually zero weight to mobile page loads.',
    },
    deepDive: {
      title: 'Running a Fast Card-Sort & Taxonomy Overhaul for Ecommerce',
      overview: 'When an ecommerce catalog grows from 30 SKUs to 500+ SKUs, navigation usually grows organically into a tangled mess. A lightweight taxonomy overhaul fixes both human navigation and internal linking for SEO.',
      realWorldScenario: 'A home-decor brand had 9 top-level links and 75 unorganized items inside its desktop dropdown. By running a 15-person online card sort, consolidating into 6 clear top-level categories (Living, Dining, Bedroom, Lighting, Rugs, Sale), adding a 200ms hover-delay mega menu on desktop, and shipping visual category pills on mobile, shoppers viewed more products per session and mobile bounce rates dropped noticeably.',
      technicalPlaybook: [
        'Export your top 50 site search terms from GA4 and your navigation click map from Microsoft Clarity or Hotjar to spot ignored jargon labels.',
        'Run a quick open or hybrid card sort with 5–15 target shoppers to group products by customer mental models rather than internal departments.',
        'Consolidate over-split categories into unified collections supported by Shopify Search & Discovery faceted filters.',
        'Build a desktop mega menu with vertical columns, front-loaded labels, a 150–250ms hover delay, clickable top-level items, and keyboard/Escape accessibility.',
        'Ship a flattened 2-level mobile drawer (48px rows + visual tiles for top categories) and horizontally scrollable visual category pills on collection templates, verifying 100% desktop/mobile parity.',
      ],
      clientPitchTip: 'Ask the client to watch one 60-second screen recording of a first-time mobile user trying to find a bestseller in their current menu. Watching real hesitation sells a taxonomy refresh faster than any slide deck.',
    },
    mistakes: [
      'Using internal company jargon (like "Collection Apex Alpha") instead of plain customer terms ("Men’s Waterproof Boots").',
      'Hiding desktop global navigation behind a hamburger icon or building hover-only menus that break on touchscreens.',
      'Splitting closely related products into too many tiny categories instead of combining them with faceted filters.',
    ],
    checklist: [
      'Audit all top-level navigation labels for plain customer language (aim for 5–7 primary desktop items).',
      'Add a 150–250ms hover delay, vertical column grouping, and clickable parent links to desktop mega menus.',
      'Add visual category thumbnail pills above mobile collection grids and inside the mobile drawer (48px tap targets).',
      'Verify full desktop/mobile menu parity and include breadcrumbs on collection and product pages.',
    ],
    furtherReading: [
      { title: 'Nielsen Norman Group: Mega Menus Work Well for Site Navigation', url: 'https://www.nngroup.com/articles/mega-menus-work-well/' },
      { title: 'Baymard Institute: Ecommerce Navigation & Category UX Research', url: 'https://baymard.com/blog' },
    ],
    simpleEnglish: {
      coreIdea: 'Great navigation works like clear supermarket aisle signs with pictures. Use plain customer words, organized desktop mega menus with a slight hover delay, and visual swipeable category pills on mobile so shoppers find products in 2–3 taps.',
      simplifiedTerms: [
        {
          term: 'Category Taxonomy',
          simpleMeaning: 'The organized tree of product categories and subcategories on your store.',
          analogy: 'Like the numbered aisles and shelf signs in a grocery store that keep dairy separate from bakery.',
        },
        {
          term: 'Card Sorting',
          simpleMeaning: 'A simple UX exercise where real shoppers group product cards into piles and name each pile in their own words.',
          analogy: 'Like letting your dinner guests organize the kitchen drawers so they can actually find the forks.',
        },
        {
          term: 'Hover Delay',
          simpleMeaning: 'Waiting a tiny fraction of a second (about 200ms) before opening a desktop dropdown menu when a mouse pointer passes over it.',
          analogy: 'Like an automatic store door that only opens when you actually walk up to it, not when you walk past on the sidewalk.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Visual thumbnails paired with plain-English labels let shoppers recognize categories instantly.' },
        { heading: 'Category taxonomy rules (avoiding the over-splitting trap)', simpleSummary: 'Keep related products together with filters instead of over-splitting, and validate names with shoppers.' },
        { heading: 'Desktop mega menus: Nielsen Norman Group best practices', simpleSummary: 'Keep desktop nav visible, organize vertically in columns, add a ~200ms hover delay, and keep parent links clickable.' },
        { heading: 'Mobile navigation ergonomics & visual category pills', simpleSummary: 'Replace deep mobile trees with a 2-level drawer and horizontally scrollable visual category pills.' },
        { heading: 'Common traps (and how the pros do it)', simpleSummary: 'Maintain desktop/mobile parity, support touch devices, limit top-level links, and include breadcrumbs.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Audit a live store’s desktop hover behavior, label clarity, and mobile tap count in 10 minutes.' },
      ],
      keyTakeaway: 'Design navigation for how customers actually shop—plain words, visual recognition, and 2–3 taps to any product.',
    },
  },
];

export default LESSONS;

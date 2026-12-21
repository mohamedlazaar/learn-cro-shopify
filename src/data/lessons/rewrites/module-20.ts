import { Lesson } from '../../../types/curriculum';

const LESSONS: Lesson[] = [
  // =========================================================================
  // LESSON 1: Cross-Border CRO Physics: Shopify Markets & Geolocation Routing
  // =========================================================================
  {
    id: 'm20-l1',
    moduleId: 'module-20',
    slug: 'cross-border-cro-shopify-markets-routing',
    title: 'Cross-Border CRO Physics: Shopify Markets & Geolocation Routing',
    estimatedMinutes: 25,
    objectives: [
      'Explain why unlocalized storefronts lose international shoppers before they ever reach the cart.',
      'Choose the right international URL structure (subfolders, subdomains, or ccTLDs) for Shopify Markets and SEO.',
      'Build a polite, non-blocking geolocation banner using Shopify\'s native Localization Discovery API and Liquid localization form.',
      'Avoid forced IP redirects that trap VPN users, travelers, and Googlebot crawlers.',
    ],
    videoSource: {
      title: 'Shopify Markets Tutorial 2026 - Full Guide to Multi-Currency, Multi-Language & International Selling',
      embedUrl: 'https://www.youtube-nocookie.com/embed/ngckZ43xxHo',
      channel: 'Coding with Jan - Shopify Developer',
      duration: '20:29',
      description: 'Curated technical CRO masterclass from Coding with Jan - Shopify Developer covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['Shopify Markets Tutorial 2026', 'Full Guide to Multi', 'Currency', 'Multi'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine walking into a shoe shop in Berlin. Every price tag is written in US dollars, the staff only speaks English, and the sign by the register says "US shipping only." Even if you love the shoes, you walk straight out.

That is what happens online when an international shopper lands on an unlocalized store. **Cross-border CRO (Conversion Rate Optimization)** is the practice of removing country-based friction—like foreign currency, unfamiliar shipping rules, and the wrong language—so shoppers in other countries feel like they are buying from a trusted local store.

Think of **Shopify Markets** like a smart hotel concierge in one building. Instead of building five separate hotels in five cities, you run one Shopify store backend and let the concierge greet each guest in their own language, quote prices in their own currency, and point them to the right regional room (URL).

When you get geolocation routing right, shoppers land smoothly, see relevant prices immediately, and never feel trapped. When you get it wrong, popups block the page and search engines stop indexing your international pages.`,
        callout: {
          type: 'note',
          text: 'Localization is more than translating words. It includes currency, shipping promises, tax display, local payment methods, and clean regional URLs.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why does an unlocalized store lose international shoppers so quickly?',
          options: [
            'Foreign currency, unclear shipping rules, and unfamiliar language create instant friction and distrust.',
            'Shopify automatically blocks checkout for IP addresses outside the store\'s home country.',
            'Browsers refuse to load product images when the store currency does not match the device locale.',
            'International shoppers only buy from stores that use a separate Shopify admin per country.',
          ],
          correctIndex: 0,
          explanation: 'Seeing foreign prices, unclear international shipping, and a foreign language makes shoppers assume delivery will be slow, expensive, or impossible, causing them to bounce immediately.',
          hint: 'Think about the Berlin shoe shop analogy—what made the shopper walk out?',
        },
      },
      {
        heading: 'URL architecture: subfolders vs. subdomains vs. ccTLDs',
        body: `Before you route a single visitor, each country or language version of your store needs its own clean web address (URL). **Google Search Central** strongly recommends separate URLs for each locale rather than changing language or currency invisibly on one URL using cookies.

You have three main URL choices:

1. **Subfolders (Subdirectories)** — e.g., \`yourstore.com/de-de/\` or \`yourstore.com/en-gb/\`. This is the default and recommended setup in Shopify Markets for most brands. All your international pages share the SEO strength (backlinks and domain authority) of your main domain, and you manage one domain in Shopify.
2. **Subdomains** — e.g., \`de.yourstore.com\`. Easy to point to separate servers if needed, but SEO authority is split more than with subfolders.
3. **ccTLDs (Country-Code Top-Level Domains)** — e.g., \`yourstore.de\` or \`yourstore.co.uk\`. These send the strongest local trust signal to shoppers and search engines, but you have to buy, renew, and build SEO authority for every domain separately.

**Never use URL query parameters** (like \`yourstore.com?loc=de\`) as your primary international structure. Google treats parameters as weak geotargeting signals and may struggle to index them cleanly.

**Worked example (illustrative):**
Suppose a US skincare brand (\`glowlab.com\`) expands to the UK and Germany.
- **Bad setup:** One URL (\`glowlab.com/products/serum\`) that swaps USD to EUR via a cookie. Googlebot crawls from a US IP without an \`Accept-Language\` header, so Google never indexes the German version.
- **Good setup (Shopify Markets subfolders):**
  - US (Primary): \`glowlab.com/products/serum\`
  - UK: \`glowlab.com/en-gb/products/serum\`
  - Germany: \`glowlab.com/de-de/products/serum\`
Shopify automatically generates **\`hreflang\` tags** (HTML links that tell Google which regional page matches which language and country, plus an \`x-default\` fallback) across these subfolders.`,
        callout: {
          type: 'shopify',
          text: 'In Shopify Markets, subfolders inherit your primary domain\'s SEO authority and automatically output reciprocal hreflang tags for every active market.',
        },
        practice: {
          type: 'scenario',
          question: 'A fast-growing US DTC brand wants to launch localized UK and French storefronts on one Shopify store without splitting its existing domain SEO authority. Which URL structure should you recommend?',
          options: [
            'Subfolders on the primary domain (e.g., /en-gb/ and /fr-fr/) managed via Shopify Markets.',
            'URL query parameters (e.g., ?country=GB and ?country=FR) on the same URL.',
            'Cookie-based content swapping on a single URL with no URL change.',
            'Separate ccTLDs on three disconnected Shopify stores right away.',
          ],
          correctIndex: 0,
          explanation: 'Subfolders keep all backlink and domain authority consolidated on one primary domain, are easy to manage in Shopify Markets, and give Google distinct crawlable URLs for each market.',
          hint: 'Which structure consolidates SEO authority on one domain while giving each market its own URL?',
        },
      },
      {
        heading: 'The geolocation dilemma: polite banner vs. forced redirect',
        body: `**Geolocation** means estimating a visitor's country from their IP address (the network address of their internet connection). Many stores make a classic mistake: the moment a German IP arrives on the US store, they either **force-redirect** them to \`/de-de/\` or slam a full-screen **modal popup** over the page that blocks everything until clicked.

Both patterns hurt conversions and SEO:
- **VPNs and travelers break:** A US shopper working from a hotel in Munich—or using a corporate VPN routed through Frankfurt—gets forced into German with Euros and cannot easily ship to their US home address.
- **Googlebot gets trapped:** Google's crawler usually visits from US IP addresses. If your server forcibly redirects every US IP away from \`/de-de/\` back to \`/\`, Googlebot can never crawl or index your German pages.
- **Full-screen modals kill first impressions:** Blocking a visitor before they even see the product photo spikes bounce rates on mobile.

**Worked example (before vs. after copy):**
- **Before (Aggressive Modal):** Full-screen dark overlay blocking the hero image: *"HOLD ON! We detected you are in Germany. Click OK to be redirected to our German store."* (No easy dismiss button.)
- **After (Polite Floating Top Banner):** Slim, dismissible bar above the header that lets the shopper keep browsing:
  *"Shopping from Germany? Switch to EUR (€) & German language for local delivery. [Switch to Germany (EUR €)]  [Stay on US (USD $)]  ✕"*

This respects user control, keeps the page scannable, and never blocks search crawlers.`,
        callout: {
          type: 'warning',
          text: 'Never force-redirect users solely by IP without an easy manual override—and never redirect known search engine crawlers away from localized URLs.',
        },
        practice: {
          type: 'scenario',
          question: 'After launching a German subfolder (/de-de/), your client turns on strict IP-based auto-redirects. A month later, German pages disappear from Google search results. What is the most likely cause?',
          options: [
            'Googlebot crawls mostly from US IP addresses and is being forcefully redirected away from /de-de/ to the US store.',
            'Google refuses to index any website that uses two-letter country subfolders.',
            'Shopify Markets disables indexing for any market priced in Euros.',
            'The German pages need a separate domain name because Google ignores subfolders.',
          ],
          correctIndex: 0,
          explanation: 'Because Googlebot typically crawls from US IPs without an Accept-Language header, strict IP redirects send Googlebot back to the US URL before it can crawl and index the German pages.',
          hint: 'Where do Googlebot crawlers usually originate from?',
        },
      },
      {
        heading: 'Native Shopify country selector & Localization Discovery API',
        body: `You do not need a heavy third-party geolocation app that slows down your store. Shopify gives you two native, fast tools:

1. **Liquid \`localization\` form:** Lets any visitor manually switch country/currency or language at any time (for example, in the footer or header).
2. **Localization Discovery endpoint (\`/browsing_context_suggestions.json\`):** A lightweight JSON endpoint built into Shopify storefronts. Your theme's JavaScript can fetch it to check if the visitor's detected country differs from the current market, then show a polite floating banner—only when needed.

**Worked example (runnable Liquid + JS pattern):**
First, render the native manual selector in Liquid so users always have control. Second, fetch \`browsing_context_suggestions.json\` using \`window.Shopify.routes.root\` so it works cleanly inside subfolders like \`/de-de/\`.`,
        code: `{% comment %} 1. Native Country/Currency Selector (snippets/market-selector.liquid) {% endcomment %}
{% if localization.available_countries.size > 1 %}
  {% form 'localization', id: 'FooterCountryForm' %}
    <label for="CountryCode" class="visually-hidden">Country / Region</label>
    <select name="country_code" id="CountryCode" onchange="this.form.submit()">
      {% for country in localization.available_countries %}
        <option
          value="{{ country.iso_code }}"
          {% if country.iso_code == localization.country.iso_code %}selected{% endif %}
        >
          {{ country.name }} ({{ country.currency.iso_code }} {{ country.currency.symbol }})
        </option>
      {% endfor %}
    </select>
  {% endform %}
{% endif %}

<script>
  // 2. Non-intrusive Geolocation Banner using Shopify's native endpoint
  async function checkMarketSuggestion() {
    // Respect user if they already dismissed the banner this session
    if (sessionStorage.getItem('marketBannerDismissed')) return;

    const url =
      window.Shopify.routes.root +
      'browsing_context_suggestions.json' +
      '?country[enabled]=true' +
      '&country[exclude]=' + encodeURIComponent(window.Shopify.country) +
      '&language[enabled]=true' +
      '&language[exclude]=' + encodeURIComponent(window.Shopify.language);

    const res = await fetch(url);
    const data = await res.json();

    // Only show banner if Shopify suggests a different active market
    if (data.suggestions && data.suggestions.country) {
      const target = data.suggestions.country;
      console.log(\`Suggest switching to \${target.name} (\${target.handle})\`);
      // Render slim top banner with [Switch] and [Dismiss] buttons
    }
  }
  checkMarketSuggestion();
</script>`,
        language: 'liquid',
        callout: {
          type: 'tip',
          text: 'Always prefix storefront fetch calls with window.Shopify.routes.root instead of a hardcoded "/" so your JavaScript still works when the shopper is on /de-de/ or /en-gb/.',
        },
        practice: {
          type: 'code',
          question: 'Why should your JavaScript build the Localization Discovery URL using `window.Shopify.routes.root + "browsing_context_suggestions.json"` instead of hardcoding `"/browsing_context_suggestions.json"`?',
          options: [
            'It preserves the active subfolder path (like /de-de/) so requests stay in the shopper\'s current market context.',
            'Hardcoding "/" causes Shopify to charge extra API fees per visitor.',
            'Browsers block fetch requests that start with a forward slash.',
            'It forces the checkout to stay in USD regardless of market settings.',
          ],
          correctIndex: 0,
          explanation: 'On international subfolders (e.g., /de-de/), window.Shopify.routes.root resolves to "/de-de/", ensuring Ajax endpoints evaluate and return data in the shopper\'s active market context.',
          hint: 'What happens to the URL path when a shopper is browsing a subfolder market?',
        },
      },
      {
        heading: 'Common traps and how the pros do it',
        body: `Even experienced teams slip up when rolling out international routing. Watch out for these four traps:

1. **Translating only the homepage:** Shoppers arriving from Google Ads or Meta Ads land on Product Detail Pages (PDPs), not your homepage. If the homepage is in German but the PDP, cart drawer, and checkout are still in English, trust collapses instantly.
2. **Ignoring checkout address overrides:** Remember that in Shopify, the final shipping address entered at checkout is the source of truth for taxes, shipping rates, and market rules. Make sure your cart messaging does not promise "Free US shipping" to a shopper who is browsing in Euros.
3. **Forgetting to remember a dismissal:** If a traveler clicks "Stay on US store (USD)" and the geolocation banner pops right back up on every product page they click, they will rage-quit. Store their choice in \`sessionStorage\` or a cookie.
4. **Hardcoded currency symbols in theme copy:** Writing \`Free shipping over $75\` directly in a Liquid template means a UK shopper sees \`$75\` instead of \`£60\`. Always render thresholds dynamically using Shopify's \`money\` filter or market-aware metafields.

**How the pros do it:** Before launching a new market, pros run a "VPN + Mobile Safari" walkthrough: land on a PDP via an ad URL, verify the banner is slim and dismissible, switch markets via the footer selector, add to cart, and confirm the subfolder URL, currency, language, and shipping bar all stay in sync.`,
        callout: {
          type: 'tip',
          text: 'Test every new market by landing directly on a Product Page (not just the homepage) using a VPN or Shopify\'s market preview tool.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'A US traveler in Paris clicks "Stay on US store" on your geolocation banner, then clicks a product page and sees the exact same banner pop up again. What is the clean fix?',
          options: [
            'Save the dismissal in sessionStorage (or a preference cookie) so the banner stays hidden after the user makes a choice.',
            'Remove the manual country selector from the footer so the user cannot switch.',
            'Turn on forced IP redirects so the user is sent to the French store automatically.',
            'Disable Shopify Markets for France during travel seasons.',
          ],
          correctIndex: 0,
          explanation: 'Persisting the user\'s dismissal in sessionStorage or a cookie respects their explicit choice across page views without breaking manual switching later.',
          hint: 'How can the browser remember that the user already clicked Dismiss?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Here is what to remember from this lesson:
- **Localize the whole journey:** Currency, language, shipping promises, and URLs must align from ad landing page to checkout.
- **Prefer subfolders for most Shopify brands:** Subfolders (\`/en-gb/\`, \`/de-de/\`) consolidate SEO authority and let Shopify generate \`hreflang\` tags automatically.
- **Suggest, do not trap:** Use a slim, dismissible floating banner powered by \`browsing_context_suggestions.json\` instead of forced IP redirects or full-screen modals.
- **Always provide a manual override:** Keep a native Liquid \`localization\` country/currency selector accessible in the header or footer.

**Try it yourself (10-minute audit):**
Pick an international ecommerce brand you admire (or your own Shopify dev store). Open an incognito window, navigate directly to one of their Product Pages, and check three things:
1. Does a full-screen popup block the product, or is it a polite banner?
2. When you switch countries in the footer, does the URL change to a clean subfolder (like \`/en-gb/\`)?
3. Does the free-shipping banner update its currency symbol automatically, or is it still hardcoded in USD?
Write down two fixes you would pitch to that brand's CRO manager.`,
        practice: {
          type: 'calculation',
          question: 'Illustrative example: A store gets 10,000 monthly visitors from Germany. Today, with an unlocalized USD store and a blocking popup, 0.8% buy (AOV $80). After launching a /de-de/ subfolder with a polite banner, conversion rises to 1.6% at the same $80 AOV. How much extra monthly revenue is that?',
          options: [
            '$6,400 extra per month',
            '$1,600 extra per month',
            '$12,800 extra per month',
            '$3,200 extra per month',
          ],
          correctIndex: 0,
          explanation: 'Before: 10,000 × 0.8% = 80 orders × $80 = $6,400. After: 10,000 × 1.6% = 160 orders × $80 = $12,800. Extra revenue = $12,800 − $6,400 = $6,400 per month.',
          hint: 'Calculate orders before and after (10,000 × conversion rate), find the difference in orders, and multiply by $80.',
        },
      },
    ],
    visualExample: {
      id: 'm20-l1-visual',
      badge: 'International Routing UX',
      title: 'Blocking Geolocation Modal vs. Polite Subfolder Banner',
      brandScenario: 'A US apparel brand receiving paid social traffic from Germany and the UK.',
      hypothesis: 'Replacing a full-screen IP redirect modal with a slim, dismissible banner powered by browsing_context_suggestions.json will reduce mobile bounce rate and allow Googlebot to index regional subfolders cleanly.',
      visualType: 'international',
      metrics: [
        { label: 'Mobile Landing Experience', before: 'Blocked by modal', after: 'Immediate PDP view', lift: 'Zero scroll block', isPositive: true },
        { label: 'Googlebot Crawlability', before: 'Redirected to US', after: 'All subfolders indexed', lift: 'Full hreflang coverage', isPositive: true },
        { label: 'Traveler / VPN Control', before: 'Trapped in local IP', after: '1-click Stay or Switch', lift: 'Full user control', isPositive: true },
      ],
      baseline: {
        title: 'Aggressive IP Redirect Modal',
        tag: 'High Friction',
        description: 'Full-screen dark overlay blocks product photography on first load and forces IP-based routing.',
        elements: [
          { label: 'ATTENTION: Redirecting to Germany', subtext: 'Overlay covers 100% of mobile screen', type: 'alert', variant: 'danger', highlight: true },
          { label: 'Go to DE Store Now', type: 'button', variant: 'primary' },
          { label: 'Product Photo Hidden Behind Modal', type: 'text', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Blocks shoppers before they see the product they clicked in an ad.',
          'Forces VPN users and travelers into the wrong country.',
          'Risks redirecting US-based Googlebot away from international URLs.',
        ],
      },
      optimized: {
        title: 'Slim Non-Intrusive Market Banner',
        tag: 'CRO Best Practice',
        description: 'Dismissible top bar suggests the local subfolder while keeping the PDP visible and interactive.',
        elements: [
          { label: 'Shopping from Germany? Switch to EUR (€)', subtext: 'Dismissible bar • remembers choice', type: 'pill', variant: 'info', highlight: true },
          { label: 'Switch to Germany (EUR €)', type: 'button', variant: 'success' },
          { label: 'Merino Travel Hoodie — €65.00', subtext: 'PDP fully visible immediately', type: 'price', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Zero interruption to the hero image and Add to Cart button.',
          'Powered natively by /browsing_context_suggestions.json with no heavy app.',
          'Preserves clean /de-de/ subfolder SEO and hreflang indexing.',
        ],
      },
      keyTakeaways: [
        'Use subfolders (/en-gb/, /de-de/) to consolidate domain SEO authority.',
        'Suggest a market switch with a slim banner; never trap users or bots.',
        'Keep a native Liquid localization form in the footer as a permanent override.',
      ],
      developerNotes: 'Use window.Shopify.routes.root when fetching browsing_context_suggestions.json and store banner dismissals in sessionStorage.',
    },
    deepDive: {
      title: 'Enterprise Cross-Border Routing & International SEO Architecture',
      overview: 'Scaling a single Shopify store into 5–20+ markets requires aligning CRO (low-friction market discovery), engineering (native Liquid localization + subfolder-aware JS), and international SEO (clean URLs, reciprocal hreflang, and crawler-safe routing).',
      realWorldScenario: 'A mid-market wellness brand expanded into the UK, EU, Canada, and Australia using a third-party geolocation popup app. Mobile bounce rates on international paid ads spiked, and organic traffic in Europe flatlined because the app auto-redirected US-based crawlers back to the root domain. Replacing the app with Shopify Markets subfolders, a native Liquid country selector, and a slim browsing_context_suggestions.json banner restored organic indexing and removed script bloat.',
      technicalPlaybook: [
        'Audit current international traffic in GA4 by Country and Landing Page to identify top-priority markets.',
        'Configure Shopify Markets with subfolder URLs (/en-gb, /de-de, /fr-fr) and verify auto-generated hreflang tags in page source.',
        'Remove third-party IP redirect apps and disable forced redirects that trap bots or VPN users.',
        'Implement a native Liquid {% form "localization" %} selector in the header/footer plus a lightweight browsing_context_suggestions.json banner stored in sessionStorage.',
        'QA every market on mobile: test direct PDP entry, variant switching, dynamic free-shipping bars, and checkout address overrides.',
      ],
      clientPitchTip: 'Frame this as a two-for-one win: "Removing your third-party geolocation popup cuts render-blocking JavaScript, fixes your European SEO indexing, and stops trapping mobile ad clicks behind a wall."',
    },
    mistakes: [
      'Force-redirecting visitors by IP address without allowing a manual country override, breaking VPN users and Googlebot crawling.',
      'Translating only the homepage while leaving Product Pages, cart drawers, and checkout in English.',
      'Using cookies on a single URL instead of subfolder routing (/en-gb, /de-de), preventing search engines from indexing regional pages.',
    ],
    checklist: [
      'Configure Shopify Markets with subfolder paths (e.g., /en-gb, /de-de) and verify hreflang tags.',
      'Replace blocking geolocation popups with a slim, dismissible banner powered by browsing_context_suggestions.json.',
      'Include a native Liquid localization form in the footer or header for manual switching.',
      'Verify that free-shipping thresholds and theme copy update dynamically when the market changes.',
    ],
    furtherReading: [
      { title: 'Shopify Dev: Support Multiple Currencies & Languages', url: 'https://shopify.dev/docs/storefronts/themes/markets/multiple-currencies-languages' },
      { title: 'Google Search Central: Managing Multi-Regional and Multilingual Sites', url: 'https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites' },
      { title: 'Shopify Help: Setting up Shopify Markets', url: 'https://help.shopify.com/en/manual/markets' },
    ],
    simpleEnglish: {
      coreIdea: 'International shoppers buy more when your store greets them with their own currency, language, and clean regional URL—without trapping them in forced popups.',
      simplifiedTerms: [
        {
          term: 'Subfolder Routing',
          simpleMeaning: 'Giving each country its own path on your main website, like yourstore.com/de-de/ for Germany.',
          analogy: 'Like having clearly labeled aisles in one supermarket instead of building a brand-new store across town.',
        },
        {
          term: 'Geolocation Banner',
          simpleMeaning: 'A small bar at the top of the page that politely asks if you want to switch to your local country and currency.',
          analogy: 'Like a friendly greeter asking "Would you like a menu in German?" instead of locking the front door.',
        },
        {
          term: 'hreflang Tags',
          simpleMeaning: 'Hidden code tags that tell Google which version of a page belongs to which language and country.',
          analogy: 'Like postal codes on envelopes so the mail carrier delivers the German letter to Berlin and the English one to London.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Unlocalized stores feel foreign and untrustworthy; Shopify Markets lets one store feel local in every country.' },
        { heading: 'URL architecture: subfolders vs. subdomains vs. ccTLDs', simpleSummary: 'Use subfolders like /de-de/ to keep SEO strength on one domain and avoid cookie-only switching.' },
        { heading: 'The geolocation dilemma: polite banner vs. forced redirect', simpleSummary: 'Use a slim, dismissible banner instead of full-screen popups or forced IP redirects that hurt UX and SEO.' },
        { heading: 'Native Shopify country selector & Localization Discovery API', simpleSummary: 'Combine Liquid localization forms with browsing_context_suggestions.json for fast, app-free routing.' },
        { heading: 'Common traps and how the pros do it', simpleSummary: 'Translate PDPs (not just the homepage), remember banner dismissals, and never hardcode currency symbols.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Audit a real store\'s PDP in incognito mode to spot blocking popups, URL structure, and currency mismatches.' },
      ],
      keyTakeaway: 'Suggest the right market politely with subfolders and native Shopify tools—never trap shoppers or Googlebot with forced redirects.',
    },
  },

  // =========================================================================
  // LESSON 2: Multi-Currency Display Psychology & Rounding Rules
  // =========================================================================
  {
    id: 'm20-l2',
    moduleId: 'module-20',
    slug: 'multi-currency-display-psychology-rounding-rules',
    title: 'Multi-Currency Display Psychology & Rounding Rules',
    estimatedMinutes: 25,
    objectives: [
      'Explain why raw currency conversions (like €61.37) trigger foreign-store distrust and lower conversions.',
      'Configure Shopify Markets automatic price rounding rules and understand what they do—and do not—cover.',
      'Prevent checkout currency snap-back by processing in local presentment currency with Shopify Payments.',
      'Calculate FX buffers and fixed market prices to protect profit margins without hurting price clarity.',
    ],
    videoSource: {
      title: 'Shopify Multi-Currency Checkout – How to Offer Multiple Currencies',
      embedUrl: 'https://www.youtube-nocookie.com/embed/uiBLBX9HTRA',
      channel: 'Coding with Jan - Shopify Developer',
      duration: '12:49',
      description: 'Curated technical CRO masterclass from Coding with Jan - Shopify Developer covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['Shopify Multi', 'Currency Checkout', 'How to Offer Multiple Currencies'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Suppose you are shopping in London and you see a nice jacket priced at **£53.22**. Something immediately feels weird, right? Local UK brands price jackets at **£55.00** or **£54.95**—almost never £53.22.

That odd ending is called **decimal noise** (messy cents caused by multiplying a base price by a live foreign exchange rate). Even if shoppers cannot name it, their brain instantly reads £53.22 as: *"This is an overseas store. I am going to get hit with slow shipping, customs headaches, and a foreign transaction fee on my bank statement."*

Think of **price rounding rules** like tailoring a suit to fit the local room. The fabric (your product value) is the same, but clean endings like **€65.00**, **£55.00**, or **¥9,800** make the price look intentional, local, and trustworthy.

Just as important: the currency a shopper sees on the product page (**presentment currency**) must be the exact same currency they pay at checkout. Showing Euros on the storefront and snapping back to USD at checkout breaks trust right at the finish line.`,
        callout: {
          type: 'note',
          text: 'Zero-decimal currencies like Japanese Yen (JPY) or South Korean Won (KRW) never use cents. Showing ¥9,842.31 looks broken to a local shopper.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why does a converted price like €61.37 hurt conversion rates in Germany compared to €62.00 or €61.95?',
          options: [
            'Odd decimal endings signal an unlocalized foreign store and trigger fears of bank fees and customs delays.',
            'German banks automatically decline online payments that do not end in .00 or .95.',
            'Shoppers always assume prices ending in .37 are out of stock.',
            'Shopify cannot calculate VAT on prices that have uneven decimals.',
          ],
          correctIndex: 0,
          explanation: 'Messy converted decimals scream "foreign checkout," making shoppers worry about hidden foreign transaction fees, returns friction, and customs bills.',
          hint: 'What psychological signal does an awkward number like €61.37 send to a local buyer?',
        },
      },
      {
        heading: 'How Shopify Markets price rounding actually works',
        body: `In **Shopify Markets**, turning on **Price rounding** automatically rounds converted foreign prices *up* to the most common clean ending for each currency (for example, \`.00\` or \`.95\` in EUR/GBP, or the nearest hundred in JPY).

Before you enable it, know these four official Shopify rules so you are never surprised:
1. **Requires Shopify Payments** (or a supported primary multi-currency gateway like Adyen).
2. **Applies to product prices and shipping rates**, so your shipping options also look clean (e.g., €5.00 instead of €4.73).
3. **Does NOT apply to gift cards**—gift card denominations stay unrounded unless set manually.
4. **Preset denominators only on standard Markets:** Shopify automatically chooses the standard local denominator for each currency; you cannot type a custom interval like "always end in .88" in standard rounding settings.

**Important distinction: Rounding vs. Fixed Prices.**
Rounding cleans up the *ending*, but the underlying price still moves when **FX (Foreign Exchange)** rates change. If your US hoodie is $65 and the Euro moves significantly, a rounded price might shift from €62.00 one month to €64.00 the next. If you run printed ads, influencer codes, or want a rock-solid €65.00 price year-round, use **fixed market prices** (via Shopify Markets / Catalogs) for your top hero SKUs.

**Worked example (illustrative FX rate: 1 USD = 0.92 EUR):**
- Base US price: **$65.00 USD**
- Raw conversion: $65.00 × 0.92 = **€59.80** (awkward)
- With Shopify Markets rounding enabled (round up to nearest .00): **€60.00** (clean, local feel, and adds a small €0.20 buffer).`,
        callout: {
          type: 'shopify',
          text: 'In Shopify Admin, go to Markets → [Your Market] → Currency → Price rounding, then preview your converted catalog before pushing live.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Which statement about Shopify Markets automatic price rounding is TRUE?',
          options: [
            'It requires Shopify Payments (or supported multi-currency gateway), rounds product prices and shipping rates, and does not apply to gift cards.',
            'It locks your foreign prices permanently so exchange rate changes never move them.',
            'It works on any third-party payment gateway even when checkout reverts to USD.',
            'It only rounds product prices and leaves shipping rates as raw decimals.',
          ],
          correctIndex: 0,
          explanation: 'Per Shopify documentation, automatic price rounding requires Shopify Payments (or supported gateway), applies to products and shipping rates, excludes gift cards, and still moves with live FX rates unless you set fixed prices.',
          hint: 'Check what rounding applies to, what it excludes, and which payment processor it requires.',
        },
      },
      {
        heading: 'Preventing the checkout currency snap-back',
        body: `One of the worst conversion leaks in international ecommerce is the **currency snap-back**. Here is how it happens:
1. A merchant installs a cheap "currency converter" app from the app store.
2. The app uses JavaScript to visually rewrite \`$65.00\` into \`€60.00\` on the product page.
3. The shopper clicks Checkout—and suddenly the total snaps back to **$65.00 USD** with a tiny warning: *"Your order will be processed in USD. Your bank will convert this at daily rates."*

Shoppers abandon immediately because:
- They do not know the exact final amount their bank will charge.
- Many debit and credit cards add a **foreign transaction fee** (often 1%–3%) on non-local currency charges.
- It feels like a bait-and-switch.

**The fix: Native multi-currency checkout.**
When you use **Shopify Payments** with Markets enabled, Shopify charges the customer directly in their **presentment currency** (EUR, GBP, CAD, AUD, JPY, etc.) and settles the payout into your store's home bank account.

**Worked example (before vs. after trust microcopy):**
- **Before (Snap-back warning):** *"Note: Cart displays estimated EUR. All orders are billed in USD at checkout."*
- **After (Native Multi-Currency Checkout):** *"Prices shown and charged in EUR (€) — no foreign currency surprises at checkout."*`,
        callout: {
          type: 'warning',
          text: 'Delete visual-only currency switcher apps once you enable Shopify Payments multi-currency. Running both causes mismatched prices between your PDP, cart drawer, and checkout.',
        },
        practice: {
          type: 'scenario',
          question: 'A Canadian shopper browses a US store in CAD ($88.00 CAD), clicks Checkout, and sees the total switch to $65.00 USD. What is causing this?',
          options: [
            'The store is using a display-only currency converter (or a gateway without multi-currency checkout) instead of native Shopify Payments presentment currency.',
            'Shopify always converts Canadian dollars back to USD during checkout.',
            'The shopper\'s browser cleared its cookies when clicking the Checkout button.',
            'Price rounding rules automatically revert checkout to the store\'s default currency.',
          ],
          correctIndex: 0,
          explanation: 'Display-only converter apps or gateways that lack native multi-currency processing only change storefront text, forcing checkout to snap back to the store\'s default currency.',
          hint: 'What happens when a store changes currency text on the frontend without multi-currency payment processing?',
        },
      },
      {
        heading: 'Protecting margins: FX fees and price adjustments',
        body: `When you charge a customer in Euros and receive a payout in US Dollars, a **currency conversion fee** applies (Shopify Payments charges a small FX conversion fee—commonly around 1.5% in the US and up to 2% in other regions, depending on your store's country and plan). Exchange rates also fluctuate daily.

If you ignore those costs, international orders quietly eat into your profit margin. You have two clean ways to protect margin in Shopify Markets:

1. **Percentage price adjustment (FX buffer):** Add a modest market markup (for example, +2% to +5%) to cover currency conversion fees and FX swings, then let price rounding clean up the final number.
2. **Fixed market pricing:** Manually set exact local prices (e.g., $65 USD, €65 EUR, £55 GBP) for your key products so your marketing, margins, and psychological price points stay rock-solid.

**Worked example (margin math — illustrative):**
- Product base price: **$100.00 USD** (cost of goods + shipping = $55.00; target profit = $45.00)
- Live FX rate: **1 USD = 0.92 EUR**
- Currency conversion fee: **1.5%**
- **Step 1 (Raw conversion):** $100 × 0.92 = €92.00
- **Step 2 (Add 2% market adjustment to cover FX fee & swings):** €92.00 × 1.02 = €93.84
- **Step 3 (Apply rounding up to nearest .00):** **€94.00**
- **Net check:** €94.00 ÷ 0.92 ≈ $102.17 gross; minus 1.5% FX fee ($1.53) ≈ **$100.64 net payout**. Your $45 margin is completely protected, and the shopper sees a clean €94.00!`,
        callout: {
          type: 'tip',
          text: 'Always check whether local taxes (like 19%–21% EU VAT) are included in your regional price. If you include VAT in your EUR price, factor that into your market adjustment or fixed price.',
        },
        practice: {
          type: 'calculation',
          question: 'Illustrative example: A US store sells a backpack for $80 USD. The FX rate is 1 USD = 0.80 GBP. You add a 5% market adjustment for FX fees/buffer, then round up to the nearest £1.00. What price does the UK shopper see?',
          options: [
            '£68.00',
            '£64.00',
            '£67.20',
            '£84.00',
          ],
          correctIndex: 0,
          explanation: 'Step 1: $80 × 0.80 = £64.00. Step 2: Add 5% adjustment: £64.00 × 1.05 = £67.20. Step 3: Round up to nearest £1.00 = £68.00.',
          hint: 'Convert $80 to GBP first, multiply by 1.05, then round up to the next whole pound.',
        },
      },
      {
        heading: 'Common traps and how the pros do it',
        body: `Watch out for these subtle multi-currency bugs that cost brands sales every day:

1. **Discount codes and compare-at prices going messy:** If you set a fixed sale price in USD, check how the crossed-out "compare-at" price renders in EUR or JPY. Make sure your rounding rules keep both the original and sale prices clean.
2. **Stale prices in cart drawers and upsell apps:** Some third-party upsell widgets read a cached USD price and format it with a \`€\` symbol—turning $20 USD into €20 instead of the true market price. Always use Shopify's \`cart.currency\` and localized product JSON endpoints.
3. **Forgetting psychological thresholds across currencies:** Free shipping at **$75 USD** converts cleanly to roughly **£60 GBP** or **€70 EUR**, not **€69.14**. Set clean, market-specific free-shipping tiers in Shopify Shipping profiles.
4. **Hiding whether tax is included:** In the US, shoppers expect tax to be added at checkout. In the UK, EU, and Australia, shoppers expect the price on the product page to include VAT/GST. Pair clean rounded prices with a clear tax note (which we will dive into in Lesson 4).

**How the pros do it:** Pros maintain a one-page "Market Pricing Sheet" listing each top market's currency, FX buffer %, rounding setting, fixed hero-SKU prices, and clean free-shipping threshold. They audit it once a quarter—not every day—so pricing stays consistent for returning customers.`,
        callout: {
          type: 'tip',
          text: 'Check your third-party cart upsell and bundle apps in EUR, GBP, and JPY before launching—upsell widgets are the #1 place currency formatting breaks.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'You notice your US free-shipping bar says "Free shipping over $75," and in Germany it displays "Free shipping over €68.42." What is the best CRO fix?',
          options: [
            'Configure a clean market-specific free-shipping threshold in EUR (e.g., €70) in your shipping profile and progress bar.',
            'Turn off free shipping for Germany so no odd numbers appear.',
            'Hardcode "$75" for all countries so the number stays round.',
            'Round the cart subtotal down at checkout to match €68.42.',
          ],
          correctIndex: 0,
          explanation: 'Setting a clean local threshold like €70 (or €75) in both your shipping rates and your cart progress bar removes decimal noise and feels native to German shoppers.',
          hint: 'How can you make the shipping threshold feel as clean as a rounded product price?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Here is your multi-currency playbook in four bullets:
- **Kill decimal noise:** Enable Shopify Markets price rounding so foreign prices end cleanly (e.g., €65.00 instead of €61.37).
- **Charge in local currency:** Use Shopify Payments so shoppers pay in the exact currency they browsed—no USD snap-back at checkout.
- **Protect your margin:** Combine a small market adjustment (or fixed pricing on hero SKUs) with rounding so FX conversion fees do not erode profit.
- **Audit every touchpoint:** Check product pages, compare-at prices, shipping rates, free-shipping bars, and upsell widgets in every active currency.

**Try it yourself (10-minute pricing check):**
Take three products from a store you work on (a low-price item, a hero item, and a bundle). Look up today's USD-to-EUR and USD-to-GBP exchange rates. Calculate:
1. The raw converted price (notice how messy it looks).
2. The price with a +3% FX buffer rounded up to the nearest .00.
3. A clean free-shipping threshold for each market (US, UK, EU) that sits ~15% above your hero item's price.`,
        practice: {
          type: 'multiple-choice',
          question: 'When should a brand use Fixed Market Prices instead of relying only on dynamic FX conversion + rounding?',
          options: [
            'When running local ad campaigns or wanting hero SKUs to stay at exact psychological price points (like €65.00) despite FX swings.',
            'When the store does not use Shopify Payments and wants to disable checkout.',
            'Only when selling digital gift cards in the store\'s home currency.',
            'Never—fixed market prices are disallowed in Shopify Markets.',
          ],
          correctIndex: 0,
          explanation: 'Dynamic conversion + rounding cleans up endings, but prices still shift when FX rates move. Fixed market prices lock exact local price points for hero SKUs and local campaigns.',
          hint: 'What happens to a dynamically rounded price if the exchange rate shifts by 5% next month?',
        },
      },
    ],
    visualExample: {
      id: 'm20-l2-visual',
      badge: 'Multi-Currency Pricing',
      title: 'Raw FX Decimal Noise vs. Rounded Native Checkout',
      brandScenario: 'A US DTC footwear brand selling a $120 sneaker to shoppers in Germany and the UK.',
      hypothesis: 'Enabling Shopify Markets rounding rules and native EUR/GBP checkout via Shopify Payments will remove foreign-store anxiety and lift checkout completion.',
      visualType: 'international',
      metrics: [
        { label: 'Storefront Price Clarity', before: '€110.43 (raw FX)', after: '€115.00 (rounded)', lift: 'Native domestic feel', isPositive: true },
        { label: 'Checkout Currency', before: 'Snaps back to $120 USD', after: 'Charged in €115.00 EUR', lift: 'Zero bank FX fear', isPositive: true },
        { label: 'Free Shipping Bar', before: 'Free over €69.14', after: 'Free over €75.00', lift: 'Clean local threshold', isPositive: true },
      ],
      baseline: {
        title: 'Display-Only Converter App',
        tag: 'Trust Leak',
        description: 'Frontend script converts USD dynamically with messy decimals, then reverts to USD at checkout.',
        elements: [
          { label: 'Runner Sneaker — €110.43', subtext: 'Raw live FX conversion', type: 'price', variant: 'danger', highlight: true },
          { label: 'Billed in USD ($120.00) at checkout', type: 'alert', variant: 'warning' },
          { label: 'Add €18.71 more for free shipping', type: 'progress', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Odd decimals (€110.43) signal an overseas store immediately.',
          'Checkout currency snap-back creates fear of hidden bank FX fees.',
          'Unclean shipping bar math distracts from the purchase.',
        ],
      },
      optimized: {
        title: 'Shopify Payments + Rounding Rules',
        tag: 'Local-First UX',
        description: 'Native presentment currency with automatic rounding and guaranteed EUR checkout.',
        elements: [
          { label: 'Runner Sneaker — €115.00', subtext: 'VAT included • Clean local ending', type: 'price', variant: 'success', highlight: true },
          { label: 'Charged in EUR (€) — No FX surprises', type: 'badge', variant: 'success' },
          { label: 'You unlocked Free EU Shipping (€75+)', type: 'progress', variant: 'success' },
        ],
        critiqueOrBenefits: [
          'Matches domestic European retail pricing conventions.',
          'Shoppers pay the exact EUR amount they saw on the PDP.',
          'Small FX buffer protects merchant margin without hurting conversion.',
        ],
      },
      keyTakeaways: [
        'Enable Shopify Markets price rounding to remove messy decimal endings.',
        'Process checkout in local presentment currency using Shopify Payments.',
        'Use fixed prices for hero SKUs when running localized ad campaigns.',
      ],
      developerNotes: 'Verify cart drawer and upsell apps read Shopify.currency.active and localized money formats rather than hardcoding USD strings.',
    },
    deepDive: {
      title: 'Multi-Currency Pricing Architecture & Margin Protection',
      overview: 'Winning international markets requires balancing behavioral pricing psychology (clean endings, zero checkout snap-back) with financial discipline (covering FX conversion fees, exchange rate volatility, and local VAT/GST).',
      realWorldScenario: 'A home-goods brand expanded into the UK and EU using a display-only currency app. Checkout abandonment from European sessions was dramatically higher than domestic US sessions because carts snapped back to USD at checkout. Migrating to Shopify Payments multi-currency, enabling automatic price rounding, and adding a 3% FX buffer with fixed prices on their top 10 SKUs eliminated checkout snap-back and stabilized net international margins.',
      technicalPlaybook: [
        'Audit checkout behavior in each target country to confirm presentment currency matches checkout currency.',
        'Remove legacy frontend-only currency switcher apps and rely on Shopify Markets native multi-currency.',
        'Enable Price Rounding in Shopify Markets for every active currency and preview both product and shipping prices.',
        'Calculate market-level FX buffers (typically 2%–5%) or set fixed catalog prices for hero SKUs advertised in paid media.',
        'Update cart progress bars, bundle builders, and email templates to render localized currency thresholds dynamically.',
      ],
      clientPitchTip: 'Show the client a screenshot of their own checkout snapping from €61.37 back to $65.00 USD: "Right now, every European shopper hits a surprise currency switch at the exact moment they pull out their wallet."',
    },
    mistakes: [
      'Displaying raw unrounded conversion prices like €61.37 or ¥14,281.42 that scream "foreign store."',
      'Using display-only currency switcher apps that change storefront text while snapping checkout back to USD.',
      'Forgetting to account for FX conversion fees or local VAT/GST when setting international market prices.',
    ],
    checklist: [
      'Enable automatic price rounding in Shopify Markets for every active international currency.',
      'Verify via a test checkout that customers are charged in their selected local currency.',
      'Remove any display-only currency converter apps that conflict with Shopify Payments.',
      'Set clean, market-specific free-shipping thresholds (e.g., £60, €70) instead of raw USD conversions.',
    ],
    furtherReading: [
      { title: 'Shopify Help: Price Rounding in Local Currencies', url: 'https://help.shopify.com/en/manual/international/pricing/rounding' },
      { title: 'Shopify Help: International Pricing & Managed Markets', url: 'https://help.shopify.com/en/manual/markets/managed-markets/adaptive-pricing' },
      { title: 'Shopify Dev: Support Multiple Currencies & Languages', url: 'https://shopify.dev/docs/storefronts/themes/markets/multiple-currencies-languages' },
    ],
    simpleEnglish: {
      coreIdea: 'Clean, rounded local prices—and charging that exact same currency at checkout—make international shoppers trust your store like a local brand.',
      simplifiedTerms: [
        {
          term: 'Decimal Noise',
          simpleMeaning: 'Awkward cents like €61.37 that happen when a store multiplies a dollar price by a daily exchange rate.',
          analogy: 'Like a coffee shop charging $4.17 instead of $4.25—it immediately looks strange and automated.',
        },
        {
          term: 'Presentment Currency',
          simpleMeaning: 'The local currency shown to the shopper on the website and charged at checkout (like Euros for Germany).',
          analogy: 'Like paying in Euros at a Paris café instead of being handed a bill in US Dollars.',
        },
        {
          term: 'FX Buffer',
          simpleMeaning: 'A small percentage added to international prices to cover bank exchange fees and daily rate changes.',
          analogy: 'Like packing a small umbrella margin so a sudden exchange-rate rainstorm does not soak your profits.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Odd converted decimals trigger foreign-store distrust; clean local prices feel safe and familiar.' },
        { heading: 'How Shopify Markets price rounding actually works', simpleSummary: 'Rounding requires Shopify Payments, cleans up product and shipping prices, and excludes gift cards.' },
        { heading: 'Preventing the checkout currency snap-back', simpleSummary: 'Avoid display-only apps that flip back to USD at checkout; process directly in local currency.' },
        { heading: 'Protecting margins: FX fees and price adjustments', simpleSummary: 'Combine a modest FX buffer (or fixed prices on hero SKUs) with rounding to protect profit.' },
        { heading: 'Common traps and how the pros do it', simpleSummary: 'Fix messy compare-at prices, broken upsell widgets, and unrounded free-shipping bars.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Practice converting, buffering, and rounding three SKUs plus setting clean shipping tiers.' },
      ],
      keyTakeaway: 'Never show messy converted decimals or snap checkout back to USD—use rounded local prices charged in the shopper\'s own currency.',
    },
  },

  // =========================================================================
  // LESSON 3: Alternative Local Payment Methods: iDEAL, Klarna, PIX & GCC COD
  // =========================================================================
  {
    id: 'm20-l3',
    moduleId: 'module-20',
    slug: 'alternative-local-payment-methods-global-cro',
    title: 'Alternative Local Payment Methods: iDEAL, Klarna, PIX & GCC Cash-on-Delivery',
    estimatedMinutes: 30,
    objectives: [
      'Explain why credit-card-only checkouts fail in major international markets across Europe, Latin America, and the Middle East.',
      'Identify the dominant local payment methods (LPMs) in key regions—including the iDEAL-to-Wero transition, Klarna, PIX, and Mada/COD.',
      'Enable local payment methods natively in Shopify Payments and surface their trust badges early in the shopping funnel.',
      'Reduce Return-to-Origin (RTO) losses on Cash-on-Delivery (COD) orders without killing legitimate demand.',
    ],
    videoSource: {
      title: 'How to Set Up Cash on Delivery on Shopify',
      embedUrl: 'https://www.youtube-nocookie.com/embed/keD6aCLal0E',
      channel: 'CrisDrop',
      duration: '8:01',
      description: 'Curated technical CRO masterclass from CrisDrop covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['How to Set Up Cash on Delivery on Shopify'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `In the United States, Visa, Mastercard, and American Express feel universal. So many US brands launch in Europe, Brazil, or Saudi Arabia with only a credit card box at checkout—and wonder why almost nobody finishes buying.

Here is the truth: **in many huge ecommerce markets, most shoppers do not use credit cards online.** They prefer **Local Payment Methods (LPMs)**—regional bank-transfer rails, domestic debit networks, Buy Now Pay Later (BNPL) invoices, or even paying cash at the doorstep.

Think of payment methods like electrical plugs. Your product might be brilliant, but if you bring a US three-prong plug to Amsterdam or São Paulo without the right adapter, nothing turns on.

Adding the right local payment methods is one of the fastest, highest-leverage CRO wins in international ecommerce because you are meeting shoppers with the exact wallet or bank app already on their phone.`,
        callout: {
          type: 'note',
          text: 'Payment preference is cultural and infrastructural, not just a "nice to have." In several countries, many shoppers literally do not own an international credit card.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why does a credit-card-only checkout struggle in markets like the Netherlands, Germany, Brazil, and Saudi Arabia?',
          options: [
            'Most local shoppers rely on regional bank transfers, domestic debit networks, BNPL invoices, or COD rather than international credit cards.',
            'Visa and Mastercard are legally banned for online shopping outside North America.',
            'Credit card forms cannot load on mobile browsers outside the United States.',
            'Shopify Payments disables credit cards whenever Shopify Markets is turned on.',
          ],
          correctIndex: 0,
          explanation: 'Payment habits vary dramatically by region. Many international buyers prefer local account-to-account bank payments, domestic debit cards, BNPL, or COD—and may not even carry a credit card.',
          hint: 'Think of the electrical plug analogy—why won\'t a US-only checkout work everywhere?',
        },
      },
      {
        heading: 'Regional payment map (updated for 2026)',
        body: `Before entering a market, map how locals actually pay. Here are four high-impact regions and their current payment landscape:

- **Netherlands & Europe — iDEAL | Wero:** For years, **iDEAL** (instant bank-to-bank transfer) has been the undisputed #1 online payment method in the Netherlands. As of 2026, iDEAL is actively transitioning into **Wero** (a pan-European digital wallet backed by the European Payments Initiative, or EPI), with major Dutch banks rolling out **iDEAL | Wero** co-branding ahead of the planned full standalone iDEAL phase-out by the end of 2027. If you sell to the Netherlands, supporting **iDEAL | Wero** is non-negotiable.
- **Germany, Austria & Nordics — Klarna & local bank rails:** Many German shoppers dislike revolving credit card debt. **Klarna** (Pay Later / invoice billing, Pay in 3, and direct bank transfer—which absorbed Sofort) is a massive conversion driver, alongside local rails like **Bancontact** in Belgium, **EPS** in Austria, and **TWINT** in Switzerland.
- **Brazil — PIX:** Regulated by the Central Bank of Brazil, **PIX** lets shoppers pay instantly via QR code or copy-paste key straight from their banking app. It avoids high credit card decline rates and has become a dominant online checkout method in Brazil.
- **GCC (Saudi Arabia & UAE) — Mada, Tabby/Tamara & COD:** In Saudi Arabia, **Mada** is the national debit card network and essential for local card acceptance. Regional BNPL wallets (**Tabby**, **Tamara**) and **Cash on Delivery (COD)** also play a major role across the GCC.

**Worked example (diagnostic):**
Suppose your GA4 funnel shows Dutch shoppers add to cart at 9% (healthy!) but only 12% of checkout starters finish paying (far below your 50% US benchmark). Before redesigning your product page, check checkout payment options—missing **iDEAL | Wero** is almost certainly the bottleneck.`,
        callout: {
          type: 'tip',
          text: 'In Europe, watch the iDEAL | Wero co-branding transition closely. If you use Shopify Payments or major PSPs like Stripe, the co-branded checkout flow updates automatically.',
        },
        practice: {
          type: 'scenario',
          question: 'You are auditing a Shopify store launching in the Netherlands and Brazil. Which pair of local payment methods is the top priority to enable?',
          options: [
            'iDEAL | Wero for the Netherlands and PIX for Brazil.',
            'Mada for the Netherlands and Cash on Delivery for Brazil.',
            'American Express for the Netherlands and EPS for Brazil.',
            'TWINT for the Netherlands and Bancontact for Brazil.',
          ],
          correctIndex: 0,
          explanation: 'iDEAL | Wero is the dominant instant bank payment rail in the Netherlands, while PIX is the central-bank instant QR/key payment rail dominating Brazilian ecommerce.',
          hint: 'Match each country to its primary account-to-account instant payment system.',
        },
      },
      {
        heading: 'Enabling LPMs cleanly in Shopify & showing badges early',
        body: `Enabling local payment methods in checkout is only half the job. Shoppers need to know you accept their preferred method **before** they spend time typing their address.

**Step 1: Toggle native LPMs in Shopify Payments.**
In Shopify Admin (**Settings → Payments → Shopify Payments**), you can enable supported local payment methods (such as **iDEAL | Wero**, **Bancontact**, **Klarna**, **EPS**, and others depending on your store's region) without installing clunky redirect gateways. Shopify automatically shows the right options at checkout based on the shopper's currency and shipping country.

**Step 2: Surface payment badges on the PDP and footer.**
In Liquid, \`shop.enabled_payment_types\` outputs the payment icons active on your store, and you can also conditionally highlight key local methods using \`localization.country.iso_code\` right below the Add to Cart button.

**Worked example (runnable Liquid trust strip under Add to Cart):**`,
        code: `{% comment %} snippets/local-payment-badges.liquid {% endcomment %}
<div class="local-payment-trust" aria-label="Accepted local payment methods">
  {% case localization.country.iso_code %}
    {% when 'NL' %}
      <span class="trust-pill">Pay easily with iDEAL | Wero, Klarna &amp; Cards</span>
    {% when 'DE' %}
      <span class="trust-pill">Pay later with Klarna • Direct Bank • Cards</span>
    {% when 'SA' %}
      <span class="trust-pill">Mada, Apple Pay, Tabby &amp; Cash on Delivery</span>
    {% else %}
      <span class="trust-pill">Secure local checkout with major wallets &amp; cards</span>
  {% endcase %}

  <ul class="payment-icons-list">
    {% for type in shop.enabled_payment_types %}
      <li>{{ type | payment_type_svg_tag: class: 'payment-icon' }}</li>
    {% endfor %}
  </ul>
</div>`,
        language: 'liquid',
        callout: {
          type: 'shopify',
          text: 'Shopify Payments local payment methods only appear at checkout when the order is priced in a currency that method supports (for example, EUR for iDEAL | Wero and Bancontact).',
        },
        practice: {
          type: 'code',
          question: 'You enabled iDEAL | Wero in Shopify Payments, but Dutch shoppers still do not see it at checkout. What is the most common configuration mistake?',
          options: [
            'The Netherlands market is still charging in USD instead of EUR, and iDEAL | Wero requires EUR presentment currency.',
            'You forgot to put the iDEAL logo in the website header.',
            'iDEAL only works on desktop browsers, not mobile phones.',
            'You need to disable Visa and Mastercard before iDEAL will appear.',
          ],
          correctIndex: 0,
          explanation: 'Local payment methods require their supported local currency at checkout. If the shopper is being charged in USD instead of EUR, EUR-only methods like iDEAL | Wero will not display.',
          hint: 'Which currency does a European bank transfer rail require at checkout?',
        },
      },
      {
        heading: 'Managing Cash on Delivery (COD) and Return-to-Origin (RTO)',
        body: `In parts of the Middle East (MENA), South Asia, and Southeast Asia, **Cash on Delivery (COD)**—paying the courier when the box arrives—is still widely expected, especially by first-time buyers who do not yet trust a new brand.

Here is the catch: **COD inflates your storefront conversion rate, but can wreck your profit.** Because placing a COD order requires zero money upfront, impulse orders and fake addresses spike. When the courier arrives, the buyer refuses the box or does not answer the phone. The parcel gets shipped back to your warehouse—a loss called **RTO (Return to Origin)**, where you pay outbound shipping, return shipping, and tied-up inventory costs.

**Worked example (illustrative COD profit math):**
Suppose a brand in the GCC gets **100 COD orders** at **$60 AOV** (product cost $20, round-trip shipping on refused parcels $12):
- **Without COD protection (30% RTO):** 70 orders delivered, 30 refused.
  - Delivered gross margin: 70 × ($60 − $20 − $6 outbound ship) = $2,380
  - Refused parcel losses: 30 × $12 round-trip shipping = −$360
  - Net before ad spend: **$2,020**
- **With smart COD CRO (15% RTO + prepaid nudge):**
  1. **Automated WhatsApp / SMS confirmation** right after checkout (*"Reply YES to confirm your address & dispatch"*). Unconfirmed orders are held before shipping.
  2. **Prepaid incentive** at checkout (*"Pay now with Mada / Apple Pay and get free express shipping or 5% off"*).
  3. **Small COD handling fee** (clearly disclosed) to deter casual non-buyers while keeping COD available for genuine shoppers.

Result: Fewer wasted shipments, higher *delivered* conversion rate, and healthier cash flow.`,
        callout: {
          type: 'warning',
          text: 'Never judge a COD market by "Checkout Conversion Rate" alone. Track Delivered Order Rate (orders paid and kept ÷ sessions) so RTO does not fool your analytics.',
        },
        practice: {
          type: 'calculation',
          question: 'Illustrative example: A store receives 200 COD orders. Each refused parcel (RTO) costs $10 in wasted round-trip shipping. Adding WhatsApp order confirmation cuts RTO from 30% down to 15%. How much shipping money does that save?',
          options: [
            '$300 saved',
            '$150 saved',
            '$600 saved',
            '$30 saved',
          ],
          correctIndex: 0,
          explanation: 'At 30% RTO: 60 refused parcels × $10 = $600 wasted. At 15% RTO: 30 refused parcels × $10 = $300 wasted. Savings = $600 − $300 = $300.',
          hint: 'Find the number of refused parcels before (30% of 200) and after (15% of 200), then multiply the difference by $10.',
        },
      },
      {
        heading: 'Common traps and how the pros do it',
        body: `Here are the mistakes that quietly drain international checkout revenue:

1. **Hiding local payment logos until the final checkout step:** If a German shopper never sees Klarna mentioned on the PDP or cart drawer, they may leave before ever clicking Checkout.
2. **Showing irrelevant badges everywhere:** Plastering iDEAL, PIX, Mada, and Boleto logos on a US shopper's product page creates visual clutter and makes the store look confusing. Show only the badges relevant to \`localization.country.iso_code\`.
3. **Forgetting mobile express wallets:** Globally, **Apple Pay**, **Google Pay**, and **Shop Pay** slash mobile form-filling time—especially when paired with local debit cards (like Mada inside Apple Pay in Saudi Arabia).
4. **Not segmenting GA4 checkout conversion by country + payment method:** A blended 2.5% store conversion rate can hide a 3.8% US checkout rate and a 0.9% Dutch checkout rate caused by a missing payment rail.

**How the pros do it:** Pros build a quarterly "Payment Coverage Matrix" across their top 10 revenue countries. For each country, they check: (1) local currency enabled, (2) #1 local payment method active, (3) PDP trust pill localized, and (4) checkout-to-purchase completion rate vs. the domestic benchmark.`,
        callout: {
          type: 'tip',
          text: 'Compare "Checkout Started → Purchase Completed" rate by country in GA4. A sharp drop at the payment step in one specific country almost always points to a missing local payment method.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why should you display local payment badges conditionally by country instead of showing every global payment logo to all visitors?',
          options: [
            'Showing only locally relevant payment options builds instant familiarity without cluttering the PDP with unfamiliar foreign logos.',
            'Liquid throws a syntax error if you render more than three payment icons.',
            'Google penalizes pages that mention more than one payment brand.',
            'Shopify Payments only allows one payment method per store.',
          ],
          correctIndex: 0,
          explanation: 'Localized trust strips keep the Product Page clean and immediately reassure each visitor that their own preferred payment method is accepted.',
          hint: 'Would a US shopper feel reassured or confused by seeing iDEAL, Boleto, and EPS logos under Add to Cart?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Key takeaways from this lesson:
- **Credit cards are not universal:** Match each region's top payment rails—**iDEAL | Wero** (Netherlands), **Klarna** (Germany/Nordics), **PIX** (Brazil), and **Mada/Tabby/COD** (GCC).
- **Currency unlocks LPMs:** Local payment methods in Shopify Payments only appear when the shopper checks out in the matching local currency.
- **Show badges early:** Surface localized payment trust pills below the Add to Cart button using \`localization.country.iso_code\`.
- **Optimize COD for delivered orders:** Pair Cash on Delivery with WhatsApp/SMS verification and prepaid incentives to control Return-to-Origin (RTO) losses.

**Try it yourself (10-minute payment audit):**
Open GA4 (or pick a sample international store) and list its top 3 non-US traffic countries. For each country:
1. Research the #1 local payment method used there today.
2. Check if the store's Product Page mentions it above or below the Add to Cart button.
3. Go to checkout with a test address in that country and confirm whether that payment option actually appears.`,
        practice: {
          type: 'multiple-choice',
          question: 'Which metric best measures true profitability when running Cash on Delivery (COD) in a market like Saudi Arabia or the UAE?',
          options: [
            'Delivered & Paid Order Rate (accounting for Return-to-Origin refusals), not just raw checkout conversion rate.',
            'Add-to-Cart rate on desktop only.',
            'Total number of COD orders placed, ignoring refusals.',
            'Homepage bounce rate before checkout.',
          ],
          correctIndex: 0,
          explanation: 'Because COD requires no upfront payment, raw checkout conversion looks artificially high. Measuring delivered and paid orders accounts for RTO refusals and shipping losses.',
          hint: 'If 35% of COD parcels come back refused, why is raw checkout conversion misleading?',
        },
      },
    ],
    visualExample: {
      id: 'm20-l3-visual',
      badge: 'Localized Payments UX',
      title: 'Credit-Card-Only PDP vs. Localized Payment Trust Strip',
      brandScenario: 'A lifestyle brand advertising to shoppers in the Netherlands and Germany.',
      hypothesis: 'Activating iDEAL | Wero and Klarna in Shopify Payments and surfacing country-specific payment badges below the Add to Cart button will increase checkout completion for European shoppers.',
      visualType: 'international',
      metrics: [
        { label: 'Payment Method Fit (NL)', before: 'Visa / Mastercard only', after: 'iDEAL | Wero + Klarna + Cards', lift: 'Matches local habit', isPositive: true },
        { label: 'Pre-Checkout Reassurance', before: 'No local badges on PDP', after: 'Localized trust strip under CTA', lift: 'Reduces checkout anxiety', isPositive: true },
        { label: 'Checkout Currency Match', before: 'USD fallback', after: 'Native EUR enabled', lift: 'Unlocks EU bank rails', isPositive: true },
      ],
      baseline: {
        title: 'US-Centric Checkout Signals',
        tag: 'High Drop-Off',
        description: 'PDP shows only US credit card logos and offers no local bank transfer or BNPL options.',
        elements: [
          { label: 'Add to Cart — €65.00', type: 'button', variant: 'primary' },
          { label: 'Accepted: Visa • Mastercard • Amex', subtext: 'No iDEAL | Wero or Klarna shown', type: 'badge', variant: 'danger', highlight: true },
          { label: 'Checkout Step: Enter 16-digit card number', type: 'alert', variant: 'warning' },
        ],
        critiqueOrBenefits: [
          'Dutch shoppers looking for iDEAL | Wero abandon at the payment step.',
          'German shoppers hesitant to use credit cards leave before paying.',
          'Zero pre-checkout reassurance on the Product Page.',
        ],
      },
      optimized: {
        title: 'Market-Aware Local Payment UX',
        tag: 'High Trust',
        description: 'PDP dynamically displays the shopper\'s local payment rails and enables them natively in Shopify Payments.',
        elements: [
          { label: 'Add to Cart — €65.00', type: 'button', variant: 'success' },
          { label: 'Pay with iDEAL | Wero, Klarna & Apple Pay', subtext: 'Dynamically tailored for NL market', type: 'badge', variant: 'success', highlight: true },
          { label: 'Instant Bank App Confirmation at Checkout', type: 'pill', variant: 'info' },
        ],
        critiqueOrBenefits: [
          'Instant recognition of familiar local payment options before checkout.',
          'Zero third-party redirect lag thanks to native Shopify Payments.',
          'Clean, uncluttered UI showing only relevant regional methods.',
        ],
      },
      keyTakeaways: [
        'Enable local payment methods natively in Shopify Payments and match them to local currency.',
        'Display country-specific payment trust pills below the Add to Cart CTA.',
        'Monitor checkout-to-purchase completion by country to spot missing rails.',
      ],
      developerNotes: 'Use localization.country.iso_code in Liquid to conditionally render local payment messaging without cluttering other markets.',
    },
    deepDive: {
      title: 'Global Payment Rail Optimization & COD Risk Engineering',
      overview: 'Payment localization is often the single largest untapped conversion lever in cross-border ecommerce. Pairing native Shopify Payments LPMs with early PDP trust signaling and COD RTO controls turns high-intent international traffic into profitable delivered orders.',
      realWorldScenario: 'A DTC apparel store scaling into the Netherlands, Germany, and Saudi Arabia saw strong add-to-cart rates but weak checkout completion in Europe and high RTO losses in Saudi Arabia. Enabling iDEAL | Wero and Klarna in EUR, adding localized payment badges under the Add to Cart button, and implementing WhatsApp COD verification plus a 5% Mada/Apple Pay prepaid incentive lifted European checkout completion and cut GCC RTO waste.',
      technicalPlaybook: [
        'Segment GA4 checkout completion rates by Country to pinpoint payment-step drop-offs.',
        'Enable region-specific LPMs in Shopify Payments (iDEAL | Wero, Klarna, Bancontact, EPS, TWINT) and verify local currency matching.',
        'Add a conditional Liquid trust strip beneath the Add to Cart CTA using localization.country.iso_code.',
        'For COD markets, deploy automated WhatsApp/SMS address confirmation before fulfillment and offer a prepaid discount or free express shipping for Mada/Apple Pay.',
        'Track Delivered Order Rate and net margin by payment method—not just raw checkout conversion.',
      ],
      clientPitchTip: 'Open the client\'s GA4 checkout funnel filtered by Netherlands or Germany: "Your ads and product page are working—shoppers are adding to cart, then walking away at the payment step because their local payment method isn\'t there."',
    },
    mistakes: [
      'Expecting Dutch, German, or Brazilian shoppers to pay with international credit cards when they rely on iDEAL | Wero, Klarna, or PIX.',
      'Enabling local payment methods in Shopify Payments without charging in the required local currency (causing them to stay hidden at checkout).',
      'Offering Cash on Delivery without WhatsApp/SMS verification or prepaid incentives, leading to costly Return-to-Origin (RTO) refusals.',
    ],
    checklist: [
      'Activate relevant local payment methods (iDEAL | Wero, Klarna, Bancontact, etc.) in Shopify Payments for European markets.',
      'Ensure each market checks out in the local currency required by its payment methods.',
      'Render country-specific payment trust badges below the Add to Cart button and in the footer.',
      'Track Delivered Order Rate alongside checkout conversion in any market offering Cash on Delivery.',
    ],
    furtherReading: [
      { title: 'Shopify Help: Local Payment Methods with Shopify Payments', url: 'https://help.shopify.com/en/manual/payments/shopify-payments/local-payment-methods' },
      { title: 'Stripe: Global Payment Methods Guide', url: 'https://stripe.com/guides/payment-methods-guide' },
      { title: 'Shopify Help: Setting up Shopify Markets', url: 'https://help.shopify.com/en/manual/markets' },
    ],
    simpleEnglish: {
      coreIdea: 'Different countries pay in different ways—offering each region\'s favorite local payment method removes the biggest barrier at checkout.',
      simplifiedTerms: [
        {
          term: 'Local Payment Method (LPM)',
          simpleMeaning: 'A popular payment system used in a specific country or region, like iDEAL | Wero in the Netherlands or PIX in Brazil.',
          analogy: 'Like bringing the right travel plug adapter so your charger actually fits the local wall socket.',
        },
        {
          term: 'Return to Origin (RTO)',
          simpleMeaning: 'When a Cash-on-Delivery package is refused at the doorstep and has to be shipped back to the store.',
          analogy: 'Like baking and delivering a pizza, only for nobody to answer the door—you lose both the food and the delivery cost.',
        },
        {
          term: 'iDEAL | Wero',
          simpleMeaning: 'The Netherlands\' dominant instant bank payment system, which is transitioning into the European Wero digital wallet.',
          analogy: 'Like a local highway getting upgraded into a Europe-wide expressway while keeping the same easy on-ramp.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Credit cards are not universal; matching local payment habits unlocks immediate international sales.' },
        { heading: 'Regional payment map (updated for 2026)', simpleSummary: 'Key rails include iDEAL | Wero (NL), Klarna (DE/Nordics), PIX (Brazil), and Mada/Tabby/COD (GCC).' },
        { heading: 'Enabling LPMs cleanly in Shopify & showing badges early', simpleSummary: 'Toggle LPMs in Shopify Payments, match the local currency, and show localized badges on the PDP.' },
        { heading: 'Managing Cash on Delivery (COD) and Return-to-Origin (RTO)', simpleSummary: 'Use WhatsApp confirmation and prepaid perks to reduce refused COD parcels and protect margins.' },
        { heading: 'Common traps and how the pros do it', simpleSummary: 'Avoid global logo clutter, enable Apple/Google Pay, and segment GA4 checkout rates by country.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Audit a store\'s top 3 international markets to see if their #1 local payment method appears on PDP and checkout.' },
      ],
      keyTakeaway: 'Turn on each market\'s #1 local payment method in its local currency, show the badge on the PDP, and protect COD orders with confirmation.',
    },
  },

  // =========================================================================
  // LESSON 4: International Duty, Tax & Shipping Transparency: DDP vs DDU
  // =========================================================================
  {
    id: 'm20-l4',
    moduleId: 'module-20',
    slug: 'international-duty-tax-shipping-ddp-vs-ddu',
    title: 'International Duty, Tax & Shipping Transparency: DDP vs DDU',
    estimatedMinutes: 25,
    objectives: [
      'Contrast Delivered Duty Paid (DDP) and Delivered Duty Unpaid (DDU / DAP) and explain why surprise doorstep fees destroy repeat purchases.',
      'Explain how recent 2025–2026 US, EU, and UK de minimis and customs reforms make upfront duty collection essential.',
      'Configure DDP duties and import taxes using Shopify Markets or Shopify Managed Markets (powered by Global-e).',
      'Display clear tax-inclusive pricing (VAT/GST included) and Liquid tax notices for UK, EU, and Australian shoppers.',
    ],
    videoSource: {
      title: 'How to Set Up Duties and Import Taxes in Shopify for International Orders',
      embedUrl: 'https://www.youtube-nocookie.com/embed/QnzP2Vn37o8',
      channel: 'Ecom Mastery',
      duration: '12:29',
      description: 'Curated technical CRO masterclass from Ecom Mastery covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['How to Set Up Duties and Import Taxes in Shopify for International Orders'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine ordering a $120 jacket online. You pay, wait ten days, and get excited when the delivery van pulls up. Then the driver refuses to hand over the box unless you pay an extra **£38 customs and carrier handling fee** on the spot.

How do you feel? Cheated. Many shoppers refuse the package, file a credit card chargeback, and leave a 1-star review warning everyone else to stay away.

In international shipping, this comes down to two trade terms (**Incoterms**):
- **DDU (Delivered Duty Unpaid)** — officially called **DAP (Delivered at Place)**: You collect zero import duties or customs taxes at checkout. The customer gets hit with a surprise bill at the border or doorstep.
- **DDP (Delivered Duty Paid)**: You calculate and collect all import duties, tariffs, and local taxes upfront at checkout. The parcel clears customs smoothly and arrives with **zero surprise fees**.

Think of DDU like a restaurant that hands you a second bill in the parking lot after you already paid at the table. DDP is one honest, all-in bill up front—and it is the foundation of international trust.`,
        callout: {
          type: 'warning',
          text: 'DDU might make your checkout look slightly cheaper at first glance, but refused parcels, support tickets, chargebacks, and lost repeat customers make it far more expensive in the long run.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'What is the core difference between DDP (Delivered Duty Paid) and DDU / DAP (Delivered Duty Unpaid)?',
          options: [
            'DDP collects import duties and taxes upfront at checkout so there are no surprise delivery fees; DDU bills the customer at customs or the doorstep.',
            'DDP means the shopper picks up the package at the airport; DDU delivers to the home.',
            'DDP is only for domestic shipping; DDU is required for all international parcels.',
            'DDP waives all government customs taxes permanently.',
          ],
          correctIndex: 0,
          explanation: 'With DDP, duties and import taxes are paid upfront at checkout for seamless delivery. With DDU/DAP, the carrier or customs office demands payment from the buyer before releasing the parcel.',
          hint: 'Think about the restaurant analogy: do you pay one honest bill at the table or get surprised in the parking lot?',
        },
      },
      {
        heading: 'Why 2026 customs rules make DDP mandatory',
        body: `Years ago, many cross-border brands got away with shipping DDU because low-value parcels slipped under generous **de minimis thresholds** (the value limit below which a country lets imports enter duty-free).

**That era is over.** Major markets have dramatically tightened cross-border customs rules:
- **United States:** The historic **$800 Section 321 de minimis exemption** was suspended globally by US Customs and Border Protection (CBP), with permanent statutory repeal scheduled for July 2027. Low-value international parcels entering the US now face formal/informal customs entries and tariffs.
- **European Union:** The EU abolished its **€150 customs duty exemption**, introducing a temporary **€3 flat-rate customs duty** per item category starting July 1, 2026 (ahead of the full EU Customs Data Hub), alongside import VAT (often managed via **IOSS — Import One-Stop Shop**).
- **United Kingdom:** Goods valued at **£135 or less** currently collect UK VAT at the point of sale with duty relief, and the UK has formal plans to remove the £135 duty relief by October 2028.

**Worked example (illustrative total landed cost):**
A UK shopper buys a £140 wool coat from a US store:
- **Under DDU:** Shopper pays £140 + £15 shipping at checkout (£155). Two weeks later, the courier demands 12% duty + 20% VAT + £12 courier handling fee (~£55+ surprise). Shopper refuses the box.
- **Under DDP:** Checkout clearly shows the **Total Landed Cost** upfront (product + shipping + pre-paid duties/VAT) with a guarantee: *"All duties & taxes included — zero delivery fees."* The parcel sails straight through customs to their door.`,
        callout: {
          type: 'note',
          text: 'Accurate product data is now non-negotiable. Every cross-border SKU needs a valid Country of Origin and a Harmonized System (HS) code so customs calculations are right.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why can cross-border stores no longer rely on "small parcels slipping through duty-free" in 2026?',
          options: [
            'The US suspended the $800 de minimis exemption globally and the EU abolished its €150 duty exemption (with a €3 flat duty starting July 2026).',
            'Shipping carriers stopped delivering international packages under 5 kg.',
            'Shopify disabled international shipping for orders under $100.',
            'Customs offices only inspect packages shipped by sea freight.',
          ],
          correctIndex: 0,
          explanation: 'Both the US ($800 de minimis suspension) and the EU (abolition of the €150 duty exemption) have closed low-value duty-free loopholes, making upfront DDP collection critical.',
          hint: 'What happened to the US $800 and EU €150 duty-free thresholds?',
        },
      },
      {
        heading: 'Implementing DDP: Native Shopify Markets vs. Managed Markets',
        body: `Shopify gives you two main ways to offer DDP at checkout:

1. **Native Shopify Duties & Import Taxes (Standard Markets):** Available on eligible plans (such as Shopify Advanced and Plus). Shopify estimates and collects duties and import taxes at checkout based on your products' **HS codes** (6+ digit international product classification numbers) and **Country of Origin**.
   - *Critical step:* When you fulfill the order, you **must buy a DDP shipping label** (for example, via DHL Express or another DDP-enabled carrier) so the carrier bills *your account* for customs—otherwise the customer gets charged twice!
2. **Shopify Managed Markets (powered by Global-e):** Here, **Global-e acts as the Merchant of Record (MoR)**—meaning Global-e legally handles foreign tax registrations, local tax filings, guaranteed duty/tax calculation, and DDP shipping labels for you. You can even dynamically roll duties and taxes into your product prices (**duty-inclusive pricing**) so checkout has zero extra line-item shock.

**Worked example (choosing the right path):**
- **Brand A** sells to 2 countries (US + Canada), already has local tax registration, and uses DHL DDP labels → **Native Shopify Markets duties** keeps fees lower.
- **Brand B** wants to sell DDP to 35+ countries quickly without registering for VAT and filing tax returns in dozens of countries → **Shopify Managed Markets (Global-e)** removes the compliance headache.`,
        callout: {
          type: 'shopify',
          text: 'Never collect duties at checkout and then ship on a standard DDU/DAP label! Your customer will pay duties twice—once at checkout and again at the door.',
        },
        practice: {
          type: 'scenario',
          question: 'A merchant turns on native Shopify duty collection at checkout, collects €28 in duties from a French customer, and then ships the box using a standard DDU postal label. What happens?',
          options: [
            'French customs still bills the customer upon delivery, causing the customer to be double-charged.',
            'The postal service automatically reads the Shopify receipt and waives customs fees.',
            'Shopify refunds the €28 to the customer before the package leaves the warehouse.',
            'The package is upgraded to free express air freight.',
          ],
          correctIndex: 0,
          explanation: 'Collecting duties at checkout only works if you ship with a DDP label that routes the customs bill back to the merchant/carrier account. A standard DDU label still bills the recipient.',
          hint: 'How does the carrier know that duties were already paid at checkout?',
        },
      },
      {
        heading: 'VAT inclusivity & clear Liquid tax notices',
        body: `In the United States, shoppers are used to seeing pre-tax prices on the shelf and having sales tax added at checkout.

In the **European Union, the UK, and Australia**, the opposite is true: consumer law and everyday habit require **tax-inclusive pricing**. Shoppers expect the price on the Product Page (e.g., **€65.00**) to already include **VAT (Value Added Tax)** or **GST (Goods and Services Tax)**. If you show €54.00 on the PDP and suddenly jump to €65.00 at checkout, European shoppers feel tricked and abandon.

In Shopify Admin, enable **Include taxes in product prices** (or dynamic tax-inclusive pricing by market). Then display a clear, reassuring notice directly under the product price using Liquid's \`cart.taxes_included\` property.

**Worked example (runnable Liquid tax & duty reassurance block):**`,
        code: `{% comment %} snippets/product-tax-duty-notice.liquid {% endcomment %}
<div class="product__tax-duty-notice">
  {% if cart.taxes_included %}
    <span class="tax-badge tax-badge--included">
      {{ 'products.product.include_taxes' | t }}
    </span>
  {% endif %}

  {% if localization.country.iso_code != 'US' %}
    <span class="duty-badge">
      All duties &amp; import taxes calculated at checkout — zero surprise delivery fees.
    </span>
  {% endif %}
</div>`,
        language: 'liquid',
        callout: {
          type: 'tip',
          text: 'Pair your tax-included badge with an honest international delivery window in business days (e.g., "Tracked EU delivery: 4–6 business days"). Uncertainty kills cross-border conversion.',
        },
        practice: {
          type: 'code',
          question: 'Why does the Liquid snippet check `{% if cart.taxes_included %}` instead of hardcoding "VAT included" for every visitor?',
          options: [
            'Because US shoppers see tax-excluded prices while UK, EU, and Australian shoppers see tax-included prices based on market settings.',
            'Because Liquid does not allow plain English text outside of an if-statement.',
            'Because cart.taxes_included automatically removes VAT from the checkout total.',
            'Because Shopify hides product prices unless cart.taxes_included is checked.',
          ],
          correctIndex: 0,
          explanation: 'Shopify dynamically sets cart.taxes_included to true for tax-inclusive markets (like UK/EU/AU) and false for tax-exclusive markets (like the US), keeping your PDP copy accurate everywhere.',
          hint: 'Should a US shopper in New York see a "VAT included" badge?',
        },
      },
      {
        heading: 'Common traps and how the pros do it',
        body: `Even stores that turn on DDP still lose conversions if they miss these four details:

1. **Missing or generic HS codes:** Leaving HS codes blank causes wildly inaccurate duty estimates or parcels getting stuck in customs for weeks. Audit HS codes for every SKU before opening a market.
2. **Sticker shock at checkout when duties aren't mentioned early:** If a shopper only discovers a €25 duty line item on the final payment screen, they bounce. Mention *"Duties & taxes guaranteed at checkout"* on the PDP and cart—or roll duties into the product price (duty-inclusive pricing) so the checkout total matches the PDP price.
3. **Vague shipping promises:** Writing *"International shipping: 2–6 weeks"* scares away modern buyers. Show realistic carrier transit times in business days per region.
4. **Unclear international return rules:** Cross-border shoppers worry: *"What if the size doesn't fit? Will I lose the duties I paid?"* State your return window and whether you provide a local return hub or prepaid return label.

**How the pros do it:** Pros test two checkout strategies in top international markets: (A) transparent DDP duties as a clear checkout line item vs. (B) duty-inclusive product pricing ("Free duties & taxes included"). For apparel and gifting brands, duty-inclusive pricing often wins because the PDP price is the exact final price.`,
        callout: {
          type: 'tip',
          text: 'If you roll duties and VAT into your international product prices, celebrate it in your microcopy: "VAT & duties included — no surprise fees at delivery."',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why do many international DTC brands prefer "duty-inclusive pricing" (building duties and VAT into the PDP price) over adding a separate duty fee at checkout?',
          options: [
            'It eliminates checkout sticker shock so the price the shopper sees on the Product Page is the exact final price they pay.',
            'It makes the shipment legally exempt from customs inspection.',
            'It removes the need to put HS codes on commercial invoices.',
            'It allows the store to ship using DDU labels instead of DDP labels.',
          ],
          correctIndex: 0,
          explanation: 'Rolling duties and VAT into the regional product price removes sudden checkout price jumps, building trust and keeping checkout abandonment low.',
          hint: 'How does a shopper react when a €65 item suddenly jumps to €92 on the final checkout screen?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Remember these four rules of cross-border transparency:
- **Ship DDP, not DDU:** Pre-collecting duties and taxes prevents doorstep customs shocks, refused parcels, and 1-star reviews.
- **2026 customs rules leave no loopholes:** With the US $800 de minimis suspension and the EU €150 duty exemption abolition, accurate HS codes and DDP are essential.
- **Match labels to checkout:** If you collect duties via native Shopify Markets, always ship with a DDP label (or use Managed Markets / Global-e to handle it end-to-end).
- **Show VAT-inclusive prices where expected:** Use \`cart.taxes_included\` in Liquid and clear delivery-day estimates on every international PDP.

**Try it yourself (10-minute customs & tax audit):**
Check 5 best-selling SKUs in a Shopify store (or a sample product catalog):
1. Do all 5 SKUs have a **Country of Origin** and a **6+ digit HS code** filled in?
2. Visit a PDP as a UK or German shopper: does it clearly say whether **VAT is included** and whether **duties are pre-paid**?
3. Draft one crisp, 1-sentence trust line to place below the Add to Cart button that removes customs anxiety.`,
        practice: {
          type: 'calculation',
          question: 'Illustrative example: A US store ships 100 DDU orders to the UK. 20% of buyers refuse the parcel at the doorstep due to surprise customs bills, costing the store $35 per refused order in lost shipping and handling. Switching to DDP cuts refusals to 2%. How much does DDP save in refusal costs on those 100 orders?',
          options: [
            '$630 saved',
            '$700 saved',
            '$70 saved',
            '$350 saved',
          ],
          correctIndex: 0,
          explanation: 'DDU refusals: 20 orders × $35 = $700. DDP refusals: 2 orders × $35 = $70. Savings = $700 − $70 = $630 (plus saved customer lifetime value and reviews).',
          hint: 'Find the number of refused orders under DDU (20) vs. DDP (2), subtract them, and multiply by $35.',
        },
      },
    ],
    visualExample: {
      id: 'm20-l4-visual',
      badge: 'DDP & Tax Transparency',
      title: 'DDU Surprise Customs Bill vs. DDP Tax-Included Checkout',
      brandScenario: 'A US outerwear brand shipping a jacket to shoppers in the UK and EU.',
      hypothesis: 'Switching from DDU to DDP with tax-inclusive pricing and clear PDP reassurance ("VAT & duties included") will reduce checkout abandonment and eliminate doorstep parcel refusals.',
      visualType: 'international',
      metrics: [
        { label: 'Doorstep Surprise Fees', before: '£38+ courier demand', after: '£0 at delivery', lift: 'Eliminates refusals', isPositive: true },
        { label: 'PDP Price Honesty', before: 'Pre-tax price only', after: 'VAT & duties included', lift: 'Zero checkout shock', isPositive: true },
        { label: 'Customs Clearance', before: 'Held for buyer payment', after: 'Pre-cleared DDP label', lift: 'Faster transit', isPositive: true },
      ],
      baseline: {
        title: 'DDU + Pre-Tax Pricing',
        tag: 'Chargeback Risk',
        description: 'Shows US-style pre-tax price and leaves customs duties unpaid until delivery.',
        elements: [
          { label: 'Alpine Jacket — £120.00', subtext: 'Taxes and import duties not included', type: 'price', variant: 'warning' },
          { label: 'Buyer responsible for customs fees on arrival', type: 'alert', variant: 'danger', highlight: true },
          { label: 'International Shipping: 1–4 weeks', type: 'text', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'European and UK shoppers feel misled by tax-excluded PDP prices.',
          'Fear of unknown customs bills causes checkout abandonment.',
          'Courier demands at the door trigger refusals and 1-star reviews.',
        ],
      },
      optimized: {
        title: 'DDP + Tax-Inclusive Pricing',
        tag: 'Zero Surprises',
        description: 'Collects VAT and duties upfront (via Managed Markets or native DDP) with clear PDP copy.',
        elements: [
          { label: 'Alpine Jacket — £149.00', subtext: 'UK VAT & import duties included', type: 'price', variant: 'success', highlight: true },
          { label: 'Guaranteed: £0 surprise fees at delivery', type: 'badge', variant: 'success' },
          { label: 'Tracked DDP Delivery: 4–6 business days', type: 'pill', variant: 'info' },
        ],
        critiqueOrBenefits: [
          'PDP price matches the exact landed cost—zero checkout shock.',
          'Pre-cleared customs means faster, predictable delivery.',
          'Protects brand reputation and international repeat purchase rate.',
        ],
      },
      keyTakeaways: [
        'Always ship DDP in major markets—especially with 2026 US and EU de minimis reforms.',
        'Enable tax-inclusive pricing and render cart.taxes_included badges for UK, EU, and AU.',
        'Match checkout duty collection with DDP shipping labels (or Managed Markets).',
      ],
      developerNotes: 'Populate Country of Origin and 6+ digit HS codes on every variant; verify cart.taxes_included in Liquid templates.',
    },
    deepDive: {
      title: 'Cross-Border Landed Cost Engineering: DDP, HS Codes & Global-e',
      overview: 'With the US $800 de minimis suspension and the EU abolition of the €150 duty exemption, cross-border ecommerce has shifted permanently from "hope it clears duty-free" to engineered Total Landed Cost transparency.',
      realWorldScenario: 'A US leather-goods brand shipping DDU to Europe saw rising carrier refusal rates and negative Trustpilot reviews complaining about surprise €45 DHL invoices. After auditing HS codes across all SKUs, enabling Shopify Managed Markets (powered by Global-e) with duty-inclusive EUR/GBP pricing, and adding a "VAT & duties included — zero delivery fees" badge under the PDP price, refused shipments dropped sharply and European repeat orders rebounded.',
      technicalPlaybook: [
        'Audit 100% of active SKUs for accurate Country of Origin and 6–10 digit Harmonized System (HS) codes.',
        'Decide between native Shopify Markets DDP (with DDP carrier accounts like DHL) vs. Shopify Managed Markets (Global-e as Merchant of Record) based on country count and tax registration burden.',
        'Enable tax-inclusive pricing for UK, EU, and Australian markets so PDP prices include VAT/GST.',
        'Implement Liquid cart.taxes_included notices plus clear DDP and business-day transit messaging on PDPs and cart drawers.',
        'Audit international return policies and clearly explain how cross-border returns work before checkout.',
      ],
      clientPitchTip: 'Pull the brand\'s last 20 international customer support tickets: "Look how many tickets ask \'Where is my package?\' or \'Why is DHL charging me £35?\' Switching to DDP pays for itself in saved support hours, fewer chargebacks, and higher repeat purchases."',
    },
    mistakes: [
      'Shipping cross-border orders DDU without warning customers, causing doorstep refusals and chargebacks.',
      'Collecting duties at checkout via native Shopify Markets but accidentally shipping with standard DDU/DAP labels (double-charging the buyer).',
      'Showing US-style tax-excluded prices to UK, EU, and Australian shoppers who expect VAT/GST included.',
    ],
    checklist: [
      'Populate Country of Origin and accurate HS codes for every product variant.',
      'Enable DDP duty and import tax collection (via native Markets + DDP labels or Managed Markets).',
      'Turn on tax-inclusive pricing for UK, EU, and Australian markets and display cart.taxes_included notices.',
      'State clearly on the PDP and checkout: "All duties & taxes pre-paid — zero surprise delivery fees."',
    ],
    furtherReading: [
      { title: 'Shopify Help: Managed Markets Overview (Global-e)', url: 'https://help.shopify.com/en/manual/markets/managed-markets/overview' },
      { title: 'Shopify Help: Collecting Duties and Import Taxes at Checkout', url: 'https://help.shopify.com/en/manual/markets/duties-and-import-taxes' },
      { title: 'Shopify Help: Compare Markets vs. Managed Markets', url: 'https://help.shopify.com/en/manual/markets/managed-markets/compare' },
    ],
    simpleEnglish: {
      coreIdea: 'Collecting customs duties and local taxes upfront (DDP) prevents nasty doorstep bills and keeps international customers coming back.',
      simplifiedTerms: [
        {
          term: 'DDP (Delivered Duty Paid)',
          simpleMeaning: 'The customer pays all customs duties and taxes at checkout, so nothing extra is owed when the box arrives.',
          analogy: 'Like an all-inclusive ticket—you pay once up front and walk straight through every gate.',
        },
        {
          term: 'De Minimis Threshold',
          simpleMeaning: 'The dollar or euro limit under which a country lets small packages enter without customs duties (now heavily cut in the US and EU).',
          analogy: 'Like an express lane with a "free under $X" sign that the government recently closed.',
        },
        {
          term: 'HS Code (Harmonized System Code)',
          simpleMeaning: 'A standard international number that tells customs officers exactly what a product is made of so they can calculate the right duty.',
          analogy: 'Like a universal library call number for physical goods crossing borders.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Surprise doorstep customs fees (DDU) destroy trust; upfront DDP keeps delivery smooth.' },
        { heading: 'Why 2026 customs rules make DDP mandatory', simpleSummary: 'US $800 de minimis suspension and EU €150 duty-exemption removal mean most parcels now face customs.' },
        { heading: 'Implementing DDP: Native Shopify Markets vs. Managed Markets', simpleSummary: 'Use native Markets with DDP carrier labels, or Managed Markets (Global-e) as Merchant of Record.' },
        { heading: 'VAT inclusivity & clear Liquid tax notices', simpleSummary: 'Include VAT/GST in UK, EU, and AU prices and display dynamic cart.taxes_included notices.' },
        { heading: 'Common traps and how the pros do it', simpleSummary: 'Fix missing HS codes, show transit days clearly, and consider duty-inclusive PDP pricing.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Audit 5 SKUs for HS codes, check VAT display, and write a clear DDP trust line.' },
      ],
      keyTakeaway: 'Never surprise international buyers at the doorstep—use DDP, accurate HS codes, and tax-inclusive pricing where locals expect it.',
    },
  },

  // =========================================================================
  // LESSON 5: Cultural Cognitive Biases, Transcreation & RTL Layouts
  // =========================================================================
  {
    id: 'm20-l5',
    moduleId: 'module-20',
    slug: 'cultural-cognitive-biases-transcreation-rtl',
    title: 'Cultural Cognitive Biases, Transcreation & RTL Layouts',
    estimatedMinutes: 30,
    objectives: [
      'Distinguish literal machine translation from cultural transcreation and know when each is appropriate.',
      'Build clean Right-to-Left (RTL) storefronts for Arabic and Hebrew markets using HTML `dir="rtl"` and CSS Logical Properties.',
      'Mirror directional UI elements (arrows, carousels, progress bars) while keeping non-directional icons intact.',
      'Adapt information density, trust signals, and color/visual cues to match local cultural expectations.',
    ],
    videoSource: {
      title: 'Introduction to Cognitive Bias: Crash Course Scientific Thinking #1',
      embedUrl: 'https://www.youtube-nocookie.com/embed/d2r7Bk1NlgU',
      channel: 'CrashCourse',
      duration: '11:49',
      description: 'Curated technical CRO masterclass from CrashCourse covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['Introduction to Cognitive Bias: Crash Course Scientific Thinking #1'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Even if your prices are in local currency and your duties are pre-paid, a store can still feel "off" if the words, layout, or visual cues clash with local culture.

There is a big difference between **translation** and **transcreation**:
- **Translation** swaps words from one language to another literally.
- **Transcreation** (translation + creation) rewrites the message so the *emotion, promise, and cultural proof* land naturally for a local buyer.

Think of literal translation like translating a joke word-for-word—everyone understands the grammar, but nobody laughs. Transcreation keeps the laugh.

For **Right-to-Left (RTL)** languages like Arabic and Hebrew, localization goes even deeper: the entire reading flow of the page flips from right to left. Getting RTL right with modern HTML and CSS makes your store feel genuinely built for Middle Eastern shoppers, rather than lazily patched together.`,
        callout: {
          type: 'note',
          text: 'Machine translation (like Shopify Translate & Adapt auto-translate) is a fine starting draft for long catalogs, but your homepage, top PDPs, and checkout microcopy should always be transcreated or reviewed by a native speaker.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'How does transcreation differ from literal translation in ecommerce CRO?',
          options: [
            'Transcreation adapts the headline, tone, metaphors, and local proof points so the message persuades native buyers—not just swapping words literally.',
            'Transcreation translates only button labels while leaving product descriptions in English.',
            'Transcreation automatically changes product prices without changing any text.',
            'Transcreation uses shorter fonts so text fits on mobile screens.',
          ],
          correctIndex: 0,
          explanation: 'Literal translation preserves dictionary meaning, while transcreation preserves persuasive impact by adapting idioms, cultural references, and trust signals for the local audience.',
          hint: 'Think of the translated-joke analogy: what is the goal of transcreation?',
        },
      },
      {
        heading: 'Transcreation & cultural expectations (density, proof, color)',
        body: `Different cultures look for different trust cues before buying online. Instead of relying on stereotypes, think in terms of **information needs and visual semiotics** (the meanings attached to colors, symbols, and layouts):

- **Information density & risk reduction:** In markets like **Japan** and **Germany**, shoppers often expect thorough technical specs, exact dimensions (in centimeters/grams, not inches/ounces), clear material certifications, and transparent return policies before clicking Buy. A hyper-minimalist US page with three poetic words can feel suspiciously vague.
- **Social proof & minimalism:** In **Scandinavian** markets, clean layouts, understated claims, and verifiable sustainability details often outperform loud countdown timers and aggressive "BUY NOW!!!" banners.
- **Color and visual cues:** Colors carry different associations worldwide. For example, **red** signals clearance or warning in many Western checkouts, whereas in **China** and parts of East Asia it signals luck, celebration, and prosperity. **White** signals purity in the West, while in some East Asian traditions it is linked to mourning.
- **Units and sizing:** Never show only US sizes (\`Size 8\`) or imperial units (\`16 oz\`, \`5'10"\`) to metric markets. Include \`cm\`, \`ml\`, \`kg\`, and local EU/UK/JP size charts.

**Worked example (before vs. after PDP copy for Germany):**
- **Before (Literal US hype translated to German):** *"OMG! This game-changing water bottle crushes thirst! Holds 32 oz!"* (Feels loud, unnatural, and uses ounces.)
- **After (Transcreated for German shoppers):** *"Leak-proof stainless steel bottle (950 ml). Keeps drinks cold for 24 hours. BPA-free, LFGB food-safe certified, 2-year warranty."* (Metric units, concrete proof, calm tone.)`,
        callout: {
          type: 'tip',
          text: 'One of the easiest transcreation wins: convert all measurements (oz → ml, inches → cm, °F → °C) and local sizing charts for non-US markets.',
        },
        practice: {
          type: 'scenario',
          question: 'A US cookware brand translates its product page into German, keeping "12-inch skillet, oven-safe to 450°F" and hype-heavy slang. Conversion in Germany lags behind the UK. What is the strongest transcreation fix?',
          options: [
            'Convert measurements to metric (30 cm, 230°C), replace US slang with clear quality specs, and highlight safety certifications and warranty terms.',
            'Make the font 20% larger and add a flashing red countdown timer.',
            'Switch the German page back to English because Germans speak English.',
            'Remove all product specifications to make the page more minimalist.',
          ],
          correctIndex: 0,
          explanation: 'Metric units, calm factual tone, and clear certifications/warranty details directly match what German shoppers expect before trusting a new cookware brand.',
          hint: 'What friction do inches, Fahrenheit, and loud US slang create for a German shopper?',
        },
      },
      {
        heading: 'RTL layout architecture: HTML `dir="rtl"` & CSS Logical Properties',
        body: `When serving **Arabic** or **Hebrew** shoppers, the reading flow reverses from Right-to-Left (RTL). Per **W3C Internationalization** guidelines, follow two golden rules:

1. **Always set direction in HTML, not CSS:** Put \`dir="rtl"\` on the root \`<html>\` element (e.g., \`<html lang="ar" dir="rtl">\`). Direction is part of the document structure, not just styling. Use \`dir="auto"\` on form inputs where users might type either Arabic or English (like email addresses or order notes).
2. **Use CSS Logical Properties instead of physical left/right:** Traditional CSS (\`margin-left\`, \`padding-right\`, \`text-align: left\`) locks your layout to Left-to-Right. **CSS Logical Properties** follow the text flow automatically:
   - \`margin-left\` → \`margin-inline-start\`
   - \`padding-right\` → \`padding-inline-end\`
   - \`border-left\` → \`border-inline-start\`
   - \`left: 12px\` → \`inset-inline-start: 12px\`
   - \`text-align: left\` → \`text-align: start\`

With logical properties, you write **one stylesheet** that flips cleanly between English (LTR) and Arabic (RTL) with zero duplicate overrides.

**Worked example (runnable Liquid + CSS Logical Properties):**`,
        code: `{% comment %} layout/theme.liquid — Set dir="rtl" dynamically for RTL locales {% endcomment %}
{% assign rtl_langs = 'ar,he,fa,ur' | split: ',' %}
{% assign html_dir = 'ltr' %}
{% if rtl_langs contains request.locale.iso_code %}
  {% assign html_dir = 'rtl' %}
{% endif %}
<html lang="{{ request.locale.iso_code }}" dir="{{ html_dir }}">

<style>
  /* Modern bi-directional CSS: works in BOTH LTR and RTL automatically */
  .product-card__content {
    padding-inline-start: 16px;
    padding-inline-end: 16px;
    border-inline-start: 3px solid #111827;
    text-align: start;
  }

  .promo-badge {
    position: absolute;
    inset-block-start: 12px;  /* top */
    inset-inline-start: 12px; /* left in LTR, right in RTL */
  }

  /* Mirror directional arrows only (NOT checkmarks or brand logos) */
  [dir="rtl"] .icon-arrow-next {
    transform: scaleX(-1);
  }
</style>`,
        language: 'css',
        callout: {
          type: 'tip',
          text: 'You can QA your RTL CSS right now on any English page by opening Chrome DevTools and adding dir="rtl" to the <html> tag. Any spacing or badge that stays stuck on the left is using physical CSS.',
        },
        practice: {
          type: 'code',
          question: 'Which CSS declaration automatically applies 20px of margin on the LEFT in English (LTR) and on the RIGHT in Arabic (RTL)?',
          options: [
            'margin-inline-start: 20px;',
            'margin-left: 20px;',
            'margin-block-start: 20px;',
            'direction: rtl; margin-left: 20px;',
          ],
          correctIndex: 0,
          explanation: 'margin-inline-start follows the start of the text flow—left in LTR languages and right in RTL languages. margin-block-start maps to the top (vertical block axis).',
          hint: 'The inline axis runs along a line of text; the block axis stacks lines top-to-bottom.',
        },
      },
      {
        heading: 'Mirroring icons, numbers, and phone inputs in RTL',
        body: `CSS Logical Properties flip your box model automatically, but **graphics and mixed bidirectional text** need a human check.

**What SHOULD mirror in RTL:**
- Back/Next arrows and carousel chevrons (\`transform: scaleX(-1)\`)
- Progress bars and checkout step trackers (progress moves right → left)
- Slide-out cart drawers and mobile navigation menus (slide from the right)
- Star rating fills (partial stars fill from right to left)

**What should NOT mirror in RTL:**
- Brand logos and wordmarks
- Clocks, media play buttons, and checkmarks (a checkmark still points the same way)
- Phone numbers, credit card numbers, and Latin-script email addresses (digits still read left-to-right even inside an Arabic sentence!)

**Worked example (mixed-direction input bug):**
If an Arabic shopper types \`+966 55 123 4567\` into a phone field without care, RTL punctuation rules can flip the \`+\` sign to the wrong end. Setting \`dir="ltr"\` on phone/email inputs (or \`dir="auto"\` on general text fields) keeps numbers and email addresses readable while keeping labels aligned to the right.`,
        callout: {
          type: 'warning',
          text: 'Never mirror your brand logo or checkmarks in RTL! Only mirror icons that represent direction or sequence (like Back/Next arrows).',
        },
        practice: {
          type: 'multiple-choice',
          question: 'When adapting a Shopify theme for Arabic (RTL), which element should NOT be horizontally mirrored with `scaleX(-1)`?',
          options: [
            'The brand logo and confirmation checkmarks.',
            'The "Next Slide" carousel arrow.',
            'The breadcrumb separator chevron.',
            'The "Continue to Shipping" directional arrow icon.',
          ],
          correctIndex: 0,
          explanation: 'Directional icons (arrows, chevrons) should mirror to match right-to-left movement, while brand logos and universal symbols like checkmarks should stay unmirrored.',
          hint: 'Which item represents identity or a universal symbol rather than a direction of movement?',
        },
      },
      {
        heading: 'Common traps and how the pros do it',
        body: `Watch out for these four localization traps that sneak past QA:

1. **Text expansion breaking buttons and nav bars:** German and French words are often 20%–35% longer than English ("Cart" → "Warenkorb", "Free shipping" → "Livraison gratuite"). Fixed-width buttons overflow or wrap awkwardly. Always use flexible widths (\`min-inline-size\`, padding) instead of fixed pixel widths.
2. **Untranslated text baked inside images:** Putting "FREE SHIPPING" or "NEW!" inside a JPEG hero banner means it stays in English on your French and Arabic stores. Render promotional text as live HTML/CSS overlays over clean photography.
3. **Font fallback ugliness in Arabic or Japanese:** A sleek Latin Google Font rarely contains Arabic or Japanese glyphs, so the browser falls back to an awkward default system font. Load a proper localized font pair (such as *IBM Plex Sans Arabic* or *Noto Sans JP*) conditionally for those locales.
4. **Testing RTL only on desktop Chrome:** Arabic mobile keyboards, Safari font rendering, and iOS autofill behave differently from desktop. Always test checkout and forms on a real mobile device.

**How the pros do it:** Pros maintain a "Localization QA Checklist" that includes (1) German text-expansion stress test, (2) live \`dir="rtl"\` toggle test on mobile Safari, (3) zero text baked into hero images, and (4) native-speaker review of the top 5 landing pages and checkout microcopy.`,
        callout: {
          type: 'tip',
          text: 'Keep hero and banner photography text-free so your headlines, badges, and CTAs translate cleanly as live HTML across every market.',
        },
        practice: {
          type: 'scenario',
          question: 'After launching a French storefront, you notice the "Add to Cart" button ("Ajouter au panier") wraps onto two messy lines and clips inside the header. What is the root cause and fix?',
          options: [
            'Text expansion: French strings are longer than English; replace fixed pixel widths with flexible inline padding and responsive button sizing.',
            'French requires dir="rtl" on the button element.',
            'Shopify limits button text to 12 characters.',
            'The font needs to be replaced with an image of the French words.',
          ],
          correctIndex: 0,
          explanation: 'Romance and Germanic languages often expand 20%–35% longer than English. Using flexible layouts instead of rigid fixed pixel widths prevents overflow and clipping.',
          hint: 'Compare the character length of "Add to Cart" vs. "Ajouter au panier."',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Here is your cultural & RTL CRO checklist:
- **Transcreate, don't just translate:** Adapt tone, proof points, and units (metric vs. imperial) for your top pages and ads.
- **Set \`dir="rtl"\` in HTML:** Never rely on CSS \`direction: rtl\` for document structure; use \`dir="auto"\` on user-input fields.
- **Write CSS Logical Properties:** Swap \`left\`/\`right\` for \`inline-start\`/\`inline-end\` so one stylesheet supports both LTR and RTL cleanly.
- **Mirror only directional icons:** Flip arrows and progress bars, but keep brand logos, checkmarks, and phone numbers intact.
- **Design for text expansion:** Avoid fixed-width buttons and never bake promo text into images.

**Try it yourself (10-minute RTL & expansion stress test):**
Open any Shopify storefront in Chrome DevTools:
1. Edit the \`<html>\` element to add \`dir="rtl"\`. Look at the header, product cards, and cart drawer—list 3 things that stayed stuck on the wrong side (likely using hardcoded \`margin-left\` or \`left:\`).
2. Double the length of the "Add to Cart" button text in DevTools to simulate German/French text expansion. Does the button stay clean, or does it break the layout?`,
        practice: {
          type: 'multiple-choice',
          question: 'According to W3C Internationalization guidelines, where should you declare the base right-to-left direction of an Arabic storefront?',
          options: [
            'On the root HTML element using `<html lang="ar" dir="rtl">`.',
            'Inside a CSS file using `body { direction: rtl; }` only.',
            'Inside a JavaScript `alert()` box on page load.',
            'Only on the footer element so the header stays left-to-right.',
          ],
          correctIndex: 0,
          explanation: 'W3C recommends declaring base text direction in HTML markup (<html lang="ar" dir="rtl">) because direction is a structural property of the document, not purely visual styling.',
          hint: 'Should document direction live in HTML markup or only in CSS?',
        },
      },
    ],
    visualExample: {
      id: 'm20-l5-visual',
      badge: 'RTL & Logical CSS',
      title: 'Broken Physical CSS vs. Bi-Directional Logical RTL Card',
      brandScenario: 'An electronics brand launching an Arabic storefront in Saudi Arabia and the UAE.',
      hypothesis: 'Setting <html lang="ar" dir="rtl">, converting physical left/right CSS to Logical Properties, and mirroring directional arrows will eliminate layout collisions and increase Arabic mobile add-to-cart rates.',
      visualType: 'international',
      metrics: [
        { label: 'Alignment & Spacing', before: 'Stuck left-aligned', after: 'Auto-mirrored via inline-start', lift: 'Native Arabic flow', isPositive: true },
        { label: 'Directional Arrows', before: 'Pointing backwards', after: 'Mirrored with scaleX(-1)', lift: 'Intuitive navigation', isPositive: true },
        { label: 'CSS Maintenance', before: 'Duplicate [dir="rtl"] file', after: 'Single logical stylesheet', lift: 'Zero drift between locales', isPositive: true },
      ],
      baseline: {
        title: 'Hardcoded Physical CSS in Arabic',
        tag: 'Broken RTL',
        description: 'Uses margin-left, text-align: left, and unmirrored arrows, causing overlapping badges and backwards navigation.',
        elements: [
          { label: 'Text aligned left with right-to-left Arabic', subtext: 'text-align: left breaks natural reading eye-path', type: 'text', variant: 'danger', highlight: true },
          { label: 'Sale Badge collides with wishlist icon', type: 'alert', variant: 'warning' },
          { label: 'Next Arrow → points opposite to reading flow', type: 'button', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Arabic readers scan right-to-left, so left-aligned cards feel broken.',
          'Hardcoded left/right positioning causes overlapping badges.',
          'Maintaining a second RTL override stylesheet leads to constant bugs.',
        ],
      },
      optimized: {
        title: 'HTML dir="rtl" + CSS Logical Properties',
        tag: 'Native Bi-Directional',
        description: 'Single stylesheet using inline-start/inline-end adapts automatically to English and Arabic.',
        elements: [
          { label: 'Right-aligned Arabic title & price (text-align: start)', subtext: 'Natural right-to-left scan path', type: 'text', variant: 'success', highlight: true },
          { label: 'Sale Badge anchored via inset-inline-start', type: 'badge', variant: 'success' },
          { label: '← Mirrored Next Arrow (scaleX(-1))', type: 'button', variant: 'primary' },
        ],
        critiqueOrBenefits: [
          'One clean CSS codebase powers both LTR and RTL storefronts.',
          'Directional arrows mirror while logos and checkmarks stay intact.',
          'Feels genuinely designed for Middle Eastern shoppers.',
        ],
      },
      keyTakeaways: [
        'Always set dir="rtl" on the <html> element for Arabic and Hebrew locales.',
        'Replace left/right CSS with inline-start/inline-end logical properties.',
        'Mirror directional arrows explicitly, but never mirror logos or checkmarks.',
      ],
      developerNotes: 'Load a dedicated Arabic webfont (e.g., IBM Plex Sans Arabic) conditionally when request.locale.iso_code == "ar" and test forms on mobile Safari.',
    },
    deepDive: {
      title: 'Global Transcreation & Bi-Directional Design Systems',
      overview: 'True international CRO goes beyond currency and shipping into cognitive fluency: matching local expectations for proof, units, typography, and reading direction so every storefront feels native.',
      realWorldScenario: 'A beauty brand expanded into Germany and the UAE using auto-translated text and an English-first theme. German PDPs suffered from overflowing buttons and imperial measurements, while the Arabic site had left-aligned cards and backwards carousel arrows. By transcreating top-10 PDPs into metric specs, migrating the theme stylesheet to CSS Logical Properties with <html dir="rtl">, and loading an Arabic webfont, both markets achieved clean mobile usability and stronger engagement.',
      technicalPlaybook: [
        'Separate catalog translation (auto-translate + glossary) from high-impact transcreation (homepage, top PDPs, ad landers, checkout microcopy).',
        'Convert all product dimensions, weights, and sizing charts to metric and local sizing standards.',
        'Add dynamic lang and dir="rtl" attributes to layout/theme.liquid for Arabic, Hebrew, Persian, and Urdu locales.',
        'Refactor physical CSS (margin-left, padding-right, left/right, text-align: left) to CSS Logical Properties (inline-start, inline-end, start).',
        'QA on real mobile devices: check German/French text expansion, Arabic keyboard input with dir="auto", icon mirroring, and localized font loading.',
      ],
      clientPitchTip: 'Toggle dir="rtl" live in Chrome DevTools during a client call: "In ten seconds you can see every layout bug your Arabic shoppers hit today. Moving to CSS Logical Properties fixes all of them permanently in one stylesheet."',
    },
    mistakes: [
      'Using hardcoded left/right CSS margins and positioning instead of modern CSS Logical Properties, causing broken RTL layouts.',
      'Mirroring brand logos or checkmarks in RTL—or forgetting to mirror directional Back/Next arrows.',
      'Baking promotional text directly into hero images or using rigid fixed-width buttons that overflow when translated into German or French.',
    ],
    checklist: [
      'Set `<html lang="{{ request.locale.iso_code }}" dir="rtl">` dynamically for RTL languages.',
      'Replace physical CSS (`margin-left`, `padding-right`, `text-align: left`) with CSS Logical Properties (`inline-start`, `inline-end`, `start`).',
      'Transcreate top PDPs with local metric units, sizing charts, and culturally relevant trust cues.',
      'Test RTL layouts and text expansion on real mobile Safari with localized keyboard input.',
    ],
    furtherReading: [
      { title: 'MDN: CSS Logical Properties and Values', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values' },
      { title: 'W3C Internationalization: Structural Markup and Right-to-Left Text in HTML', url: 'https://www.w3.org/International/questions/qa-html-dir' },
      { title: 'W3C Internationalization: Inline Markup and Bidirectional Text in HTML', url: 'https://www.w3.org/International/questions/qa-bidi-inline-markup' },
    ],
    simpleEnglish: {
      coreIdea: 'Great international stores do not just translate words—they adapt tone, units, and right-to-left layouts so every shopper feels at home.',
      simplifiedTerms: [
        {
          term: 'Transcreation',
          simpleMeaning: 'Rewriting marketing copy for another culture so it feels natural and persuasive, rather than translating word-for-word.',
          analogy: 'Like retelling a joke so a local crowd actually laughs instead of translating the words literally.',
        },
        {
          term: 'CSS Logical Properties',
          simpleMeaning: 'Modern CSS rules like margin-inline-start that follow text direction automatically instead of locking to left or right.',
          analogy: 'Like saying "sit at the front of the line" instead of "stand on the left"—it still works if the line faces the other way.',
        },
        {
          term: 'Right-to-Left (RTL)',
          simpleMeaning: 'Languages like Arabic and Hebrew where people read, scan, and navigate from the right side of the screen to the left.',
          analogy: 'Like reading a book that opens from the opposite cover—the whole layout mirrors to feel natural.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Transcreation adapts persuasive meaning, and RTL layouts flip reading flow for Arabic and Hebrew shoppers.' },
        { heading: 'Transcreation & cultural expectations (density, proof, color)', simpleSummary: 'Match local expectations for specs, metric units, calm vs. hype tone, and color meanings.' },
        { heading: 'RTL layout architecture: HTML `dir="rtl"` & CSS Logical Properties', simpleSummary: 'Set dir="rtl" in HTML and use inline-start/inline-end CSS so one stylesheet handles LTR and RTL.' },
        { heading: 'Mirroring icons, numbers, and phone inputs in RTL', simpleSummary: 'Flip directional arrows and progress bars, but never mirror brand logos, checkmarks, or phone digits.' },
        { heading: 'Common traps and how the pros do it', simpleSummary: 'Plan for German/French text expansion, avoid text baked into images, and load localized webfonts.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Test dir="rtl" and doubled button text in Chrome DevTools to catch layout bugs fast.' },
      ],
      keyTakeaway: 'Transcreate key copy with local units, set dir="rtl" in HTML, and write CSS Logical Properties so your store feels native in every language.',
    },
  },
];

export default LESSONS;

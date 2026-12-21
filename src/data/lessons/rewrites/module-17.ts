import { Lesson } from '../../../types/curriculum';

const LESSONS: Lesson[] = [
  // =========================================================================
  // LESSON 1: The Mobile-First CRO Paradigm
  // =========================================================================
  {
    id: 'm17-l1',
    moduleId: 'module-17',
    slug: 'mobile-first-cro-thumb-zone-physics',
    title: 'The Mobile-First CRO Paradigm: Thumb-Zone Physics & Viewport Shifts',
    estimatedMinutes: 25,
    objectives: [
      'Explain why designing on a large desktop monitor creates blind spots for mobile shoppers.',
      'Apply Steven Hoober’s thumb-zone findings and WCAG 2.2 / platform touch-target sizes to place key buttons.',
      'Fix hidden checkout buttons caused by mobile browser bars using CSS dvh and safe-area-inset-bottom.',
      'Audit a mobile storefront on a real phone to spot reachability and viewport clipping bugs.',
    ],
    videoSource: {
      title: 'Shopify Mobile Design Optimization Tips for Better SEO & CRO',
      embedUrl: 'https://www.youtube-nocookie.com/embed/d4d2gDTR1-k',
      channel: 'Jake Willhoite | Shopify SEO',
      duration: '15:47',
      description: 'Curated technical CRO masterclass from Jake Willhoite | Shopify SEO covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['Shopify Mobile Design Optimization Tips for Better SEO & CRO'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine opening a busy coffee shop where most customers arrive on bicycles, but you only test the front door while driving a car. That is what happens on many online stores. Most direct-to-consumer (DTC — brands that sell straight to shoppers online) traffic now arrives on smartphones, yet teams still build and review pages on wide desktop monitors with fast office Wi-Fi.

**Conversion Rate Optimization (CRO)** means improving your store so a higher share of visitors complete a purchase. On mobile, CRO is not just shrinking a desktop layout to fit a narrow screen. It is designing for a real human holding a glass phone in one hand, often while walking, commuting, or sitting on a couch with low patience.

When a button is slightly too high to reach, too small to tap, or hidden behind Safari’s bottom toolbar, shoppers do not fight your interface. They simply close the tab. Mobile-first CRO starts by respecting human hand ergonomics and how mobile browsers actually behave.`,
        callout: {
          type: 'tip',
          text: 'Chrome DevTools mobile emulation is great for quick layout checks, but it cannot simulate your thumb or real iOS Safari toolbars. Always test your store on a physical phone before shipping.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why does reviewing a store only on a desktop monitor often hurt mobile conversion rates?',
          options: [
            'Desktop browsers do not support CSS media queries accurately.',
            'Desktop reviews hide real-world mobile friction like thumb reach, small tap targets, and moving browser toolbars.',
            'Mobile shoppers always prefer fewer product photos than desktop shoppers.',
            'Shopify themes automatically disable checkout buttons on desktop previews.',
          ],
          correctIndex: 1,
          explanation: 'A desktop monitor and mouse pointer hide physical thumb reach, fat-finger tap errors, and dynamic mobile browser bars that cover buttons.',
          hint: 'Think about the physical difference between clicking with a mouse and tapping with a thumb.',
        },
      },
      {
        heading: 'How people actually hold phones: thumb-zone ergonomics',
        body: `In a well-known field study of 1,333 real mobile users published on UXmatters, mobile UX researcher **Steven Hoober** observed three main grips:
- **49% one-handed:** holding the phone in one hand and tapping with that same thumb.
- **36% cradled:** holding the phone in one hand and tapping with the other hand’s finger or thumb.
- **15% two-handed:** holding the phone with both hands and typing with both thumbs.

Overall, roughly **75% of mobile interactions** happen with a single thumb. Hoober also noted an important follow-up: people do not stay locked in one grip forever. They shift their grip every few seconds depending on whether they are walking, sitting, or typing. Still, the bottom and lower-middle parts of the screen are consistently the easiest areas to tap without stretching.

**Worked Example — Moving a mobile Filter button:**
Suppose a shoe store puts its "Filter & Sort" button in the top-left corner of the collection page (the hardest corner for a right-handed thumb to reach).
- *Before:* Shoppers hold their phone in one hand, see 40 shoes, fail to reach the tiny top-left filter link, and bounce.
- *After:* The store moves "Filter & Sort" into a full-width sticky bottom pill bar in the lower third of the screen. Shoppers tap it effortlessly with one thumb, filter to their size in 3 seconds, and browse products that are actually in stock.`,
        callout: {
          type: 'note',
          text: 'Keep primary actions (Add to Cart, Checkout, Filter, Variant Pickers) in the lower half of the screen, and leave secondary items (legal links, account settings) higher up or in menus.',
        },
        practice: {
          type: 'scenario',
          question: 'You audit a mobile collection page and notice the "Filter by Size" button sits in the top-left corner at 28x28px. Very few mobile shoppers use filters. What is the best first fix?',
          options: [
            'Remove filters on mobile so the page looks cleaner.',
            'Make the top-left button bright red so people notice it more.',
            'Move the Filter trigger into an easy-to-reach lower bar with a comfortable tap height of at least 48px.',
            'Require shoppers to rotate their phone sideways to use filters.',
          ],
          correctIndex: 2,
          explanation: 'Placing the Filter trigger in the natural thumb zone with a generous tap target removes both physical reach friction and mis-tap errors.',
          hint: 'Combine thumb-zone placement with a comfortable touch-target size.',
        },
      },
      {
        heading: 'Touch target sizes and the iOS 16px zoom rule',
        body: `A **touch target** is the clickable area around a button, link, or icon. Unlike a sharp mouse arrow, a human thumb pad is wide and slightly imprecise. Different accessibility and platform standards define clear minimums:
- **WCAG 2.2 Level AA (Minimum):** at least \`24 × 24\` CSS pixels (smaller icons are allowed only if surrounded by enough empty space).
- **WCAG 2.2 Level AAA (Enhanced) & Apple HIG (iOS):** at least \`44 × 44\` CSS pixels (or points).
- **Google Material Design (Android):** at least \`48 × 48\` density-independent pixels (dp), even if the visible icon inside is smaller (for example, a 24px icon with transparent padding around it).

For high-converting mobile stores, aim for **48 × 48px** on primary buttons and at least **8px** of spacing between neighboring controls (like size tiles or quantity \`-\` and \`+\` buttons) so shoppers never tap the wrong option.

There is also a famous mobile Safari quirk: if a text \`<input>\` or \`<select>\` has a \`font-size\` smaller than **16px**, iOS Safari automatically zooms the entire page in when the user taps the field—and often stays zoomed in afterward, breaking your layout. Setting \`font-size: 16px\` on inputs prevents this jarring jump.

**Worked Example — Ergonomic mobile button & input CSS:**`,
        code: `/* Mobile-first ergonomic button (meets Material 48px & WCAG AAA 44px) */
.btn-mobile-primary {
  min-height: 48px;
  padding: 14px 20px;
  font-size: 16px;
  font-weight: 600;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  /* Removes double-tap-to-zoom delay on mobile browsers */
  touch-action: manipulation;
}

/* Prevent iOS Safari auto-zoom on form fields */
input,
select,
textarea {
  font-size: 16px;
}`,
        language: 'css',
        callout: {
          type: 'warning',
          text: 'Never disable pinch-to-zoom with user-scalable=no in your viewport meta tag to stop iOS auto-zoom. That breaks accessibility for low-vision shoppers. Use font-size: 16px on inputs instead.',
        },
        practice: {
          type: 'code',
          question: 'A store’s mobile email signup input has font-size: 14px, causing iPhone Safari to zoom in whenever a shopper taps it. What is the cleanest fix?',
          options: [
            'Add user-scalable=no to the <meta name="viewport"> tag.',
            'Change the input font-size to at least 16px.',
            'Wrap the input in a <div> with overflow: hidden.',
            'Replace the <input> with a <button> that opens a browser prompt.',
          ],
          correctIndex: 1,
          explanation: 'iOS Safari only triggers auto-zoom on form controls whose computed font-size is under 16px. Setting font-size: 16px stops the zoom without harming accessibility.',
          hint: 'What threshold triggers iOS Safari’s automatic focus zoom?',
        },
      },
      {
        heading: 'The 100vh trap: fixing hidden buttons with dvh and safe areas',
        body: `A **viewport** is the visible screen area inside the browser. For years, developers built full-screen mobile cart drawers and menus using \`height: 100vh\` (100% of the viewport height).

Here is the trap: on iOS Safari and Android Chrome, the browser’s address bar and bottom navigation bar shrink when you scroll down and expand when you scroll up. Classic \`100vh\` stays locked to the **largest** possible height (assuming toolbars are hidden). When the toolbars are visible, a \`100vh\` cart drawer extends *underneath* the bottom browser bar—hiding the "Proceed to Checkout" button right off the screen!

Modern CSS gives us **Dynamic Viewport Height (\`dvh\`)**, which shrinks and grows in real time as browser toolbars appear and disappear. Pair \`100dvh\` with a \`100vh\` fallback (for very old browsers) and \`env(safe-area-inset-bottom)\` so your Checkout button never collides with the iPhone home indicator bar at the very bottom edge of the screen.

**Worked Example — Safe full-height mobile cart drawer:**`,
        code: `/* Full-screen mobile cart drawer that never hides the Checkout CTA */
.cart-drawer-mobile {
  position: fixed;
  inset: 0;
  height: 100vh;  /* Fallback for legacy webviews */
  height: 100dvh; /* Dynamically adjusts as Safari/Chrome toolbars move */
  display: flex;
  flex-direction: column;
  background: #ffffff;
}

.cart-drawer-mobile__footer {
  margin-top: auto;
  padding: 16px;
  /* Adds extra breathing room above the iPhone home swipe bar */
  padding-bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  border-top: 1px solid #e5e7eb;
}`,
        language: 'css',
        practice: {
          type: 'multiple-choice',
          question: 'Why is height: 100dvh preferred over height: 100vh for a fixed mobile cart drawer?',
          options: [
            '100dvh makes images load twice as fast on 4G connections.',
            '100dvh dynamically updates as mobile browser address and navigation bars expand or collapse, keeping bottom buttons visible.',
            '100vh is no longer supported in Chrome or Safari.',
            '100dvh automatically centers text vertically inside buttons.',
          ],
          correctIndex: 1,
          explanation: 'Dynamic viewport height (dvh) tracks the actual visible space between browser toolbars so fixed footers and Checkout buttons are not clipped.',
          hint: 'What happens to mobile browser bars while a shopper scrolls?',
        },
      },
      {
        heading: 'Common traps (and how pros calculate the business impact)',
        body: `Even experienced teams fall into three mobile UX traps:
1. **Desktop-shrunk mega menus:** Cramming 60 links into an accordion menu with tiny 30px rows forces shoppers to mis-tap and give up.
2. **Competing bottom bars:** Stacking a cookie banner, a live-chat bubble, a rewards launcher, and a sticky Add to Cart bar on top of each other until half the screen is blocked.
3. **Ignoring in-app browsers:** Many paid social clicks open inside Instagram, TikTok, or Facebook’s built-in browser, which adds its own top and bottom chrome bars. Always test your landing page inside an in-app browser!

**Worked Example — Sizing the revenue opportunity (illustrative example):**
Suppose a store gets **40,000 mobile sessions/month** at a **1.8% mobile conversion rate** and **\$80 Average Order Value (AOV)**:
- Current monthly mobile orders: \`40,000 × 0.018 = 720 orders\`
- Current monthly mobile revenue: \`720 × \$80 = \$57,600\`
- If fixing a clipped cart-drawer Checkout button and tiny size tiles lifts mobile conversion from \`1.8%\` to \`2.1%\` (+0.3 percentage points):
  - New orders: \`40,000 × 0.021 = 840 orders\` (+120 orders/month)
  - Additional monthly revenue: \`120 × \$80 = +\$9,600/month\` (illustrative example).`,
        practice: {
          type: 'calculation',
          question: 'Illustrative example: A store has 25,000 mobile sessions/month, a 2.0% mobile conversion rate, and a $60 AOV. If mobile UX fixes raise conversion to 2.4%, how much extra monthly revenue is generated?',
          options: [
            '$3,000/month',
            '$6,000/month',
            '$12,000/month',
            '$30,000/month',
          ],
          correctIndex: 1,
          explanation: 'At 2.0%, orders = 25,000 × 0.02 = 500 ($30,000). At 2.4%, orders = 25,000 × 0.024 = 600 ($36,000). The gain is 100 extra orders × $60 = $6,000/month.',
          hint: 'Find the extra orders first: 25,000 × (0.024 − 0.020), then multiply by $60.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Let’s lock in the key takeaways from this lesson:
- **Test on real glass:** Desktop monitors hide thumb reach, tap accuracy, and mobile browser toolbars (including Instagram/TikTok in-app browsers).
- **Respect thumb ergonomics:** About 75% of interactions use one thumb (Hoober’s study), so keep primary CTAs in the lower half of the screen.
- **Size targets generously:** Aim for \`48 × 48px\` on primary buttons (exceeding WCAG 2.2 AA 24px and AAA/Apple HIG 44px) and \`16px\` minimum font size on inputs to prevent iOS Safari auto-zoom.
- **Use \`100dvh\` + safe-area insets:** Prevent fixed cart drawers and modals from hiding Checkout buttons behind browser chrome or the iPhone home bar.

**Try it yourself (5-minute audit):**
Open your own store (or any favorite ecommerce brand) on your physical smartphone using only one hand. Try to: (1) filter a collection by size, (2) open a product page and pick a variant, and (3) open the cart drawer and reach the Checkout button. Write down every moment you had to shift your grip, squint, or tap twice—that list is your first mobile CRO backlog.`,
        practice: {
          type: 'scenario',
          question: 'During a one-handed phone audit inside Instagram’s in-app browser, you see the cart drawer’s "Checkout" button is half-covered by the bottom bar. Which CSS combination fixes this best?',
          options: [
            'height: 100vh; overflow: scroll;',
            'height: 100dvh; with padding-bottom: calc(16px + env(safe-area-inset-bottom, 0px)); on the footer',
            'position: absolute; top: 0; font-size: 12px;',
            'display: none; on the cart footer until the user scrolls',
          ],
          correctIndex: 1,
          explanation: 'Using 100dvh adapts to the in-app browser’s visible height, and env(safe-area-inset-bottom) keeps the button clear of the device’s bottom gesture bar.',
          hint: 'You need both dynamic viewport height and bottom safe-area padding.',
        },
      },
    ],
    visualExample: {
      badge: 'Mobile Ergonomics',
      title: 'Fixing a Clipped Cart Drawer & Hard-to-Reach Controls',
      brandScenario: 'A DTC apparel store gets most of its traffic from Instagram mobile ads, but mobile cart-to-checkout completion lags far behind desktop.',
      hypothesis: 'Replacing 100vh with 100dvh, adding safe-area padding, and enlarging touch targets to 48px will eliminate clipped Checkout buttons and mis-taps.',
      visualType: 'cart',
      metrics: [
        { label: 'Tap Target Height', before: '32px', after: '48px', lift: 'Meets Material/WCAG AAA', isPositive: true },
        { label: 'Viewport Container', before: '100vh (clipped)', after: '100dvh + safe-area', lift: 'Zero CTA clipping', isPositive: true },
        { label: 'Input Font Size', before: '13px (iOS zoom)', after: '16px (no zoom)', lift: 'Stable layout', isPositive: true },
      ],
      baseline: {
        title: 'Desktop-Shrunk Mobile Cart Drawer',
        tag: 'Before',
        description: 'Built with 100vh and small controls copied from desktop.',
        elements: [
          { label: 'Close (×) — 24×24px top-right', type: 'button', variant: 'neutral' },
          { label: 'Promo code input (13px font)', subtext: 'Triggers iOS Safari zoom on tap', type: 'alert', variant: 'warning' },
          { label: 'Proceed to Checkout', subtext: 'Partially hidden behind Safari bottom bar', type: 'button', variant: 'danger', highlight: true },
        ],
        critiqueOrBenefits: [
          '100vh ignores Safari’s bottom toolbar, clipping the Checkout CTA.',
          '13px promo input zooms the screen and disorients shoppers.',
          'Small quantity +/- buttons cause accidental removals.',
        ],
      },
      optimized: {
        title: 'Thumb-First 100dvh Mobile Cart Drawer',
        tag: 'After',
        description: 'Engineered for one-handed thumb use and dynamic browser chrome.',
        elements: [
          { label: 'Quantity Controls — 48×48px targets', subtext: '8px spacing prevents mis-taps', type: 'pill', variant: 'info' },
          { label: 'Promo code input (16px font)', subtext: 'Zero auto-zoom on iOS Safari', type: 'text', variant: 'success' },
          { label: 'Proceed to Checkout — 52px high', subtext: 'Visible above home bar via 100dvh + safe-area', type: 'button', variant: 'success', highlight: true },
        ],
        critiqueOrBenefits: [
          '100dvh + env(safe-area-inset-bottom) keeps Checkout 100% visible.',
          '48px+ touch targets eliminate fat-finger frustration.',
          '16px input font keeps the viewport steady when typing.',
        ],
      },
      keyTakeaways: [
        'Never trust desktop DevTools alone for mobile fixed drawers.',
        'Pair 100dvh with a 100vh fallback and safe-area-inset-bottom.',
        'Treat 48px touch targets and 16px inputs as non-negotiable defaults.',
      ],
      developerNotes: 'Verify viewport-fit=cover is present in the viewport meta tag if you want env(safe-area-inset-bottom) to report non-zero values on notched iPhones.',
    },
    deepDive: {
      title: 'Mobile Ergonomics & Viewport Engineering Playbook',
      overview: 'Most mobile conversion leaks are physical, not persuasive. Shoppers want to buy, but clipped drawers, tiny targets, and in-app browser chrome get in the way.',
      realWorldScenario: 'A skincare brand runs TikTok ads sending 60,000 monthly clicks to a mobile landing page. In TikTok’s in-app browser, the cart drawer uses 100vh, pushing the Checkout button behind the app’s bottom bar. Analytics shows healthy Add-to-Cart rates but abnormally low Initiate Checkout events specifically on iOS.',
      technicalPlaybook: [
        'Segment GA4 funnel drop-off by Device Category (mobile vs desktop) and OS/Browser (iOS Safari, Instagram/TikTok WebView, Android Chrome).',
        'Audit every fixed drawer, modal, and sticky bar on a physical iPhone and Android phone; replace 100vh with height: 100vh; height: 100dvh;.',
        'Add padding-bottom: calc(16px + env(safe-area-inset-bottom, 0px)) to all bottom-anchored bars and ensure viewport-fit=cover is set.',
        'Enforce a minimum 48×48px hit area (via min-height/min-width or padding) and 8px gap on all interactive controls.',
        'Set font-size: 16px on all form inputs and selects, and add touch-action: manipulation to interactive buttons.',
      ],
      clientPitchTip: 'Record a 20-second screen capture on your own phone showing the Checkout button getting cut off inside Instagram’s browser. Clients approve mobile UX fixes immediately when they see the bug with their own eyes.',
    },
    simpleEnglish: {
      coreIdea: 'Most shoppers browse on phones with one thumb, so key buttons must be big, easy to reach near the bottom, and never hidden behind mobile browser bars.',
      simplifiedTerms: [
        {
          term: 'Thumb Zone',
          simpleMeaning: 'The lower part of a phone screen your thumb can tap comfortably without stretching.',
          analogy: 'Like keeping your TV remote on the armrest instead of across the room.',
        },
        {
          term: 'Touch Target',
          simpleMeaning: 'The invisible clickable box around a button or icon.',
          analogy: 'Like making a light switch wide enough to hit easily in the dark.',
        },
        {
          term: 'dvh (Dynamic Viewport Height)',
          simpleMeaning: 'A CSS height unit that automatically adjusts when the phone’s browser bars slide in and out.',
          analogy: 'Like elastic pants that stretch and shrink with you instead of pinching.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Design for real hands on phones, not mice on big desktop screens.' },
        { heading: 'How people actually hold phones: thumb-zone ergonomics', simpleSummary: 'About 75% of mobile taps use one thumb, so put key buttons in easy lower reach.' },
        { heading: 'Touch target sizes and the iOS 16px zoom rule', simpleSummary: 'Make buttons at least 48px tall and inputs 16px so iPhones do not zoom in.' },
        { heading: 'The 100vh trap: fixing hidden buttons with dvh and safe areas', simpleSummary: 'Use 100dvh and safe-area padding so browser bars never hide Checkout.' },
        { heading: 'Common traps (and how pros calculate the business impact)', simpleSummary: 'Avoid stacked bottom widgets and test inside Instagram and TikTok browsers.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Do a 5-minute one-handed phone audit to spot your biggest mobile friction points.' },
      ],
      keyTakeaway: 'Put primary buttons in the thumb zone, size them to 48px+, keep inputs at 16px, and use 100dvh so nothing gets clipped.',
    },
    mistakes: [
      'Placing primary actions like "Add to Cart" or "Filter" in the top-left corner where one-handed thumbs struggle to reach.',
      'Using font sizes below 16px on form inputs, causing iOS Safari to forcefully zoom in and break the layout.',
      'Using 100vh on fixed mobile drawers instead of 100dvh with env(safe-area-inset-bottom).',
    ],
    checklist: [
      'Verify primary CTAs sit within easy thumb reach and are at least 48×48px with 8px spacing.',
      'Confirm all <input>, <select>, and <textarea> elements use font-size: 16px or larger.',
      'Replace 100vh with 100dvh (with 100vh fallback) and safe-area-inset-bottom on fixed mobile drawers.',
      'Test the full shopping flow on a physical iOS and Android phone, including inside an in-app browser.',
    ],
    furtherReading: [
      { title: 'MDN: Viewport-Percentage Lengths (dvh, svh, lvh)', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/length#viewport-percentage_lengths' },
      { title: 'W3C WCAG 2.2: Understanding Target Size (Minimum)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html' },
      { title: 'MDN: CSS env() and Safe Area Insets', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/env' },
    ],
  },

  // =========================================================================
  // LESSON 2: Sticky CTAs & Bottom Sheet Architecture in Liquid
  // =========================================================================
  {
    id: 'm17-l2',
    moduleId: 'module-17',
    slug: 'sticky-ctas-bottom-sheet-liquid',
    title: 'Sticky CTAs & Bottom Sheet Architecture in Liquid',
    estimatedMinutes: 30,
    objectives: [
      'Build a smooth, battery-friendly mobile sticky Add to Cart (ATC) bar in Shopify Liquid using IntersectionObserver.',
      'Design a lightweight Bottom Sheet drawer for products with multiple sizes or colors.',
      'Synchronize variant price and stock status between the main product form and the sticky bar.',
      'Protect Interaction to Next Paint (INP ≤ 200ms) and avoid layout shifts when sticky UI appears.',
    ],
    videoSource: {
      title: 'Shopify Liquid Crash Course (10 Minutes!)',
      embedUrl: 'https://www.youtube-nocookie.com/embed/-fEcwEouBDc',
      channel: 'Shopify AI + Dev',
      duration: '11:00',
      description: 'Curated technical CRO masterclass from Shopify AI + Dev covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['Shopify Liquid Crash Course (10 Minutes!)'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine walking down a long grocery aisle reading nutrition labels. When you finally decide to buy a box of cereal, imagine if your shopping cart were chained to the entrance 50 meters back—you would have to walk all the way back just to drop it in. That is what happens on a long mobile **Product Detail Page (PDP)** without a sticky button.

Mobile shoppers scroll through 5 to 8 screen-heights of photos, ingredients, size guides, and customer reviews before feeling ready to buy. If they decide "Yes, I want this!" while reading reviews at the bottom, forcing them to flick-scroll back to the top adds friction and gives them time to hesitate or get distracted.

A **sticky Call-to-Action (CTA)** is a compact bar pinned to the bottom of the screen that appears *only* after the shopper scrolls past the main Add to Cart button. It keeps the "Add to Cart" button right under their thumb at the exact moment their confidence peaks.`,
        callout: {
          type: 'tip',
          text: 'Do not show the sticky bar while the main Add to Cart button is already on screen. Showing two identical "Add to Cart" buttons at the same time wastes valuable screen space and looks cluttered.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'When should a mobile sticky Add to Cart bar become visible on a product page?',
          options: [
            'Immediately when the page loads, covering the main product photo.',
            'Only after the shopper scrolls past the main Add to Cart button so it is no longer visible.',
            'Only after the shopper has been on the page for 60 seconds.',
            'Only when the shopper clicks the back button.',
          ],
          correctIndex: 1,
          explanation: 'Showing the sticky bar only after the native Add to Cart button leaves the screen avoids duplicate buttons and keeps the top of the page clean.',
          hint: 'Think about avoiding duplicate CTAs on a small screen.',
        },
      },
      {
        heading: 'Building a zero-jank sticky bar with IntersectionObserver',
        body: `An older way to show a sticky bar was attaching a \`window.addEventListener('scroll', ...)\` listener and checking \`getBoundingClientRect()\` on every pixel scrolled. On mid-range phones, that triggers constant layout work, makes scrolling feel choppy (**jank**), and drains battery.

The modern browser standard is **IntersectionObserver**—a built-in API that watches an element (your main Add to Cart button) and notifies your JavaScript *only* when it enters or leaves the screen. We then animate the sticky bar with CSS \`transform: translateY(...)\`, which runs smoothly on the graphics processor (GPU) without causing **Cumulative Layout Shift (CLS — unexpected page jumping)**.

**Worked Example — Shopify Liquid sticky bar + IntersectionObserver:**`,
        code: `{% comment %} snippets/sticky-mobile-atc.liquid {% endcomment %}
{% assign current_variant = product.selected_or_first_available_variant %}

<div
  id="StickyMobileBar"
  class="sticky-mobile-bar"
  aria-hidden="true"
>
  <div class="sticky-mobile-bar__inner">
    <div class="sticky-mobile-bar__info">
      <span class="sticky-mobile-bar__title">{{ product.title | truncate: 24 }}</span>
      <span class="sticky-mobile-bar__price" id="StickyPrice">
        {{ current_variant.price | money }}
      </span>
    </div>

    <button
      type="button"
      id="StickyAtcBtn"
      class="btn-mobile-primary sticky-mobile-bar__btn"
      data-variant-id="{{ current_variant.id }}"
      {% unless current_variant.available %}disabled{% endunless %}
    >
      {% if current_variant.available %}
        {{ 'products.product.add_to_cart' | t }}
      {% else %}
        {{ 'products.product.sold_out' | t }}
      {% endif %}
    </button>
  </div>
</div>

<style>
  .sticky-mobile-bar {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 40;
    background: #ffffff;
    border-top: 1px solid #e5e7eb;
    padding: 12px 16px calc(12px + env(safe-area-inset-bottom, 0px));
    /* Hide off-screen using transform so no layout shift occurs */
    transform: translateY(110%);
    transition: transform 0.25s ease-out;
  }
  .sticky-mobile-bar.is-visible {
    transform: translateY(0);
  }
  @media (min-width: 768px) {
    .sticky-mobile-bar { display: none; }
  }
</style>

<script>
document.addEventListener('DOMContentLoaded', () => {
  const mainAtc = document.querySelector('form[action*="/cart/add"] [type="submit"]');
  const stickyBar = document.getElementById('StickyMobileBar');
  if (!mainAtc || !stickyBar) return;

  const observer = new IntersectionObserver((entries) => {
    const entry = entries[0];
    // Show sticky bar ONLY when the main button has scrolled ABOVE the viewport
    const scrolledPast = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    stickyBar.classList.toggle('is-visible', scrolledPast);
    stickyBar.setAttribute('aria-hidden', String(!scrolledPast));
  }, { threshold: 0 });

  observer.observe(mainAtc);
});
</script>`,
        language: 'liquid',
        callout: {
          type: 'shopify',
          text: 'Notice the check entry.boundingClientRect.top < 0. Without it, the sticky bar might pop up when the user is still at the very top of the page above a tall product gallery!',
        },
        practice: {
          type: 'code',
          question: 'Why does the IntersectionObserver callback check both !entry.isIntersecting AND entry.boundingClientRect.top < 0?',
          options: [
            'To make the sticky bar appear only on iPhones and stay hidden on Android.',
            'To ensure the sticky bar only appears after the shopper scrolls PAST the main button, not while it is still below the fold on initial load.',
            'To prevent Shopify from adding the product twice to the cart.',
            'To force the browser to recalculate layout on every pixel of scroll.',
          ],
          correctIndex: 1,
          explanation: 'If the main Add to Cart button starts below the fold, !entry.isIntersecting is true on load. Checking top < 0 confirms the user has scrolled past it.',
          hint: 'What is boundingClientRect.top when an element is above vs. below the screen?',
        },
      },
      {
        heading: 'Bottom Sheet architecture for multi-variant products',
        body: `A simple sticky bar works great for a single-option product (like a face serum). But what if you sell running shoes with **4 colors and 8 sizes**? You cannot squeeze 32 options into a 64px sticky bar.

There are two common approaches:
- **Bad approach:** Tapping the sticky button scrolls the user all the way back to the top of the page to pick a size. That breaks their reading flow and feels jarring.
- **Pro approach — Bottom Sheet:** Tapping the sticky button slides up a compact **Bottom Sheet** (a half-screen modal anchored to the bottom of the phone). Inside, the shopper taps a large 48px size tile right in their thumb zone and immediately taps "Confirm & Add to Cart."

**Worked Example — Multi-variant flow comparison:**
- *Before (scroll-to-top):* Shopper reads reviews at 80% scroll depth -> taps sticky "Select Size" -> page jumps back to 10% scroll -> shopper picks Size M -> taps Add to Cart -> loses their place in reviews.
- *After (Bottom Sheet):* Shopper reads reviews at 80% scroll depth -> taps sticky "Choose Size — \$88" -> Bottom Sheet slides up over the bottom 45% of the screen -> taps "M" tile -> taps "Add to Cart" -> cart drawer opens smoothly.`,
        callout: {
          type: 'note',
          text: 'Keep Bottom Sheet tap handlers fast so Interaction to Next Paint (INP) stays ≤ 200ms. Avoid heavy DOM queries or synchronous network calls before opening the sheet.',
        },
        practice: {
          type: 'scenario',
          question: 'You are optimizing a Shopify apparel PDP with 6 sizes and 4 colors. Shoppers often read reviews at the bottom before deciding. What should happen when they tap the sticky bar if no size is selected yet?',
          options: [
            'Automatically add Size Medium to the cart without asking.',
            'Open a thumb-friendly Bottom Sheet displaying the size tiles so they can pick and add without leaving their spot.',
            'Redirect the shopper to the homepage to start over.',
            'Show a tiny 12px dropdown menu at the very top of the screen.',
          ],
          correctIndex: 1,
          explanation: 'A Bottom Sheet keeps variant selection inside the thumb zone and preserves the shopper’s place on the page.',
          hint: 'How can you let them choose a size without jumping away or guessing their size?',
        },
      },
      {
        heading: 'Keeping variant state in sync & protecting INP',
        body: `A sticky bar that shows the **wrong price** or lets a user click "Add to Cart" on a **sold-out variant** destroys trust immediately. Whenever the shopper changes a variant on the main product form (for example, switching from "30ml — \$28" to "100ml — \$64"), your sticky bar must update its displayed price, button label, and \`data-variant-id\`.

You also need to protect **Interaction to Next Paint (INP)**—the Core Web Vital that measures how quickly a page visually responds after a user taps. Google’s "Good" threshold for INP is **≤ 200 milliseconds** at the 75th percentile of real users. When a shopper taps your sticky button, show an instant visual state change (like a loading spinner or "Adding...") *before* awaiting the \`/cart/add.js\` network response.

**Worked Example — Instant UI feedback + Cart Ajax API call:**`,
        code: `// Sync sticky CTA with Shopify Ajax Cart API while protecting INP
const stickyBtn = document.getElementById('StickyAtcBtn');

stickyBtn?.addEventListener('click', async () => {
  const variantId = Number(stickyBtn.dataset.variantId);
  if (!variantId || stickyBtn.disabled) return;

  // 1. Instant visual feedback so the next paint happens well under 200ms (good INP)
  const originalLabel = stickyBtn.textContent;
  stickyBtn.disabled = true;
  stickyBtn.textContent = 'Adding...';

  try {
    const res = await fetch(window.Shopify.routes.root + 'cart/add.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: [{ id: variantId, quantity: 1 }] }),
    });
    if (!res.ok) throw new Error('Could not add item');

    // 2. Trigger your theme's cart drawer refresh event
    document.dispatchEvent(new CustomEvent('cart:open'));
  } catch (err) {
    stickyBtn.textContent = 'Try again';
  } finally {
    setTimeout(() => {
      stickyBtn.disabled = false;
      stickyBtn.textContent = originalLabel;
    }, 600);
  }
});`,
        language: 'javascript',
        practice: {
          type: 'multiple-choice',
          question: 'Why should you update the sticky button text to "Adding..." immediately before calling fetch("/cart/add.js")?',
          options: [
            'Shopify’s API rejects requests if the button text is not changed first.',
            'It gives immediate visual feedback so the browser paints quickly, keeping Interaction to Next Paint (INP) fast and reassuring the shopper.',
            'It reduces the size of the JSON payload sent to Shopify.',
            'It prevents IntersectionObserver from disconnecting.',
          ],
          correctIndex: 1,
          explanation: 'Updating the button immediately yields a fast visual response (good INP ≤ 200ms) and prevents shoppers from rage-tapping while waiting on 4G.',
          hint: 'Think about how INP measures the delay between a tap and the next visual update.',
        },
      },
      {
        heading: 'Common traps (and how pros avoid sticky clutter)',
        body: `Sticky bars can backfire if they collide with other floating elements. Watch out for these three traps:
1. **The "Bottom Pile-Up":** A live-chat bubble, a loyalty widget, a cookie consent bar, and a sticky ATC bar all fighting for the bottom 80px. *Pro fix:* Hide or offset chat/loyalty widgets upward (e.g., \`bottom: 92px\`) on PDPs whenever the sticky bar is visible, and keep the cookie banner at a higher \`z-index\` until dismissed.
2. **Forgetting safe-area padding:** On modern iPhones, the bottom gesture bar overlaps the lower ~20–34px of the screen. Always include \`env(safe-area-inset-bottom)\` in your sticky bar’s bottom padding.
3. **Sync drift on variant change:** If your theme uses custom events (like Shopify Dawn’s \`PUB_SUB_EVENTS.variantChange\`), subscribe to that event so the sticky bar updates its price, image, and availability every time a shopper picks a new option.

**Before / After mobile PDP footer collision:**
- *Before:* Chat bubble sits directly on top of the right side of the "Add to Cart" button; shoppers accidentally open customer support instead of buying.
- *After:* CSS moves the chat launcher up above the sticky bar (or hides it on mobile PDP scroll) so the entire sticky CTA is 100% unobstructed.`,
        callout: {
          type: 'warning',
          text: 'Always add extra bottom padding to your page <footer> equal to the height of your sticky bar (e.g. 80px) so the sticky bar never hides your privacy policy or support links at the bottom of the page.',
        },
        practice: {
          type: 'scenario',
          question: 'After launching a sticky mobile ATC bar, customer support notices a sudden spike in accidental blank chat messages on mobile product pages. What is the most likely cause?',
          options: [
            'The sticky bar broke Shopify’s checkout webhook.',
            'The floating live-chat bubble overlaps the right side of the sticky Add to Cart button, causing mis-taps.',
            'IntersectionObserver automatically opens chat widgets on scroll.',
            'The product price is too high for mobile visitors.',
          ],
          correctIndex: 1,
          explanation: 'When a floating chat launcher sits at bottom-right over a sticky ATC bar, shoppers trying to tap "Add to Cart" accidentally tap the chat icon.',
          hint: 'Think about what else lives in the bottom-right corner of many Shopify stores.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Here is your quick recap for sticky CTAs and Bottom Sheets:
- **Capture intent at the right moment:** Reveal the sticky bar only *after* the shopper scrolls past the main Add to Cart button.
- **Use \`IntersectionObserver\` + CSS \`transform\`:** Avoid scroll-event jank and keep Cumulative Layout Shift (CLS) at zero.
- **Use Bottom Sheets for multi-variant products:** Let shoppers pick sizes or colors in the thumb zone without jumping back to the top of the page.
- **Sync state & protect INP:** Keep variant price/availability synced, show instant feedback on tap (INP ≤ 200ms), and clear overlapping chat widgets.

**Try it yourself:**
Open a product page with multiple sizes on your phone. Scroll down to the reviews section. Does a sticky button appear? If yes, tap it and check: (1) does it stay clear of chat/cookie widgets, (2) does it show the right price when you change variants, and (3) does it let you choose a size without jumping awkwardly? Note one concrete improvement you would ship first.`,
        practice: {
          type: 'multiple-choice',
          question: 'Which CSS property should you animate to slide a sticky bar into view without causing layout shifts (CLS)?',
          options: [
            'height (from 0px to 72px)',
            'margin-top (from 100px to 0px)',
            'transform: translateY(...) on a position: fixed element',
            'padding-bottom (from 0px to 80px)',
          ],
          correctIndex: 2,
          explanation: 'Animating transform on a fixed-position element runs on the compositor thread and does not push other page elements around, keeping CLS at 0.',
          hint: 'Which property moves an element visually without triggering browser layout recalculations?',
        },
      },
    ],
    visualExample: {
      badge: 'Sticky CTA + Bottom Sheet',
      title: 'Multi-Variant Mobile PDP Sticky Flow',
      brandScenario: 'An athletic footwear store sees mobile shoppers read 6+ reviews at the bottom of the PDP, then abandon without scrolling back up to select a shoe size.',
      hypothesis: 'Adding an IntersectionObserver sticky bar that opens a thumb-zone Bottom Sheet for size selection will increase mobile Add-to-Cart rate without hurting INP or CLS.',
      visualType: 'pdp',
      metrics: [
        { label: 'Scroll Back Needed', before: '5–8 screens', after: '0 screens', lift: 'Instant capture', isPositive: true },
        { label: 'Scroll Listener Overhead', before: 'window.onscroll', after: 'IntersectionObserver', lift: 'Zero scroll jank', isPositive: true },
        { label: 'Layout Shift (CLS)', before: '0.09 (height anim)', after: '0.00 (transform)', lift: 'Zero shift', isPositive: true },
      ],
      baseline: {
        title: 'No Sticky CTA (Scroll-Back Friction)',
        tag: 'Before',
        description: 'Shopper reaches reviews at the bottom with no way to add to cart.',
        elements: [
          { label: 'Customer Reviews (4.8 ★)', subtext: 'Shopper is now convinced to buy', type: 'text', variant: 'info' },
          { label: 'Floating Chat Bubble', subtext: 'Only visible button in thumb zone', type: 'pill', variant: 'warning' },
          { label: 'Main Add to Cart Button', subtext: '5 screens back up at the top', type: 'alert', variant: 'danger', highlight: true },
        ],
        critiqueOrBenefits: [
          'Forces shoppers to scroll back up 5+ screens after reading reviews.',
          'Purchase intent cools off during the extra navigation.',
        ],
      },
      optimized: {
        title: 'Sticky Bar + Thumb-Zone Size Bottom Sheet',
        tag: 'After',
        description: 'Sticky bar docks cleanly after scrolling past main ATC; tap opens size sheet.',
        elements: [
          { label: 'Bottom Sheet: Select Size', subtext: 'Large 48×48px tiles: 8 · 9 · 10 · 11', type: 'variant', variant: 'primary' },
          { label: 'Sticky Bar: Trail Runner — $128', subtext: 'Synced price + safe-area padding', type: 'price', variant: 'info' },
          { label: 'Add to Cart — 48px CTA', subtext: 'Instant "Adding..." state for INP ≤ 200ms', type: 'button', variant: 'success', highlight: true },
        ],
        critiqueOrBenefits: [
          'Captures purchase intent right at the reviews section.',
          'Zero CLS via fixed position + transform: translateY.',
          'Chat bubble offset upward so zero accidental taps occur.',
        ],
      },
      keyTakeaways: [
        'Trigger sticky bars with IntersectionObserver and boundingClientRect.top < 0.',
        'Use a Bottom Sheet instead of scroll-to-top for multi-variant products.',
        'Always offset or hide competing floating widgets.',
      ],
      developerNotes: 'Subscribe to your theme’s variant-change event so the sticky bar updates price, variant ID, and Sold Out state automatically.',
    },
    deepDive: {
      title: 'High-Performance Sticky Bar & Bottom Sheet Engineering',
      overview: 'A great sticky mobile CTA feels invisible until needed, responds in under 200ms, stays synced with variant selections, and never collides with chat or cookie widgets.',
      realWorldScenario: 'An apparel merchant installed a third-party sticky cart app that injected 140KB of JavaScript, used a scroll listener, and failed to update when shoppers switched from "Regular" to "Tall" sizing. Replacing it with a 60-line native Liquid snippet + IntersectionObserver cut script weight dramatically and fixed variant mismatches.',
      technicalPlaybook: [
        'Render the sticky bar in a lightweight Liquid snippet using product.selected_or_first_available_variant.',
        'Observe the primary form submit button with IntersectionObserver and toggle .is-visible only when !entry.isIntersecting && entry.boundingClientRect.top < 0.',
        'Animate visibility strictly with transform: translateY(...) and add safe-area-inset-bottom padding.',
        'For multi-variant products, open a native <dialog> or accessible Bottom Sheet containing 48×48px variant tiles.',
        'Update button UI state immediately on click before awaiting /cart/add.js to keep INP ≤ 200ms, and offset floating chat widgets above the bar.',
      ],
      clientPitchTip: 'Replacing bloated third-party sticky bar apps with native Liquid code is an easy "double win" pitch: better mobile conversion AND faster page speed while saving monthly app fees.',
    },
    simpleEnglish: {
      coreIdea: 'A sticky bottom Add to Cart bar lets mobile shoppers buy the moment they feel ready—without scrolling all the way back to the top.',
      simplifiedTerms: [
        {
          term: 'IntersectionObserver',
          simpleMeaning: 'A built-in browser tool that watches whether an element is visible on screen without slowing down scrolling.',
          analogy: 'Like a motion-sensor light that only turns on when you walk past, instead of someone checking the hallway every second.',
        },
        {
          term: 'Bottom Sheet',
          simpleMeaning: 'A half-screen panel that slides up from the bottom of a phone so you can pick options with your thumb.',
          analogy: 'Like pulling a small tray toward you instead of getting up to walk to the counter.',
        },
        {
          term: 'INP (Interaction to Next Paint)',
          simpleMeaning: 'How fast the screen reacts visually after you tap a button (good is 200 milliseconds or less).',
          analogy: 'Like pressing an elevator button and seeing it light up right away so you know it worked.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Keep the buy button close when shoppers finish reading reviews at the bottom.' },
        { heading: 'Building a zero-jank sticky bar with IntersectionObserver', simpleSummary: 'Use IntersectionObserver and CSS transform for smooth, shift-free docking.' },
        { heading: 'Bottom Sheet architecture for multi-variant products', simpleSummary: 'Use a thumb-friendly Bottom Sheet for sizes and colors instead of jumping up.' },
        { heading: 'Keeping variant state in sync & protecting INP', simpleSummary: 'Keep prices synced and show "Adding..." right away on tap.' },
        { heading: 'Common traps (and how pros avoid sticky clutter)', simpleSummary: 'Prevent chat bubbles, cookie bars, and safe areas from overlapping the CTA.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Audit a multi-variant PDP on your own phone to spot sticky bar friction.' },
      ],
      keyTakeaway: 'Use IntersectionObserver, CSS transform, synced variant data, and Bottom Sheets to capture mobile intent smoothly.',
    },
    mistakes: [
      'Using window.addEventListener("scroll") with layout reads, causing choppy scrolling (jank) on mobile devices.',
      'Letting floating chat bubbles, loyalty widgets, or cookie banners overlap the sticky Add to Cart button.',
      'Failing to synchronize variant price and sold-out state between the main product form and the sticky bar.',
    ],
    checklist: [
      'Trigger the sticky bar with IntersectionObserver only after scrolling past the main ATC button (top < 0).',
      'Animate with CSS transform: translateY(...) and include env(safe-area-inset-bottom) padding.',
      'Sync variant ID, price, and availability whenever the shopper changes options.',
      'Give immediate visual feedback on tap to keep INP ≤ 200ms and clear overlapping floating widgets.',
    ],
    furtherReading: [
      { title: 'MDN: Intersection Observer API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API' },
      { title: 'web.dev: Optimize Interaction to Next Paint (INP)', url: 'https://web.dev/articles/optimize-inp' },
      { title: 'Shopify Dev: Ajax Cart API Reference', url: 'https://shopify.dev/docs/api/ajax/reference/cart' },
    ],
  },

  // =========================================================================
  // LESSON 3: Mobile Touch Targets, Form Inputs & Keyboard Traps
  // =========================================================================
  {
    id: 'm17-l3',
    moduleId: 'module-17',
    slug: 'mobile-touch-targets-form-keyboard-traps',
    title: 'Mobile Touch Targets, Form Inputs & Keyboard Traps',
    estimatedMinutes: 25,
    objectives: [
      'Configure HTML5 inputmode, autocomplete, and autocapitalize attributes so mobile phones open the exact right keyboard.',
      'Explain why inputmode="numeric" is better than type="number" for ZIP/postal codes and credit cards.',
      'Prevent the mobile virtual keyboard from covering active fields or submit buttons using interactive-widget and visualViewport.',
      'Design clear, human-friendly mobile form labels and error messages that reduce drop-off.',
    ],
    videoSource: {
      title: 'UI/UX Form Design DO\'s and DON\'Ts! Review',
      embedUrl: 'https://www.youtube-nocookie.com/embed/I5Vz2pl8pPI',
      channel: 'DesignCourse',
      duration: '11:15',
      description: 'Curated technical CRO masterclass from DesignCourse covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['UI/UX Form Design DO\'s and DON\'Ts! Review'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Typing on a smartphone glass screen is slow, cramped, and error-prone. Imagine filling out a paper form with a thick crayon while standing on a moving bus—every extra box, awkward capital letter, or hidden line makes you want to give up.

On ecommerce sites, **form friction** (anything that makes typing or submitting harder than necessary) is one of the fastest ways to lose high-intent buyers. While **Shopify Checkout** and modern **Checkout UI Extensions** already handle many mobile keyboard rules natively, your storefront still has plenty of custom forms: email/SMS popups, account login, B2B quote requests, contact pages, gift-note boxes, and cart discount fields.

When you give the browser the right HTML hints, the phone does half the work for the shopper: it opens the number pad for digits, turns off annoying auto-capitalization for emails, and lets the user autofill their address in one tap.`,
        callout: {
          type: 'tip',
          text: 'Every tap you save in a mobile form lowers mental effort. One-tap browser autofill (via proper autocomplete attributes) can turn a 25-tap address into a 1-tap action.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why do HTML5 keyboard and autofill attributes still matter on a Shopify store even though Shopify Checkout is already optimized?',
          options: [
            'Shopify Checkout disables mobile keyboards unless themes enable them.',
            'Custom theme forms—like newsletter popups, login pages, cart promo boxes, and quote forms—rely on your own HTML attributes.',
            'HTML5 attributes are required for Google Ads to track conversions.',
            'Mobile browsers ignore Shopify Checkout styling without them.',
          ],
          correctIndex: 1,
          explanation: 'Shopify handles its native Checkout ergonomics, but every custom form inside your theme or landing pages depends on your HTML.',
          hint: 'Where else besides Checkout do mobile shoppers type on a storefront?',
        },
      },
      {
        heading: 'Opening the right keyboard with inputmode and autocomplete',
        body: `Three HTML attributes dramatically improve mobile typing:
- **\`inputmode\`:** Tells the phone *which virtual keyboard layout* to display (\`numeric\`, \`tel\`, \`email\`, \`decimal\`, \`search\`) without changing how the browser validates or strips characters.
- **\`autocomplete\`:** Uses standard tokens (like \`email\`, \`tel\`, \`postal-code\`, \`given-name\`) so iOS and Android suggest the shopper’s saved info right above the keyboard.
- **\`autocapitalize="off"\` & \`autocorrect="off"\`:** Stops phones from capitalizing the first letter of an email address or "correcting" an unusual last name or promo code.

**Why NOT \`type="number"\` for ZIP codes or card numbers?**
\`type="number"\` is meant for mathematical quantities (like age or item count). It shows ugly up/down spinner arrows, lets users accidentally change the number by scrolling, and can strip leading zeros (turning Boston ZIP code \`02115\` into \`2115\`). For digit strings like postal codes or verification codes, use \`type="text" inputmode="numeric" pattern="[0-9]*"\`.

**Worked Example — Frictionless mobile form inputs:**`,
        code: `<!-- Phone: opens the large telephone keypad + enables 1-tap autofill -->
<label for="customer-phone">Phone (for delivery updates)</label>
<input
  id="customer-phone"
  type="tel"
  name="phone"
  inputmode="tel"
  autocomplete="tel"
  placeholder="(555) 123-4567"
>

<!-- US ZIP / Numeric Postal Code: opens number pad without stripping leading 0s -->
<label for="postal-code">ZIP Code</label>
<input
  id="postal-code"
  type="text"
  name="postal-code"
  inputmode="numeric"
  pattern="[0-9]*"
  autocomplete="postal-code"
  placeholder="02115"
>

<!-- Email: opens @ key, disables auto-capitalization and spellcheck -->
<label for="customer-email">Email Address</label>
<input
  id="customer-email"
  type="email"
  name="email"
  inputmode="email"
  autocomplete="email"
  autocapitalize="off"
  autocorrect="off"
  spellcheck="false"
  placeholder="alex@example.com"
>`,
        language: 'html',
        callout: {
          type: 'note',
          text: 'Selling internationally? Remember that countries like the UK (SW1A 1AA) and Canada (M5V 3L9) use letters in postal codes! Only use inputmode="numeric" when the country’s postal code is strictly digits.',
        },
        practice: {
          type: 'code',
          question: 'Why should you use type="text" inputmode="numeric" pattern="[0-9]*" instead of type="number" for a 6-digit SMS verification code?',
          options: [
            'type="number" does not work inside <form> tags.',
            'type="number" can strip leading zeros and add unwanted spinner arrows, whereas type="text" + inputmode="numeric" preserves exact digits while opening the number pad.',
            'inputmode="numeric" automatically encrypts the code before submission.',
            'type="number" only works on Android phones.',
          ],
          correctIndex: 1,
          explanation: 'A code like "004821" is a string of digits, not a math quantity. type="text" with inputmode="numeric" keeps leading zeros intact and opens the numeric keypad.',
          hint: 'Think about what happens to a code that starts with zero (004821).',
        },
      },
      {
        heading: 'Solving keyboard traps: interactive-widget & VisualViewport',
        body: `When a mobile virtual keyboard pops up, it takes over **40% to 50% of the screen**. Historically, mobile browsers did not shrink the page layout when the keyboard opened—they only shrank the **Visual Viewport** (what you can actually see), while the **Layout Viewport** stayed full height underneath.

The result is a **keyboard trap**: the shopper taps an email input inside a modal or cart drawer, the keyboard slides up, and the "Apply" or "Submit" button gets buried behind the keyboard.

Today, you have two clean tools to fix this:
1. **Declarative HTML (\`interactive-widget=resizes-content\`):** Adding this to your viewport meta tag tells Chromium browsers (Android Chrome) and Firefox to shrink the layout itself when the keyboard opens, automatically pushing bottom buttons above the keyboard.
2. **Cross-browser JavaScript (\`window.visualViewport\`):** For iOS Safari and custom fixed modals, listen to \`visualViewport\` resize events to calculate the exact keyboard height and shift your button bar cleanly above it.

**Worked Example — Viewport meta + VisualViewport fallback:**`,
        code: `<!-- 1. Tell supporting mobile browsers to resize layout above the keyboard -->
<meta name="viewport" content="width=device-width, initial-scale=1.0, interactive-widget=resizes-content">

<script>
// 2. Sync a CSS variable with the real keyboard height (covers iOS Safari too)
if (window.visualViewport) {
  const updateKeyboardOffset = () => {
    const keyboardHeight = Math.max(
      0,
      window.innerHeight - window.visualViewport.height - window.visualViewport.offsetTop
    );
    document.documentElement.style.setProperty('--keyboard-height', \`\${keyboardHeight}px\`);
  };

  window.visualViewport.addEventListener('resize', updateKeyboardOffset);
  window.visualViewport.addEventListener('scroll', updateKeyboardOffset);
}
</script>`,
        language: 'html',
        practice: {
          type: 'multiple-choice',
          question: 'What does adding interactive-widget=resizes-content to the viewport meta tag do on supporting mobile browsers?',
          options: [
            'It disables the on-screen keyboard on mobile devices.',
            'It resizes the layout viewport when the virtual keyboard opens so bottom-pinned buttons move up into view.',
            'It makes all form inputs 16px automatically.',
            'It replaces the native keyboard with a custom HTML keyboard.',
          ],
          correctIndex: 1,
          explanation: 'resizes-content shrinks the layout viewport along with the visual viewport when the keyboard appears, preventing fixed bottom submit buttons from being hidden.',
          hint: 'Think about the difference between resizing the layout vs. letting the keyboard cover it.',
        },
      },
      {
        heading: 'Labels, placeholders, and helpful error states',
        body: `A very common mobile design mistake is using **placeholder text as the only label** (for example, putting "Street Address" inside the input box and removing the \`<label>\` above it). The moment the shopper taps the box and starts typing, the placeholder vanishes! If they get distracted for two seconds, they forget what the field asked for.

Always keep a visible \`<label>\` above the input, use a clear border contrast, and write **actionable error messages** right next to the field that failed.

**Worked Example — Before / After mobile error microcopy:**
- *Before:* Red banner at the top of the page says \`"Error: Invalid input."\` Shopper has to scroll up and down guessing which box is wrong.
- *After:* Inline message right below the phone field says \`"Please enter a 10-digit phone number (e.g., 555-123-4567)."\` The field border turns red and focus moves directly to that input so they can fix it in 2 seconds.`,
        callout: {
          type: 'warning',
          text: 'Never clear the entire form when one field has an error. Keeping all valid fields filled in saves the shopper from re-typing everything on a tiny keyboard.',
        },
        practice: {
          type: 'scenario',
          question: 'A mobile shopper submits a B2B quote form, misses one required field, and sees a generic "Form invalid" message at the top while their other 6 inputs get wiped blank. What should you fix first?',
          options: [
            'Add a CAPTCHA to make sure they are human.',
            'Preserve all valid entries, scroll to the missing field, and show a clear inline message explaining exactly what is needed.',
            'Make the "Form invalid" text larger and uppercase.',
            'Split the 6 fields across 6 separate page reloads.',
          ],
          correctIndex: 1,
          explanation: 'Preserving user input and pointing directly to the exact field with clear guidance removes frustration and rescues form completion.',
          hint: 'What causes the biggest emotional drop-off when a mobile form fails?',
        },
      },
      {
        heading: 'Common traps (and how the pros audit mobile forms)',
        body: `When senior CRO practitioners audit mobile forms, they look for three silent conversion killers:
1. **Prominent empty coupon boxes:** Putting a huge, wide-open "Enter Promo Code" input right above the Checkout button invites shoppers to leave your site and search Google for coupon codes—and many never come back. *Pro fix:* Hide it behind a subtle text link ("Have a promo code?") that expands on tap.
2. **Tiny checkboxes and radio buttons:** A 14×14px "I agree to SMS updates" checkbox is painful to tap. Always wrap the checkbox *and* its text inside a \`<label>\` with at least 44–48px of clickable height.
3. **Splitting simple fields unnecessarily:** Asking for "First Name" and "Last Name" works with autofill, but splitting a phone number into three tiny boxes \`( ___ ) ___ - ____\` breaks browser autofill and forces extra taps. Use one clean \`type="tel"\` input instead.`,
        practice: {
          type: 'multiple-choice',
          question: 'Why do CRO pros often collapse a cart drawer’s promo code input behind a subtle "Have a promo code?" link?',
          options: [
            'Shopify does not allow promo codes in cart drawers.',
            'An empty, prominent promo box reminds shoppers they might be missing a deal, sending them off-site to search for coupons.',
            'Collapsed links load fewer CSS files.',
            'Mobile keyboards cannot type uppercase promo codes.',
          ],
          correctIndex: 1,
          explanation: 'Shoppers who already have a code will happily tap the link, while shoppers without a code are not tempted to abandon checkout to hunt for discounts.',
          hint: 'Think about how a shopper without a coupon feels when they see a big empty "Discount Code" box.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Let’s review the essentials for mobile forms and keyboards:
- **Match the keyboard to the data:** Use \`inputmode="tel"\`, \`inputmode="email"\`, and \`inputmode="numeric"\` (only for digit-only fields, never international alphanumeric postal codes).
- **Skip \`type="number"\` for codes:** Use \`type="text" inputmode="numeric" pattern="[0-9]*"\` so leading zeros are never stripped.
- **Prevent keyboard traps:** Combine \`interactive-widget=resizes-content\` with \`window.visualViewport\` so submit buttons stay reachable when the keyboard opens.
- **Keep labels visible and errors helpful:** Never rely on placeholders alone, never wipe valid inputs on error, and keep inputs at \`16px+\`.

**Try it yourself:**
Open a newsletter popup, login page, or cart drawer on your phone. Tap into the email and phone/ZIP fields and check: (1) does the \`@\` key or number pad appear automatically, (2) does the first letter stay lowercase in the email field, and (3) is the Submit button still visible when the keyboard is open?`,
        practice: {
          type: 'scenario',
          question: 'A Canadian Shopify store sets inputmode="numeric" on its postal code field. Canadian customers complain they cannot finish the form. Why?',
          options: [
            'Canadian phones do not support HTML5 inputmode.',
            'Canadian postal codes contain letters (like M5V 3L9), and inputmode="numeric" opens a digits-only keypad with no letters.',
            'Shopify requires type="number" for Canada.',
            'inputmode="numeric" disables browser autofill in Canada.',
          ],
          correctIndex: 1,
          explanation: 'Because Canadian and UK postal codes are alphanumeric, forcing a numeric-only keyboard blocks shoppers from typing the required letters.',
          hint: 'What does a Canadian or UK postal code look like?',
        },
      },
    ],
    deepDive: {
      title: 'Mobile Form Ergonomics & Virtual Keyboard Engineering',
      overview: 'Eliminating typing friction on custom storefront forms (email capture, SMS opt-in, login, B2B RFQ, and cart promo fields) is one of the highest-ROI technical CRO wins.',
      realWorldScenario: 'A custom-framed art store uses a mobile measurement calculator and quote form. On iOS, tapping the width field zoomed the page (13px font) and opened the alphabetical keyboard, while the keyboard hid the "Get Instant Quote" button. Fixing font-size to 16px, adding inputmode="decimal", and wiring visualViewport lifted form completion dramatically.',
      technicalPlaybook: [
        'Audit every custom <input>, <select>, and <textarea> in theme templates and third-party popups for 16px minimum font size.',
        'Add proper inputmode (tel, email, numeric, decimal) and WHATWG autocomplete tokens (given-name, family-name, email, tel, street-address, postal-code).',
        'Disable autocapitalize, autocorrect, and spellcheck on email, username, and promo code inputs.',
        'Add interactive-widget=resizes-content to the viewport meta tag and wire a visualViewport resize listener for fixed drawers/modals on iOS Safari.',
        'Replace placeholder-only designs with persistent <label> elements, 48px-tall tap rows for checkboxes/radios, and inline error validation that preserves valid inputs.',
      ],
      clientPitchTip: 'Show clients a side-by-side video of tapping their current email/phone form versus an optimized form with 1-tap autofill and the right keypad. The speed difference is obvious in 5 seconds.',
    },
    simpleEnglish: {
      coreIdea: 'Good mobile forms open the right keyboard automatically, let phones autofill details in one tap, and never let the on-screen keyboard hide the Submit button.',
      simplifiedTerms: [
        {
          term: 'inputmode',
          simpleMeaning: 'An HTML setting that tells a phone whether to show the regular keyboard, number pad, or email keyboard.',
          analogy: 'Like handing someone a calculator when they need to enter numbers instead of a full typewriter.',
        },
        {
          term: 'Visual Viewport',
          simpleMeaning: 'The part of the phone screen you can actually see after the on-screen keyboard pops up.',
          analogy: 'Like looking through a car windshield when the sun visor is pulled halfway down.',
        },
        {
          term: 'Keyboard Trap',
          simpleMeaning: 'When the phone’s on-screen keyboard covers the input box or the Submit button so the shopper gets stuck.',
          analogy: 'Like opening a notepad on top of the "Sign Here" line of a contract.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Every extra tap on a tiny phone keyboard costs conversions.' },
        { heading: 'Opening the right keyboard with inputmode and autocomplete', simpleSummary: 'Use inputmode, autocomplete, and autocapitalize="off" to speed up typing.' },
        { heading: 'Solving keyboard traps: interactive-widget & VisualViewport', simpleSummary: 'Keep submit buttons visible above the keyboard on both Android and iOS.' },
        { heading: 'Labels, placeholders, and helpful error states', simpleSummary: 'Keep labels visible above fields and show clear, inline fixes on error.' },
        { heading: 'Common traps (and how the pros audit mobile forms)', simpleSummary: 'Collapse promo boxes, enlarge checkbox tap areas, and avoid split phone boxes.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Test your own store’s forms on a phone to catch keyboard and label issues.' },
      ],
      keyTakeaway: 'Use the right inputmode, enable autocomplete, keep labels visible, and make sure the keyboard never covers your Submit button.',
    },
    mistakes: [
      'Using type="number" instead of type="text" inputmode="numeric" pattern="[0-9]*" for numeric codes (which strips leading zeros and adds spinner arrows).',
      'Leaving autocapitalize enabled on email inputs or using inputmode="numeric" on alphanumeric international postal codes.',
      'Relying on placeholder text as the only field label and wiping out valid inputs when a single validation error occurs.',
    ],
    checklist: [
      'Audit all custom theme inputs for proper inputmode, autocomplete, and autocapitalize="off" where appropriate.',
      'Ensure all inputs use font-size: 16px minimum and have visible <label> elements.',
      'Test modals and cart drawers with the virtual keyboard open on both iOS Safari and Android Chrome.',
      'Collapse cart promo code fields behind a subtle toggle link and preserve user input on validation errors.',
    ],
    furtherReading: [
      { title: 'web.dev: Learn Forms', url: 'https://web.dev/learn/forms/' },
      { title: 'MDN: HTML inputmode Global Attribute', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inputmode' },
      { title: 'MDN: VisualViewport API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/VisualViewport' },
    ],
  },

  // =========================================================================
  // LESSON 4: 1-Tap Mobile Wallets
  // =========================================================================
  {
    id: 'm17-l4',
    moduleId: 'module-17',
    slug: 'one-tap-mobile-wallets-conversion-friction',
    title: '1-Tap Mobile Wallets: Shop Pay, Apple Pay & Google Pay Micro-Friction',
    estimatedMinutes: 25,
    objectives: [
      'Explain why accelerated 1-tap wallets (Shop Pay, Apple Pay, Google Pay) dramatically outperform manual mobile form entry.',
      'Implement Shopify’s native Liquid patterns for accelerated checkout buttons on both Product Pages and Cart Drawers.',
      'Eliminate promo-code and tiered-discount friction before shoppers tap an express wallet using the Cart Ajax API.',
      'Avoid button clutter and checkout cannibalization when placing express payment options.',
    ],
    videoSource: {
      title: 'How to use Apple Pay | Apple Support',
      embedUrl: 'https://www.youtube-nocookie.com/embed/cxchWpM_I-0',
      channel: 'Apple Support',
      duration: '3:10',
      description: 'Curated technical CRO masterclass from Apple Support covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['How to use Apple Pay', 'Apple Support'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Think about the difference between paying a highway toll by digging through your bag for exact coins versus driving straight through an automatic E-ZPass lane. On a smartphone, manually typing a 16-digit credit card number, expiration date, CVV, billing address, and shipping address is like stopping to count coins in traffic.

**Accelerated checkout** (also called **1-tap mobile wallets** like **Shop Pay**, **Apple Pay**, and **Google Pay**) lets shoppers pay using saved shipping and card details verified with Face ID, Touch ID, or a quick code. No getting off the couch to find a physical wallet, and no 15-field form to type on glass.

According to an independent study commissioned by Shopify with a major global management consulting firm, **Shop Pay can lift checkout conversion by up to 50%** compared to guest checkout, outperforms other accelerated checkouts by **at least 10%**, and even the **mere presence** of Shop Pay can lift lower-funnel conversion by **up to 5%** thanks to shopper familiarity and trust.`,
        callout: {
          type: 'shopify',
          text: 'Shop Pay now connects well over 100 million pre-opted-in buyers across Shopify stores—meaning many first-time visitors to your brand already have their address and card saved.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why do 1-tap wallets like Shop Pay and Apple Pay convert significantly higher on mobile than manual guest checkouts?',
          options: [
            'They automatically give every shopper a 20% discount.',
            'They eliminate manual typing of shipping and card fields and remove the need to physically fetch a credit card.',
            'They bypass shipping fees on all Shopify stores.',
            'They hide the order total until after payment is complete.',
          ],
          correctIndex: 1,
          explanation: 'Stored shipping and payment credentials verified by biometrics remove the highest-friction step of mobile shopping: typing 12–15 form fields.',
          hint: 'What physical and typing effort do stored wallets remove?',
        },
      },
      {
        heading: 'Dynamic Checkout Buttons in Liquid: PDP vs. Cart Drawer',
        body: `Shopify gives theme developers two distinct Liquid patterns for accelerated checkout buttons. Using the right one in the right place matters:

1. **On the Product Page (PDP):** Inside \`{% form 'product', product %}\`, use \`{{ form | payment_button }}\`. Shopify automatically shows the single best accelerated button for that shopper’s device and history (for example, Apple Pay on Safari iOS or Shop Pay for recognized users). This skips the cart and goes straight to express checkout for that single item.
2. **In the Cart Page / Cart Drawer:** Use \`{% if additional_checkout_buttons %}{{ content_for_additional_checkout_buttons }}{% endif %}\`. This renders your store’s active express wallets below the main Checkout button with a clear "Or" divider, covering *all* items currently in the cart.

**Worked Example — Clean Cart Drawer checkout block in Liquid:**`,
        code: `{% comment %} sections/cart-drawer.liquid — Checkout + Express Wallets {% endcomment %}
<div class="cart-drawer__actions">
  <!-- Primary Standard Checkout CTA -->
  <button
    type="submit"
    name="checkout"
    form="CartDrawer-Form"
    class="btn-mobile-primary"
  >
    Checkout · {{ cart.total_price | money }}
  </button>

  <!-- Accelerated Wallets (Shop Pay, Apple Pay, Google Pay, etc.) -->
  {% if additional_checkout_buttons %}
    <div class="cart-drawer__divider" aria-hidden="true">
      <span>or express checkout</span>
    </div>
    <div class="cart-drawer__dynamic-checkout-buttons">
      {{ content_for_additional_checkout_buttons }}
    </div>
  {% endif %}
</div>`,
        language: 'liquid',
        callout: {
          type: 'note',
          text: 'If your cart drawer re-renders dynamically via Shopify’s Section Rendering API, verify that additional checkout buttons stay initialized after cart updates (modern themes like Dawn handle this, while custom AJAX drawers need testing).',
        },
        practice: {
          type: 'code',
          question: 'Which Liquid snippet is the correct way to render accelerated checkout buttons inside a Shopify Cart Drawer?',
          options: [
            '{{ form | payment_button }}',
            '{% if additional_checkout_buttons %}{{ content_for_additional_checkout_buttons }}{% endif %}',
            '{{ shop.enabled_payment_types | payment_type_svg_tag }}',
            '<a href="/checkout?wallet=apple">Apple Pay</a>',
          ],
          correctIndex: 1,
          explanation: 'form | payment_button is for single-product forms on PDPs, whereas content_for_additional_checkout_buttons renders active express wallets for the full cart.',
          hint: 'One pattern belongs inside {% form "product" %}, and the other belongs in the cart.',
        },
      },
      {
        heading: 'Solving the promo-code & cart-discount friction trap',
        body: `Here is a subtle micro-friction problem that hurts many stores: a shopper clicks an ad promising **"15% off with code WELCOME15."** They add an item, open the cart drawer, and tap **Apple Pay**—only to see the *full, undiscounted price* inside the Apple Pay payment sheet! Confused, they cancel the sheet to hunt for where to enter the promo code.

Modern Shopify themes solve this cleanly by letting shoppers apply discount codes *directly inside the cart drawer* using Shopify’s native **Cart Ajax API** (\`/cart/update.js\`) with the \`discount\` parameter. Once applied, the cart total updates immediately—and the discounted price carries straight into Shop Pay, Apple Pay, or Google Pay!

**Worked Example — Applying a discount code via \`/cart/update.js\`:**`,
        code: `// Apply a promo code inside the cart drawer before 1-tap wallet checkout
async function applyCartDiscount(code) {
  const cleanCode = code.trim();

  const res = await fetch(window.Shopify.routes.root + 'cart/update.js', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // Pass "" to clear codes, or comma-separated codes if stacking is enabled
    body: JSON.stringify({ discount: cleanCode }),
  });

  if (!res.ok) throw new Error('Unable to update discount');
  const updatedCart = await res.json();

  // Re-render cart drawer totals so the shopper sees the savings immediately
  renderCartTotals(updatedCart);
  return updatedCart;
}`,
        language: 'javascript',
        callout: {
          type: 'tip',
          text: 'For paid social campaigns (Meta, TikTok), send clicks to a Shopify shareable discount link (like /discount/WELCOME15?redirect=/products/hero-item) or use Automatic Discounts so shoppers never have to type a code at all!',
        },
        practice: {
          type: 'code',
          question: 'How can you programmatically apply a discount code to a shopper’s Shopify cart without a full page reload so it carries into Apple Pay?',
          options: [
            'Store the code in localStorage and hope Apple Pay reads it.',
            'Send a POST request to /cart/update.js with a JSON body containing { discount: "CODE" }.',
            'Change the product title text in the DOM using innerHTML.',
            'Ask the shopper to email customer support after paying.',
          ],
          correctIndex: 1,
          explanation: 'Shopify’s Cart Ajax API natively accepts the discount parameter on POST /cart/update.js, updating the cart session before express checkout launches.',
          hint: 'Which Shopify Ajax endpoint updates cart attributes, notes, and discounts?',
        },
      },
      {
        heading: 'When to show vs. hide express buttons on the PDP',
        body: `Express buttons are powerful, but **more buttons does not always equal more profit**. Look closely at your store’s **Average Order Value (AOV)** and shopping behavior:

- **Single-item, impulse-buy stores** (for example, a \$45 phone case or a hero skincare product): Showing \`{{ form | payment_button }}\` on the PDP works wonderfully because most buyers only want 1 item and love finishing in 10 seconds.
- **Multi-item, bundle, or upsell-driven stores** (for example, apparel or supplements where shoppers normally buy 3+ items to unlock free shipping at \$75): Putting a huge "Buy with Shop Pay" button on the PDP can *bypass* your cart drawer, cutting off free-shipping progress bars and cross-sells. In those stores, many CRO teams keep the PDP focused on **"Add to Cart"** and place express wallets prominently inside the **Cart Drawer** and **Checkout**.

**Worked Example — Checking Revenue Per Session (illustrative example):**
Suppose an A/B test enables PDP express checkout on an apparel store (10,000 mobile sessions per variant):
- *Variant A (Express wallets in Cart Drawer only):* 2.2% CVR × \$95 AOV = **\$2.09 Revenue Per Session (RPS)**.
- *Variant B (Express button also on PDP):* 2.3% CVR × \$82 AOV = **\$1.89 RPS** (more people bought, but skipped cart upsells!).
Always judge PDP express-button tests by **Revenue Per Session (RPS)** and **profit**, not conversion rate alone.`,
        practice: {
          type: 'calculation',
          question: 'Illustrative example: Variant A has 2.0% CVR and $100 AOV. Variant B (adding a PDP Buy Now button) raises CVR to 2.2% but drops AOV to $85 because shoppers skip cart upsells. Which variant earns higher Revenue Per Session (RPS)?',
          options: [
            'Variant A ($2.00 RPS vs. $1.87 RPS)',
            'Variant B ($2.20 RPS vs. $2.00 RPS)',
            'They are exactly tied at $2.00 RPS',
            'You cannot calculate RPS without knowing bounce rate',
          ],
          correctIndex: 0,
          explanation: 'RPS = CVR × AOV. Variant A = 0.020 × $100 = $2.00. Variant B = 0.022 × $85 = $1.87. Even with higher CVR, Variant A makes more money per visitor.',
          hint: 'Multiply Conversion Rate (as a decimal) by AOV for each variant.',
        },
      },
      {
        heading: 'Common traps (and how the pros keep wallets clean)',
        body: `Avoid these three wallet mistakes that create visual clutter or broken checkouts:
1. **The "Wall of 6 Wallets":** Stacking Shop Pay, Apple Pay, Google Pay, PayPal, Amazon Pay, and Venmo in a tall vertical stack pushes the cart summary out of view and causes choice paralysis. Limit visible express buttons to your top 2–3 wallets (typically Shop Pay + device-native Apple Pay / Google Pay, plus PayPal if your audience relies on it).
2. **Broken cart-only requirements:** If your store requires a delivery date picker, age verification checkbox, or mandatory gift note in the cart drawer, a PDP \`payment_button\` will bypass those fields completely. Hide PDP dynamic checkout when cart-level inputs are required.
3. **Never testing on a real wallet-enabled device:** Apple Pay buttons only render on Safari iOS/macOS when an active card is in Apple Wallet. If you only test in Chrome on desktop, you will never see how Apple Pay actually looks or behaves for iPhone shoppers.`,
        callout: {
          type: 'warning',
          text: 'Never hide accelerated checkout buttons inside a collapsed accordion. Shoppers should immediately see their favorite 1-tap wallet option in the cart drawer or at the top of checkout.',
        },
        practice: {
          type: 'scenario',
          question: 'A florist store requires shoppers to choose a mandatory delivery date in the cart drawer before checking out. Some orders are arriving with no delivery date. What is the most likely reason?',
          options: [
            'Shopify Checkout deletes cart attributes on mobile.',
            'The product page has {{ form | payment_button }} enabled, allowing shoppers to jump straight to checkout and bypass the cart drawer.',
            'Apple Pay does not support florist stores.',
            'Mobile browsers ignore <input type="date"> tags.',
          ],
          correctIndex: 1,
          explanation: 'PDP dynamic checkout buttons skip the cart page/drawer entirely, bypassing any required cart-level inputs like delivery date pickers.',
          hint: 'Which button skips the cart step altogether?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Here is your 1-tap wallet summary:
- **Leverage stored credentials:** Shop Pay, Apple Pay, and Google Pay eliminate manual mobile form typing and lift conversion substantially (Shopify’s study shows up to 50% lift for Shop Pay vs. guest checkout).
- **Use the right Liquid tag:** \`{{ form | payment_button }}\` on PDPs (single item) vs. \`{{ content_for_additional_checkout_buttons }}\` in Cart Drawers (full cart).
- **Apply discounts before the wallet opens:** Use \`POST /cart/update.js\` with \`{ discount }\`, shareable \`/discount/CODE\` links, or Automatic Discounts so shoppers see their savings inside the wallet sheet.
- **Measure RPS, not just CVR:** Test whether PDP express buttons help or hurt AOV on multi-item stores, and keep visible wallets clean (2–3 max).

**Try it yourself:**
Open a Shopify store on your phone (ideally Safari with Apple Pay or a browser with Shop Pay). Add an item to the cart and tap an express wallet button (stop before confirming payment!). Check: (1) how many taps did it take to reach the payment sheet, (2) are too many wallet buttons stacked together, and (3) if you enter a promo code in the cart, does the discounted total show up inside the wallet sheet?`,
        practice: {
          type: 'multiple-choice',
          question: 'Which metric should you use as your primary guardrail when A/B testing an express checkout button on a multi-item store’s Product Page?',
          options: [
            'Time on Page',
            'Revenue Per Session (RPS) alongside Conversion Rate and AOV',
            'Total Pageviews',
            'Social Media Shares',
          ],
          correctIndex: 1,
          explanation: 'Tracking RPS catches trade-offs where express checkout lifts conversion rate slightly but lowers AOV by bypassing cart upsells.',
          hint: 'Which single metric combines both Conversion Rate and Average Order Value?',
        },
      },
    ],
    visualExample: {
      badge: 'Express Wallets',
      title: 'Clean Cart Drawer Express Checkout with Pre-Applied Discount',
      brandScenario: 'A DTC coffee brand runs Instagram ads with code BREW15. Mobile shoppers tap Apple Pay in the cart drawer, see full price, and abandon.',
      hypothesis: 'Applying the discount in-cart via /cart/update.js and decluttering 6 stacked wallet buttons down to 2 primary options will lift mobile checkout completion.',
      visualType: 'checkout',
      metrics: [
        { label: 'Wallet Buttons Shown', before: '6 stacked', after: '2 contextual', lift: 'Less choice paralysis', isPositive: true },
        { label: 'Promo Code in Wallet', before: 'Missing', after: 'Pre-applied via Ajax', lift: 'Accurate total', isPositive: true },
        { label: 'Shop Pay Lift (Shopify Study)', before: 'Guest checkout', after: 'Shop Pay', lift: 'Up to +50% CVR', isPositive: true },
      ],
      baseline: {
        title: 'Cluttered Wallets & Unapplied Discount',
        tag: 'Before',
        description: 'Six wallet buttons crowd the drawer and ad promo code is not applied.',
        elements: [
          { label: 'Subtotal: $48.00 (no discount shown)', subtext: 'Shopper expected 15% off from ad', type: 'price', variant: 'warning' },
          { label: '6 Stacked Wallet Buttons', subtext: 'Shop Pay, Apple Pay, GPay, PayPal, Amazon, Venmo', type: 'alert', variant: 'danger', highlight: true },
          { label: 'Checkout Button pushed off-screen', type: 'button', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Six stacked buttons create visual noise and hide the cart items.',
          'Apple Pay sheet shows $48.00 instead of $40.80, causing cancellations.',
        ],
      },
      optimized: {
        title: 'Streamlined Express Checkout + Active Discount',
        tag: 'After',
        description: 'Discount applied via /cart/update.js; clean hierarchy with 2 express options.',
        elements: [
          { label: 'BREW15 Applied (-$7.20)', subtext: 'Updated total: $40.80 carries into wallet', type: 'badge', variant: 'success' },
          { label: 'Checkout · $40.80', subtext: 'Primary 48px CTA', type: 'button', variant: 'primary' },
          { label: 'Shop Pay · Apple Pay', subtext: 'Clean side-by-side express options', type: 'button', variant: 'success', highlight: true },
        ],
        critiqueOrBenefits: [
          'Shopper sees the exact discounted total inside the 1-tap wallet sheet.',
          'Clean 2-wallet layout eliminates decision fatigue.',
        ],
      },
      keyTakeaways: [
        'Use /cart/update.js { discount } or /discount/CODE links so wallet sheets show the real discounted price.',
        'Limit visible express wallets to 2–3 top performers.',
        'Test PDP payment_button against Revenue Per Session (RPS) on multi-item stores.',
      ],
      developerNotes: 'Remember that Apple Pay only renders on real Safari devices with Apple Wallet configured—always QA on physical hardware.',
    },
    deepDive: {
      title: 'Accelerated Checkout Architecture & AOV Protection',
      overview: '1-tap wallets are the single fastest lever for mobile checkout conversion, but poor placement or missing cart discounts can quietly erode AOV or cause wallet-sheet abandonment.',
      realWorldScenario: 'A supplement brand with a $75 free-shipping threshold saw strong Shop Pay adoption on PDPs, but their AOV dropped from $84 to $52 because single-bottle buyers bypassed the cart drawer’s 2-bottle bundle upsell. Moving express wallets strictly to the Cart Drawer and Checkout restored AOV while keeping mobile CVR high.',
      technicalPlaybook: [
        'Enable Shop Pay, Apple Pay, and Google Pay in Shopify Admin Payments settings and verify domain verification for Apple Pay.',
        'Audit whether your store is single-item dominant (test {{ form | payment_button }} on PDP) or multi-item/bundle dominant (keep express wallets in Cart Drawer via content_for_additional_checkout_buttons).',
        'Wire an in-cart promo toggle using POST /cart/update.js with { discount } (or use Automatic Discounts / shareable /discount/CODE ad URLs) so discounted totals pass into express wallet sheets.',
        'Limit visible express buttons to the top 2–3 payment methods used by your audience to prevent vertical crowding.',
        'Measure any PDP express-button change using Revenue Per Session (RPS) and gross profit per session, not CVR alone.',
      ],
      clientPitchTip: 'Ask the merchant to check their Shopify Analytics payment-method breakdown. Showing them how much higher Shop Pay and Apple Pay convert compared to manual card entry makes wallet optimization an instant priority.',
    },
    simpleEnglish: {
      coreIdea: '1-tap wallets like Shop Pay and Apple Pay let mobile shoppers buy in seconds without typing card numbers—just make sure discounts apply cleanly and buttons do not clutter the screen.',
      simplifiedTerms: [
        {
          term: 'Accelerated Checkout',
          simpleMeaning: 'A fast payment button (like Shop Pay, Apple Pay, or Google Pay) that fills in your saved address and card automatically.',
          analogy: 'Like using tap-to-pay with your phone at a coffee shop instead of counting cash.',
        },
        {
          term: 'Revenue Per Session (RPS)',
          simpleMeaning: 'The average amount of money earned from each store visit (Conversion Rate × Average Order Value).',
          analogy: 'Like judging a restaurant by total sales per table, not just how many people ordered water.',
        },
        {
          term: 'Cart Ajax API',
          simpleMeaning: 'Shopify’s behind-the-scenes tool that updates the shopping cart (items or promo codes) without reloading the page.',
          analogy: 'Like a waiter updating your bill on a tablet right at the table.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: '1-tap wallets remove painful mobile typing and significantly boost checkout completion.' },
        { heading: 'Dynamic Checkout Buttons in Liquid: PDP vs. Cart Drawer', simpleSummary: 'Use payment_button on PDPs and content_for_additional_checkout_buttons in carts.' },
        { heading: 'Solving the promo-code & cart-discount friction trap', simpleSummary: 'Apply discounts via /cart/update.js so wallet sheets show the discounted price.' },
        { heading: 'When to show vs. hide express buttons on the PDP', simpleSummary: 'Check Revenue Per Session so PDP express buttons do not undercut cart upsells.' },
        { heading: 'Common traps (and how the pros keep wallets clean)', simpleSummary: 'Avoid stacking 6 wallets, watch cart-only requirements, and test on real iPhones.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Test a live 1-tap wallet flow on your phone to check speed and discount accuracy.' },
      ],
      keyTakeaway: 'Make 1-tap wallets effortless, apply discounts before the wallet opens, and guard AOV by measuring Revenue Per Session.',
    },
    mistakes: [
      'Stacking 5–6 competing wallet buttons vertically in the cart drawer, causing clutter and decision fatigue.',
      'Running promo-code ads without applying the discount before express checkout, causing shoppers to see full price inside Apple Pay or Shop Pay.',
      'Enabling PDP dynamic checkout buttons when the store relies on mandatory cart-drawer inputs (like delivery dates) or multi-item upsells.',
    ],
    checklist: [
      'Confirm Shop Pay, Apple Pay, and Google Pay are active in Shopify Admin Payments settings.',
      'Use {{ form | payment_button }} only when single-item PDP checkout makes sense for AOV; use content_for_additional_checkout_buttons in the cart drawer.',
      'Ensure promo codes apply via /cart/update.js or /discount/CODE links before shoppers tap an express wallet.',
      'Test Apple Pay on a physical iOS Safari device with an active card in Apple Wallet.',
    ],
    furtherReading: [
      { title: 'Shopify Dev: Accelerated Checkout in Themes', url: 'https://shopify.dev/docs/storefronts/themes/pricing-payments/accelerated-checkout' },
      { title: 'Shopify Dev: Ajax Cart API (/cart/update.js)', url: 'https://shopify.dev/docs/api/ajax/reference/cart' },
      { title: 'Shopify: Shop Pay Overview & Performance', url: 'https://www.shopify.com/shop-pay' },
    ],
  },

  // =========================================================================
  // LESSON 5: Mobile Page Speed & Layout Shift (CLS) on 4G Networks
  // =========================================================================
  {
    id: 'm17-l5',
    moduleId: 'module-17',
    slug: 'mobile-speed-cls-on-cellular-networks',
    title: 'Mobile Page Speed & Layout Shift (CLS) on 4G Networks',
    estimatedMinutes: 25,
    objectives: [
      'Explain Google’s three Core Web Vitals (LCP, INP, CLS) and their official "Good" thresholds at the 75th percentile.',
      'Deliver right-sized mobile hero images in Shopify Liquid using image_url, image_tag, widths, sizes, fetchpriority, and preload.',
      'Eliminate Cumulative Layout Shift (CLS) caused by late-loading review stars, announcement bars, and third-party widgets.',
      'Test mobile performance accurately using Chrome DevTools throttling, PageSpeed Insights (CrUX field data), and real cellular networks.',
    ],
    videoSource: {
      title: 'How to improve Cumulative Layout Shift (CLS) Shopify Store | Google Page Speed',
      embedUrl: 'https://www.youtube-nocookie.com/embed/V74zTvrorcQ',
      channel: 'Shopioso',
      duration: '5:37',
      description: 'Curated technical CRO masterclass from Shopioso covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['How to improve Cumulative Layout Shift (CLS) Shopify Store', 'Google Page Speed'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine walking into a store where the front door takes 4 seconds to unlock—and the moment you reach for a jacket, the shelf suddenly drops down two feet so you grab the wrong item. You would walk right back out.

That is what a slow, jumpy mobile website feels like on a cellular 4G connection. On fast office Wi-Fi, a 2MB uncompressed banner image loads in the blink of an eye. On a commuter’s phone with spotty 4G, that same file can stall the screen for several seconds while shoppers lose patience and bounce.

Google measures real-world user experience with three **Core Web Vitals** (evaluated at the **75th percentile** of real visits—meaning at least 75% of your visitors must get a "Good" experience):
- **LCP (Largest Contentful Paint — loading speed):** How fast the main above-the-fold image or headline appears. **Good: ≤ 2.5 seconds.**
- **INP (Interaction to Next Paint — responsiveness):** How fast the page visually reacts to taps and clicks. **Good: ≤ 200 milliseconds.**
- **CLS (Cumulative Layout Shift — visual stability):** How much page elements unexpectedly jump around while loading. **Good: ≤ 0.1** (aim for \`< 0.05\`).`,
        callout: {
          type: 'note',
          text: 'Google evaluates Core Web Vitals separately for mobile and desktop. A store can pass easily on desktop while failing on mobile—and mobile is where most of your paid traffic lands.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'What are Google’s official "Good" thresholds for Core Web Vitals (at the 75th percentile of real user visits)?',
          options: [
            'LCP ≤ 4.0s, INP ≤ 500ms, CLS ≤ 0.25',
            'LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1',
            'LCP ≤ 1.0s, INP ≤ 50ms, CLS ≤ 0.0',
            'LCP ≤ 5.0s, INP ≤ 1000ms, CLS ≤ 0.5',
          ],
          correctIndex: 1,
          explanation: 'Google’s official "Good" targets are LCP ≤ 2.5 seconds, INP ≤ 200 milliseconds, and CLS ≤ 0.1 at the 75th percentile.',
          hint: 'Remember: 2.5 seconds to load, 200 milliseconds to react, 0.1 stability.',
        },
      },
      {
        heading: 'Right-sized responsive images with Shopify image_tag',
        body: `One of the biggest mobile LCP killers is forcing a 390px-wide phone to download a giant 2,400px desktop hero image. Even worse is adding \`loading="lazy"\` to your top hero image—which tells the browser to *wait* before downloading the very first picture the shopper needs to see!

In modern Shopify Liquid, always pipe \`image_url\` into \`image_tag\`. Shopify automatically generates explicit \`width\` and \`height\` attributes (preventing CLS), serves modern formats (WebP/AVIF), and builds a responsive \`srcset\` from your \`widths\` list.

For your **above-the-fold LCP hero image** (usually when \`section.index == 1\`), set:
- \`loading: 'eager'\` (never lazy-load the hero!)
- \`fetchpriority: 'high'\` (tells the browser to download it first)
- \`preload: true\` (Shopify sends a \`Link: rel=preload\` HTTP header so the browser starts fetching even earlier)
- Accurate \`sizes\` so mobile phones download a ~750px file instead of a 2000px file.

**Worked Example — Fast, zero-CLS mobile hero in Liquid:**`,
        code: `{% comment %} sections/hero-banner.liquid — LCP-optimized responsive image {% endcomment %}
{% if section.index == 1 %}
  {{ section.settings.image
    | image_url: width: 1600
    | image_tag:
      widths: '375, 550, 750, 1100, 1600',
      sizes: '(max-width: 768px) 100vw, 50vw',
      loading: 'eager',
      fetchpriority: 'high',
      preload: true,
      alt: section.settings.image.alt | escape,
      class: 'hero-banner__img'
  }}
{% else %}
  {% comment %} Below-the-fold images SHOULD be lazy-loaded {% endcomment %}
  {{ section.settings.image
    | image_url: width: 1600
    | image_tag:
      widths: '375, 550, 750, 1100, 1600',
      sizes: '(max-width: 768px) 100vw, 50vw',
      loading: 'lazy',
      alt: section.settings.image.alt | escape,
      class: 'hero-banner__img'
  }}
{% endif %}`,
        language: 'liquid',
        callout: {
          type: 'warning',
          text: 'Use preload: true ONLY on the single above-the-fold LCP image. Preloading 5 images at once clogs the mobile network pipe and slows down the hero.',
        },
        practice: {
          type: 'code',
          question: 'A developer notices the mobile product page LCP is 4.2 seconds. Checking the HTML, the main hero product image has loading="lazy" and no sizes attribute. What is the best fix?',
          options: [
            'Keep loading="lazy" and add preload: true to every image on the page.',
            'Switch the hero image to loading: "eager", fetchpriority: "high", preload: true, and provide accurate widths and sizes.',
            'Convert the image to an uncompressed PNG file.',
            'Hide the hero image on mobile screens.',
          ],
          correctIndex: 1,
          explanation: 'Lazy-loading the LCP image delays its download. Setting eager loading, high fetchpriority, preload, and accurate responsive sizes dramatically speeds up mobile LCP.',
          hint: 'Never lazy-load the first image a shopper sees above the fold.',
        },
      },
      {
        heading: 'Stopping Cumulative Layout Shift (CLS) from dynamic widgets',
        body: `Nothing makes a mobile shopper angrier than tapping "Add to Cart" at the exact split-second a late-loading reviews widget or announcement bar pops in above it—pushing the page down so they accidentally tap a link they did not want. That jump is **Cumulative Layout Shift (CLS)**.

Common CLS culprits on Shopify mobile stores:
- **Third-party review stars** (Judge.me, Yotpo, Okendo) injected 1 second after page load.
- **Dynamic announcement bars** or geo-IP currency banners that push the entire header downward.
- **Web fonts** that swap from a narrow system font to a wider custom font, wrapping a 1-line product title onto 2 lines.

**The fix is simple: reserve the space in CSS before JavaScript runs.** Give widget containers a \`min-height\` matching their loaded height, and give media wrappers an explicit \`aspect-ratio\`.

**Worked Example — Reserving space for review stars & announcement bar:**`,
        code: `/* Reserve vertical space so late-loading widgets never push Add to Cart down */
.pdp-review-badge-slot {
  min-height: 24px; /* Matches height of the 5-star rating row */
  display: flex;
  align-items: center;
}

.announcement-bar-slot {
  min-height: 36px; /* Prevents top-of-page header jump */
  background: #111827;
  color: #ffffff;
}

/* Reserve exact square ratio for product gallery before image decodes */
.pdp-media-frame {
  aspect-ratio: 1 / 1;
  width: 100%;
  overflow: hidden;
  background: #f3f4f6;
}`,
        language: 'css',
        practice: {
          type: 'scenario',
          question: 'On a mobile PDP, the "Add to Cart" button jumps down by 30px one second after load when the third-party review stars finish rendering. What is the cleanest fix?',
          options: [
            'Remove customer reviews from mobile product pages.',
            'Add a CSS min-height matching the star badge height to the review wrapper container so space is reserved from the start.',
            'Delay rendering the Add to Cart button for 3 seconds.',
            'Add loading="lazy" to the Add to Cart button.',
          ],
          correctIndex: 1,
          explanation: 'Reserving the exact vertical height with min-height ensures the stars fill an already-allocated slot with zero layout shift.',
          hint: 'How do you keep a late-loading box from pushing elements below it?',
        },
      },
      {
        heading: 'How to test mobile speed like a pro (Lab vs. Field data)',
        body: `Speed tools give you two different kinds of numbers, and beginners often confuse them:
1. **Field Data (Real Users — CrUX):** Found at the top of **Google PageSpeed Insights** ("Discover what your real users are experiencing") and in **Shopify’s Web Performance Dashboard**. This reflects actual shoppers on real phones and cellular networks over the past 28 days. **This is what Google uses for SEO and what reflects real CRO impact.**
2. **Lab Data (Simulated Tests):** Lighthouse in Chrome DevTools or WebPageTest using **Slow 4G** throttling and **4× CPU slowdown**. Lab tests are perfect for debugging *before* you publish a change.

**Worked Example — Reading a PageSpeed Insights mobile audit:**
- *Lab score:* 58 (Simulated Slow 4G). LCP is 3.9s because the hero image (1.4MB) is lazy-loaded.
- *Field data (CrUX mobile p75):* LCP 3.4s (Needs Improvement), INP 170ms (Good), CLS 0.18 (Needs Improvement — review stars + announcement bar shifting).
- *Action plan:* (1) Fix hero \`image_tag\` with \`fetchpriority: 'high'\` and responsive \`sizes\`, (2) add \`min-height\` to the review badge and announcement bar. Re-test in Lighthouse immediately, then monitor Shopify’s Web Performance Dashboard over the next 2–4 weeks as field data improves.`,
        callout: {
          type: 'shopify',
          text: 'Check Shopify Admin → Analytics → Reports → Web Performance Dashboard. It tracks your real-user mobile LCP, INP, and CLS automatically without extra setup.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'What is the main difference between CrUX Field Data and Lighthouse Lab Data when auditing mobile speed?',
          options: [
            'Field data measures real shoppers on real devices over 28 days; Lab data runs a single simulated test useful for debugging changes before launch.',
            'Lab data is used by Google Search rankings, while Field data is only for developers.',
            'Field data only measures desktop Wi-Fi users.',
            'Lab data measures CLS, while Field data only measures image file sizes.',
          ],
          correctIndex: 0,
          explanation: 'Field data (CrUX) reflects actual visitor experience across real phones and networks; Lab data (Lighthouse) is a controlled simulation for finding and fixing bugs.',
          hint: 'Think "real world over 28 days" vs. "controlled lab test right now."',
        },
      },
      {
        heading: 'Common traps on mobile cellular networks',
        body: `Watch out for these three mobile speed traps that quietly drain conversion:
1. **Auto-playing HD background videos in the hero:** A 10MB MP4 background video looks cool on desktop fiber, but stalls a 4G phone and competes with your hero image and checkout scripts. Use a crisp static poster image on mobile (or a tiny, muted, compressed clip below the fold).
2. **App-script bloat from uninstalled apps:** Many Shopify apps leave orphaned \`<script>\` tags in \`theme.liquid\` even after you uninstall them, or load heavy chat/review/popup bundles on every single page. Audit your Network tab filtered by "JS" on mobile and remove leftover scripts.
3. **Testing only on office Wi-Fi:** Your brand-new iPhone on 500 Mbps Wi-Fi hides every speed issue. Always throttle Chrome DevTools to **Slow 4G** or turn off Wi-Fi on your phone when QA-ing a landing page.`,
        practice: {
          type: 'scenario',
          question: 'A merchant complains their mobile landing page feels slow for Instagram ad shoppers, even though it loads in 0.8 seconds on their office Wi-Fi. What is the best first diagnostic step?',
          options: [
            'Tell the merchant their customers have bad phones.',
            'Check real-user mobile Field Data in PageSpeed Insights / Shopify Web Performance Dashboard and run a Slow 4G throttled waterfall test to find the heaviest assets.',
            'Delete all CSS files from the theme.',
            'Turn off mobile traffic in Meta Ads Manager.',
          ],
          correctIndex: 1,
          explanation: 'Real-user field data reveals true cellular performance, and a Slow 4G waterfall immediately exposes oversized hero images, videos, or blocking scripts.',
          hint: 'How do you see what real mobile users on cellular networks actually experience?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Let’s wrap up mobile speed and visual stability:
- **Know your p75 targets:** Aim for **LCP ≤ 2.5s**, **INP ≤ 200ms**, and **CLS ≤ 0.1** on real mobile visitors.
- **Optimize your hero with \`image_tag\`:** Never lazy-load the above-the-fold LCP image; use \`widths\`, \`sizes\`, \`loading: 'eager'\`, \`fetchpriority: 'high'\`, and \`preload: true\`.
- **Reserve space to crush CLS:** Set CSS \`min-height\` on dynamic widget slots (reviews, announcement bars) and \`aspect-ratio\` on image frames.
- **Use both Field and Lab data:** Debug locally with Slow 4G throttling, and track real-world wins in PageSpeed Insights and Shopify’s Web Performance Dashboard.

**Try it yourself:**
Paste your store’s product page URL into [PageSpeed Insights](https://pagespeed.web.dev/) and switch to the **Mobile** tab. Write down your mobile LCP, INP, and CLS scores, then scroll to the Diagnostics section to identify the single largest element slowing down LCP or causing layout shift.`,
        practice: {
          type: 'multiple-choice',
          question: 'Which Shopify Liquid setup prevents both oversized mobile downloads AND hero layout shift?',
          options: [
            '<img src="{{ product.featured_image | img_url: \'master\' }}" loading="lazy">',
            '{{ product.featured_image | image_url: width: 1600 | image_tag: widths: \'375, 550, 750, 1100, 1600\', sizes: \'(max-width: 768px) 100vw, 50vw\', loading: \'eager\', fetchpriority: \'high\', preload: true }}',
            '<div style="background-image: url(hero.png)"></div>',
            '<img src="hero.jpg" width="100%">',
          ],
          correctIndex: 1,
          explanation: 'image_url + image_tag outputs explicit width/height (preventing CLS), responsive srcset widths + sizes (preventing oversized downloads), and high-priority eager loading for LCP.',
          hint: 'Look for modern Liquid image_tag with widths, sizes, eager loading, and fetchpriority.',
        },
      },
    ],
    deepDive: {
      title: 'Mobile Core Web Vitals & Cellular Performance Engineering',
      overview: 'Speed and visual stability on 4G cellular networks directly shape bounce rate and checkout trust. Fixing LCP images and reserving CLS slots are the highest-leverage mobile performance wins in Shopify.',
      realWorldScenario: 'A DTC furniture store had a mobile CLS of 0.28 and LCP of 4.4s on CrUX. Their hero image was 2.3MB with loading="lazy", and a third-party review widget plus a geo-shipping banner pushed the PDP down twice after load. Switching to image_tag with fetchpriority="high" + preload and adding CSS min-height placeholders brought mobile CLS down to 0.02 and LCP to 2.1s.',
      technicalPlaybook: [
        'Pull mobile CrUX Field Data from PageSpeed Insights and Shopify’s Web Performance Dashboard to baseline p75 LCP, INP, and CLS.',
        'Replace legacy img_url tags with image_url | image_tag, specifying widths and accurate sizes for mobile breakpoints.',
        'For the single above-the-fold LCP image (section.index == 1), set loading: "eager", fetchpriority: "high", and preload: true; keep below-the-fold media loading: "lazy".',
        'Inspect the Performance panel’s Layout Shift track in Chrome DevTools and add CSS min-height / aspect-ratio reservations for review stars, announcement bars, and dynamic app blocks.',
        'Audit third-party scripts under Slow 4G throttling and remove orphaned app code or defer non-critical widgets.',
      ],
      clientPitchTip: 'Frame mobile speed in plain shopper terms rather than abstract Lighthouse points: "Right now, 4G shoppers wait 4 seconds for the first photo, and the Add to Cart button jumps right when they tap it."',
    },
    simpleEnglish: {
      coreIdea: 'Make mobile pages load fast on 4G by sending right-sized hero images first and reserving space for late-loading widgets so buttons never jump around.',
      simplifiedTerms: [
        {
          term: 'LCP (Largest Contentful Paint)',
          simpleMeaning: 'How many seconds it takes for the biggest main image or headline on the screen to finish loading.',
          analogy: 'Like how fast the main dish arrives at your table after you sit down.',
        },
        {
          term: 'CLS (Cumulative Layout Shift)',
          simpleMeaning: 'A score measuring how much buttons and text unexpectedly jump around while a page loads.',
          analogy: 'Like someone pulling your chair back right as you are about to sit down.',
        },
        {
          term: 'Responsive srcset / sizes',
          simpleMeaning: 'HTML instructions that let a small phone download a smaller image file instead of a huge desktop file.',
          analogy: 'Like ordering a single coffee cup instead of carrying a 5-gallon jug.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Slow 4G loading and jumping buttons drive mobile shoppers away; know the 3 Core Web Vitals.' },
        { heading: 'Right-sized responsive images with Shopify image_tag', simpleSummary: 'Use image_tag with widths, sizes, eager loading, and fetchpriority="high" for hero images.' },
        { heading: 'Stopping Cumulative Layout Shift (CLS) from dynamic widgets', simpleSummary: 'Reserve vertical space with min-height and aspect-ratio before scripts load.' },
        { heading: 'How to test mobile speed like a pro (Lab vs. Field data)', simpleSummary: 'Combine real-user CrUX field data with Slow 4G lab tests to debug and verify fixes.' },
        { heading: 'Common traps on mobile cellular networks', simpleSummary: 'Avoid heavy hero videos, orphaned app scripts, and Wi-Fi-only testing.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Run your PDP through PageSpeed Insights Mobile to spot your #1 speed or CLS fix.' },
      ],
      keyTakeaway: 'Send right-sized eager hero images for fast LCP, and reserve CSS space for dynamic widgets to keep CLS near zero.',
    },
    mistakes: [
      'Serving giant 2000px+ desktop hero images to 390px mobile screens or accidentally adding loading="lazy" to the LCP hero image.',
      'Leaving dynamic app widget containers (review stars, announcement bars) with 0px height before JavaScript loads, causing CLS jumps.',
      'Testing mobile speed only on fast office Wi-Fi instead of checking real-user mobile CrUX field data and Slow 4G throttling.',
    ],
    checklist: [
      'Verify mobile Core Web Vitals at p75 field data: LCP ≤ 2.5s, INP ≤ 200ms, and CLS ≤ 0.1.',
      'Use image_url | image_tag with widths, sizes, loading: "eager", fetchpriority: "high", and preload: true on the single above-the-fold hero image.',
      'Reserve CSS min-height and aspect-ratio for review badges, announcement bars, and media frames.',
      'Test product and landing pages in Chrome DevTools with Slow 4G throttling and check Shopify’s Web Performance Dashboard.',
    ],
    furtherReading: [
      { title: 'web.dev: Optimize Cumulative Layout Shift (CLS)', url: 'https://web.dev/articles/optimize-cls' },
      { title: 'web.dev: Core Web Vitals Overview', url: 'https://web.dev/articles/vitals' },
      { title: 'Shopify Dev: Liquid image_tag Filter', url: 'https://shopify.dev/docs/api/liquid/filters/image_tag' },
    ],
  },
];

export default LESSONS;

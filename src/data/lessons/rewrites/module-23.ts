import { Lesson } from '../../../types/curriculum';

const LESSONS: Lesson[] = [
  // =========================================================================
  // LESSON 1: Automated Regression Testing for A/B Tests with Playwright
  // =========================================================================
  {
    id: 'm23-l1',
    moduleId: 'module-23',
    slug: 'automated-regression-testing-playwright-ab-tests',
    title: 'Automated Regression Testing for A/B Tests with Playwright',
    estimatedMinutes: 30,
    objectives: [
      'Write Playwright end-to-end tests that verify both Control and Treatment variants render and complete core shopping actions.',
      'Test that variant assignment cookies or storage values persist across page reloads and cart transitions.',
      'Intercept network requests and dataLayer events in Playwright to confirm experiment telemetry fires cleanly before launch.',
      'Run multi-browser regression checks (Chromium, WebKit, Firefox) in CI so broken tests never reach live shoppers.',
    ],
    videoSource: {
      title: 'Shopify App Testing Strategies: Add End End-to-End Testing Using Playwright and Mock Service Worker',
      embedUrl: 'https://www.youtube-nocookie.com/embed/NQDM_5am2bo',
      channel: 'Ilias Haddad - Software Developer',
      duration: '19:23',
      description: 'Curated technical CRO masterclass from Ilias Haddad - Software Developer covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['Shopify App Testing Strategies: Add End End', 'End Testing Using Playwright and Mock Service Worker'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine opening a new checkout lane in a busy supermarket, walking away without testing the barcode scanner, and coming back four hours later to find 500 angry shoppers who could not pay.

That is what happens when you launch an A/B test with only quick manual checks. A single broken button listener on iOS Safari can quietly stop shoppers from adding items to their cart while your desktop Chrome preview looks completely fine.

**Automated regression testing** means writing a small robot script that opens your store in real browsers, acts like a real shopper, and checks that nothing broke. **Regression** simply means something that used to work suddenly stops working after a change.

**Playwright** is a free, open-source browser automation tool built by Microsoft. Think of Playwright as a tireless, ultra-fast quality assurance (QA) teammate who tests your Control (original) and Treatment (new variant) pages across Chrome, Safari (WebKit), and Firefox in under a minute—every single time you change code. Whether your team runs native **Shopify Rollouts** server-side tests or custom edge-injected experiments, Playwright catches silent revenue killers before a single customer sees them.`,
        callout: {
          type: 'note',
          text: 'Playwright runs real browser engines: Chromium (Chrome/Edge), WebKit (the engine inside iOS Safari), and Firefox. Testing WebKit is especially important for ecommerce because a huge share of mobile buyers shop on iPhones.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why is manual QA alone risky before launching an A/B test on an ecommerce store?',
          options: [
            'Manual QA cannot be performed on staging domains.',
            'Humans often test only one browser or forget to check cart transitions and tracking events, missing bugs on devices like iOS Safari.',
            'Browsers block manual clicks when an A/B test cookie is active.',
            'Manual QA always takes longer than running the A/B test itself.',
          ],
          correctIndex: 1,
          explanation: 'Manual QA is slow and inconsistent—people easily miss Safari-only bugs, cookie persistence issues, or broken analytics calls. Automated Playwright tests check all of these consistently in seconds.',
          hint: 'Think about what humans commonly overlook when clicking through a page once on their laptop.',
        },
      },
      {
        heading: 'Step 1: Force a variant and test the real shopping flow',
        body: `A common mistake is testing only whether a new element *looks* visible. In CRO, visual checks are not enough—you must prove that the shopper can still pick a size, click **Add to Cart**, and see the item in the cart drawer.

To test an A/B experiment reliably, your script needs **deterministic assignment**—meaning you force the browser into Variant A (Control) or Variant B (Treatment) on purpose instead of waiting for a 50/50 coin flip. Most experimentation tools let you force a variant using a browser **cookie** (a small key-value note stored by the browser) or a URL query parameter.

**Worked Example: Testing a Sticky Mobile Add-to-Cart Bar**
Suppose you are testing a sticky mobile "Add to Cart" bar on a product page (\`/products/artisan-wool-sweater\`). In the Playwright spec below, we:
1. Set a mobile viewport (390×844, similar to an iPhone).
2. Inject the experiment cookie \`ab_exp_sticky_atc=variant_b\` before loading the page.
3. Scroll down past the main Add to Cart button and assert that the sticky bar appears.
4. Click the sticky bar's button and confirm the cart count updates from \`0\` to \`1\`.`,
        code: `// tests/ab-sticky-atc.spec.ts
import { test, expect } from '@playwright/test';

test.describe('A/B Test: Sticky Mobile ATC', () => {
  // Simulate a mobile shopper screen
  test.use({ viewport: { width: 390, height: 844 } });

  test('Variant B shows sticky bar and adds product to cart', async ({ page, context }) => {
    // 1. Force Variant B before visiting the page
    await context.addCookies([
      {
        name: 'ab_exp_sticky_atc',
        value: 'variant_b',
        domain: 'preview-store.myshopify.com',
        path: '/',
      },
    ]);

    // 2. Open the Product Detail Page (PDP)
    await page.goto('https://preview-store.myshopify.com/products/artisan-wool-sweater');

    // 3. Scroll down past the main Add to Cart button
    await page.evaluate(() => window.scrollBy(0, 1200));

    // 4. Verify the sticky bar becomes visible
    const stickyBar = page.locator('#StickyMobileBar');
    await expect(stickyBar).toBeVisible();

    // 5. Click Add to Cart inside the sticky bar and verify cart updates
    await stickyBar.getByRole('button', { name: /add to cart/i }).click();
    await expect(page.locator('#CartCount')).toHaveText('1');
  });
});`,
        language: 'javascript',
        callout: {
          type: 'tip',
          text: 'Always write a second test in the same file for Control (`variant_a`) to prove that your experiment code did not accidentally break or alter the original experience.',
        },
        practice: {
          type: 'code',
          question: 'In the Playwright test above, why do we call `context.addCookies(...)` BEFORE `page.goto(...)`?',
          options: [
            'Playwright throws a syntax error if cookies are added after page load.',
            'So the server or edge worker sees the variant cookie on the very first page request and renders Variant B immediately.',
            'Because Shopify deletes all cookies after `page.goto()` finishes.',
            'To bypass the browser viewport size setting.',
          ],
          correctIndex: 1,
          explanation: 'Setting the cookie before navigation ensures the very first HTTP request carries the variant assignment, matching how a returning or server-assigned shopper experiences Variant B without flicker.',
          hint: 'Think about when a server-side or edge experiment reads the cookie to decide which HTML to send.',
        },
      },
      {
        heading: 'Step 2: Verify variant persistence across reloads',
        body: `What happens if a shopper sees Variant B on the product page, refreshes the page, and suddenly flips back to Control? That bug—called **bucket switching** or **variant flicker**—pollutes your A/B test data because one person experiences both versions.

You can test persistence in Playwright in just four lines of code:
1. Visit the page with no preset cookie (or with a forced query param like \`?ab_force=variant_b\`).
2. Read the cookies stored in the browser context using \`context.cookies()\`.
3. Call \`page.reload()\` to simulate a full browser refresh.
4. Assert that the cookie value is unchanged and Variant B is still active.

**Worked Example: Checking Persistence and Console Errors**
We also attach a \`pageerror\` listener. If any uncaught JavaScript exception occurs in Variant B, the test fails immediately—even if the UI looks fine on the surface.`,
        code: `test('Variant B persists after reload with zero JS errors', async ({ page, context }) => {
  const jsErrors: string[] = [];
  // Listen for any uncaught JavaScript crashes on the page
  page.on('pageerror', (err) => jsErrors.push(err.message));

  // Force assignment via URL preview parameter
  await page.goto('https://preview-store.myshopify.com/products/artisan-wool-sweater?ab_force=variant_b');

  // Reload the page without the query parameter
  await page.goto('https://preview-store.myshopify.com/products/artisan-wool-sweater');

  // Check that the assignment cookie persisted
  const cookies = await context.cookies();
  const expCookie = cookies.find((c) => c.name === 'ab_exp_sticky_atc');
  expect(expCookie?.value).toBe('variant_b');

  // Verify the page had zero uncaught JS errors
  expect(jsErrors).toEqual([]);
});`,
        language: 'javascript',
        callout: {
          type: 'warning',
          text: 'Never ignore uncaught JavaScript errors during QA. A crash in an unrelated script can stop your analytics tag or checkout button from firing on mobile browsers.',
        },
        practice: {
          type: 'scenario',
          question: 'During a Playwright run, your persistence test fails because `expCookie` is `undefined` after reloading the product page. What is the most likely cause?',
          options: [
            'Playwright automatically wipes all cookies on every `page.goto()` call.',
            'Your experiment script reads the URL parameter to show Variant B, but forgot to write the assignment into a persistent cookie or localStorage.',
            'The product page has too many images for cookies to load.',
            'The sticky bar CSS z-index is too low.',
          ],
          correctIndex: 1,
          explanation: 'If the URL parameter activates Variant B only for that single page view without saving a cookie, the shopper will be re-randomized or fall back to Control on the next page.',
          hint: 'How does the browser remember which variant a shopper belongs to on the next page load?',
        },
      },
      {
        heading: 'Step 3: Intercept and verify analytics telemetry',
        body: `An A/B test with broken tracking is worse than no test at all: you spend weeks running traffic only to discover your analytics tool never recorded which shoppers saw Variant B.

**Telemetry** simply means the tracking events your store sends to analytics platforms (like GA4 or your data warehouse). In Playwright, you can verify telemetry in two ways:
- **Check \`window.dataLayer\`**: Inspect the array where Google Tag Manager (GTM) events are pushed.
- **Intercept network requests with \`page.route()\`**: Catch the actual outgoing HTTP request to your analytics endpoint and inspect its payload—without sending fake test data into your live GA4 property!

**Worked Example: Mocking and Asserting an Experiment Impression Event**
In this worked example, Playwright intercepts every request matching \`**/g/collect*\` (the GA4 collection endpoint), captures the URL parameters, and returns a clean \`204 No Content\` response so your production analytics stay 100% clean.`,
        code: `test('Variant B fires exactly one experiment_impression event', async ({ page, context }) => {
  await context.addCookies([
    { name: 'ab_exp_sticky_atc', value: 'variant_b', domain: 'preview-store.myshopify.com', path: '/' },
  ]);

  const trackedEvents: string[] = [];

  // Intercept GA4 network calls so test traffic never pollutes live reports
  await page.route('**/g/collect*', async (route) => {
    trackedEvents.push(route.request().url());
    await route.fulfill({ status: 204, body: '' });
  });

  await page.goto('https://preview-store.myshopify.com/products/artisan-wool-sweater');
  await page.evaluate(() => window.scrollBy(0, 1200));

  // Verify the dataLayer push exists and fired only ONCE
  const impressions = await page.evaluate(() => {
    const dl = (window as unknown as { dataLayer?: Array<Record<string, unknown>> }).dataLayer || [];
    return dl.filter((e) => e.event === 'experiment_impression');
  });

  expect(impressions).toHaveLength(1);
  expect(impressions[0].experiment_id).toBe('exp_sticky_atc_2026');
  expect(impressions[0].variant).toBe('variant_b');
  expect(trackedEvents.length).toBeGreaterThan(0);
});`,
        language: 'javascript',
        callout: {
          type: 'shopify',
          text: 'If your store uses Shopify Web Pixels (Customer Events) inside a sandboxed iframe, `window.dataLayer` on the main page may not show pixel-only events. Use `page.route()` to inspect the outgoing network requests directly.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why is `page.route(\'**/g/collect*\', ...)` useful when testing A/B telemetry in Playwright?',
          options: [
            'It speeds up the Shopify Liquid compiler.',
            'It lets you verify the exact outgoing analytics request while returning HTTP 204 so automated test runs do not pollute live GA4 data.',
            'It forces Safari ITP to extend cookie lifetimes.',
            'It automatically fixes missing event parameters in Google Tag Manager.',
          ],
          correctIndex: 1,
          explanation: 'Intercepting and fulfilling analytics requests with HTTP 204 lets you assert that tracking fired with the right parameters without inflating live pageviews or impressions.',
          hint: 'What happens to your GA4 data if CI runs 500 automated browser tests a week against your live tag?',
        },
      },
      {
        heading: 'Common traps and how the pros do it',
        body: `Even teams that write Playwright tests fall into four predictable traps. Here is how senior CRO engineers avoid them:

- **Trap 1: Hard-coded \`waitForTimeout(3000)\` sleeps.** Fixed timers make tests slow and flaky (sometimes failing for no reason). *Pro fix:* Use Playwright's built-in auto-waiting assertions like \`await expect(stickyBar).toBeVisible()\`. Playwright automatically retries until the element appears or times out.
- **Trap 2: Fragile CSS selectors like \`.div > span:nth-child(3)\`.** One small theme tweak breaks the test. *Pro fix:* Use accessible locators (\`getByRole\`, \`getByLabel\`) or dedicated \`data-testid="sticky-atc-btn"\` attributes.
- **Trap 3: Testing only Desktop Chromium.** Many ecommerce stores get 70%+ of traffic on mobile Safari. *Pro fix:* Configure \`playwright.config.ts\` with both \`Desktop Chrome\` and \`Mobile Safari\` (\`devices['iPhone 14']\` on WebKit) projects.
- **Trap 4: Forgetting to run tests in CI.** A test suite sitting on one developer's laptop is easily skipped during a rushed launch. *Pro fix:* Run \`npx playwright test\` automatically in GitHub Actions on every pull request before merging.`,
        callout: {
          type: 'tip',
          text: 'Turn on Playwright Trace Viewer (`trace: "on-first-retry"` in `playwright.config.ts`). When a CI test fails, Playwright saves a full step-by-step timeline with DOM snapshots, console logs, and network requests so you can debug in minutes.',
        },
        practice: {
          type: 'scenario',
          question: 'Your Playwright test passes on your MacBook but randomly fails in GitHub Actions with "element not visible" right after scrolling. You notice the test uses `await page.waitForTimeout(500)` followed by `expect(await stickyBar.isVisible()).toBe(true)`. How should you fix it?',
          options: [
            'Change `waitForTimeout(500)` to `waitForTimeout(10000)`.',
            'Replace the manual timeout and boolean check with Playwright’s auto-retrying web-first assertion `await expect(stickyBar).toBeVisible()`.',
            'Disable the test in GitHub Actions and run it only locally.',
            'Remove the scroll step from the test.',
          ],
          correctIndex: 1,
          explanation: '`stickyBar.isVisible()` checks once immediately and does not retry. `await expect(stickyBar).toBeVisible()` automatically waits and retries until the sticky bar finishes animating into view.',
          hint: 'Playwright has "web-first assertions" that automatically retry until a condition becomes true.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `**Quick Recap**
- **Automated regression testing** protects revenue by checking Control and Treatment across Chromium, WebKit (iOS Safari), and Firefox before launch.
- Always test **real user actions** (Add to Cart, variant selection, cart count updates), not just whether a banner is visible.
- Verify **variant persistence** across reloads and fail the build on any uncaught \`pageerror\`.
- Use \`page.route()\` to verify **analytics telemetry** without polluting live GA4 reports.
- Avoid flaky \`waitForTimeout()\` sleeps; rely on web-first assertions and run Playwright in CI on every PR.

**Try It Yourself (15-minute hands-on task)**
1. Pick one active or planned A/B test on a staging or demo storefront (for example, a free-shipping progress bar in the cart drawer).
2. Write a short Playwright test outline with three \`test(...)\` blocks: (a) Control still adds an item to cart, (b) Treatment renders the new UI and adds an item to cart, and (c) the \`experiment_impression\` event fires exactly once per page load.
3. List the two browser projects you would enable in \`playwright.config.ts\` to cover your top shopper devices.`,
        practice: {
          type: 'calculation',
          question: 'Illustrative example: A store earns $20,000 per day in mobile Safari revenue. A broken A/B test blocks mobile Safari "Add to Cart" clicks for 6 hours before anyone notices. Roughly how much revenue is lost during those 6 hours (assuming even traffic across 24 hours)?',
          options: ['$500', '$2,500', '$5,000', '$10,000'],
          correctIndex: 2,
          explanation: '6 hours is 1/4 (25%) of a 24-hour day. 25% of $20,000 is $5,000 lost in a single afternoon—which is why a 60-second automated WebKit Playwright check pays for itself immediately.',
          hint: 'Divide 6 hours by 24 hours, then multiply that fraction by $20,000.',
        },
      },
    ],
    visualExample: {
      id: 'm23-l1-vis',
      badge: 'Automated QA Gate',
      title: 'Manual Spot-Checks vs. Playwright Multi-Browser CI',
      brandScenario: 'Mid-market apparel store launching a mobile Sticky Add-to-Cart A/B test on Shopify',
      hypothesis: 'Running automated Playwright specs across Chromium and WebKit on every PR will catch Safari-only checkout and tracking regressions before launch.',
      visualType: 'ab_test',
      metrics: [
        { label: 'QA Execution Time', before: '45 min manual', after: '52 sec automated', lift: '-98% QA time', isPositive: true },
        { label: 'Browsers Verified', before: '1 (Desktop Chrome)', after: '3 (Chrome, WebKit, Firefox)', lift: '3x coverage', isPositive: true },
        { label: 'Post-Launch JS Incidents', before: '2–3 / quarter (illustrative)', after: '0 critical regressions', lift: 'Protected CVR', isPositive: true },
      ],
      baseline: {
        title: 'Before: Ad-Hoc Manual Spot-Checking',
        tag: 'High Risk',
        description: 'Developer opens Chrome on a laptop, clicks once, and ships the test to 50% of live traffic.',
        elements: [
          { label: 'Desktop Chrome Preview', subtext: 'Checked once by eye', type: 'badge', variant: 'neutral' },
          { label: 'iOS Safari (WebKit)', subtext: 'Not tested — sticky bar overlaps size picker', type: 'alert', variant: 'danger', highlight: true },
          { label: 'Analytics Impression Tag', subtext: 'Fires 3x on scroll (unnoticed)', type: 'alert', variant: 'warning' },
        ],
        critiqueOrBenefits: [
          'Silent Safari bug drops mobile Treatment CVR and triggers an invalid test.',
          'Duplicate impression events inflate session counts and skew reporting.',
        ],
      },
      optimized: {
        title: 'After: Playwright CI Gatekeeper',
        tag: 'Verified in CI',
        description: 'Every PR runs deterministic Control + Treatment tests on Chromium and WebKit before merge.',
        elements: [
          { label: 'Control & Variant B Flows', subtext: 'Add to Cart + Cart Count = 1 verified', type: 'badge', variant: 'success', highlight: true },
          { label: 'Mobile Safari (WebKit)', subtext: 'Viewport 390×844 passed with 0 pageerrors', type: 'badge', variant: 'success' },
          { label: 'Telemetry Intercept', subtext: '1x experiment_impression (HTTP 204 mocked)', type: 'pill', variant: 'info' },
        ],
        critiqueOrBenefits: [
          'Catches iOS Safari layout/click collisions before any customer is affected.',
          'Verifies exact experiment_id and variant keys without polluting live GA4.',
        ],
      },
      keyTakeaways: [
        'Force variants via cookies so tests are deterministic, never random.',
        'Assert real cart mutations and zero uncaught pageerrors on both Control and Treatment.',
        'Intercept analytics requests with page.route() to validate payloads safely.',
      ],
      developerNotes: 'Configure `projects` in `playwright.config.ts` with `devices["Desktop Chrome"]` and `devices["iPhone 14"]` (WebKit) and enable `trace: "on-first-retry"`.',
    },
    deepDive: {
      title: 'Building a Zero-Flake Playwright Pipeline for Continuous Experimentation',
      overview: 'At scale, running 20+ A/B tests per year without automated QA guarantees broken checkouts and corrupted analytics. A dedicated Playwright regression layer turns CRO releases into boring, repeatable engineering deployments.',
      realWorldScenario: 'A DTC footwear brand launched a new bundle upsell modal tested only on Desktop Chrome. On iOS Safari, a fixed-position CSS rule trapped the scroll container, preventing mobile buyers from reaching the "Checkout" button. Adding a 40-line WebKit Playwright spec to GitHub Actions caught the exact same class of bug on the next three experiments before merge.',
      technicalPlaybook: [
        'Add a `tests/experiments/` folder to your theme or Hydrogen repo with a shared helper that injects variant cookies and attaches `pageerror` listeners.',
        'Configure `playwright.config.ts` to run at least Desktop Chromium and Mobile WebKit (`devices["iPhone 14"]`) with `retries: 2` and `trace: "on-first-retry"`.',
        'Write paired specs for every experiment: one asserting Control remains untouched, and one asserting Treatment renders, persists across reloads, and completes Add to Cart.',
        'Use `page.route()` to intercept GA4, Meta, or custom event collector URLs, assert the `experiment_id` and `variant` payload, and fulfill with `204` to keep production analytics clean.',
        'Wire `npx playwright test` into GitHub Actions as a required status check on pull requests targeting `main` or `staging`.',
      ],
      clientPitchTip: 'Tell founders: "One 60-second automated Safari test costs almost nothing to run, and prevents a single broken mobile Add-to-Cart button from wiping out a week of ad spend."',
    },
    simpleEnglish: {
      coreIdea: 'Use Playwright—a browser robot—to automatically test both versions of your A/B test in Chrome and Safari before real customers see it.',
      simplifiedTerms: [
        {
          term: 'Regression Testing',
          simpleMeaning: 'Checking that new changes did not accidentally break features that already worked.',
          analogy: 'Like testing your car’s brakes and headlights after getting a new stereo installed.',
        },
        {
          term: 'Deterministic Assignment',
          simpleMeaning: 'Forcing the test browser into Version A or Version B on purpose instead of leaving it to chance.',
          analogy: 'Like flipping a light switch to "On" yourself instead of hoping a coin toss turns it on.',
        },
        {
          term: 'Network Interception',
          simpleMeaning: 'Catching outgoing tracking messages in the browser so you can inspect them without sending fake data to live reports.',
          analogy: 'Like reading a practice letter at the post office counter and confirming the address is right, without actually mailing it.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Manual QA misses browser-specific bugs; Playwright checks Chrome, Safari, and Firefox automatically in under a minute.' },
        { heading: 'Step 1: Force a variant and test the real shopping flow', simpleSummary: 'Set the experiment cookie first, open the page, and verify that Add to Cart actually updates the cart.' },
        { heading: 'Step 2: Verify variant persistence across reloads', simpleSummary: 'Reload the page to prove the shopper stays in the same variant and that zero JavaScript errors occur.' },
        { heading: 'Step 3: Intercept and verify analytics telemetry', simpleSummary: 'Use page.route() and dataLayer checks to confirm tracking fires once with the right IDs without polluting GA4.' },
        { heading: 'Common traps and how the pros do it', simpleSummary: 'Skip fixed sleeps, use stable locators, always test Mobile WebKit, and run tests in GitHub Actions.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Review the core Playwright checks and draft a 3-part test outline for your next experiment.' },
      ],
      keyTakeaway: 'Never trust a quick desktop spot-check—let Playwright verify both variants, cart actions, and tracking across browsers before every launch.',
    },
    mistakes: [
      'Testing only the visual appearance of a variant without verifying that Add to Cart and checkout transitions still work.',
      'Failing to verify that the experiment impression event fires exactly once per page load without polluting live GA4 data.',
      'Using hard-coded `waitForTimeout()` sleeps instead of Playwright auto-waiting assertions, creating flaky CI pipelines.',
    ],
    checklist: [
      'Write paired Playwright tests for both Control and Treatment variants.',
      'Run specs on both Desktop Chromium and Mobile WebKit (iOS Safari engine).',
      'Verify variant cookie persistence across reloads and assert zero uncaught `pageerror` exceptions.',
      'Intercept analytics requests with `page.route()` to confirm exact `experiment_id` and `variant` keys.',
    ],
    furtherReading: [
      { title: 'Playwright Docs: Network Interception & Mocking', url: 'https://playwright.dev/docs/network' },
      { title: 'Playwright Docs: Authentication, Cookies & Browser State', url: 'https://playwright.dev/docs/auth' },
      { title: 'Playwright Docs: Mocking APIs', url: 'https://playwright.dev/docs/mocking' },
    ],
  },

  // =========================================================================
  // LESSON 2: Server-Side Google Tag Manager (sGTM) & First-Party Event Emitters
  // =========================================================================
  {
    id: 'm23-l2',
    moduleId: 'module-23',
    slug: 'server-side-gtm-first-party-event-emitters',
    title: 'Server-Side Google Tag Manager (sGTM) & First-Party Event Emitters',
    estimatedMinutes: 30,
    objectives: [
      'Explain why browser privacy controls (Safari ITP, ad blockers) drop 15%–30% or more of client-side tracking events.',
      'Design a first-party Server-Side Google Tag Manager (sGTM) pipeline that respects Google Consent Mode v2.',
      'Configure parallel Browser Pixel + Meta Conversions API (CAPI) tracking with shared `event_id` deduplication.',
      'Avoid Safari CNAME cloaking pitfalls and verify Event Match Quality (EMQ) before trusting conversion data.',
    ],
    videoSource: {
      title: '10 common Server-side Google Tag Manager mistakes',
      embedUrl: 'https://www.youtube-nocookie.com/embed/1igvZkIhx9c',
      channel: 'Analytics Mania - Google Analytics & Tag Manager',
      duration: '22:08',
      description: 'Curated technical CRO masterclass from Analytics Mania - Google Analytics & Tag Manager covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['10 common Server', 'side Google Tag Manager mistakes'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine running a restaurant where every time a waiter takes an order, they have to shout it across a noisy street to five different kitchens—and a third of the time, passing trucks drown them out.

That is how traditional **client-side tracking** (scripts running directly inside the shopper's browser) works today. When a customer buys from your store, their browser tries to send separate signals to Google Analytics (GA4), Meta (Facebook), TikTok, and your A/B testing tool. Along the way, ad blockers, Firefox Enhanced Tracking Protection, and Apple's **Intelligent Tracking Prevention (ITP)** in Safari block third-party scripts or cap cookies at **7 days**.

**Server-Side Google Tag Manager (sGTM)** changes the game. Think of sGTM as a private, soundproof relay kitchen inside your own building. Instead of shouting to five third-party domains from the browser, your storefront sends **one** clean first-party event to your own server (for example, \`metrics.yourstore.com\`). Your server checks the shopper's privacy consent, hashes sensitive data, and forwards clean server-to-server events to GA4 and Meta Conversions API (**CAPI**).`,
        callout: {
          type: 'note',
          text: 'In late 2026, Chrome uses a user-choice privacy model (having retired most Privacy Sandbox APIs), while Safari and Firefox continue strict third-party blocking. Relying purely on client-side pixels routinely misses 15%–30%+ of conversions, skewing both ad ROAS and A/B test results.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'What is the main architectural difference between client-side GTM and server-side GTM (sGTM)?',
          options: [
            'sGTM removes the need for a website or checkout page.',
            'With sGTM, the browser sends one first-party stream to your own server container, which then forwards cleaned events server-to-server to vendors like GA4 and Meta.',
            'sGTM automatically bypasses GDPR and ePrivacy consent laws.',
            'Client-side GTM only works on desktop browsers, while sGTM only works on mobile.',
          ],
          correctIndex: 1,
          explanation: 'sGTM moves vendor fan-out off the shopper’s browser onto a server you control, improving page speed, data governance, and resilience against third-party script blocking—while still respecting user consent.',
          hint: 'Think about where the multiple vendor requests are sent from: the shopper’s browser or your server.',
        },
      },
      {
        heading: 'Step 1: First-party routing and Google Consent Mode v2',
        body: `To get the benefits of sGTM, your server container must live on a **first-party** endpoint—meaning it shares your store's root domain (such as \`metrics.yourstore.com\` or a same-origin path like \`yourstore.com/metrics\`), rather than a generic Google Cloud URL.

**Watch out for Safari ITP and CNAME cloaking:**
If you simply point a DNS CNAME record from \`metrics.yourstore.com\` to a third-party cloud provider on a different IP block, Safari's ITP can detect that multi-hop alias ("CNAME cloaking") and still cap HTTP cookies at **7 days**. Modern setups solve this with **same-origin path routing** (proxying \`/metrics\` through Cloudflare or your CDN) so the browser sees true first-party infrastructure.

**Mandatory Privacy: Google Consent Mode v2**
Server-side tagging is **never** an excuse to ignore user consent. In the EEA and UK, you must enforce **Google Consent Mode v2** using four consent signals:
- \`ad_storage\` (advertising cookies)
- \`analytics_storage\` (analytics cookies)
- \`ad_user_data\` (sending user data for ads)
- \`ad_personalization\` (remarketing/personalized ads)

On Shopify, your Consent Management Platform (CMP) connects to Shopify's **Customer Privacy API** and **Web Pixels**. Those consent states flow into sGTM via the \`gcs\` and \`gcd\` parameters, so sGTM withholds or redacts identifiers whenever a shopper declines consent.

**Worked Example: Inspecting a First-Party sGTM Transport Config**
Here is how a clean GA4 web tag routes events to your first-party sGTM endpoint while carrying Consent Mode signals:`,
        code: `// Client-side gtag / GTM Google Tag configuration
gtag('config', 'G-EXAMPLE123', {
  // Route traffic through your first-party same-origin proxy
  transport_url: 'https://yourstore.com/metrics',
  first_party_collection: true,
  // Pass experiment context on every event for clean CRO reporting
  experiment_id: 'exp_checkout_express_2026',
  experiment_variant: 'variant_b',
});`,
        language: 'javascript',
        callout: {
          type: 'shopify',
          text: 'On Shopify Plus and standard stores, always hook your consent banner into Shopify’s Customer Privacy API so Shopify Web Pixels and your sGTM stream stay 100% synchronized.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why do modern sGTM setups prefer same-origin path routing (e.g. `yourstore.com/metrics`) over a simple CNAME pointing to a third-party cloud host?',
          options: [
            'Same-origin routing makes SSL certificates unnecessary.',
            'Safari ITP can detect third-party CNAME cloaking and still cap cookies at 7 days, whereas same-origin routing keeps cookies truly first-party.',
            'Google Analytics 4 refuses to accept events from subdomains.',
            'CNAME records cannot carry JSON payloads.',
          ],
          correctIndex: 1,
          explanation: 'Safari’s ITP inspects DNS CNAME chains to third-party IP ranges and caps those HTTP cookies at 7 days. Proxying through a same-origin path avoids CNAME cloaking.',
          hint: 'How does Apple Safari treat a subdomain that secretly points to a third-party server IP?',
        },
      },
      {
        heading: 'Step 2: Deduplicating Browser Pixel + Meta CAPI with `event_id`',
        body: `For paid acquisition and CRO attribution, Meta recommends running the **Browser Pixel** and **Server-Side Conversions API (CAPI)** in parallel. Why both? If a shopper blocks the browser pixel, CAPI still captures the purchase. If both succeed, you would double-count the sale—unless you **deduplicate** them.

**Deduplication** means giving both the browser event and the server event the exact same **\`event_name\`** (e.g., \`Purchase\`) and the exact same unique **\`event_id\`** (e.g., \`order_98421_purchase\`). Meta checks incoming events within a **48-hour deduplication window** and merges matching pairs into a single clean conversion.

**Worked Example: Shared \`event_id\` + SHA-256 Hashed User Data**
Before sending customer details (email, phone, name) to Meta CAPI, your server must normalize them (lowercase, trim spaces) and hash them with **SHA-256** (a one-way cryptographic fingerprint). This boosts your **Event Match Quality (EMQ)** score (aim for **8.0+ / 10**) without exposing raw personal data.`,
        code: `// 1. Generate ONE deterministic event_id per order (shared by Pixel & sGTM)
const eventId = \`purchase_\${order.id}\`; // e.g. "purchase_98421"

// 2. Browser Pixel call (includes eventID)
fbq('track', 'Purchase', {
  value: 148.00,
  currency: 'USD',
  content_ids: ['SKU-WOOL-01'],
}, { eventID: eventId });

// 3. Matching sGTM -> Meta CAPI server payload (JSON)
// Sent server-to-server with identical event_name & event_id
const capiPayload = {
  data: [
    {
      event_name: 'Purchase',
      event_time: Math.floor(Date.now() / 1000),
      event_id: eventId, // MUST match browser Pixel eventID!
      action_source: 'website',
      user_data: {
        // Normalized & SHA-256 hashed on the server
        em: ['a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3'],
        fbc: 'fb.1.1766000000.IwAR2ExampleClickId',
        fbp: 'fb.1.1766000000.1234567890',
      },
      custom_data: { value: 148.00, currency: 'USD' },
    },
  ],
};`,
        language: 'javascript',
        callout: {
          type: 'warning',
          text: 'Never generate `event_id` separately in the browser and on the server with `Math.random()`. If the two IDs do not match character-for-character, Meta will count every purchase twice!',
        },
        practice: {
          type: 'scenario',
          question: 'After launching sGTM + Meta CAPI, your Meta Ads dashboard suddenly shows almost 2x as many Purchases as Shopify Orders. What is the first thing you should check?',
          options: [
            'Whether your Shopify theme is using Liquid or Hydrogen.',
            'Whether the browser Pixel and server CAPI tags are sending the exact same `event_id` and `event_name` so Meta can deduplicate them.',
            'Whether your server container is hosted in the US or Europe.',
            'Whether your product prices include sales tax.',
          ],
          correctIndex: 1,
          explanation: 'Nearly 2x Purchase counts is the classic symptom of broken deduplication: both Pixel and CAPI fired, but their `event_id` or `event_name` did not match.',
          hint: 'If two pipelines report the same order and Meta cannot tell they are duplicates, what happens to the total count?',
        },
      },
      {
        heading: 'Step 3: Auditing server-side data quality before running A/B tests',
        body: `Before you trust an sGTM pipeline for A/B testing decisions, verify three concrete health checks:

1. **Order Reconciliation:** Compare total \`Purchase\` events in GA4 and Meta CAPI against Shopify backend orders over 7 days. With a healthy first-party sGTM setup (excluding shoppers who denied consent), reconciled order capture is dramatically closer to backend truth than browser-only tracking.
2. **Consent Signal Verification:** Open sGTM Preview Mode (Tag Assistant) and reject cookies in your CMP banner. Confirm that \`gcs\` / \`gcd\` parameters show denied states and that marketing tags (like Meta CAPI) do **not** fire when consent is denied.
3. **Server Cost & Latency Check:** sGTM typically runs on Google Cloud Run or a managed host (such as Stape). Always configure autoscaling with a sensible minimum instance count (e.g., 2–3 instances for production stores) so cold starts never drop events during flash sales.

**Worked Example: Reconciling a 7-Day Tracking Audit (Illustrative)**
Suppose Shopify recorded **1,000** paid orders last week:
- **Old Browser-Only Pixel:** Recorded 760 orders (24% signal loss).
- **New First-Party sGTM + CAPI (consented traffic):** Recorded 930 orders, with 99.5% deduplication match rate and an EMQ score of 8.6/10.`,
        callout: {
          type: 'tip',
          text: 'Check Meta Events Manager → Overview → Event Match Quality every month. Passing hashed email, phone, `fbc` (click ID), and `fbp` (browser ID) is the fastest way to push EMQ above 8.0.',
        },
        practice: {
          type: 'calculation',
          question: 'Illustrative example: Shopify records 1,200 orders in a week. Your browser-only GA4 tag records 900 orders. What percentage of orders is your browser-only tracking missing?',
          options: ['15%', '20%', '25%', '33%'],
          correctIndex: 2,
          explanation: 'Missing orders = 1,200 - 900 = 300. 300 / 1,200 = 0.25, or 25% signal loss.',
          hint: 'Subtract recorded orders from actual Shopify orders, then divide by actual Shopify orders.',
        },
      },
      {
        heading: 'Common traps and how the pros do it',
        body: `Server-side tagging is powerful, which also means misconfigurations can fail silently. Watch out for these four traps:

- **Trap 1: Running sGTM on a single Cloud Run instance.** A single container has no redundancy and can drop events during traffic spikes or restarts. *Pro fix:* Run at least 2–3 minimum instances in production with autoscaling enabled.
- **Trap 2: Forgetting to forward \`fbc\`, \`fbp\`, and client IP/User-Agent.** Without browser click IDs and user-agent headers, Meta cannot match server events back to ad clicks, tanking your EMQ score. *Pro fix:* Preserve first-party cookies and HTTP headers through your sGTM client.
- **Trap 3: Sending unhashed PII or ignoring Consent Mode v2.** Forwarding raw emails or ignoring denied consent violates platform policies and privacy laws. *Pro fix:* Enforce Consent Mode v2 checks inside every sGTM tag trigger and SHA-256 hash all user identifiers.
- **Trap 4: Leaving legacy client-side tags firing alongside unmanaged server tags.** Duplicate or conflicting tags slow down the browser and double-count revenue. *Pro fix:* Maintain a single Event Schema document that maps every event name, \`event_id\` source, and destination.`,
        callout: {
          type: 'note',
          text: 'Remember: sGTM still needs a lightweight client-side emitter (or Shopify Web Pixel) to capture pageviews, scroll depth, and click IDs—plus server webhooks for rock-solid backend Purchase confirmation.',
        },
        practice: {
          type: 'scenario',
          question: 'A European shopper clicks "Reject All" on your cookie consent banner. What should your sGTM container do when it receives a pageview or checkout ping?',
          options: [
            'Ignore the banner and send full hashed email + ad cookies to Meta CAPI anyway.',
            'Read the denied Consent Mode v2 signals (`gcs`/`gcd`) and block marketing/ad tags while respecting privacy rules.',
            'Redirect the shopper to an error page until they accept cookies.',
            'Delete the shopper’s Shopify order.',
          ],
          correctIndex: 1,
          explanation: 'Server-side tagging must honor user consent just like client-side tagging. sGTM evaluates Consent Mode v2 parameters and withholds restricted tags and identifiers when consent is denied.',
          hint: 'Does moving a tag to a server remove your obligation to respect user consent?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `**Quick Recap**
- Browser restrictions (Safari ITP, ad blockers) drop **15%–30%+** of client-side conversion events, distorting both ad attribution and A/B test results.
- **sGTM** routes a single first-party stream through your own domain (ideally same-origin path routing to avoid Safari CNAME cloaking caps) and dispatches server-to-server events.
- Always enforce **Google Consent Mode v2** (\`ad_storage\`, \`analytics_storage\`, \`ad_user_data\`, \`ad_personalization\`) via Shopify's Customer Privacy API.
- Run **Browser Pixel + Meta CAPI** together using an identical \`event_name\` and deterministic \`event_id\` so Meta deduplicates within its 48-hour window.
- Hash user data with **SHA-256** and monitor **Event Match Quality (EMQ)** (target 8.0+) and 7-day order reconciliation.

**Try It Yourself (15-minute hands-on task)**
1. Open your store (or a demo store) in Chrome DevTools → Network tab, filter by \`collect\` or \`facebook\`, and see whether tracking goes to third-party domains or a first-party endpoint.
2. Draft a 1-page **Event Deduplication Spec** for \`AddToCart\` and \`Purchase\`: write down the exact \`event_id\` format (for example, \`purchase_\${orderId}\`) and list which 4 parameters you will SHA-256 hash for Meta CAPI.`,
        practice: {
          type: 'multiple-choice',
          question: 'Which four signals are required by Google Consent Mode v2 for EEA/UK traffic?',
          options: [
            'LCP, INP, CLS, and TTFB',
            'ad_storage, analytics_storage, ad_user_data, and ad_personalization',
            'event_id, event_name, fbp, and fbc',
            'HTTP, HTTPS, DNS, and CNAME',
          ],
          correctIndex: 1,
          explanation: 'Google Consent Mode v2 adds `ad_user_data` and `ad_personalization` alongside the original `ad_storage` and `analytics_storage` signals.',
          hint: 'Two of them end in `_storage` and two were added in v2 for user data and personalization.',
        },
      },
    ],
    visualExample: {
      id: 'm23-l2-vis',
      badge: 'First-Party Measurement',
      title: 'Client-Side Pixels vs. First-Party sGTM + CAPI Pipeline',
      brandScenario: 'High-growth skincare brand spending $80k/month on Meta & Google Ads with heavy iOS Safari traffic',
      hypothesis: 'Migrating from browser-only pixels to same-origin sGTM with deduplicated Meta CAPI and Consent Mode v2 will recover lost purchase signals and stabilize A/B test conversion counts.',
      visualType: 'metrics',
      metrics: [
        { label: 'Captured Purchase Signal', before: '74% of orders (illustrative)', after: '93% of consented orders', lift: '+19 pts signal', isPositive: true },
        { label: 'Meta Event Match Quality', before: '5.4 / 10', after: '8.7 / 10', lift: '+3.3 EMQ', isPositive: true },
        { label: 'Browser Tracking Requests', before: '6 vendor scripts', after: '1 first-party stream', lift: 'Less JS bloat', isPositive: true },
      ],
      baseline: {
        title: 'Before: Client-Side Third-Party Pixels',
        tag: 'Signal Loss',
        description: 'Browser loads separate GA4, Meta, and ad pixels directly from third-party domains.',
        elements: [
          { label: 'fbevents.js & gtm.js', subtext: 'Blocked by ad blockers & privacy browsers', type: 'alert', variant: 'danger', highlight: true },
          { label: 'Safari ITP Cookie Cap', subtext: 'Client cookies expire in 7 days', type: 'badge', variant: 'warning' },
          { label: 'Missing Order Data', subtext: '15–30% purchases invisible to A/B reports', type: 'stat_card', variant: 'danger' },
        ],
        critiqueOrBenefits: [
          'Heavy client-side scripts hurt mobile INP and page speed.',
          'Missing iOS conversions distort both ad bidding and A/B test winners.',
        ],
      },
      optimized: {
        title: 'After: Same-Origin sGTM + Deduplicated CAPI',
        tag: 'Resilient & Compliant',
        description: 'Browser sends one clean stream to yourstore.com/metrics; sGTM validates consent and dispatches server-to-server.',
        elements: [
          { label: 'Same-Origin Proxy (/metrics)', subtext: 'True first-party routing avoids CNAME cap', type: 'badge', variant: 'success', highlight: true },
          { label: 'Consent Mode v2 Gate', subtext: 'Honors gcs/gcd from Shopify Privacy API', type: 'pill', variant: 'info' },
          { label: 'Pixel + CAPI Deduplication', subtext: 'Shared event_id + SHA-256 hashed PII', type: 'badge', variant: 'success' },
        ],
        critiqueOrBenefits: [
          'Recovers server-verified orders while staying compliant with GDPR/ePrivacy.',
          'Zero double-counting thanks to deterministic event_id matching within 48 hours.',
        ],
      },
      keyTakeaways: [
        'Use same-origin path routing over raw CNAMEs to protect Safari cookie longevity.',
        'Always generate one deterministic event_id shared between browser Pixel and server CAPI.',
        'Never bypass Consent Mode v2 in sGTM—check consent state before every vendor dispatch.',
      ],
      developerNotes: 'Deploy sGTM on Google Cloud Run with min-instances >= 2 and verify `gcs`/`gcd` + `event_id` in Tag Assistant before switching live ad bidding.',
    },
    deepDive: {
      title: 'Architecting Resilient First-Party Telemetry for CRO & Paid Media',
      overview: 'Accurate experimentation depends on trustworthy conversion counts. When 20%+ of iOS Safari purchases vanish from client-side GA4, your A/B tests lose statistical power and can even misread mobile-heavy variants.',
      realWorldScenario: 'A supplement brand saw a mysterious 18% drop in reported mobile conversion rate after an iOS update, even though Shopify backend orders stayed flat. Moving to same-origin sGTM with Shopify Web Pixels and deduplicated Meta CAPI restored order reconciliation above 92% on consented traffic and raised Meta EMQ from 5.6 to 8.8.',
      technicalPlaybook: [
        'Provision a production sGTM cluster (Cloud Run with min 2–3 instances or managed sGTM) behind a same-origin CDN path like `yourstore.com/metrics`.',
        'Connect your CMP to Shopify’s Customer Privacy API so Google Consent Mode v2 (`ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization`) updates before tags fire.',
        'Standardize a deterministic `event_id` (e.g., `purchase_<order_id>`) emitted to both the browser pixel and the server payload.',
        'Normalize and SHA-256 hash customer parameters (email, phone, name) inside sGTM and forward `fbc`/`fbp` cookies to maximize Meta EMQ.',
        'Run a weekly automated reconciliation comparing Shopify backend orders vs. GA4 and Meta CAPI `Purchase` counts, alerting if variance drifts beyond consented expectations.',
      ],
      clientPitchTip: 'Explain to leadership: "You are already paying for every click—first-party sGTM makes sure your analytics and ad algorithms actually see the sales you earned, while keeping customer privacy locked down."',
    },
    simpleEnglish: {
      coreIdea: 'Send tracking events through your own server (sGTM) instead of relying only on browser scripts that get blocked by Safari and ad blockers.',
      simplifiedTerms: [
        {
          term: 'Server-Side Tagging (sGTM)',
          simpleMeaning: 'Running your tracking relay on a server you control instead of inside the shopper’s web browser.',
          analogy: 'Like having one receptionist take a message and route it to five departments, instead of making the customer call five different numbers.',
        },
        {
          term: 'Event Deduplication',
          simpleMeaning: 'Giving browser and server copies of the same sale the exact same ID so the ad platform counts it once, not twice.',
          analogy: 'Like stamping the same receipt number on both the paper copy and email copy so accounting never bills you twice.',
        },
        {
          term: 'CNAME Cloaking',
          simpleMeaning: 'Pointing your subdomain to a third-party server via DNS, which Safari can detect and restrict to 7-day cookies.',
          analogy: 'Like putting your house number on someone else’s mailbox—the mail carrier still notices it is on a different street.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Browser privacy tools block 15–30%+ of client-side tracking; sGTM creates a reliable first-party relay.' },
        { heading: 'Step 1: First-party routing and Google Consent Mode v2', simpleSummary: 'Use same-origin routing to avoid Safari ITP caps and enforce all four Consent Mode v2 signals.' },
        { heading: 'Step 2: Deduplicating Browser Pixel + Meta CAPI with event_id', simpleSummary: 'Run Pixel and CAPI together with a matching event_id and SHA-256 hashed customer data.' },
        { heading: 'Step 3: Auditing server-side data quality before running A/B tests', simpleSummary: 'Reconcile orders against Shopify, test denied consent in Preview Mode, and autoscale server instances.' },
        { heading: 'Common traps and how the pros do it', simpleSummary: 'Avoid single-instance containers, missing fbc/fbp cookies, unhashed PII, and unmanaged duplicate tags.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Inspect your store’s network requests and draft a clean event deduplication spec.' },
      ],
      keyTakeaway: 'First-party sGTM + deduplicated CAPI + Consent Mode v2 is the modern foundation for accurate CRO and ad measurement.',
    },
    mistakes: [
      'Relying solely on client-side browser pixels while ignoring 15%–30%+ Safari ITP and ad-blocker signal loss.',
      'Failing to pass an identical deterministic `event_id` to both Browser Pixel and Meta CAPI, causing double-counted purchases.',
      'Hosting sGTM behind a raw third-party CNAME without checking Safari’s 7-day cookie cap or Consent Mode v2 compliance.',
    ],
    checklist: [
      'Route sGTM through a first-party same-origin path (e.g. `yourstore.com/metrics`) with at least 2–3 production server instances.',
      'Verify all four Google Consent Mode v2 signals flow from Shopify’s Customer Privacy API into sGTM.',
      'Generate one deterministic `event_id` per event shared by Browser Pixel and Meta CAPI.',
      'Hash PII with SHA-256 and confirm Meta Event Match Quality (EMQ) exceeds 8.0/10.',
    ],
    furtherReading: [
      { title: 'Google for Developers: Server-Side Tagging in GTM', url: 'https://developers.google.com/tag-platform/tag-manager/server-side' },
      { title: 'Meta for Developers: Handling Duplicate Pixel and CAPI Events', url: 'https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events' },
    ],
  },

  // =========================================================================
  // LESSON 3: Feature Flagging & Experimentation at Scale (GrowthBook & LaunchDarkly)
  // =========================================================================
  {
    id: 'm23-l3',
    moduleId: 'module-23',
    slug: 'feature-flagging-experimentation-at-scale',
    title: 'Feature Flagging & Experimentation at Scale (GrowthBook & LaunchDarkly)',
    estimatedMinutes: 25,
    objectives: [
      'Decouple code deployment from feature release using feature flags and instant kill switches.',
      'Choose correctly between native Shopify Rollouts and edge feature-flag SDKs (GrowthBook or LaunchDarkly).',
      'Implement zero-flicker edge evaluation on Cloudflare Workers / Shopify Oxygen using KV-synced flag data.',
      'Establish a flag hygiene policy so old experiment branches do not turn into technical debt.',
    ],
    videoSource: {
      title: 'How to use feature flags with GrowthBook',
      embedUrl: 'https://www.youtube-nocookie.com/embed/owz9U11rlGA',
      channel: 'GrowthBook',
      duration: '12:43',
      description: 'Curated technical CRO masterclass from GrowthBook covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['How to use feature flags with GrowthBook'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Think of a **feature flag** like a circuit breaker panel in your house. All the electrical wiring is already installed safely inside the walls (that is **code deployment**). Turning a room's lights on or off does not require tearing open the wall—you just flip one breaker switch (that is **feature release**).

In traditional ecommerce teams, shipping an A/B test meant deploying fragile client-side JavaScript snippets that modified the page *after* it loaded. Shoppers saw a split-second flash of the old design (**flicker**, also called FOOC—Flash of Original Content), and if a test broke checkout, engineers had to rush an emergency code rollback.

With **feature flags**, both the old and new experiences live cleanly in your codebase, wrapped behind a remote switch. You can roll out a new checkout layout to 5% of mobile visitors, scale it to 50% for an A/B test, or flip it off in **1 second** if conversion rate drops—without publishing a single line of code.`,
        callout: {
          type: 'shopify',
          text: 'For standard Shopify stores testing themes, discounts, catalogs, or checkout & accounts, **Shopify Rollouts** provides native, server-side, flicker-free traffic splitting right inside Shopify Admin. Reach for **GrowthBook** or **LaunchDarkly** when you run Shopify Hydrogen/headless storefronts, custom apps, or multi-surface backend experiments.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'What does "decoupling deployment from release" mean when using feature flags?',
          options: [
            'Never testing code in staging before deploying to production.',
            'Shipping code to production while keeping it hidden behind a flag, then turning it on or off remotely without a new deployment.',
            'Hosting your frontend and backend in different countries.',
            'Running A/B tests only after a feature has been live for 100% of users.',
          ],
          correctIndex: 1,
          explanation: 'Feature flags let engineers merge and deploy code safely while product/CRO teams control who sees it—and kill it instantly if metrics dip.',
          hint: 'Think of the house wiring (deployment) vs. flipping the light switch (release).',
        },
      },
      {
        heading: 'Step 1: Zero-flicker evaluation at the CDN Edge',
        body: `If your browser has to wait for an external API call to GrowthBook or LaunchDarkly *after* the page loads, the shopper sees layout flicker and worse **Largest Contentful Paint (LCP)**.

Enterprise CRO teams eliminate flicker by evaluating feature flags at the **CDN Edge**—tiny servers located close to every shopper (such as **Cloudflare Workers**, which also powers **Shopify Oxygen** for Hydrogen storefronts, or Vercel Edge).

How does zero-latency edge evaluation work?
1. GrowthBook or LaunchDarkly pushes your latest flag rules directly into **Cloudflare KV** (a super-fast global key-value store sitting right next to the Worker).
2. When a shopper requests a page, the Edge Worker reads the shopper's anonymous ID cookie, looks up the flag in local KV in under a millisecond (zero external API wait!), and renders the winning HTML immediately.
3. The Worker also passes the evaluated flag payload down to the client (**hydration**) so the browser never re-runs the assignment or flickers.

**Worked Example: GrowthBook Edge Flag Evaluation in a Cloudflare Worker / Hydrogen Loader**`,
        code: `// Hydrogen / Cloudflare Worker route loader using GrowthBook
import { GrowthBook } from '@growthbook/growthbook';

export async function loader({ request, context }) {
  // 1. Read stable anonymous visitor ID from cookie
  const cookieHeader = request.headers.get('Cookie') || '';
  const visitorId = getCookie(cookieHeader, 'gb_visitor_id') || crypto.randomUUID();

  // 2. Read synced flag definitions from Cloudflare KV (sub-millisecond, no external API call)
  const featuresJson = await context.env.GROWTHBOOK_KV.get('gb_features', 'json');

  // 3. Evaluate flag with user attributes and log exposure
  const gb = new GrowthBook({
    features: featuresJson || {},
    attributes: {
      id: visitorId,
      country: request.cf?.country || 'US',
      deviceType: /Mobile/i.test(request.headers.get('User-Agent') || '') ? 'mobile' : 'desktop',
    },
    trackingCallback: (experiment, result) => {
      // Forward exposure event to your server-side analytics queue
      context.waitUntil(logExposure(visitorId, experiment.key, result.variationId));
    },
  });

  const showStickyCart = gb.isOn('sticky_cart_upsell_2026');
  return { showStickyCart, visitorId };
}`,
        language: 'javascript',
        callout: {
          type: 'tip',
          text: 'Both GrowthBook (via its Cloudflare Edge SDK) and LaunchDarkly (via its Cloudflare SDK v2.x+) support syncing flag rules directly into Cloudflare KV so every edge request evaluates locally with near-zero latency.',
        },
        practice: {
          type: 'code',
          question: 'In the Cloudflare Worker example above, why are flag definitions read from `GROWTHBOOK_KV` instead of fetching `https://cdn.growthbook.io/api/...` on every shopper request?',
          options: [
            'Cloudflare Workers cannot make outbound HTTPS requests.',
            'Reading from local edge KV takes sub-milliseconds and avoids adding an external network round-trip to every page load.',
            'GrowthBook blocks API calls from Cloudflare IP addresses.',
            'KV automatically calculates statistical significance for you.',
          ],
          correctIndex: 1,
          explanation: 'External API calls on every page request add latency and risk timeouts. Syncing flags to edge KV keeps evaluation virtually instant and protects Core Web Vitals.',
          hint: 'What happens to Time to First Byte (TTFB) if every shopper waits on a third-party API call?',
        },
      },
      {
        heading: 'Step 2: Targeting rules, gradual rollouts, and instant kill switches',
        body: `Feature flags do much more than 50/50 A/B splits. You can pass **targeting attributes**—like \`country\`, \`deviceType\`, \`loggedIn\`, or \`customerTier\`—into the flag context to run precise, low-risk rollouts:

- **Internal QA Ring:** Force \`sticky_cart_upsell_2026 = true\` only when \`email\` ends with \`@yourbrand.com\`. Your team tests live in production before any customer sees it.
- **Canary Rollout (5% → 25% → 50%):** Start with 5% of traffic for 2 hours to confirm zero error spikes, then ramp to 50/50 for the real A/B test.
- **Emergency Kill Switch:** If your monitoring alerts you that checkout errors jumped after launch, toggle the flag to \`OFF\` in the GrowthBook or LaunchDarkly dashboard. Within seconds, 100% of shoppers return to the safe baseline.

**Worked Example: Safe Rollout Schedule**
| Stage | Audience | Purpose | Rollback Time |
| --- | --- | --- | --- |
| 1. Staff QA | \`is_internal = true\` | Verify live payments & tracking | Instant |
| 2. Canary | 5% of mobile US | Check error logs & speed | < 5 seconds |
| 3. A/B Test | 50% Control / 50% Treatment | Measure true conversion lift | < 5 seconds |
| 4. Winner Ship | 100% Treatment | Capture full revenue lift | Remove flag in 30 days |`,
        callout: {
          type: 'warning',
          text: 'Never change a traffic split (e.g., from 10/90 to 50/50) mid-experiment without resetting the analysis window or stratifying by date. Changing traffic weights mid-test can create Simpson’s Paradox and bias your results!',
        },
        practice: {
          type: 'scenario',
          question: 'Two hours after ramping a new cart drawer experiment to 50% traffic, your error monitor shows a spike in failed discount code applications for Treatment users. What is the fastest safe action?',
          options: [
            'Wait 14 days so the A/B test reaches full statistical significance.',
            'Toggle the feature flag kill switch OFF in GrowthBook/LaunchDarkly to restore 100% of shoppers to Control immediately, then debug.',
            'Delete the entire Git repository and redeploy from a backup.',
            'Ask customer support to manually apply discount codes for two weeks.',
          ],
          correctIndex: 1,
          explanation: 'A kill switch restores revenue protection in seconds without waiting for a code build or theme publish. You can then reproduce and fix the bug safely.',
          hint: 'What is the biggest operational superpower of wrapping an experiment in a feature flag?',
        },
      },
      {
        heading: 'Step 3: Logging exposures accurately to your analytics',
        body: `A feature flag only tells your app *which* experience to show. Your analytics system still needs to know *who* saw *which* variant and *when*—that event is called an **exposure** (or **experiment_impression**).

Two rules keep exposure tracking clean:
1. **Fire the exposure at the point of decision, not on the homepage.** If your experiment only changes the **Cart Drawer**, do not evaluate the flag on the homepage. Evaluate it only when the shopper actually opens the cart drawer! Otherwise, 80% of shoppers who never open the cart dilute your test and hide real conversion lifts.
2. **Pass the exact \`experiment_key\` and \`variation_id\`** into your server-side analytics queue or \`dataLayer\` so GA4, BigQuery, or GrowthBook's warehouse-native stats engine can join exposures with Shopify orders.

**Worked Example: Warehouse-Native Analysis (GrowthBook)**
Many modern CRO teams store raw Shopify orders and exposure events in BigQuery or Snowflake. GrowthBook connects directly to your warehouse, reads the exposure table and orders table, and computes lift, confidence intervals, and guardrails without sending customer data to a third-party SaaS database.`,
        callout: {
          type: 'note',
          text: 'Always pair your primary metric (e.g., Revenue per Visitor) with **guardrail metrics** (e.g., page load time, error rate, refund rate) so a short-term click lift never hides a long-term customer experience problem.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'You are testing a new upsell widget inside the Cart Drawer. When should your code evaluate the feature flag and log the exposure event?',
          options: [
            'As soon as any visitor lands on the homepage.',
            'Only when a visitor actually opens the Cart Drawer and is eligible to see the widget.',
            'Only after the visitor completes a purchase.',
            'Once per month in a batch cron job.',
          ],
          correctIndex: 1,
          explanation: 'Triggering exposure on the homepage includes thousands of shoppers who never see the cart drawer, diluting your effect size and drastically increasing the sample size needed.',
          hint: 'Who should be counted in an experiment—every site visitor, or only visitors who reach the tested UI?',
        },
      },
      {
        heading: 'Common traps and how the pros do it',
        body: `Feature flags are easy to add and dangerously easy to forget. Here is how experienced engineering teams keep them clean:

- **Trap 1: Flag graveyard (technical debt).** Leaving 40 finished experiment flags in the codebase makes every future edit confusing and slow. *Pro fix:* Enforce a strict **30-day cleanup policy**. The moment an experiment ends, create a cleanup ticket to remove the losing branch and hard-code the winner.
- **Trap 2: Reusing an old flag name for a new test.** Reusing \`checkout_v2\` mixes old user cookies and historical analytics with your new test. *Pro fix:* Include the year or ticket ID in every key (e.g., \`exp_2026_q4_cart_upsell\`).
- **Trap 3: Evaluating flags asynchronously on the client without hiding flicker.** Fetching flags on \`DOMContentLoaded\` causes visible layout jumps (bad CLS). *Pro fix:* Evaluate at the edge (Cloudflare Workers / Shopify Oxygen) or natively via Shopify Rollouts.
- **Trap 4: No fallback value when KV or network fails.** If your flag store is unreachable, crashing the page loses sales. *Pro fix:* Always define a safe default (\`false\` / Control) in code.`,
        callout: {
          type: 'tip',
          text: 'Add an `owner` and `expires_at` date to every flag in GrowthBook or LaunchDarkly so Slack automatically reminds the owner to delete stale flags after 30 days.',
        },
        practice: {
          type: 'scenario',
          question: 'Your team has run 35 A/B tests over the past year, and now developers say the product page template is full of nested `if (flag)` statements that nobody understands. What process rule fixes this?',
          options: [
            'Stop running A/B tests completely.',
            'Enforce a 30-day flag cleanup policy with an assigned owner and expiration date on every flag so completed experiments are removed promptly.',
            'Rename all flags to `flag_1` through `flag_35`.',
            'Move all feature flags into inline CSS.',
          ],
          correctIndex: 1,
          explanation: 'Feature flags should be short-lived for experiments. Assigning an owner and a 30-day expiration ticket prevents flag debt from piling up.',
          hint: 'How do engineering teams stop temporary experiment switches from living in the codebase forever?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `**Quick Recap**
- **Feature flags** decouple code deployment from feature release, giving you gradual rollouts and 1-second kill switches.
- Use **Shopify Rollouts** for native Shopify theme, discount, and checkout tests; use **GrowthBook** or **LaunchDarkly** on **Cloudflare Workers / Shopify Oxygen** for headless and custom full-stack experiments.
- Sync flag rules to **Cloudflare KV** for sub-millisecond, zero-flicker edge evaluation.
- Trigger exposure logging only at the **point of decision** (when the user actually reaches the tested component).
- Enforce a **30-day cleanup policy** and safe fallback defaults on every flag.

**Try It Yourself (15-minute hands-on task)**
1. Design a feature flag spec for a new "Express Gift Wrap" checkbox in the cart drawer:
   - Flag key (with year/quarter)
   - Default fallback value
   - Targeting attributes needed
   - Exact moment exposure is logged
   - Cleanup deadline (30 days post-decision)
2. Decide whether your store would implement this via **Shopify Rollouts** or an **Edge Feature Flag SDK**, and write one sentence explaining why.`,
        practice: {
          type: 'multiple-choice',
          question: 'What should a feature flag return if the flag service or KV store is temporarily unreachable?',
          options: [
            'Throw an uncaught HTTP 500 error so engineers notice immediately.',
            'Return a safe default fallback (Control / `false`) so shoppers can still browse and buy normally.',
            'Randomly alternate between Control and Treatment on every click.',
            'Block checkout until the flag server reconnects.',
          ],
          correctIndex: 1,
          explanation: 'Experimentation infrastructure must fail gracefully ("fail safe"). Returning the Control fallback guarantees shoppers never lose the ability to buy.',
          hint: 'If your experimentation tool goes down during a busy sale, what should happen to the storefront?',
        },
      },
    ],
    visualExample: {
      id: 'm23-l3-vis',
      badge: 'Edge Experimentation',
      title: 'Client-Side JS Injection vs. Edge KV Feature Flags',
      brandScenario: 'Headless Shopify Hydrogen store running on Shopify Oxygen (Cloudflare Workers) testing a redesigned PDP buy box',
      hypothesis: 'Evaluating GrowthBook/LaunchDarkly flags at the Cloudflare edge via KV will eliminate layout flicker, improve mobile LCP, and enable 1-second kill switches.',
      visualType: 'performance',
      metrics: [
        { label: 'Visual Flicker (FOOC)', before: '350–700ms visible jump', after: '0ms (server-rendered)', lift: 'Zero flicker', isPositive: true },
        { label: 'Flag Evaluation Latency', before: '~180ms client API call', after: '< 2ms edge KV read', lift: '-99% latency', isPositive: true },
        { label: 'Emergency Rollback Time', before: '15–30 min redeploy', after: '< 5 sec flag toggle', lift: 'Instant kill switch', isPositive: true },
      ],
      baseline: {
        title: 'Before: Client-Side Testing Snippet',
        tag: 'Flicker & Delay',
        description: 'Browser downloads page, then fetches a third-party A/B script that mutates the DOM after paint.',
        elements: [
          { label: 'Render-Blocking Anti-Flicker', subtext: 'Blank white screen delays LCP', type: 'alert', variant: 'danger', highlight: true },
          { label: 'DOM Mutation Jump', subtext: 'Buy box shifts down (poor CLS)', type: 'badge', variant: 'warning' },
          { label: 'Slow Rollback', subtext: 'Requires editing snippet & clearing cache', type: 'pill', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Hurts Core Web Vitals (LCP and CLS) for every visitor in the test.',
          'Ad blockers can block the testing script, causing uneven sample sizes.',
        ],
      },
      optimized: {
        title: 'After: Edge KV Feature Flags (GrowthBook / LaunchDarkly)',
        tag: 'Zero Flicker',
        description: 'Cloudflare Worker reads KV flags locally and streams the exact assigned HTML on first byte.',
        elements: [
          { label: 'Sub-ms Edge KV Lookup', subtext: 'Zero external API round-trips', type: 'badge', variant: 'success', highlight: true },
          { label: 'Clean SSR HTML', subtext: 'No anti-flicker timeout, stable CLS', type: 'badge', variant: 'success' },
          { label: '1-Second Kill Switch', subtext: 'Disable remotely without code deploy', type: 'pill', variant: 'info' },
        ],
        critiqueOrBenefits: [
          'Shoppers see the assigned variant immediately with zero layout shift.',
          'Supports gradual canary rollouts (5% → 50%) and instant revenue protection.',
        ],
      },
      keyTakeaways: [
        'Use Shopify Rollouts for native Shopify themes/checkouts; use edge SDKs for Hydrogen/headless.',
        'Always sync flags to Cloudflare KV to keep edge evaluation sub-millisecond.',
        'Pair every flag with a 30-day cleanup policy and a safe Control fallback.',
      ],
      developerNotes: 'Use GrowthBook Edge SDK or LaunchDarkly Cloudflare SDK v2.x+ synced to Cloudflare KV, and hydrate the evaluated flag state into the client bundle.',
    },
    deepDive: {
      title: 'Operating a High-Velocity Feature Flag & Experimentation Architecture',
      overview: 'Mature CRO teams treat every major UI change as a flag-gated release. By evaluating flags at the edge (or via Shopify Rollouts for native stores), you combine engineering safety with zero-flicker performance.',
      realWorldScenario: 'An omnichannel home-goods retailer on Shopify Hydrogen wanted to test a new financing calculator on product pages. Using GrowthBook synced to Cloudflare KV on Shopify Oxygen, they rolled out to staff first, then 10% mobile canary, then 50/50—achieving zero CLS regression and logging clean exposure events straight to BigQuery.',
      technicalPlaybook: [
        'Choose the right layer: use Shopify Rollouts for native Online Store themes/checkouts, and GrowthBook or LaunchDarkly Edge SDKs for Hydrogen/headless apps.',
        'Configure webhook-driven sync from your flagging platform into Cloudflare KV so edge workers never wait on external HTTP calls.',
        'Standardize a `visitorId` first-party cookie set at the edge with `SameSite=Lax` and `Secure` attributes for consistent bucketing.',
        'Evaluate flags lazily at the exact UI boundary (e.g., Cart Drawer open) and log exposures with `experiment_key` and `variation_id` to your analytics warehouse.',
        'Automate flag lifecycle hygiene: require an `owner` and 30-day expiration date on every flag, removing losing branches immediately after a test concludes.',
      ],
      clientPitchTip: 'Reassure risk-averse stakeholders: "Every experiment ships behind a 1-second kill switch. We can test with 5% of visitors first and turn it off instantly if anything looks off."',
    },
    simpleEnglish: {
      coreIdea: 'Feature flags act like remote light switches for your website, letting you test new ideas with zero flicker and turn them off in one second if something breaks.',
      simplifiedTerms: [
        {
          term: 'Feature Flag',
          simpleMeaning: 'A remote on/off switch in your code that controls who sees a new feature without redeploying the site.',
          analogy: 'Like a circuit breaker switch—the wiring is already installed, and you can flip power on or off in one second.',
        },
        {
          term: 'CDN Edge Evaluation',
          simpleMeaning: 'Deciding which A/B variant a shopper sees on a fast server close to them before the page even reaches their browser.',
          analogy: 'Like handing a guest the right menu at the door instead of swapping the menu on their table while they are reading it.',
        },
        {
          term: 'Canary Rollout',
          simpleMeaning: 'Releasing a change to a tiny slice of shoppers (like 5%) first to make sure nothing breaks before showing it to everyone.',
          analogy: 'Like tasting a small spoonful of soup before serving the whole pot to dinner guests.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Feature flags separate code deployment from feature release, preventing flicker and slow rollbacks.' },
        { heading: 'Step 1: Zero-flicker evaluation at the CDN Edge', simpleSummary: 'Sync GrowthBook or LaunchDarkly flags into Cloudflare KV so edge workers pick variants in under a millisecond.' },
        { heading: 'Step 2: Targeting rules, gradual rollouts, and instant kill switches', simpleSummary: 'Roll out safely from staff QA to 5% canary to 50/50 A/B test, with a 1-second kill switch.' },
        { heading: 'Step 3: Logging exposures accurately to your analytics', simpleSummary: 'Log exposures only when a shopper reaches the tested UI so unexposed visitors do not dilute results.' },
        { heading: 'Common traps and how the pros do it', simpleSummary: 'Delete old flags within 30 days, never reuse flag keys, and always set a safe Control fallback.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Write a 5-point feature flag spec and choose between Shopify Rollouts and an Edge SDK.' },
      ],
      keyTakeaway: 'Edge-evaluated feature flags give CRO teams zero-flicker speed, 1-second kill switches, and cleaner experimentation at scale.',
    },
    mistakes: [
      'Leaving completed experiment flags and dead code branches in the codebase for months (technical debt).',
      'Fetching feature flags via slow client-side API calls that cause visible layout flicker and hurt LCP/CLS.',
      'Triggering experiment exposure events on the homepage when the test only affects the cart or checkout.',
    ],
    checklist: [
      'Use Shopify Rollouts for native theme/checkout tests or KV-synced Edge SDKs (GrowthBook/LaunchDarkly) for headless stores.',
      'Configure a safe Control fallback and test your emergency kill switch before ramping traffic.',
      'Log exposure events only at the exact point where the user encounters the tested feature.',
      'Enforce a strict 30-day flag cleanup policy with an assigned owner.',
    ],
    furtherReading: [
      { title: 'GrowthBook Docs: Cloudflare Workers Edge App & SDK', url: 'https://docs.growthbook.io/lib/edge/cloudflare' },
      { title: 'LaunchDarkly Docs: Cloudflare Edge SDK Reference', url: 'https://docs.launchdarkly.com/sdk/features/edge/cloudflare' },
    ],
  },

  // =========================================================================
  // LESSON 4: A/B Test Telemetry Verification & Data Sanity Audits
  // =========================================================================
  {
    id: 'm23-l4',
    moduleId: 'module-23',
    slug: 'ab-test-telemetry-verification-data-sanity',
    title: 'A/B Test Telemetry Verification & Data Sanity Audits',
    estimatedMinutes: 25,
    objectives: [
      'Calculate and interpret a Pearson Chi-Square test to detect Sample Ratio Mismatch (SRM).',
      'Explain why industry platforms use strict SRM thresholds (p < 0.01 or p < 0.001) to catch broken experiments early.',
      'Diagnose the most common root causes of SRM (crashes, redirects, bots, cookie loss across subdomains).',
      'Automate daily data sanity and conversion anomaly alerts before anyone calls a false winner.',
    ],
    videoSource: {
      title: 'How to Automate Ecommerce CRO Audits with AI | AB Test ideas | CRO Mini Audit',
      embedUrl: 'https://www.youtube-nocookie.com/embed/k7iEz9Y8__U',
      channel: 'Expert Azi',
      duration: '7:49',
      description: 'Curated technical CRO masterclass from Expert Azi covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['How to Automate Ecommerce CRO Audits with AI', 'AB Test ideas', 'CRO Mini Audit'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Suppose you flip a fair coin 20,000 times. You expect roughly 10,000 heads and 10,000 tails. If it comes up 10,800 heads and 9,200 tails, you do not celebrate a lucky streak—you realize the coin is rigged.

In A/B testing, that rigged coin has a name: **Sample Ratio Mismatch (SRM)**. SRM happens when the actual number of visitors recorded in Control vs. Treatment is significantly different from the traffic split you configured (for example, getting a 53/47 split on a 50/50 test).

Foundational research by Microsoft (Fabijan et al.) and experimentation leaders like Lukas Vermeer found that roughly **6% to 10% of all online controlled experiments suffer from an SRM**. When an SRM is present, your test is broken—often because Variant B is crashing on Safari, dropping tracking tags, or filtering bots differently. **Never trust a "99% significant winner" from an experiment with SRM.**`,
        callout: {
          type: 'warning',
          text: 'SRM is a hard stop sign. Even if Variant B shows a "+14% conversion lift", if the traffic split is broken, that lift is almost certainly survivorship bias—for example, slow mobile phones crashing out of Variant B before they get counted!',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Your 50/50 A/B test shows a "+12% lift (p = 0.004)" for Variant B, but Control has 10,400 users and Variant B has 9,400 users (SRM p < 0.0001). What should you do?',
          options: [
            'Ship Variant B immediately because the conversion lift is statistically significant.',
            'Do NOT trust or ship the result—investigate and fix the root cause of the Sample Ratio Mismatch, then re-run the test.',
            'Delete 1,000 users from Control in Excel so the numbers match.',
            'Double the traffic to Variant B for two more days.',
          ],
          correctIndex: 1,
          explanation: 'An SRM proves the comparison groups are no longer randomly balanced. Manually deleting users cannot fix biased missing data—you must find the bug and re-run cleanly.',
          hint: 'If Variant B is missing 1,000 visitors, are those 1,000 visitors missing at random or because of a bug?',
        },
      },
      {
        heading: 'Step 1: The SRM Chi-Square formula (worked calculation)',
        body: `How do you tell the difference between normal random coin-flip variation (like 5,020 vs. 4,980) and a real SRM bug? You run a **Pearson Chi-Square (\`χ²\`) goodness-of-fit test**.

The formula compares each variant's **Observed** count (\`O\`) against its **Expected** count (\`E\`):
\`χ² = Σ ((O - E)² / E)\`

**Worked Example (Real Numbers)**
You run a 50/50 test. Total visitors = \`10,000 + 8,800 = 18,800\`.
1. **Expected count (\`E\`) for each group:** \`18,800 × 0.50 = 9,400\`.
2. **Control contribution:** \`(10,000 - 9,400)² / 9,400 = 600² / 9,400 = 360,000 / 9,400 = 38.30\`.
3. **Treatment contribution:** \`(8,800 - 9,400)² / 9,400 = (-600)² / 9,400 = 38.30\`.
4. **Total \`χ²\`:** \`38.30 + 38.30 = 76.60\`.

**Choosing the right threshold (for 2 variants, 1 degree of freedom):**
- \`χ² > 3.84\` → \`p < 0.05\` (early caution)
- \`χ² > 6.63\` → \`p < 0.01\` (warning flag, used by tools like Statsig and Lukas Vermeer's SRM Checker)
- \`χ² > 10.83\` → \`p < 0.001\` (strict alert threshold used by platforms like GrowthBook to avoid false alarms when checking daily)

Our example scored **\`χ² = 76.60\`**—far above \`10.83\` (\`p < 0.00001\`). This test has a severe SRM and must be halted.`,
        code: `// Lightweight SRM Chi-Square check (50/50 split) you can run in Node or CI
function checkSRM(observedControl: number, observedTreatment: number, expectedRatio = 0.5) {
  const total = observedControl + observedTreatment;
  const expectedControl = total * expectedRatio;
  const expectedTreatment = total * (1 - expectedRatio);

  const chiSquare =
    Math.pow(observedControl - expectedControl, 2) / expectedControl +
    Math.pow(observedTreatment - expectedTreatment, 2) / expectedTreatment;

  // Thresholds for 1 degree of freedom: 6.63 (p<0.01), 10.83 (p<0.001)
  return {
    chiSquare: Number(chiSquare.toFixed(2)),
    status: chiSquare > 10.83 ? 'CRITICAL_SRM' : chiSquare > 6.63 ? 'WARNING_SRM' : 'HEALTHY',
  };
}

console.log(checkSRM(10000, 8800)); // { chiSquare: 76.6, status: 'CRITICAL_SRM' }
console.log(checkSRM(5020, 4980));  // { chiSquare: 0.16, status: 'HEALTHY' }`,
        language: 'javascript',
        callout: {
          type: 'note',
          text: 'Why do platforms like GrowthBook use `p < 0.001` (χ² > 10.83) instead of `p < 0.05`? Because teams check SRM repeatedly every day across many tests—a stricter threshold prevents alert fatigue while still catching real engineering bugs.',
        },
        practice: {
          type: 'calculation',
          question: 'In a 50/50 test, Control has 5,200 visitors and Treatment has 4,800 visitors (total = 10,000, expected = 5,000 each). What is the Chi-Square (χ²) value, and does it cross the strict `p < 0.001` threshold (10.83)?',
          options: [
            'χ² = 4.00 — Healthy',
            'χ² = 8.00 — Warning only',
            'χ² = 16.00 — Yes, Critical SRM (> 10.83)',
            'χ² = 40.00 — Yes, Critical SRM (> 10.83)',
          ],
          correctIndex: 2,
          explanation: 'Control: (5200 - 5000)² / 5000 = 40,000 / 5000 = 8. Treatment: (4800 - 5000)² / 5000 = 8. Total χ² = 8 + 8 = 16.00, which exceeds 10.83 (p < 0.001) — Critical SRM!',
          hint: 'Compute (200² / 5000) for Control, add (-200² / 5000) for Treatment.',
        },
      },
      {
        heading: 'Step 2: Diagnosing the root cause of an SRM',
        body: `When an SRM alert fires, do not guess blindly—slice your sample counts by **segment** (Browser, Device, Country, Traffic Source, New vs. Returning). The broken segment jumps off the screen almost immediately.

Here are the 5 most common culprits in ecommerce (matching the Microsoft KDD SRM taxonomy):
1. **Redirect latency (Split URL tests):** Variant B redirects the shopper to \`/products/v2\`, taking 400ms longer. Impatient mobile shoppers bounce *before* the analytics tag fires on the new URL.
2. **Browser-specific JS crash:** Variant B throws an error on Safari WebKit, preventing the \`experiment_impression\` event from firing while Chrome stays 50/50.
3. **Cookie loss across domains/subdomains:** Your store runs on \`www.brand.com\`, but checkout runs on \`checkout.brand.com\` or \`shop.app\`. If the cookie domain is set too narrowly, returning visitors get re-bucketed.
4. **Bot & crawler asymmetry:** One variant triggers a different URL or script path that search bots or scraper tools hit unevenly.
5. **Mid-test traffic ramp without resetting:** Starting a test at 10/90 on Monday and changing it to 50/50 on Wednesday without filtering out Monday–Tuesday data.

**Worked Example: Segment Slicing a Real SRM**
Suppose your overall split is 52% Control / 48% Treatment:
- Desktop Chrome: 50.1% / 49.9% (Healthy)
- Android Chrome: 49.8% / 50.2% (Healthy)
- **iOS Safari: 61.4% / 38.6% (Broken!)**
In 2 minutes of slicing, you know the bug lives specifically in iOS Safari.`,
        callout: {
          type: 'tip',
          text: 'Before launching any test, run an **A/A test** (both Control and Treatment show the exact same experience) for 3–7 days once a quarter. If an A/A test triggers SRM, your assignment or tracking infrastructure has a bug that affects every experiment.',
        },
        practice: {
          type: 'scenario',
          question: 'You slice an SRM by browser and see Chrome is 50.0% / 50.0%, Firefox is 49.9% / 50.1%, and iOS Safari is 58% Control / 42% Treatment. What is the best next step?',
          options: [
            'Exclude Safari users from your report and ship the test anyway.',
            'Reproduce Variant B in Playwright WebKit or on a real iPhone to find the Safari crash, redirect delay, or cookie bug.',
            'Increase the Chi-Square threshold to 100 so the alert goes away.',
            'Switch the test split to 42/58 to match Safari.',
          ],
          correctIndex: 1,
          explanation: 'Slicing isolated the bug to iOS Safari. Reproducing it on WebKit/iPhone lets you fix the crash or tracking loss so your experiment is valid for all shoppers.',
          hint: 'The segment slice just handed you the exact browser where Variant B is failing.',
        },
      },
      {
        heading: 'Step 3: Automating daily telemetry & anomaly guardrails',
        body: `Checking SRM only at the end of a 14-day test wastes two full weeks of traffic. Senior CRO teams run an **automated daily sanity check** (via a scheduled GitHub Action, dbt test, or Slack webhook) every morning at 8:00 AM.

Your automated morning health check should verify four things on every live experiment:
1. **Daily & Cumulative SRM Check:** Alert Slack immediately if \`χ² > 10.83\` (\`p < 0.001\`).
2. **Zero-Conversion / Collapse Guardrail:** Alert if Treatment's Add-to-Cart rate or Checkout rate drops more than 25% below Control after at least 500 visitors per variant (catches broken buttons within hours, not days).
3. **Duplicate Exposure Rate:** Flag if > 1% of unique users are recorded in *both* Control and Treatment (**cross-bucket contamination**).
4. **Full Business Cycle Check:** Remind the team not to call a winner before at least **14 full days** (two full Monday–Sunday cycles), unless a guardrail emergency requires killing the test early.`,
        callout: {
          type: 'note',
          text: 'Stopping a test early because a guardrail alarm fires (e.g., checkout is broken) is smart risk management. Stopping a test early because you "peeked" and saw a small positive lift on Day 3 is a statistical error that inflates false positives.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'What is "cross-bucket contamination" in an A/B test telemetry audit?',
          options: [
            'When two products in the same cart have different tax rates.',
            'When the same unique shopper is assigned to and recorded in BOTH Control and Treatment during the same experiment.',
            'When a store runs Google Analytics and Meta CAPI at the same time.',
            'When an experiment runs longer than 14 days.',
          ],
          correctIndex: 1,
          explanation: 'Cross-bucket contamination happens when cookies are wiped, not shared across subdomains, or reassigned on login—blurring the difference between Control and Treatment.',
          hint: 'Think of "buckets" as Variant A and Variant B. What happens if one person falls into both?',
        },
      },
      {
        heading: 'Common traps and how the pros do it',
        body: `Watch out for these four data-sanity traps that fool even experienced marketers:

- **Trap 1: Peeking and stopping early on Day 4.** Checking p-values daily and stopping the moment you see \`p < 0.05\` dramatically inflates false winners. *Pro fix:* Commit to a pre-calculated sample size and at least 2 full weeks (or use a valid sequential testing engine like GrowthBook's sequential/Bayesian methods).
- **Trap 2: Launching tests during extreme traffic anomalies (like Black Friday).** Flash-sale bargain hunters behave completely differently from normal shoppers. *Pro fix:* Freeze non-essential A/B tests during major promo spikes, or analyze promo days separately.
- **Trap 3: Checking SRM only on total pageviews instead of unique users.** If Variant B makes people click 20% more pages, pageview counts will look uneven even when unique user assignment is a perfect 50/50. *Pro fix:* Always run the SRM Chi-Square test on **unique randomization units** (unique users/sessions assigned).
- **Trap 4: Ignoring cookie expiration across long buying cycles.** High-ticket stores (furniture, jewelry) often have 14–30 day buying cycles. If Safari caps your client-side assignment cookie at 7 days, returning buyers get re-randomized. *Pro fix:* Use first-party server-set cookies or logged-in user IDs where possible.`,
        callout: {
          type: 'tip',
          text: 'Keep a 1-click bookmarklet or script for Lukas Vermeer’s SRM check right in your analytics dashboard so every test review starts with: "Step 0: Is SRM green?"',
        },
        practice: {
          type: 'scenario',
          question: 'Your team runs an SRM Chi-Square check on *total pageviews* instead of *unique assigned users* and sees an alarming 45/55 split. What is wrong with this audit?',
          options: [
            'Nothing—pageviews are always the best unit for SRM checks.',
            'A treatment that changes how many pages a shopper browses will naturally change pageview counts; SRM must be checked on the randomization unit (unique users).',
            'Chi-Square formulas cannot be used on numbers larger than 1,000.',
            'You should divide pageviews by revenue first.',
          ],
          correctIndex: 1,
          explanation: 'SRM tests whether the *assignment* split is fair, so it must be computed on the randomization unit (unique users or sessions), not downstream engagement counts like pageviews.',
          hint: 'If Variant B encourages shoppers to view more product pages, should that count as a broken traffic split?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `**Quick Recap**
- **Sample Ratio Mismatch (SRM)** occurs in roughly **6%–10%** of online experiments and invalidates any conversion lift until fixed.
- Use the **Pearson Chi-Square** formula (\`χ² = Σ ((O - E)² / E)\`) on **unique assigned users**; treat \`χ² > 6.63\` (\`p < 0.01\`) as a warning and \`χ² > 10.83\` (\`p < 0.001\`) as a critical stop sign.
- Diagnose SRM quickly by **slicing by browser, device, country, and traffic source**.
- Automate daily Slack alerts for SRM, cross-bucket contamination (> 1%), and guardrail conversion drops.
- Run experiments for at least **2 full weeks** and never call winners during abnormal flash-sale spikes.

**Try It Yourself (15-minute hands-on task)**
1. Take the last A/B test you ran (or use this practice dataset: 50/50 split, Control = 6,150 unique users, Treatment = 5,850 unique users).
2. Calculate \`χ²\` by hand or using the JavaScript snippet from Step 1.
3. Decide whether the status is \`HEALTHY\`, \`WARNING_SRM\`, or \`CRITICAL_SRM\`, and write down the first 3 dimensions you would slice to investigate.`,
        practice: {
          type: 'calculation',
          question: 'Using the practice dataset above (50/50 split: Control = 6,150 users, Treatment = 5,850 users, total = 12,000, expected = 6,000 each), what is `χ²` and the SRM status?',
          options: [
            'χ² = 3.75 — HEALTHY',
            'χ² = 7.50 — WARNING_SRM (p < 0.01)',
            'χ² = 15.00 — CRITICAL_SRM (p < 0.001)',
            'χ² = 0.75 — HEALTHY',
          ],
          correctIndex: 1,
          explanation: 'Control: (150² / 6000) = 22,500 / 6000 = 3.75. Treatment: (-150² / 6000) = 3.75. Total χ² = 7.50, which is between 6.63 (p < 0.01) and 10.83 (p < 0.001) — WARNING_SRM.',
          hint: 'Difference from 6,000 is 150 for each group. Square 150, divide by 6,000, and add both groups.',
        },
      },
    ],
    visualExample: {
      id: 'm23-l4-vis',
      badge: 'Data Sanity Audit',
      title: 'Unchecked "Winner" vs. SRM-Gated Experiment Review',
      brandScenario: 'Home fitness brand testing a redesigned product gallery on a 50/50 split',
      hypothesis: 'Gating every experiment review with automated daily SRM Chi-Square and browser-slice checks will prevent shipping broken variants disguised as false winners.',
      visualType: 'ab_test',
      metrics: [
        { label: 'Apparent Lift (Broken)', before: '+11.2% CVR (Invalid!)', after: 'Flagged as Safari crash', lift: 'False winner blocked', isPositive: true },
        { label: 'SRM Chi-Square', before: 'χ² = 76.6 (ignored)', after: 'χ² = 0.24 (after fix)', lift: 'Healthy 50/50', isPositive: true },
        { label: 'Time to Detect Bug', before: '14 days (post-test)', after: '< 24 hours (daily alert)', lift: '13 days saved', isPositive: true },
      ],
      baseline: {
        title: 'Before: Trusting Headline Significance Alone',
        tag: 'False Positive',
        description: 'Team looks only at the green "+11.2% lift" badge without checking sample counts.',
        elements: [
          { label: 'Control: 10,000 users', subtext: '3.10% CVR', type: 'stat_card', variant: 'neutral' },
          { label: 'Treatment: 8,800 users', subtext: '3.45% CVR — missing 1,200 slow mobile users!', type: 'alert', variant: 'danger', highlight: true },
          { label: 'SRM Check: Not Run', subtext: 'Shipped broken Safari gallery to 100%', type: 'badge', variant: 'danger' },
        ],
        critiqueOrBenefits: [
          'Low-intent/slower Safari phones crashed out of Treatment, artificially raising its CVR.',
          'Shipping the "winner" actually reduced total store revenue.',
        ],
      },
      optimized: {
        title: 'After: Automated Morning SRM + Segment Slice',
        tag: 'Data Verified',
        description: 'Automated job flags χ² > 10.83 on Day 1; browser slice pinpoints iOS Safari immediately.',
        elements: [
          { label: 'Day 1 Slack Alert', subtext: 'CRITICAL_SRM detected (p < 0.001)', type: 'badge', variant: 'warning', highlight: true },
          { label: 'Browser Slice Diagnosis', subtext: 'Chrome 50/50, iOS Safari 61/39', type: 'pill', variant: 'info' },
          { label: 'Re-run After Safari Fix', subtext: 'χ² = 0.24 — clean, trustworthy result', type: 'badge', variant: 'success' },
        ],
        critiqueOrBenefits: [
          'Catches broken experiments on Day 1 instead of wasting 2 weeks of traffic.',
          'Ensures leadership only ships genuine, revenue-positive winners.',
        ],
      },
      keyTakeaways: [
        'Always check SRM on unique randomization units before looking at conversion rate.',
        'Slice SRM by browser, device, and traffic source to pinpoint the broken segment in minutes.',
        'Automate daily SRM and guardrail alerts so bugs never linger for weeks.',
      ],
      developerNotes: 'Run a scheduled SQL/dbt check or Node script daily querying unique `user_id` counts per `experiment_id` and alerting Slack when `chi_square > 10.83` (1 df).',
    },
    deepDive: {
      title: 'Building Automated Experiment Telemetry & SRM Guardrails',
      overview: 'Data integrity is the silent foundation of CRO. Without automated SRM detection, cross-bucket checks, and guardrail alerts, teams routinely ship false positives caused by browser crashes or logging bugs.',
      realWorldScenario: 'An electronics merchant celebrated a "+9% lift" on a new checkout upsell until an audit revealed a 54/46 SRM. Slicing by browser showed an older Safari polyfill error was dropping lower-converting mobile sessions from Treatment tracking. Fixing the polyfill and re-running revealed the true lift was -1.2%, saving the brand from a costly rollout.',
      technicalPlaybook: [
        'Require an A/A test once per quarter to validate that your assignment, cookie persistence, and analytics pipeline produce healthy 50/50 splits.',
        'Run an automated daily Chi-Square SRM check on unique assigned users per experiment, flagging `p < 0.01` as warning and `p < 0.001` as critical.',
        'Track cross-bucket contamination (users appearing in >1 variant) and alert if contamination exceeds 1%.',
        'Build a pre-sliced diagnostic view (Browser × Device × Country × New/Returning) so any SRM alert can be root-caused in under 5 minutes.',
        'Enforce a mandatory "Step 0: SRM & Guardrail Green" sign-off in every experiment readout template before presenting lift to stakeholders.',
      ],
      clientPitchTip: 'Tell executives: "Roughly 6–10% of online tests have hidden tracking bugs. Our automated SRM gate guarantees we never waste engineering time shipping a fake winner."',
    },
    simpleEnglish: {
      coreIdea: 'Before celebrating any A/B test winner, check if the traffic split matches what you planned—if it does not (SRM), the test has a bug and the results cannot be trusted.',
      simplifiedTerms: [
        {
          term: 'Sample Ratio Mismatch (SRM)',
          simpleMeaning: 'When the number of visitors in Version A and Version B does not match the planned split (like getting 54/46 on a 50/50 test).',
          analogy: 'Like flipping a coin 1,000 times and getting 600 heads—it tells you the coin is rigged, not lucky.',
        },
        {
          term: 'Chi-Square Test (χ²)',
          simpleMeaning: 'A quick math formula that tells you if a traffic imbalance is normal luck or a real technical bug.',
          analogy: 'Like a smoke detector that stays quiet for normal cooking steam but rings loudly when there is a real fire.',
        },
        {
          term: 'Cross-Bucket Contamination',
          simpleMeaning: 'When the same shopper accidentally sees both Version A and Version B during the same test.',
          analogy: 'Like accidentally serving a taste-tester both recipes in the same cup so you cannot tell which one they liked.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'SRM occurs in 6–10% of online tests and invalidates any conversion lift until the underlying bug is fixed.' },
        { heading: 'Step 1: The SRM Chi-Square formula (worked calculation)', simpleSummary: 'Compute χ² = Σ((O - E)² / E); flag χ² > 6.63 (p < 0.01) as a warning and > 10.83 (p < 0.001) as critical.' },
        { heading: 'Step 2: Diagnosing the root cause of an SRM', simpleSummary: 'Slice sample counts by browser, device, and country to isolate crashes, redirects, or cookie loss.' },
        { heading: 'Step 3: Automating daily telemetry & anomaly guardrails', simpleSummary: 'Send automated morning Slack alerts for SRM, cross-bucket contamination, and conversion collapses.' },
        { heading: 'Common traps and how the pros do it', simpleSummary: 'Never peek and stop early, avoid flash-sale noise, and always run SRM on unique users rather than pageviews.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Practice calculating χ² on a sample dataset and list your top diagnostic slices.' },
      ],
      keyTakeaway: 'Step 0 of every A/B test review is checking SRM—if the split is broken, stop, slice by browser/device, fix the bug, and re-run.',
    },
    mistakes: [
      'Ignoring sample size imbalances and shipping a "99% significant" winner that suffers from Sample Ratio Mismatch (SRM).',
      'Running SRM checks on total pageviews instead of unique randomization units (assigned users/sessions).',
      'Peeking at results and calling a winner in under 14 days or during extreme promotional anomalies like Black Friday.',
    ],
    checklist: [
      'Automate a daily Chi-Square SRM check (`p < 0.001` critical threshold) on unique assigned users for every active test.',
      'Verify cross-bucket contamination stays below 1% and cookies persist across checkout domains.',
      'Slice any SRM alert immediately by Browser, Device, Country, and Traffic Source.',
      'Run experiments for at least 2 full weeks (14 days) unless a guardrail alarm requires an early kill.',
    ],
    furtherReading: [
      { title: 'Microsoft Research: Diagnosing Sample Ratio Mismatch (KDD Paper)', url: 'https://www.microsoft.com/en-us/research' },
      { title: 'Lukas Vermeer: Experimentation & SRM Resources', url: 'https://www.lukasvermeer.nl' },
    ],
  },

  // =========================================================================
  // LESSON 5: CI/CD Performance Budgets: Preventing App Bloat Regressions
  // =========================================================================
  {
    id: 'm23-l5',
    moduleId: 'module-23',
    slug: 'ci-cd-performance-budgets-preventing-bloat',
    title: 'CI/CD Performance Budgets: Preventing App Bloat Regressions',
    estimatedMinutes: 25,
    objectives: [
      'Set measurable Core Web Vitals performance budgets (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1) in CI/CD.',
      'Configure Lighthouse CI (`@lhci/cli` and `shopify/lighthouse-ci-action`) inside GitHub Actions to gate every theme PR.',
      'Replace legacy Shopify ScriptTags (creation blocked Oct 1, 2026; injection sunset Mar 1, 2027) with Theme App Extensions and Web Pixels.',
      'Combine synthetic Lighthouse CI checks with real-user CrUX monitoring to prevent gradual app bloat.',
    ],
    videoSource: {
      title: 'Automated Performance Budgets with Lighthouse CI in GitHub Actions',
      embedUrl: 'https://www.youtube-nocookie.com/embed/vVlpCmK1l5k',
      channel: 'Chrome for Developers',
      duration: '51:48',
      description: 'Curated technical CRO masterclass from Chrome for Developers covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['Lighthouse CI', 'Performance Budgets', 'GitHub Actions', 'Core Web Vitals Enforcement'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Think of your storefront's speed like a backpack on a mountain hike. On Day 1, your store is light and fast. Then marketing adds a reviews widget ("just 120 KB"), a loyalty launcher ("just 180 KB"), a spin-the-wheel popup, and three extra tracking pixels. None of them felt heavy alone—until your shopper is carrying a 2-megabyte backpack uphill on a 4G phone and gives up before the product photo even loads.

That slow creep is called **app bloat**. A **performance budget** is a strict weight limit—just like an airline baggage limit—enforced automatically in your **CI/CD pipeline** (Continuous Integration / Continuous Deployment, the automated checks that run whenever code changes).

If a developer or agency opens a pull request that pushes your JavaScript bundle over budget or drops your speed below target, **Lighthouse CI** automatically blocks the merge with a red X before slow code ever reaches live customers.`,
        callout: {
          type: 'shopify',
          text: 'Shopify permanently phased out legacy `ScriptTag` injections to fight app bloat: creating/updating ScriptTags was blocked on **October 1, 2026**, and Shopify stops injecting remaining ScriptTags entirely on **March 1, 2027**. Modern apps must use **Theme App Extensions (App Embeds)** for UI and **Web Pixels** for tracking.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'What is the main purpose of a CI/CD performance budget?',
          options: [
            'To limit how much money a brand can spend on Google Ads each month.',
            'To automatically measure speed and bundle size on every code change and block merges that exceed agreed limits.',
            'To compress product photos manually once a year.',
            'To disable JavaScript completely on mobile devices.',
          ],
          correctIndex: 1,
          explanation: 'A performance budget acts as an automated gatekeeper in CI/CD, catching speed regressions and heavy scripts before they ship to production.',
          hint: 'Think of the airline baggage weight limit checked automatically at the gate.',
        },
      },
      {
        heading: 'Step 1: Know the late-2026 Core Web Vitals thresholds',
        body: `Google's **Core Web Vitals** (defined on \`web.dev\`) are the three user-experience metrics that directly affect both mobile conversion rate and search rankings:

1. **LCP (Largest Contentful Paint) — Good: \`≤ 2.5 seconds\`:** How fast the main hero image or product photo finishes loading.
2. **INP (Interaction to Next Paint) — Good: \`≤ 200 milliseconds\`:** How fast the page visually responds when a shopper taps a size swatch, opens a filter, or clicks Add to Cart. (Note: INP permanently replaced First Input Delay / FID in March 2024.)
3. **CLS (Cumulative Layout Shift) — Good: \`≤ 0.1\`:** How visually stable the page stays while loading (no jumping buttons or late-loading banners).

**Lab vs. Field (Crucial Distinction)**
- **Lighthouse CI** runs in a **lab** (simulated mobile device in GitHub Actions). Because a robot does not tap buttons like a human, Lighthouse uses **TBT (Total Blocking Time, target \`≤ 300ms\`)** as its lab proxy for real-world INP.
- **CrUX (Chrome User Experience Report)** and Shopify's Web Performance Dashboard measure **field data**—real shoppers on real phones. You need *both*: Lighthouse CI to block regressions before merge, and CrUX to monitor real-user LCP, INP, and CLS.`,
        callout: {
          type: 'note',
          text: 'Never rely on Desktop Lighthouse scores to judge an ecommerce store. Always audit **Mobile** in Lighthouse CI and track Mobile CrUX, because mobile CPUs are much slower at executing third-party JavaScript.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Which Core Web Vitals targets represent "Good" performance per Google’s web.dev standards?',
          options: [
            'LCP ≤ 5.0s, FID ≤ 500ms, CLS ≤ 0.5',
            'LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1',
            'LCP ≤ 1.0s, INP ≤ 50ms, CLS ≤ 0.0',
            'LCP ≤ 4.0s, TBT ≤ 1000ms, CLS ≤ 0.25',
          ],
          correctIndex: 1,
          explanation: 'Google’s official "Good" thresholds are LCP ≤ 2.5s, INP ≤ 200ms (which replaced FID in 2024), and CLS ≤ 0.1.',
          hint: 'Remember: 2.5 seconds for loading, 200 milliseconds for responsiveness, and 0.1 for layout shift.',
        },
      },
      {
        heading: 'Step 2: Configure `lighthouserc.json` with hard budgets',
        body: `To enforce budgets with **Lighthouse CI** (\`@lhci/cli\`, latest \`0.17.x\`), add a \`lighthouserc.json\` file to the root of your theme or Hydrogen repository.

Notice two smart settings in the worked example below:
- **\`numberOfRuns: 3\`**: Lighthouse runs 3 times and takes the median result so one random network hiccup does not falsely fail your PR.
- **Hard \`error\` vs. soft \`warn\` assertions**: Critical conversion killers (LCP > 2.5s, CLS > 0.1, TBT > 300ms, or > 350 KB of JavaScript) trigger an \`error\` that blocks the PR. Accessibility or minor hints can start as \`warn\` while your team cleans them up.

**Worked Example: Production \`lighthouserc.json\`**`,
        code: `{
  "ci": {
    "collect": {
      "url": [
        "https://staging-store.myshopify.com/",
        "https://staging-store.myshopify.com/collections/all",
        "https://staging-store.myshopify.com/products/artisan-wool-sweater"
      ],
      "numberOfRuns": 3
    },
    "assert": {
      "assertions": {
        "categories:performance": ["error", { "minScore": 0.85 }],
        "categories:accessibility": ["warn", { "minScore": 0.90 }],
        "largest-contentful-paint": ["error", { "maxNumericValue": 2500 }],
        "cumulative-layout-shift": ["error", { "maxNumericValue": 0.1 }],
        "total-blocking-time": ["error", { "maxNumericValue": 300 }],
        "resource-summary:script:size": ["error", { "maxNumericValue": 350000 }]
      }
    },
    "upload": {
      "target": "temporary-public-storage"
    }
  }
}`,
        language: 'json',
        callout: {
          type: 'tip',
          text: 'Always include at least three templates in `collect.url`: your Homepage, a Collection page, and a Product Detail Page (PDP). PDPs usually carry the heaviest third-party apps (reviews, sizing, upsells) and are where app bloat hides.',
        },
        practice: {
          type: 'code',
          question: 'In `lighthouserc.json`, why do we set `"numberOfRuns": 3` instead of `1`?',
          options: [
            'Lighthouse CI refuses to run unless `numberOfRuns` is at least 3.',
            'Running 3 times and using the median smooths out random CPU/network variance so CI builds are less flaky.',
            'Each run tests a different browser (Chrome, Safari, Firefox).',
            'It multiplies your performance score by 3.',
          ],
          correctIndex: 1,
          explanation: 'CI runners have slight CPU and network fluctuations. Taking the median of 3 runs prevents random one-off spikes from falsely blocking healthy pull requests.',
          hint: 'What happens if a single CI run hits a brief network slowdown?',
        },
      },
      {
        heading: 'Step 3: Wire Lighthouse CI into GitHub Actions (including Shopify themes)',
        body: `With \`lighthouserc.json\` ready, you wire it into **GitHub Actions** so every pull request gets audited automatically.

For standard **Shopify themes**, Shopify maintains an official GitHub Action (\`shopify/lighthouse-ci-action@v1\`) that pushes your PR branch to a temporary preview theme, runs Lighthouse against the preview URLs, and posts the scores right on your PR (authenticating via Shopify Dev Dashboard app \`client_id\` / \`client_secret\` credentials).

For **Hydrogen / headless** or staging URLs, you can run \`@lhci/cli\` directly in GitHub Actions as shown in the worked example below:

**Worked Example: GitHub Actions Performance Gatekeeper**`,
        code: `# .github/workflows/lighthouse-ci.yml
name: Lighthouse CI Performance Gatekeeper

on:
  pull_request:
    branches: [ main ]

jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Install Lighthouse CI
        run: npm install -g @lhci/cli@0.17.x

      - name: Run Lighthouse CI budgets
        run: lhci autorun
        env:
          LHCI_GITHUB_APP_TOKEN: \${{ secrets.LHCI_GITHUB_APP_TOKEN }}`,
        language: 'bash',
        callout: {
          type: 'shopify',
          text: 'For Shopify Online Store themes, pair `shopify/lighthouse-ci-action@v1` with Shopify Theme Check so every PR is automatically audited for both Liquid best practices and Core Web Vitals.',
        },
        practice: {
          type: 'scenario',
          question: 'A developer opens a PR adding a new 220 KB carousel library to the product page. Your existing JS payload is 210 KB, and your `lighthouserc.json` script budget is `350000` bytes (350 KB). What happens in GitHub Actions?',
          options: [
            'The PR passes because 220 KB is less than 350 KB.',
            'The PR fails the `resource-summary:script:size` error assertion because total JS is now 430 KB (> 350 KB), blocking the merge until the bloat is trimmed.',
            'Lighthouse CI automatically deletes the carousel library from the PR.',
            'The workflow skips the check because it is a pull request.',
          ],
          correctIndex: 1,
          explanation: 'Total script size is 210 KB + 220 KB = 430 KB, exceeding the 350 KB budget. Because the assertion level is `"error"`, GitHub Actions fails the check and protects store speed.',
          hint: 'Add the existing JS size and the new library size together, then compare with 350 KB.',
        },
      },
      {
        heading: 'Common traps and how the pros do it',
        body: `Even with Lighthouse CI installed, app bloat can sneak in through the back door. Watch out for these four traps:

- **Trap 1: Marketing installs apps directly in Shopify Admin (bypassing Git!).** App Embeds toggled on in the live Theme Editor do not trigger a GitHub Pull Request! *Pro fix:* Run a **nightly scheduled GitHub Action** (\`cron: "0 6 * * *"\`) against your live production URLs so any Admin-installed app that degrades LCP or TBT alerts Slack the very next morning.
- **Trap 2: Setting unrealistic budgets on Day 1.** If your current store has a 55 performance score and you set \`minScore: 0.90\`, every PR fails and developers will disable the check. *Pro fix:* Start with a **ratchet budget**—set the threshold just below today's score (e.g., 0.55), then tighten it by +5 points every sprint as you clean up bloat.
- **Trap 3: Ignoring legacy ScriptTag apps before the March 1, 2027 sunset.** Apps still relying on ScriptTags will completely stop rendering on March 1, 2027 (and could not create/update them since October 1, 2026). *Pro fix:* Audit your installed apps now and migrate every widget to Theme App Extensions and every tracker to Web Pixels.
- **Trap 4: Celebrating a 95 Lighthouse score while ignoring real-user CrUX.** A fast lab homepage means nothing if real mobile shoppers on 4G suffer 380ms INP on collection filters. *Pro fix:* Review Shopify's Web Performance Dashboard (real-user CrUX) alongside Lighthouse CI every week.`,
        callout: {
          type: 'warning',
          text: 'Never let third-party apps get installed straight into production without a 5-minute staging theme speed check. One unoptimized popup or heatmap script can undo months of CRO wins.',
        },
        practice: {
          type: 'scenario',
          question: 'Your GitHub Actions Lighthouse CI check runs on every PR, yet your live store’s LCP suddenly jumped from 2.1s to 3.9s over the weekend with zero Git commits. What most likely happened, and how do you catch it automatically next time?',
          options: [
            'GitHub Actions broke the Shopify CDN.',
            'Someone enabled a heavy third-party app embed or marketing script directly in Shopify Admin; add a nightly scheduled Lighthouse CI workflow against production URLs to catch Admin changes.',
            'LCP naturally increases every weekend.',
            'You should remove `lighthouserc.json` from the repository.',
          ],
          correctIndex: 1,
          explanation: 'PR-only workflows only see Git changes—not apps or scripts toggled inside Shopify Admin or GTM. A nightly scheduled Lighthouse CI run catches out-of-band bloat within 24 hours.',
          hint: 'Can a PR-only GitHub Action see changes made directly inside Shopify Admin or Google Tag Manager?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `**Quick Recap**
- **Performance budgets** stop gradual app bloat by failing PRs that exceed speed or JavaScript size limits.
- Target Google's Core Web Vitals: **LCP ≤ 2.5s**, **INP ≤ 200ms** (using **TBT ≤ 300ms** as the lab proxy), and **CLS ≤ 0.1**.
- Use **\`@lhci/cli\`** (or **\`shopify/lighthouse-ci-action@v1\`** for Shopify themes) with \`numberOfRuns: 3\` across Homepage, Collection, and PDP templates.
- Add a **nightly scheduled CI run** to catch heavy apps or tags enabled directly in Shopify Admin or GTM.
- Migrate all remaining legacy Shopify **ScriptTag** integrations to **Theme App Extensions** and **Web Pixels** before the **March 1, 2027** hard sunset.

**Try It Yourself (15-minute hands-on task)**
1. Run Google PageSpeed Insights (\`pagespeed.web.dev\`) on one Product Detail Page (PDP) of your store or a favorite ecommerce brand.
2. Record its **Mobile** LCP, INP (field), TBT (lab), CLS, and total JavaScript transfer size.
3. Write a starter \`lighthouserc.json\` **ratchet budget** that blocks any regression worse than today's numbers plus a 10% improvement target for next quarter.`,
        practice: {
          type: 'calculation',
          question: 'Illustrative example: A store’s mobile PDP currently has a 420 KB JS payload and a 2.8s LCP. Using a "ratchet budget" approach, you want to cut JS by 25% over the next quarter. What is your target JS budget in kilobytes?',
          options: ['105 KB', '210 KB', '315 KB', '395 KB'],
          correctIndex: 2,
          explanation: '25% of 420 KB is 105 KB. Subtracting 105 KB from 420 KB leaves a target budget of 315 KB.',
          hint: 'Multiply 420 by 0.75 (or subtract 25% of 420 from 420).',
        },
      },
    ],
    visualExample: {
      id: 'm23-l5-vis',
      badge: 'CI/CD Speed Gate',
      title: 'Unchecked App Bloat vs. Lighthouse CI Performance Budgets',
      brandScenario: 'Established Shopify store adding seasonal marketing apps, reviews, and theme updates',
      hypothesis: 'Enforcing Lighthouse CI budgets on PRs plus nightly production audits will keep mobile LCP under 2.5s and prevent silent conversion drops from app bloat.',
      visualType: 'performance',
      metrics: [
        { label: 'Mobile LCP', before: '4.6s (Poor)', after: '2.1s (Good)', lift: '-2.5s faster', isPositive: true },
        { label: 'Mobile TBT / INP', before: '680ms TBT / 340ms INP', after: '190ms TBT / 150ms INP', lift: 'Passes CWV', isPositive: true },
        { label: 'JS Payload (PDP)', before: '890 KB', after: '310 KB', lift: '-65% JS bloat', isPositive: true },
      ],
      baseline: {
        title: 'Before: No Performance Budgets',
        tag: 'App Bloat Creep',
        description: 'Apps and scripts get installed ad-hoc; nobody notices until mobile CVR slides months later.',
        elements: [
          { label: 'Legacy ScriptTags & Widgets', subtext: '890 KB JS blocking main thread', type: 'alert', variant: 'danger', highlight: true },
          { label: 'Mobile LCP: 4.6s', subtext: 'Hero image waits behind render-blocking scripts', type: 'stat_card', variant: 'danger' },
          { label: 'No CI Checks', subtext: 'Heavy PRs merge straight to live theme', type: 'badge', variant: 'warning' },
        ],
        critiqueOrBenefits: [
          'Slow mobile interactivity (INP > 300ms) frustrates shoppers tapping size swatches.',
          'Legacy ScriptTags face complete shutdown on March 1, 2027.',
        ],
      },
      optimized: {
        title: 'After: Lighthouse CI + Nightly Guardrail',
        tag: 'Budget Enforced',
        description: 'GitHub Actions blocks heavy PRs and nightly cron catches Admin-installed bloat within 24h.',
        elements: [
          { label: 'PR Budget Gate (LHCI)', subtext: 'JS ≤ 350 KB, LCP ≤ 2.5s, CLS ≤ 0.1', type: 'badge', variant: 'success', highlight: true },
          { label: 'Theme App Extensions + Web Pixels', subtext: 'Modern, sandboxed Shopify architecture', type: 'pill', variant: 'info' },
          { label: 'Nightly Prod Audit + CrUX', subtext: 'Catches Admin/GTM bloat in < 24 hours', type: 'badge', variant: 'success' },
        ],
        critiqueOrBenefits: [
          'Locks in Core Web Vitals wins permanently instead of letting speed decay.',
          'Gives marketing and engineering a shared, objective standard for evaluating new apps.',
        ],
      },
      keyTakeaways: [
        'Combine PR-level Lighthouse CI checks with a nightly scheduled audit of live URLs.',
        'Use ratchet budgets so teams can adopt CI gating immediately without blocking all work.',
        'Monitor real-user Mobile CrUX (LCP, INP, CLS) alongside lab TBT scores.',
      ],
      developerNotes: 'Use `@lhci/cli@0.17.x` or `shopify/lighthouse-ci-action@v1` with `numberOfRuns: 3` across Home, Collection, and PDP URLs.',
    },
    deepDive: {
      title: 'Institutionalizing Speed Governance Across Marketing & Engineering',
      overview: 'Most speed optimization projects fail within 6 months because performance is treated as a one-time sprint instead of an automated guardrail. CI/CD performance budgets turn speed into a permanent, enforceable engineering standard.',
      realWorldScenario: 'A scaling beauty brand spent $25,000 optimizing their Shopify theme to a 2.0s LCP, only to watch it slip back to 4.2s five months later after four marketing apps were installed. Implementing `shopify/lighthouse-ci-action` on PRs plus a nightly production LHCI Slack alert stopped regressions cold and established a strict "one app in, one app out" rule.',
      technicalPlaybook: [
        'Baseline your current Homepage, Collection, and PDP templates using Mobile CrUX and Lighthouse (median of 3 runs).',
        'Add `lighthouserc.json` with ratchet budgets (`LCP ≤ 2500ms`, `CLS ≤ 0.1`, `TBT ≤ 300ms`, `script size ≤ 350KB`).',
        'Wire `@lhci/cli@0.17.x` or `shopify/lighthouse-ci-action@v1` into GitHub Actions as a required PR status check.',
        'Add a second nightly scheduled workflow (`cron`) against live production URLs to catch apps or GTM tags published outside Git.',
        'Audit all installed Shopify apps quarterly, removing unused code and ensuring zero apps depend on deprecated ScriptTags ahead of the March 1, 2027 sunset.',
      ],
      clientPitchTip: 'Tell brand owners: "Speed work without CI/CD budgets is like cleaning a house and leaving the windows open in a dust storm. Automated budgets lock in your performance ROI permanently."',
    },
    simpleEnglish: {
      coreIdea: 'Set automatic speed and file-size limits in GitHub Actions so heavy apps or messy code can never quietly slow down your store.',
      simplifiedTerms: [
        {
          term: 'Performance Budget',
          simpleMeaning: 'A strict maximum limit on page load time or JavaScript size that code changes are not allowed to cross.',
          analogy: 'Like an airline carry-on bag sizer—if the bag is too big, it does not get on the plane.',
        },
        {
          term: 'Interaction to Next Paint (INP)',
          simpleMeaning: 'A Core Web Vital measuring how fast the page responds visually when a shopper taps a button or menu.',
          analogy: 'Like how quickly a light turns on after you press the wall switch.',
        },
        {
          term: 'Ratchet Budget',
          simpleMeaning: 'Setting your speed limit just below today’s score and tightening it step by step so things can only get faster, never slower.',
          analogy: 'Like a wrench that clicks forward easily and locks so it never slips backward.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'App bloat slowly kills mobile conversion; CI/CD performance budgets block slow code before it ships.' },
        { heading: 'Step 1: Know the late-2026 Core Web Vitals thresholds', simpleSummary: 'Target LCP ≤ 2.5s, INP ≤ 200ms (TBT ≤ 300ms in lab), and CLS ≤ 0.1, tracking both lab and real-user CrUX data.' },
        { heading: 'Step 2: Configure lighthouserc.json with hard budgets', simpleSummary: 'Audit Home, Collection, and PDP URLs with 3 runs per check and error-level limits on Core Web Vitals and JS size.' },
        { heading: 'Step 3: Wire Lighthouse CI into GitHub Actions (including Shopify themes)', simpleSummary: 'Run @lhci/cli or shopify/lighthouse-ci-action automatically on every pull request.' },
        { heading: 'Common traps and how the pros do it', simpleSummary: 'Add nightly production runs to catch Admin-installed apps, use ratchet budgets, and finish migrating off ScriptTags.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Benchmark a real PDP in PageSpeed Insights and draft a starter ratchet budget.' },
      ],
      keyTakeaway: 'Automate Lighthouse CI on every PR and nightly on production so app bloat can never silently erode your mobile conversion rate.',
    },
    mistakes: [
      'Allowing marketing apps or heavy tags to be enabled in Shopify Admin without testing staging performance or running nightly CI audits.',
      'Relying on Desktop Lighthouse scores instead of Mobile Core Web Vitals (LCP, INP, CLS) and real-user CrUX data.',
      'Setting overly strict budgets on Day 1 that block all deploys instead of using a progressive ratchet budget.',
    ],
    checklist: [
      'Enforce hard mobile budgets in `lighthouserc.json`: LCP ≤ 2.5s, CLS ≤ 0.1, TBT ≤ 300ms, JS payload ≤ 350 KB.',
      'Run Lighthouse CI (`@lhci/cli` or `shopify/lighthouse-ci-action`) on every PR across Home, Collection, and PDP templates.',
      'Schedule a nightly Lighthouse CI workflow against live production URLs to catch out-of-Git app bloat.',
      'Migrate all legacy Shopify ScriptTag integrations to Theme App Extensions and Web Pixels before March 1, 2027.',
    ],
    furtherReading: [
      { title: 'web.dev: Web Vitals & Core Web Vitals Thresholds', url: 'https://web.dev/articles/vitals' },
      { title: 'GoogleChrome/lighthouse-ci: Official Repository & Docs', url: 'https://github.com/GoogleChrome/lighthouse-ci' },
      { title: 'Shopify/lighthouse-ci-action: Shopify Theme CI Action', url: 'https://github.com/Shopify/lighthouse-ci-action' },
    ],
  },
];

export default LESSONS;

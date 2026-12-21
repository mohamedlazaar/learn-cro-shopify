import { Lesson } from '../../../types/curriculum';

const LESSONS: Lesson[] = [
  {
    id: 'copy-m11-l1',
    moduleId: 'copy-module-11',
    slug: 'testing-copy-hypotheses-5-second-tests-and-ab-experiments',
    title: 'Testing Copy Hypotheses: 5-Second Tests, Heatmaps & A/B Experiments',
    estimatedMinutes: 45,
    objectives: [
      'Check if your hero headline is clear before launch using 5-second tests and B2B message tests',
      'Read scroll maps, click maps, and attention maps to find where readers get stuck or lose interest',
      'Design statistically sound A/B copy experiments with a clear hypothesis and revenue guardrails',
      'Avoid common testing traps like stopping early (peeking) or testing tiny word swaps on low traffic',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Great copywriters do not guess which headline wins. They test their ideas with real readers.

In many teams, copy decisions happen in a meeting room. One person says, *"I like version A, it sounds punchier."* Another says, *"Version B feels more premium."* That is just opinion vs. opinion. You can spend weeks arguing and still publish a page that confuses buyers.

Think of testing copy like running a busy restaurant:
- **A 5-second test** is tasting the soup in the kitchen before serving it. You catch obvious mistakes in minutes, for almost no cost.
- **Heatmaps** are watching which dishes come back half-eaten. They show you *where* guests stop enjoying the meal.
- **An A/B test** is putting two recipes on the menu for two full weeks and tracking which one actually sells more plates.

When you combine all three tools in that order, you stop wasting traffic on weak ideas and only run live experiments on strong, evidence-backed copy.`,
        callout: {
          type: 'note',
          text: 'You do not need massive website traffic to test copy. Even a brand-new site with 50 visitors a week can run 5-second tests and customer interviews before launch.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why should you run qualitative checks like 5-second tests before launching a live A/B test?',
          options: [
            'Because 5-second tests replace the need to track sales or conversion rates.',
            'Because they catch confusing headlines fast and cheaply before you spend live traffic on a weak test.',
            'Because A/B testing tools refuse to run unless you upload a 5-second test report first.',
            'Because 5-second tests always prove which button color generates more revenue.',
          ],
          correctIndex: 1,
          explanation: 'Running a quick 5-second test catches clarity problems before you invest time and live traffic in an A/B experiment.',
          hint: 'Think back to the restaurant analogy: tasting the soup before serving it.',
        },
      },
      {
        heading: 'Pre-launch clarity checks: 5-second tests and B2B message testing',
        body: `Before you publish a new landing page, check whether a cold visitor understands your **value proposition** (the clear promise of what your product does and why it matters).

Two tools make this fast and reliable:

**1. The 5-Second Test (using Lyssna):**
A **5-second test** is a quick user research method. You show 15–20 people your **hero section** (the top part of a webpage people see before scrolling) for exactly 5 seconds. Then you hide the image and ask three questions:
- *What does this product or company do?*
- *Who is it built for?*
- *What is the main benefit you remember?*

A widely used clarity benchmark is **80% comprehension**: if fewer than 8 out of 10 testers can explain what you sell after a 5-second glance, your headline is too vague. Rewrite it before building the page.

**2. B2B Message Testing (using Wynter):**
General consumer panels do not always understand technical software. **Wynter** puts your full page draft in front of identity-verified members of your **Ideal Customer Profile (ICP)** — the exact job titles you sell to, such as VPs of Finance or Shopify Store Owners. They read line by line and highlight where they feel clarity, confusion, or doubt.

**Worked Example (illustrative example):**
Imagine a small SaaS tool called *InvoiceSnap* for freelance designers.
- **Draft 1 (Before):** *"Reimagine Your Creative Workflow Financial Harmony."*
  - *5-second test result:* Only 3 of 15 testers (20%) guessed it was an invoicing app. Most thought it was a meditation app or a design tool.
- **Draft 2 (After):** *"Send Client Invoices in 30 Seconds — Built for Freelance Designers. Auto-chase late payments without awkward emails."*
  - *5-second test result:* 14 of 15 testers (93%) accurately named the product, audience, and main benefit. Now it is ready to ship.`,
        callout: {
          type: 'tip',
          text: 'Zero-budget option: Show your hero section to 5 friends who do not know your project. Count to five, close the laptop, and ask "What did you just see?" Their hesitation will point straight to every confusing phrase.',
        },
        practice: {
          type: 'scenario',
          question: 'You run a Lyssna 5-second test on a new B2B cybersecurity homepage. 12 out of 15 testers say "It looks sleek and modern," but only 5 out of 15 can explain what the software actually protects. What should you do next?',
          options: [
            'Launch the page as-is because 80% of testers liked the visual design.',
            'Rewrite the headline and subheadline in plain language to state what the software protects and for whom, then re-test.',
            'Change the CTA button from blue to green and start an A/B test immediately.',
            'Hide the headline and replace it with a 90-second auto-playing brand video.',
          ],
          correctIndex: 1,
          explanation: 'A 5-second test measures instant comprehension, not whether people think the page looks pretty. Only 33% understood the offer, so the copy needs a clarity rewrite before launch.',
          hint: 'Compliments about design do not equal understanding of your value proposition.',
        },
      },
      {
        heading: 'Reading behavior maps: scroll maps, click maps, and attention maps',
        body: `Once your page is live, **heatmaps** (visual color overlays showing where visitors click, tap, and scroll) reveal how real people interact with your copy. Free tools like **Microsoft Clarity** give you several useful views:

- **Scroll maps** show what percentage of visitors reach each section of the page. A sharp color drop-off tells you exactly where people get bored or hit a "false bottom" (a layout break that looks like the end of the page).
- **Click maps** show which buttons, links, and words people tap. Watch out for **rage clicks** (repeated fast clicks on something that is not a link) and **dead clicks** (clicking non-clickable text or badges).
- **Attention maps** highlight where visitors pause and actually read instead of skimming past.

**Worked Example (illustrative example):**
A Shopify store selling insulated travel mugs installs Microsoft Clarity and checks 1,200 mobile product-page sessions:
1. **Scroll map finding:** 64% of mobile shoppers leave before scrolling past the first screen, never seeing the leak-proof lab test or reviews further down.
2. **Click map finding:** 19% of visitors tap a non-clickable icon labeled *"Lifetime Leak Guarantee"* because they want to read the details.
3. **Copy & UX fix:** The copywriter moves one punchy proof line (*"100% leak-proof — tested upside down for 24 hours"*) right under the hero title, and turns the guarantee badge into a short expandable tooltip explaining how easy free replacements are.

Notice how the heatmap did not magically write the copy. It pointed a spotlight at the exact friction points so the copywriter knew *what* to fix.`,
        callout: {
          type: 'note',
          text: 'Heatmaps show WHAT happened and WHERE it happened, never WHY. Always pair heatmap clues with customer reviews, live chat logs, or a 1-question on-page poll ("What is stopping you from buying today?").',
        },
        practice: {
          type: 'scenario',
          question: 'On your product page, Microsoft Clarity shows heavy "dead clicks" on the phrase "Free 2-Day Shipping" next to the Add to Cart button, and checkout drop-off is high on the shipping step. What is the best copy hypothesis?',
          options: [
            'Delete the phrase "Free 2-Day Shipping" so people stop clicking it.',
            'Shoppers want to check eligibility (minimum order or regions) before adding to cart, so adding a clickable popover with clear shipping terms right there should reduce hesitation and lift checkout completion.',
            'Make the font smaller so fewer people notice the shipping line.',
            'Move the shipping promise to the website footer where nobody clicks.',
          ],
          correctIndex: 1,
          explanation: 'Dead clicks on a policy line signal unanswered buyer questions. Giving clear, instant details right where curiosity happens removes friction before checkout.',
          hint: 'When people click a non-clickable promise, they usually want the fine print or proof.',
        },
      },
      {
        heading: 'Designing A/B copy tests that actually work',
        body: `An **A/B test** (also called a split test) splits live website visitors randomly into two groups:
- **Control (Version A):** Your current page.
- **Variant (Version B):** Your new copy version.

Modern platforms like **VWO**, **Optimizely**, **PostHog**, or Shopify-focused tools like **Intelligems** handle the random traffic split and track results.

**Rule 1: Test big copy angles, not tiny word swaps.**
Testing *"Start Free Trial"* vs. *"Begin Free Trial"* rarely produces a measurable difference unless you have hundreds of thousands of visitors. Instead, test big strategic shifts backed by research:
- **Pain vs. Outcome headline:** Leading with the frustration they want to escape vs. the dream result they want.
- **Proof placement:** Moving customer reviews and a clear comparison table right under the hero.
- **Offer & risk reversal:** Standard *"30-day returns"* vs. *"Try it for 60 days — free return shipping if you don't love it."*

**Rule 2: Write a structured hypothesis first.**
Use this template before every test:
> *"Because [research/heatmap evidence], changing [copy element] from [Control] to [Variant] for [audience] will increase [primary metric] by reducing [specific friction]."*

**Rule 3: Check sample size before you start (Worked Example — illustrative example).**
Suppose your store converts **3.0%** of visitors into buyers, and you want to detect a **15% relative lift** (from 3.0% to 3.45%) with standard **95% statistical significance** (meaning there is less than a 5% chance the lift is random luck) and **80% statistical power**.
- Plugging those numbers into **Evan Miller's Sample Size Calculator** tells you that you need roughly **23,000 visitors per variant** (46,000 total visitors).
- If your landing page gets **3,000 visitors per week**, that test would take **more than 15 weeks** to finish!
- **Takeaway:** On low-traffic pages, only test bold changes that could create a large lift (25%+), or rely on 5-second tests and customer interviews instead of waiting months for an A/B test.`,
        callout: {
          type: 'warning',
          text: 'Always track downstream business metrics like Conversion Rate (CVR) and Revenue Per Session (RPS) — not just button Click-Through Rate (CTR). Clickbait copy can boost clicks while hurting actual sales.',
        },
        practice: {
          type: 'calculation',
          question: 'An illustrative A/B test requires 20,000 total visitors (10,000 per variant) to reach statistical significance. Your landing page averages 2,500 visitors per week. How many full weeks must you run the test to hit your sample size?',
          options: [
            '2 weeks',
            '4 weeks',
            '8 weeks',
            '12 weeks',
          ],
          correctIndex: 2,
          explanation: '20,000 total visitors divided by 2,500 visitors per week equals 8 full weeks. Knowing this upfront prevents launching tests that can never finish.',
          hint: 'Divide total required visitors by weekly visitors.',
        },
      },
      {
        heading: 'Common traps (and how the pros avoid them)',
        body: `Even experienced marketers ruin good A/B tests with four avoidable mistakes:

1. **The Peeking Trap:** You launch a test on Monday. By Wednesday, Version B is winning by 22%, so you celebrate and stop the test early. In statistics, peeking and stopping early dramatically inflates false positives — your "winner" is often just random noise.
2. **Ignoring business cycles:** Shoppers behave differently on Tuesday mornings than on Saturday nights or payday Fridays. Pros always run tests for at least **2 full weeks (14 days)**, even if a high-traffic site hits its sample size in 3 days.
3. **Testing without a guardrail metric:** A bold discount headline might lift orders by 10% while cutting profit margin or spiking refund rates. Always watch a **guardrail metric** (a safety metric you do not want to harm, like Average Order Value, RPS, or qualified lead rate).
4. **Forgetting to document learnings:** Whether a copy test wins, loses, or ties, the real gold is *what you learned about your customer*.

Below is a simple JSON experiment brief template that senior CRO teams fill out *before* turning on any copy test:`,
        code: `{
  "testId": "COPY-2026-04",
  "page": "/products/travel-mug",
  "hypothesis": "Because 64% of mobile visitors bounce before scrolling and 19% click the guarantee badge, adding a 1-line leak-proof proof subhead and clickable guarantee details above the fold will lift purchase CVR by reducing quality skepticism.",
  "primaryMetric": "Purchase Conversion Rate (CVR)",
  "guardrailMetrics": ["Revenue Per Session (RPS)", "Return Rate (30-day)"],
  "targetSampleSizePerVariant": 12000,
  "minimumRuntimeDays": 14,
  "stopRule": "Do not call a winner until both 14 full days AND target sample size are reached."
}`,
        language: 'json',
        callout: {
          type: 'tip',
          text: 'A "losing" copy test is not a failure if your hypothesis was clear. Learning that your audience does not care about a certain angle saves you from repeating that message in paid ads and emails.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'On Day 3 of your copy A/B test, your testing tool shows Variant B is ahead by +18% with 1,200 visitors so far, even though your pre-calculated sample size is 10,000 per variant. What should you do?',
          options: [
            'Stop the test right now and ship Variant B to 100% of traffic.',
            'Keep the test running until you hit both your pre-set sample size and at least 14 full days.',
            'Edit the headline of Variant B mid-test to make it even stronger.',
            'Switch 90% of traffic to Variant B on Day 4 while keeping 10% on Control.',
          ],
          correctIndex: 1,
          explanation: 'Stopping early on Day 3 is the Peeking Trap. Early swings are often random noise, and you have not yet captured a full two-week business cycle or your required sample size.',
          hint: 'Follow the stop rule you wrote before the test began.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Here is your complete copy-testing workflow in four steps:
- **Validate clarity before launch:** Run a 5-second test (Lyssna or DIY) and aim for at least 80% of cold readers to explain what you sell, who it is for, and the main benefit.
- **Diagnose live friction with heatmaps:** Use scroll maps, click maps, and attention maps (e.g., Microsoft Clarity) paired with customer quotes to find *where* and *why* readers drop off.
- **Test bold, evidence-backed hypotheses:** Skip tiny synonym swaps. Write a clear hypothesis, check required sample size upfront, and track revenue or qualified conversions — not just clicks.
- **Protect data quality:** Run every A/B test for at least 14 full days, reach your pre-set sample size, and resist the Peeking Trap.

**Try it yourself (15-minute hands-on task):**
1. Pick any real ecommerce or SaaS homepage you visit today.
2. Flash the hero section to 3 friends or colleagues for 5 seconds, hide it, and ask what the company sells and why someone should care.
3. Note any confusion they mention, rewrite the H1 and subheadline to fix it, and write one structured hypothesis sentence using the *"Because [evidence], changing [element]..."* template.`,
        practice: {
          type: 'scenario',
          question: 'A founder asks you to A/B test changing their homepage button from "Get Started" to "Start Now" on a site with 1,500 monthly visitors. What is the smartest recommendation?',
          options: [
            'Run the button test for 3 days and pick whichever button gets more clicks.',
            'Explain that 1,500 monthly visitors is too low to detect tiny button-word changes, and instead run a 5-second clarity test plus customer interviews to uncover a high-impact headline or offer improvement.',
            'Run 10 different button color and text variations at the same time.',
            'Tell the founder copywriting cannot be tested at all on small sites.',
          ],
          correctIndex: 1,
          explanation: 'On low-traffic sites, tiny micro-tests never reach statistical significance. Fast qualitative research (5-second tests, polls, interviews) delivers real clarity wins immediately.',
          hint: 'Match the testing method to your traffic volume and the size of the problem.',
        },
      },
    ],
    visualExample: {
      id: 'vis-copy-m11-l1',
      badge: 'BEFORE vs AFTER TEST',
      title: 'From Guesswork Micro-Test to Evidence-Backed Hero Rewrite',
      brandScenario: 'RoastCraft (Illustrative Shopify DTC Brand — Insulated Pour-Over Coffee Maker)',
      hypothesis: 'Because 5-second testing showed 65% of viewers did not realize the brewer keeps coffee hot for 4 hours without a glass carafe, rewriting the hero headline, subhead, and guarantee line will lift product-page conversion rate.',
      visualType: 'ab_test',
      metrics: [
        { label: '5-Second Clarity Score', before: '35%', after: '90%', lift: '+55 pts (illustrative)', isPositive: true },
        { label: 'Scroll Past Hero (Mobile)', before: '38%', after: '61%', lift: '+23 pts (illustrative)', isPositive: true },
        { label: 'Product Page CVR (14-Day Test)', before: '2.4%', after: '3.1%', lift: '+29% relative (illustrative)', isPositive: true },
      ],
      baseline: {
        title: 'Control: Vague Brand Slogan + Tiny Button Test',
        tag: 'Low-Impact Guesswork',
        description: 'Team argued over "Shop Now" vs. "Buy Now" while the hero headline failed to explain what the product actually does.',
        elements: [
          { label: 'Elevate Your Morning Ritual', type: 'text', variant: 'neutral' },
          { label: 'Crafted with passion for coffee lovers everywhere.', type: 'text', variant: 'neutral' },
          { label: 'Shop Now', type: 'button', variant: 'primary' },
          { label: 'Lifetime Guarantee (unclickable text)', type: 'pill', variant: 'warning' },
        ],
        critiqueOrBenefits: [
          '65% of 5-second testers could not tell if it sold beans, mugs, or a brewer.',
          'Dead clicks piled up on the unclickable guarantee badge.',
          'Testing "Shop Now" vs. "Buy Now" had zero chance of reaching significance.',
        ],
      },
      optimized: {
        title: 'Variant: Clarity-Tested UVP + Proof Above the Fold',
        tag: 'Evidence-Backed Hypothesis',
        description: 'Validated via a 15-person Lyssna 5-second test first, then run as a 14-day A/B test tracking CVR and RPS.',
        elements: [
          { label: 'Barista Pour-Over Coffee That Stays Hot for 4 Hours', type: 'text', variant: 'success', highlight: true },
          { label: 'Double-wall steel carafe — zero glass breakage, zero burnt flavor.', type: 'text', variant: 'info' },
          { label: 'Shop the 4-Hour Brewer — $68', type: 'button', variant: 'success', highlight: true },
          { label: '60-Day Taste Guarantee (Tap for details)', type: 'pill', variant: 'success' },
        ],
        critiqueOrBenefits: [
          '90% of 5-second testers instantly grasped the product and core benefit.',
          'Specificity ("4 hours", "zero glass breakage") directly answered customer objections.',
          'Measured on full 14-day runtime with Revenue Per Session as a guardrail.',
        ],
      },
      keyTakeaways: [
        'Always fix headline clarity with a 5-second test before spending traffic on an A/B test.',
        'Pair scroll and click maps with customer quotes to spot high-leverage copy hypotheses.',
        'Commit to sample size and a 14-day minimum runtime before launching.',
      ],
      developerNotes: 'Configure Microsoft Clarity custom tags or GA4 experiment events so you can segment heatmap scroll depth by Control vs. Variant without slowing down page load.',
    },
    deepDive: {
      title: 'Building a Low-Waste Copy Experimentation System',
      overview: 'Senior conversion copywriters do not treat A/B testing as a slot machine. They run a three-stage research funnel — qualitative clarity checks, behavioral diagnostics, and disciplined live experiments — so every test teaches the business something valuable.',
      realWorldScenario: 'A B2B SaaS company spending $40,000/month on paid search had a 1.8% demo-request rate. Instead of guessing new headlines, the copywriter ran a 15-person Wynter message test with IT Directors, spotted two lines that triggered skepticism ("military-grade AI"), and noticed on Clarity scroll maps that 70% of visitors never reached the integrations list. Moving integrations and concrete SOC-2 proof above the fold created a bold, testable variant backed by buyer evidence.',
      technicalPlaybook: [
        'Run a 5-second test (Lyssna) on the hero wireframe with 15–20 target users; iterate until at least 80% accurately recall the product, audience, and core benefit.',
        'Install Microsoft Clarity (or Hotjar) and review at least 500–1,000 sessions across mobile and desktop separately to spot scroll drop-offs and dead/rage clicks.',
        'Calculate required sample size and runtime upfront using Evan Miller\'s calculator; if runtime exceeds 4–6 weeks, widen the scope of the copy change or use qualitative validation instead.',
        'Document the full test brief (hypothesis, primary metric, guardrail metrics, and stop rule) before launch so stakeholders agree not to peek and stop early.',
        'Archive every test result (win, loss, or inconclusive) in a shared learning library so future ads, emails, and landing pages build on real customer insights.',
      ],
      clientPitchTip: 'Tell clients: "Before we risk a single dollar of ad traffic on an A/B test, we validate the new messaging with real target buyers in 48 hours. That way, we only put our strongest, clearest copy into live experiments."',
    },
    simpleEnglish: {
      coreIdea: 'Do not guess which words sell best. Check clarity quickly before launch with a 5-second test, watch where visitors stop on heatmaps, and only run live A/B tests on big, research-backed ideas.',
      simplifiedTerms: [
        {
          term: '5-Second Test',
          simpleMeaning: 'Showing your webpage top section to a stranger for 5 seconds, hiding it, and asking what they remember.',
          analogy: 'Like driving past a highway billboard — if you cannot read the message in 5 seconds, the sign failed.',
        },
        {
          term: 'Heatmap (Scroll & Click Map)',
          simpleMeaning: 'A color-coded picture of your webpage showing where people click and how far down they scroll.',
          analogy: 'Like footprints in fresh snow showing which paths visitors actually walk and where they turn around.',
        },
        {
          term: 'Peeking Trap',
          simpleMeaning: 'Checking an A/B test too early and stopping it just because one version looks ahead after a couple of days.',
          analogy: 'Like declaring a soccer match over after the first 5 minutes just because one team scored early.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Use quick clarity checks, heatmaps, and A/B tests together instead of guessing in meetings.' },
        { heading: 'Pre-launch clarity checks: 5-second tests and B2B message testing', simpleSummary: 'Test your hero with Lyssna (aim for 80% comprehension) and B2B drafts with Wynter before publishing.' },
        { heading: 'Reading behavior maps: scroll maps, click maps, and attention maps', simpleSummary: 'Use Microsoft Clarity scroll and click maps to spot drop-offs and dead clicks, then pair them with buyer feedback.' },
        { heading: 'Designing A/B copy tests that actually work', simpleSummary: 'Test big copy angles with a clear hypothesis, check sample size first, and track real sales or revenue.' },
        { heading: 'Common traps (and how the pros avoid them)', simpleSummary: 'Avoid peeking early, always run tests for at least 14 days, watch guardrail metrics, and log what you learn.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Practice running a quick 5-second test with 3 people and writing one evidence-backed hypothesis.' },
      ],
      keyTakeaway: 'Clarity first (5-second test), friction second (heatmaps), live proof third (disciplined 14-day A/B test).',
    },
    mistakes: [
      'Running A/B tests on tiny synonym swaps ("Get Started" vs. "Start Now") on low-traffic pages where results will never reach statistical significance.',
      'Falling into the Peeking Trap by stopping a test after 2–3 days before hitting required sample size and a 14-day business cycle.',
      'Judging copy winners by button clicks (CTR) alone without checking downstream Conversion Rate or Revenue Per Session (RPS).',
    ],
    checklist: [
      'Validated hero clarity with a 5-second test (targeting 80%+ accurate comprehension) before launch.',
      'Reviewed mobile and desktop scroll/click maps alongside real customer feedback.',
      'Wrote a structured hypothesis, calculated sample size, and set a 14-day minimum runtime before starting.',
      'Tracked a primary conversion metric plus at least one revenue or quality guardrail metric.',
    ],
    furtherReading: [
      { title: 'Lyssna: Five-Second Testing Guide', url: 'https://www.lyssna.com/guides/five-second-testing/' },
      { title: 'Microsoft Clarity: Free Heatmaps & Session Recordings', url: 'https://clarity.microsoft.com' },
      { title: 'CXL: What Is A/B Testing? A 10-Step Guide', url: 'https://cxl.com/blog/ab-testing-guide/' },
    ],
  },
  {
    id: 'copy-m11-l2',
    moduleId: 'copy-module-11',
    slug: 'ethical-copywriting-white-hat-persuasion-vs-dark-patterns',
    title: 'Ethical Copywriting: White-Hat Persuasion vs. Dark Patterns & Compliance',
    estimatedMinutes: 45,
    objectives: [
      'Separate ethical persuasion (white-hat copy) from manipulative dark patterns (deceptive design)',
      'Identify and rewrite common deceptive copy tactics like confirmshaming, fake scarcity, and drip pricing',
      'Apply current 2026 compliance rules for reviews, endorsements, subscriptions, and ad platforms (FTC, UK DMCC Act, Meta)',
      'Push back professionally when a client requests risky or non-compliant copy — and offer strong legal alternatives',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Copywriting is a tool of influence. Used well, it builds loyal brands that customers recommend to their friends. Used badly, it tricks people once — and ruins the company's reputation, ad accounts, and legal standing.

Here is the clearest way to draw the line:
- **Ethical persuasion (white-hat copy)** helps the *right* buyer see real value, answer honest doubts, and make a decision they will still feel good about 30 days later.
- **Dark patterns** (a term coined by UX researcher Harry Brignull, now also called **deceptive design**) are wording or interface tricks designed to pressure, confuse, or shame someone into doing something they would not choose if everything were clear.

Think of the difference between two tools in a dark room:
- **Ethical copy is a flashlight.** It lights up the real benefits, exact price, and honest trade-offs so the buyer can choose with confidence.
- **A dark pattern is a fog machine.** It hides the real cost, fakes an emergency, or blocks the exit so the buyer stumbles into clicking "Buy."

As a modern copywriter, protecting trust is not just about being nice. Regulators and ad platforms now enforce strict penalties against deceptive copy.`,
        callout: {
          type: 'note',
          text: 'Good test for any line of copy: "If a customer saw how our store works behind the scenes, would they feel respected or tricked?" If the answer is "tricked," rewrite it.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'What is the core difference between ethical persuasion (white-hat copy) and a dark pattern (deceptive design)?',
          options: [
            'Ethical persuasion never uses deadlines, guarantees, or customer testimonials.',
            'Ethical persuasion helps the right buyer make an informed decision they will be glad about later, while dark patterns trick or pressure people into unintended actions.',
            'Dark patterns are only visual bugs, whereas ethical persuasion is only about grammar.',
            'Ethical persuasion only works for non-profits, not ecommerce stores.',
          ],
          correctIndex: 1,
          explanation: 'White-hat copy can still be bold and persuasive — as long as every claim, deadline, price, and choice is truthful and clear.',
          hint: 'Think of the flashlight vs. fog machine analogy.',
        },
      },
      {
        heading: 'Spotting the 5 most common copy dark patterns',
        body: `Harry Brignull's **Deceptive Design** taxonomy catalogs the tricks that hurt users most. Great copywriters refuse to write these five patterns:

1. **Fake Scarcity & Fake Urgency:** Showing *"Only 2 left in stock!"* when the warehouse has 4,000 units, or running a countdown timer that resets to 15 minutes every time you refresh the page.
2. **Confirmshaming:** Guilt-tripping the user on a decline button, such as *"No thanks, I hate saving money and love overpaying."*
3. **Drip Pricing:** Advertising a low headline price ($29) and hiding mandatory service, handling, or delivery fees until the final step of checkout.
4. **Roach Motel (Obstruction):** Making it take 1 click to start a subscription, but forcing the customer to call a phone line during weekday business hours just to cancel.
5. **Trick Wording & Sneaking:** Confusing double negatives on opt-in checkboxes (*"Uncheck this box if you do not want to stop receiving partner emails"*) or quietly pre-checking paid add-ons.

**Worked Example — Rewriting Dark Patterns into White-Hat Copy:**
- **Email Popup Opt-Out**
  - *Before (Confirmshaming):* \`"No thanks, I prefer staying disorganized and losing clients."\`
  - *After (Respectful & Clear):* \`"No thanks, maybe later"\`
- **Urgency Banner**
  - *Before (Fake Timer):* \`"HURRY! Price doubles in 04:59!"\` (resets on every visit)
  - *After (Real Urgency):* \`"Order by 2:00 PM EST today for same-day warehouse dispatch."\`
- **Product Pricing**
  - *Before (Drip Pricing):* \`"$39"\` (then adds a surprise $12 "mandatory processing fee" on the payment screen)
  - *After (Transparent):* \`"$49 total — includes insured shipping & no hidden checkout fees."\``,
        callout: {
          type: 'warning',
          text: 'Dark patterns backfire financially too. They spike credit-card chargebacks, refund requests, angry 1-star reviews, and customer support tickets — wiping out any short-term lift.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'A ticketing website advertises concert tickets for "$45" on the product page, then reveals a mandatory "$18 facility fee" only after the user enters their address on the final payment screen. Which deceptive pattern is this?',
          options: [
            'Confirmshaming',
            'Drip pricing',
            'Social proof',
            'Value framing',
          ],
          correctIndex: 1,
          explanation: 'Drip pricing advertises an incomplete headline price and "drips" mandatory fees in late in the checkout flow. It is increasingly targeted by regulators worldwide.',
          hint: 'Notice how extra mandatory costs are "dripped" in step by step.',
        },
      },
      {
        heading: 'Reviews, endorsements, and subscriptions: what the law says in 2026',
        body: `Copywriting compliance is no longer optional. By late 2026, major consumer protection rules in the US, UK, and Europe carry heavy financial penalties:

**1. Fake Reviews & Testimonials (US FTC Rule — 16 CFR Part 465):**
The U.S. Federal Trade Commission's binding rule on consumer reviews strictly bans:
- Writing, buying, or publishing fake reviews — including **AI-generated fake reviews**.
- Paying for reviews conditioned on a specific sentiment (e.g., *"Get $20 off if you leave a 5-star review"*).
- **Review suppression** — hiding legitimate negative reviews while only displaying 4- and 5-star ratings.

Under the **FTC Endorsement Guides (16 CFR Part 255)**, any paid creator, affiliate link, or gifted product must carry a clear, hard-to-miss disclosure (e.g., *"Paid partnership"* or *"We earn a commission if you buy through this link"*).

**2. UK DMCC Act (Enforced Since April 2025):**
If your client sells to UK shoppers, the **Digital Markets, Competition and Consumers (DMCC) Act** bans fake reviews and **drip pricing** outright. The UK's Competition and Markets Authority (CMA) can issue direct fines of up to **10% of a company's global annual turnover** without even going to court first.

**3. Subscriptions & Auto-Renewals:**
Although a U.S. federal appeals court struck down the FTC's broad "Click-to-Cancel" rule on procedural grounds in July 2025 (with the FTC later reopening rulemaking), subscription traps remain heavily enforced. The FTC continues to bring major cases under **ROSCA** (Restore Online Shoppers' Confidence Act) and **Section 5 of the FTC Act**, and states like California and New York enforce strict online-cancellation laws.

**Worked Example — Subscription Checkout Copy:**
- **Before (Risky / Hidden):** *Small 9px gray text below the button:* \`"By clicking Complete Order you agree to our Terms of Service (auto-renews monthly)."\`
- **After (Compliant & Trust-Building):** *Clear 14px text right above the button:* \`"Subscribe & Save: $29 billed every 30 days. Pause, skip, or cancel anytime in 2 clicks from your account page — no phone call required."\``,
        callout: {
          type: 'note',
          text: 'Compliance rules vary by country and change often. As a copywriter, you are not a lawyer — flag risky claims early and ask the client\'s legal team to approve sensitive health, finance, or subscription terms.',
        },
        practice: {
          type: 'scenario',
          question: 'A Shopify skincare brand wants to install a review widget setting that automatically hides all 1-star and 2-star reviews and offers customers a $15 coupon "in exchange for a 5-star review." Why should you strongly advise against this?',
          options: [
            'Because 1-star reviews always increase conversion rates more than 5-star reviews.',
            'Because suppressing honest negative reviews and conditioning incentives on positive ratings violates the FTC Consumer Reviews Rule (16 CFR Part 465) and the UK DMCC Act.',
            'Because Shopify prohibits showing star ratings on product pages.',
            'Because coupons cannot be used in email marketing.',
          ],
          correctIndex: 1,
          explanation: 'Both the US FTC rule (16 CFR Part 465) and the UK DMCC Act ban review suppression and incentivized positive-only reviews. You can ask for an honest review regardless of star rating, never a guaranteed 5-star one.',
          hint: 'Think about what the FTC and UK DMCC rules say about hiding negative reviews and paying for positive sentiment.',
        },
      },
      {
        heading: 'Ad platform compliance: Meta, Google, and health or income claims',
        body: `Even if a claim does not trigger a government lawsuit, it can still get your client's **Meta**, **TikTok**, or **Google Ads** account permanently disabled. Two policy areas catch copywriters off guard every week:

**1. Meta's Personal Attributes Policy:**
Meta's Advertising Standards forbid ads that assert or imply you know a viewer's private health condition, mental state, body type, disability, or financial struggles. Avoid pointing directly at the reader with *"you"* + a sensitive trait.
- **Avoid:** *"Are you struggling with chronic anxiety and poor sleep?"*
- **Compliant:** *"A gentle evening routine designed to help busy minds unwind."*

**2. Health, Supplement, and Income Claims:**
- **Disease claim** (claiming a product *cures, treats, or prevents* a medical disease like depression, diabetes, or arthritis): Illegal for supplements and cosmetics without FDA drug approval, and banned on major ad platforms.
- **Structure/function claim** (describing how an ingredient supports normal body function, backed by real evidence): Allowed when truthful and properly framed (e.g., *"Supports restful sleep"* or *"Helps soothe dry skin"*).
- **Income claims:** Never promise guaranteed earnings (*"Make $10,000 in 30 days guaranteed!"*). Use realistic expectations and transparent disclaimers.

**Worked Example — Rewriting High-Risk Ad Copy:**
- **Wellness Supplement Ad**
  - *Before (Banned):* \`"Are you exhausted and depressed? Cure your burnout in 7 days with our Magnesium Drops!"\`
  - *After (Compliant & Persuasive):* \`"Busy days deserve deeper rest. Our bioavailable Magnesium Glycinate supports calm evenings and smoother mornings — 60-day satisfaction guarantee."\`
- **B2B Coaching Ad**
  - *Before (Banned):* \`"Broke freelancer? Follow this secret script to make $15k/month guaranteed!"\`
  - *After (Compliant & Persuasive):* \`"Tired of chasing low-budget projects? Download our free 7-question discovery brief template used by senior freelance designers to scope higher-value retainers."\``,
        callout: {
          type: 'warning',
          text: 'Never try to trick ad review bots by misspelling banned words ("c*re") or putting prohibited claims inside images instead of captions. Modern ad moderation scans image text, video audio, and the destination landing page.',
        },
        practice: {
          type: 'scenario',
          question: 'A wellness client sends you this Meta ad headline to polish: "Do you suffer from painful joint inflammation? Our turmeric capsules cure arthritis fast!" Which rewrite is both persuasive and compliant?',
          options: [
            '"Do you suffer from painful joint inflammation? Our turmeric capsules *cure* arthritis fast!"',
            '"Move through your day with comfort. High-absorption turmeric formulated to support healthy joint mobility — backed by a 60-day guarantee."',
            '"Are you dealing with arthritis? Click here for a miracle pill!"',
            'Keep the exact headline, but put it inside a graphic instead of the ad caption.',
          ],
          correctIndex: 1,
          explanation: 'The compliant rewrite removes both the Personal Attributes violation ("Do you suffer from...") and the unsubstantiated medical cure claim ("cure arthritis"), while highlighting a real, appealing benefit.',
          hint: 'Remove both the direct "you + medical condition" callout and the disease-cure promise.',
        },
      },
      {
        heading: 'How the pros say "no" to risky client requests',
        body: `Sooner or later, a client or boss will ask you to write something sketchy: *"Can we add a fake 10-minute countdown timer?"* or *"Let's make the popup close button funny and snarky."*

Most clients are not trying to break the law. They just saw a competitor do it and want more sales. If you lecture them angrily, they get defensive. Instead, senior copywriters use the **Protect → Explain → Replace** script:

1. **Protect:** Frame your pushback around protecting *their* business (ad account safety, chargeback rate, brand trust, legal risk).
2. **Explain:** Briefly name the specific rule or business downside in one plain sentence.
3. **Replace:** Immediately hand them a white-hat alternative that achieves the same conversion goal.

**Worked Example — Real Client Slack/Email Script:**
> *"Hi Sam — I love the goal of creating urgency so shoppers finish checkout today. I want to flag one risk with an evergreen 10-minute countdown timer: both shoppers and regulators (like the UK CMA and US FTC) treat resetting timers as deceptive urgency, and it can hurt brand trust and trigger ad disapprovals.*
>
> *Instead, let's use **real urgency** that converts just as well without the risk: 'Order within the next 3 hours for same-day shipping' (tied to your actual 3 PM warehouse cutoff), or a clear weekend promo end date. Want me to draft both options for the cart drawer?"*

That single message transforms you from a "yes-person typist" into a trusted strategic partner.`,
        callout: {
          type: 'tip',
          text: 'Always put compliance flags in writing (email or Slack) politely and calmly. If a client insists on publishing an illegal or deceptive claim after you warn them, it is a sign to walk away from the project.',
        },
        practice: {
          type: 'scenario',
          question: 'A client asks you to add a confirmshaming link ("No thanks, I want to stay broke") to their email signup popup because they saw a big influencer use it. What is the best professional response?',
          options: [
            'Write it without comment because the client is paying the invoice.',
            'Reply angrily that the client is unethical and cancel the contract immediately.',
            'Use Protect → Explain → Replace: acknowledge their goal of lifting signups, explain that guilt-tripping opt-outs irritate buyers and hurt brand perception, and propose a stronger value hook plus a clean "No thanks, maybe later" close link.',
            'Write the confirmshaming link in light gray 6px font so nobody can read it.',
          ],
          correctIndex: 2,
          explanation: 'Protect → Explain → Replace keeps the relationship collaborative, educates the client on real business risks, and solves the conversion goal with stronger value instead of guilt.',
          hint: 'Align with the client\'s goal (more signups), explain the risk, and offer a better alternative.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Keep these four principles close on every copywriting project:
- **Choose the flashlight, not the fog machine:** Ethical persuasion clarifies real value so the right customer buys with confidence and stays happy 30 days later.
- **Ban the 5 classic dark patterns:** Never write fake scarcity, confirmshaming, drip pricing, roach-motel cancellation barriers, or tricky double-negative checkboxes.
- **Respect 2026 compliance rules:** Follow FTC rules against fake/suppressed reviews (16 CFR Part 465), disclose paid endorsements clearly, keep subscription billing and cancellation transparent, and avoid Meta Personal Attributes or medical disease-cure claims.
- **Lead clients with Protect → Explain → Replace:** Flag risky requests calmly and always bring a strong, compliant alternative.

**Try it yourself (10-minute ethical copy audit):**
1. Visit 2 ecommerce stores and trigger their email signup popup and checkout page.
2. Check for three things: (a) Is the popup opt-out respectful or confirmshaming? (b) Are all mandatory fees/shipping shown clearly before the final payment screen? (c) Are any stock or timer badges real or fake?
3. Pick one weak or borderline element you find and rewrite it into clean, persuasive white-hat copy.`,
        practice: {
          type: 'multiple-choice',
          question: 'Which urgency message is 100% ethical (white-hat) AND persuasive?',
          options: [
            '"Only 2 left in stock!" (hard-coded in the website theme regardless of real inventory)',
            '"Flash sale ends in 09:59!" (resets every time the visitor opens an incognito window)',
            '"Order before 2:00 PM EST today for guaranteed same-day dispatch — real-time inventory: 6 units left in Medium."',
            '"Buy now or pay double forever!" (when the price never actually increases)',
          ],
          correctIndex: 2,
          explanation: 'Real shipping cutoffs and live, accurate inventory counts give shoppers genuinely helpful information that encourages timely action without lying.',
          hint: 'Look for urgency tied to real operational facts.',
        },
      },
    ],
    visualExample: {
      id: 'vis-copy-m11-l2',
      badge: 'ETHICAL REWRITE',
      title: 'Replacing Dark Patterns & Risky Claims With White-Hat Persuasion',
      brandScenario: 'CalmRoot (Illustrative Wellness DTC Store — Magnesium & Herbal Sleep Blend)',
      hypothesis: 'Replacing confirmshaming, fake urgency, and risky medical claims with transparent pricing, real benefits, and clear subscription terms will protect ad accounts and lower refunds while maintaining strong conversion.',
      visualType: 'copywriting',
      metrics: [
        { label: 'Ad Approval Status', before: 'Rejected / Account Risk', after: 'Compliant & Approved', lift: 'Protected (illustrative)', isPositive: true },
        { label: 'Refund & Chargeback Rate', before: '6.8%', after: '2.1%', lift: '-69% disputes (illustrative)', isPositive: true },
        { label: 'Subscription Retention (Day 60)', before: '44%', after: '68%', lift: '+24 pts (illustrative)', isPositive: true },
      ],
      baseline: {
        title: 'Before: Dark Patterns + Non-Compliant Claims',
        tag: 'High Legal & Brand Risk',
        description: 'Uses an unsubstantiated disease claim, a fake resetting timer, hidden auto-renewal, and confirmshaming.',
        elements: [
          { label: 'Cure Your Insomnia in 3 Nights!', type: 'alert', variant: 'danger', highlight: true },
          { label: 'HURRY! Sale ends in 04:59 (resets on refresh)', type: 'badge', variant: 'danger' },
          { label: 'Claim $19 Trial (tiny 8px gray text: auto-bills $69/mo)', type: 'button', variant: 'warning' },
          { label: 'No thanks, I love waking up exhausted every day.', type: 'text', variant: 'danger' },
        ],
        critiqueOrBenefits: [
          'Medical disease claim ("Cure Your Insomnia") violates FTC rules and Meta Ad Standards.',
          'Hidden $69/mo auto-renewal invites ROSCA enforcement and credit-card chargebacks.',
          'Confirmshaming opt-out damages brand trust before the visitor even reads the page.',
        ],
      },
      optimized: {
        title: 'After: White-Hat Persuasion & Full Transparency',
        tag: 'Compliant & High-Trust',
        description: 'Clear structure/function benefit, real shipping cutoff, upfront subscription terms, and respectful opt-out.',
        elements: [
          { label: 'Unwind Naturally for Deeper, More Restful Evenings', type: 'text', variant: 'success', highlight: true },
          { label: 'Order by 2 PM EST for same-day shipping', type: 'badge', variant: 'info' },
          { label: 'Subscribe & Save — $34/mo (Cancel anytime in 2 clicks)', type: 'button', variant: 'success', highlight: true },
          { label: 'No thanks, maybe later', type: 'text', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Compliant structure/function wording passes Meta and FTC review cleanly.',
          'Transparent billing and 2-click cancellation drastically reduce refunds and chargebacks.',
          'Respectful tone builds long-term brand loyalty and repeat orders.',
        ],
      },
      keyTakeaways: [
        'White-hat copy can be just as persuasive as dark patterns — without the legal or refund fallout.',
        'Always verify health claims, pricing transparency, and subscription terms before launch.',
        'Long-term customer retention beats a one-time tricked checkout every time.',
      ],
      developerNotes: 'Ensure subscription widgets display billing cadence, total price (including mandatory fees), and cancellation instructions in readable body font size before the submit button.',
    },
    deepDive: {
      title: 'The Ethical & Compliant Copywriter\'s Pre-Flight Audit',
      overview: 'In 2026, compliance is a competitive advantage. Brands that rely on dark patterns face account bans, chargeback penalties, and regulatory fines (from the FTC in the US and the CMA under the UK DMCC Act). Copywriters who catch these risks early become indispensable.',
      realWorldScenario: 'A fast-growing supplement brand had two Meta ad accounts disabled in six months because their freelance writers kept using hooks like "Are you suffering from PCOS fatigue? Fix your hormones fast." A conversion copywriter audited the funnel, replaced Personal Attributes and disease claims with compliant customer stories and structure/function benefits, added clear subscription disclosures, and stabilized ad delivery while cutting refund tickets in half.',
      technicalPlaybook: [
        'Run a "Personal Attributes" scan on every Meta/TikTok ad draft: flag any "you/your" paired with medical, mental health, body, or financial traits and reframe around the product or lifestyle.',
        'Audit all health, skincare, and financial claims to remove unsubstantiated cure/treat/prevent language or guaranteed income promises; request scientific substantiation for any cited study.',
        'Check pricing and checkout flows for drip pricing: confirm that mandatory fees, taxes/shipping rules, and recurring subscription terms are stated clearly upfront.',
        'Verify review and testimonial sections comply with FTC 16 CFR Part 465 and UK DMCC rules: no AI/fake reviews, no filtering out negative reviews, and clear disclosures on paid/gifted endorsements.',
        'Replace any confirmshaming opt-outs or fake timers with neutral decline links and real operational urgency (actual promo end dates, live inventory, or real shipping cutoffs).',
      ],
      clientPitchTip: 'Position ethics as revenue protection: "Clean, compliant copy does not mean boring copy. It means your ad accounts stay live, your chargebacks stay low, and customers actually come back for order #2 and #3."',
    },
    simpleEnglish: {
      coreIdea: 'Ethical copywriting helps the right customer see real value clearly and make a happy choice. Dark patterns trick or pressure people — and in 2026 they also bring ad bans, refunds, and heavy legal fines.',
      simplifiedTerms: [
        {
          term: 'Dark Pattern (Deceptive Design)',
          simpleMeaning: 'A sneaky wording or design trick that pushes someone into buying, signing up, or staying subscribed by mistake.',
          analogy: 'Like a store that hides the exit door and adds surprise fees only after you hand over your credit card.',
        },
        {
          term: 'Confirmshaming',
          simpleMeaning: 'Making the "No" button on a popup sound insulting or embarrassing so you feel guilty clicking it.',
          analogy: 'Like a salesperson saying "Sure, leave if you enjoy wasting money" when you politely say "No thank you."',
        },
        {
          term: 'Drip Pricing',
          simpleMeaning: 'Showing a low starting price at first, then slowly adding hidden mandatory fees right before you pay.',
          analogy: 'Like a restaurant menu listing a $10 burger, then charging a surprise $5 "plate fee" when the bill arrives.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Ethical copy acts like a flashlight showing real value; dark patterns act like fog hiding the truth.' },
        { heading: 'Spotting the 5 most common copy dark patterns', simpleSummary: 'Avoid fake scarcity, confirmshaming, drip pricing, roach-motel cancellations, and tricky checkboxes.' },
        { heading: 'Reviews, endorsements, and subscriptions: what the law says in 2026', simpleSummary: 'FTC rules (16 CFR Part 465, ROSCA) and the UK DMCC Act strictly punish fake reviews, drip pricing, and subscription traps.' },
        { heading: 'Ad platform compliance: Meta, Google, and health or income claims', simpleSummary: 'Follow Meta Personal Attributes rules and replace disease-cure or guaranteed-income claims with honest, substantiated benefits.' },
        { heading: 'How the pros say "no" to risky client requests', simpleSummary: 'Use Protect → Explain → Replace to warn clients calmly and hand them a strong, legal alternative.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Audit two real stores for confirmshaming, hidden fees, or fake timers, and rewrite one element ethically.' },
      ],
      keyTakeaway: 'Persuade with clarity and truth — never tricks. It protects your buyer, your client\'s ad accounts, and your reputation.',
    },
    mistakes: [
      'Using fake resetting countdown timers or hard-coded "Only 2 left!" badges that lie about inventory.',
      'Writing confirmshaming popup opt-outs or burying subscription auto-renewal terms in tiny low-contrast text.',
      'Making unsubstantiated medical disease claims or violating Meta\'s Personal Attributes policy, risking ad account bans and legal fines.',
    ],
    checklist: [
      'Every urgency, scarcity, pricing, and testimonial claim is 100% truthful and verifiable.',
      'Removed all confirmshaming, drip pricing, and hidden subscription or auto-renewal traps.',
      'Verified review handling and paid disclosures follow FTC (16 CFR Part 465 & 255) and UK DMCC standards.',
      'Checked ad copy and landing pages against Meta Personal Attributes and health/income claim policies.',
    ],
    furtherReading: [
      { title: 'Deceptive Design: Types of Deceptive Patterns', url: 'https://www.deceptive.design/types' },
      { title: 'FTC: Consumer Reviews and Testimonials Rule Q&A', url: 'https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers' },
      { title: 'Meta Advertising Standards', url: 'https://transparency.fb.com/policies/ad-standards/' },
    ],
  },
];

export default LESSONS;

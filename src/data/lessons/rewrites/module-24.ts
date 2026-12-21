import { Lesson } from '../../../types/curriculum';

const LESSONS: Lesson[] = [
  // =========================================================================
  // LESSON 1: m24-l1 — Comprehensive CRO Framework Synthesis
  // =========================================================================
  {
    id: 'm24-l1',
    moduleId: 'module-24',
    slug: 'comprehensive-cro-framework-synthesis',
    title: 'Comprehensive CRO Framework Synthesis: From Heuristics to Edge Code',
    estimatedMinutes: 30,
    objectives: [
      'Connect all six phases of the CRO curriculum into one repeatable weekly operating system.',
      'Combine quantitative analytics, qualitative user feedback, and front-end engineering without silos.',
      'Build a prioritized experimentation roadmap and archive that compounds revenue over time.',
      'Lead a CRO program as a full-stack practitioner who bridges marketing, design, and engineering.',
    ],
    videoSource: {
      title: 'How to perform a CRO audit on your site (5 steps)',
      embedUrl: 'https://www.youtube-nocookie.com/embed/CclBg0yDwbY',
      channel: 'Contentsquare',
      duration: '6:25',
      description: 'Curated technical CRO masterclass from Contentsquare covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['How to perform a CRO audit on your site (5 steps)'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Think of a high-performing online store like a Formula 1 race team. A race car never wins just because it has a loud engine or fresh paint. It wins because telemetry engineers read sensor data, aerodynamicists fix drag, mechanics tighten every bolt in the pit lane, and the strategist plans every lap.

Conversion Rate Optimization (CRO — the structured practice of turning more store visitors into paying customers) works the exact same way. Many beginners treat CRO as a grab bag of random tricks: change a button color here, add a countdown timer there. That approach stalls fast.

A Master CRO practitioner runs a **full-stack operating system**. You connect six layers into one smooth loop:
1. **Analytics telemetry** (measuring where shoppers drop off in GA4 and Shopify Analytics).
2. **Qualitative research** (watching session recordings, heatmaps, and exit surveys to learn *why* they leave).
3. **Behavioral psychology and copywriting** (making the value clear and reducing buyer fear).
4. **Statistical rigor** (designing A/B tests with enough traffic and zero math shortcuts).
5. **Performance-safe engineering** (shipping clean Shopify Liquid, CSS, and JavaScript that stays fast on mobile).
6. **Executive communication** (translating every win and lesson into dollars for founders and finance teams).

When all six layers work together, CRO stops being guesswork and becomes a predictable growth engine.`,
        callout: {
          type: 'note',
          text: 'Full-stack CRO does not mean you do every job alone on a large team. It means you understand every layer deeply enough to spot bottlenecks, write clear specs, and keep quality high.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why does a full-stack CRO operating system outperform isolated design tweaks?',
          options: [
            'It connects data diagnosis, buyer psychology, statistical validation, and fast code into one repeatable loop.',
            'It guarantees that every single A/B test will be a statistical winner on the first try.',
            'It removes the need for qualitative research like session recordings and customer surveys.',
            'It replaces Shopify themes with custom single-page JavaScript apps.',
          ],
          correctIndex: 0,
          explanation: 'Connecting research, hypothesis design, clean engineering, and statistics ensures you solve real bottlenecks and measure real impact, rather than guessing with random visual changes.',
          hint: 'Think about the Formula 1 analogy: why does the whole team beat a single mechanic?',
        },
      },
      {
        heading: 'The 6-step CRO loop in action (worked example)',
        body: `Let us walk through one complete cycle of the operating system using an **illustrative example**: a Shopify Plus athletic footwear brand doing \$8M/year in revenue.

**Step 1 — Quantify the leak (GA4 + Shopify Analytics):**
You check the mobile funnel and see that Product Detail Page (PDP) views to Add-to-Cart (ATC) is 6.2%, while desktop is 10.8%. Mobile represents 76% of all sessions, so this single gap is the largest revenue leak on the site.

**Step 2 — Diagnose the "why" (Qualitative + Heuristic audit):**
You watch 30 mobile session recordings and review heatmaps. Shoppers scroll down looking for fit guidance, tap a tiny text link for "Size Chart" that opens a wide, unscrollable PDF table, and then bounce.

**Step 3 — Write a falsifiable hypothesis:**
"Because mobile shoppers abandon when they cannot confirm shoe fit, replacing the PDF link with an inline fit indicator ('Runs true to size — 89% of buyers kept their usual size') plus a mobile-friendly slide-up size guide will increase mobile ATC rate and Revenue Per Session (RPS — total revenue divided by total sessions)."

**Step 4 — Size the test before coding:**
Using your power calculator (80% statistical power, 95% confidence, two-tailed test), you verify you need 22,000 mobile PDP sessions per variant to detect an 8% relative Minimum Detectable Effect (MDE — the smallest real lift your test can reliably spot). At 16,000 mobile PDP sessions per week, you plan a 3-week test.

**Step 5 — Build flicker-free, fast code:**
Instead of injecting heavy client-side JavaScript that flashes the old layout, you build the variant cleanly in a duplicated Shopify theme block using server-rendered Liquid and test it via Shopify Rollouts or a server-aware testing tool, checking that Largest Contentful Paint (LCP — how fast the main content loads) stays under 2.5 seconds.

**Step 6 — Validate, ship, and document:**
After 3 full weeks, you confirm there is no Sample Ratio Mismatch (SRM — an uneven traffic split that signals a tracking bug). Mobile RPS rises by +6.4% (p = 0.018). You ship the winning code permanently and log the insight in your Experimentation Archive.`,
        callout: {
          type: 'tip',
          text: 'Always run tests in full 7-day multiples (usually 2 to 4 weeks) so weekday and weekend shopping behavior are balanced equally.',
        },
        practice: {
          type: 'scenario',
          question: 'In Step 2 of the footwear example, GA4 showed mobile ATC was much lower than desktop. What is the best next step before designing a test variant?',
          options: [
            'Immediately change the Add-to-Cart button color to bright green and launch an A/B test.',
            'Inspect mobile session recordings, heatmaps, and live UX on a real phone to uncover why mobile shoppers hesitate.',
            'Turn off mobile paid ads until mobile conversion matches desktop.',
            'Rebuild the entire Shopify theme from scratch.',
          ],
          correctIndex: 1,
          explanation: 'Quantitative data tells you WHERE the leak is; qualitative research and device inspection tell you WHY it is happening so your hypothesis targets the real root cause.',
          hint: 'Analytics shows the symptom, not the diagnosis.',
        },
      },
      {
        heading: 'Prioritizing the roadmap with ICE and PIE',
        body: `After a thorough audit, you will often have 30 to 50 test ideas. You cannot run them all at once without causing overlapping interference or burning out your developers. Senior CRO leads use a transparent scoring model so everyone agrees on what runs first.

Two popular frameworks are **ICE** (Impact, Confidence, Ease — each scored 1 to 10) and **PIE** (Potential, Importance, Ease). Here is an **illustrative example** comparing three backlog ideas using ICE:

| Backlog Idea | Impact (1-10) | Confidence (1-10) | Ease (1-10) | Average ICE |
| :--- | :---: | :---: | :---: | :---: |
| Inline mobile fit guide on PDP | 9 | 8 | 8 | **8.3** |
| Redesign homepage hero banner | 4 | 5 | 7 | **5.3** |
| Custom 3D shoe configurator | 8 | 5 | 2 | **5.0** |

Notice how the scoring removes ego and politics:
- **Impact** rewards changes on high-traffic, high-intent pages (PDP, Cart Drawer, Checkout) over low-intent pages.
- **Confidence** rewards ideas backed by real evidence (heatmaps, support tickets, past test wins) over personal opinions.
- **Ease** rewards clean Liquid/CSS builds you can launch in two days over three-month custom engineering projects.

You work from the top of the table down, balancing quick high-confidence wins with larger strategic bets.`,
        callout: {
          type: 'shopify',
          text: 'Store your experimentation backlog and completed test archive in a shared workspace (such as Notion, Airtable, or Linear) so new hires and agencies never re-test failed ideas from last year.',
        },
        practice: {
          type: 'calculation',
          question: 'Idea A scores Impact 8, Confidence 9, Ease 7. Idea B scores Impact 9, Confidence 4, Ease 5. Using the average ICE score, which idea should you prioritize and what is its score?',
          options: [
            'Idea A with an average ICE score of 8.0',
            'Idea B with an average ICE score of 6.0',
            'Idea A with an average ICE score of 24.0',
            'Idea B because Impact is always the only factor that matters',
          ],
          correctIndex: 0,
          explanation: 'Idea A averages (8 + 9 + 7) / 3 = 8.0, whereas Idea B averages (9 + 4 + 5) / 3 = 6.0. Idea A combines strong impact with much higher evidence confidence and faster execution.',
          hint: 'Add Impact + Confidence + Ease and divide by 3.',
        },
      },
      {
        heading: 'The compounding flywheel of continuous testing',
        body: `Optimization behaves like compound interest, not a one-time makeover. Even modest, validated wins stack on top of each other when you keep shipping cleanly.

Look at this **illustrative example** of a steady program over 12 months:
- Cadence: 2 well-designed A/B tests per month (24 tests per year).
- Realistic win rate: ~25% to 33% (say, 6 to 8 clear winners per year, which aligns with mature experimentation programs).
- Average lift per winner on the primary revenue metric: +4% relative lift.

If 6 independent winners each add a modest +4% lift that holds over time, the compounded multiplier is:
\`(1.04)^6 = 1.265\` — roughly a **+26.5% cumulative lift** on the same ad spend!

In reality, some wins overlap or decay slightly as traffic mixes change, so senior practitioners stay conservative and verify program impact with periodic **holdout tests** (keeping a small slice of traffic on an older baseline or re-testing major changes) and cohort revenue tracking. The big lesson remains: a disciplined, steady velocity of 1 to 2 rigorous tests per month beats one giant "big bang" redesign every two years.`,
        callout: {
          type: 'warning',
          text: 'Never promise a client that every win will compound perfectly with zero decay. Traffic sources, seasonality, and overlapping changes always introduce some overlap — present conservative ranges instead.',
        },
        practice: {
          type: 'calculation',
          question: 'In an illustrative model, if a store ships 4 independent winning tests that each produce a +5% relative lift in Revenue Per Session, what is the theoretical compounded lift?',
          options: [
            '+20.0% (simple addition: 4 × 5%)',
            '+21.6% (compounded: 1.05^4 - 1)',
            '+15.0% (diminishing average)',
            '+5.0% (only the latest test counts)',
          ],
          correctIndex: 1,
          explanation: 'Compounding multiplies each lift on top of the new baseline: 1.05 × 1.05 × 1.05 × 1.05 = 1.2155, or roughly +21.6%.',
          hint: 'Multiply 1.05 by itself 4 times, then subtract 1.',
        },
      },
      {
        heading: 'How the pros do it: Institutional memory & guardrails',
        body: `What separates a junior CRO specialist from a Technical CRO Lead? Two habits: **guardrail metrics** and **institutional memory**.

**1. Protect guardrail metrics on every test:**
A guardrail metric is a business health indicator you refuse to break in pursuit of short-term clicks. Common Shopify guardrails include:
- **Core Web Vitals** (LCP <= 2.5s, INP <= 200ms, CLS <= 0.1 at the 75th percentile of mobile visits).
- **Refund / Return Rate** (an aggressive, misleading headline might boost purchases today and double returns next week).
- **Contribution Margin** (a big discount lifts conversion rate while quietly shrinking profit per order).
- **Checkout Error Rate** (broken JavaScript on iOS Safari can silently kill sales).

**2. Build an Experimentation Archive:**
Every test — win, loss, or flat — gets a 1-page post-mortem stored permanently with screenshots of Control and Variant, the hypothesis, sample size, primary metric, guardrail metrics, and next action. Six months later, when a new VP of Marketing asks "Have we ever tried a sticky cart bar on mobile?", you pull up the exact test card in ten seconds.`,
        callout: {
          type: 'tip',
          text: 'Make "Documentation logged in Archive" a mandatory definition-of-done step before any ticket is closed. Undocumented tests evaporate the moment someone changes jobs.',
        },
        practice: {
          type: 'scenario',
          question: 'A product page test lifts Add-to-Cart rate by +18% and orders by +9%, but 30 days later customer support reports a spike in "item smaller than expected" returns. What failed in the CRO process?',
          options: [
            'The test did not track return rate as a guardrail metric alongside conversion rate.',
            'The sample size was too large for a two-tailed test.',
            'The store used Shopify Liquid instead of React.',
            'The test ran for 3 weeks instead of 3 days.',
          ],
          correctIndex: 0,
          explanation: 'Tracking guardrail metrics like return rate, profit margin, and page speed prevents "false wins" that boost immediate orders while hurting net profit and customer trust.',
          hint: 'Which metric protects the business from misleading short-term lifts?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Here is your operating system checklist in five bullets:
- **Connect all 6 layers:** Analytics -> Qualitative diagnosis -> Psychology/Copy -> Statistical sizing -> Fast, flicker-free code -> Financial reporting.
- **Diagnose before designing:** Use analytics to find *where* users drop off, and session recordings/UX audits to find *why*.
- **Score with ICE:** Prioritize high-impact, high-confidence, high-ease changes on money pages (PDP, Cart, Checkout) first.
- **Protect guardrails:** Never celebrate a lift that hurts mobile speed, return rates, or contribution margin.
- **Archive everything:** Turn every test result into permanent company knowledge.

**Try it yourself (15-minute exercise):**
Pick any live ecommerce store you shop from. Open it on your phone (or Chrome DevTools mobile view at 390×844). Write down 3 specific conversion hypotheses using the format: *"Because [observation], changing [element] for [audience] will improve [primary metric] while protecting [guardrail]."* Score all 3 with ICE (1–10) and pick the #1 test you would run first.`,
        practice: {
          type: 'multiple-choice',
          question: 'Which of the following is the strongest, most falsifiable CRO hypothesis?',
          options: [
            'Making the website look more modern will increase brand awareness and sales.',
            'Adding an inline delivery date estimate above the PDP Add-to-Cart button will lift mobile conversion rate without increasing checkout abandonment.',
            'Testing 14 new homepage colors at once will show us what customers like best.',
            'Removing all product descriptions will make the page shorter and therefore better.',
          ],
          correctIndex: 1,
          explanation: 'A strong hypothesis names a specific change, a target audience/surface, a measurable primary metric, and a guardrail — making it clear to build and falsify.',
          hint: 'Look for a specific change paired with a clear, measurable outcome.',
        },
      },
    ],
    mistakes: [
      'Treating CRO as a collection of random visual hacks instead of a repeatable research-to-code system.',
      'Celebrating a short-term conversion lift without checking guardrail metrics like page speed, margins, or return rates.',
      'Failing to archive test results and screenshots, causing teams to repeat failed experiments every year.',
    ],
    checklist: [
      'Maintain a single ICE-scored experimentation roadmap tied to funnel bottlenecks.',
      'Define one primary metric and at least two guardrail metrics before launching any test.',
      'Verify mobile Core Web Vitals (LCP <= 2.5s, INP <= 200ms, CLS <= 0.1) on every variant.',
      'Log every completed test (win, loss, or flat) in a searchable Experimentation Archive.',
    ],
    furtherReading: [
      { title: 'Harvard Business Review: Building a Culture of Experimentation (Stefan Thomke)', url: 'https://hbr.org/2020/03/building-a-culture-of-experimentation' },
      { title: 'web.dev: Core Web Vitals Overview', url: 'https://web.dev/articles/vitals' },
      { title: 'Baymard Institute: Cart Abandonment Rate & UX Benchmarks', url: 'https://baymard.com/lists/cart-abandonment-rate' },
    ],
    simpleEnglish: {
      coreIdea: 'Master-level CRO is a repeatable 6-step system that turns real shopper data into fast, tested store improvements — not random design guesses.',
      simplifiedTerms: [
        {
          term: 'Full-Stack CRO',
          simpleMeaning: 'Handling the whole optimization chain from data analysis and copywriting to coding and profit math.',
          analogy: 'Like a head chef who knows sourcing, prep, cooking, and plating — not just how to garnish a dish.',
        },
        {
          term: 'ICE Prioritization',
          simpleMeaning: 'Scoring every test idea from 1 to 10 on Impact, Confidence, and Ease so the best ideas run first.',
          analogy: 'Like packing a suitcase by putting the most useful, easiest-to-fit essentials in first.',
        },
        {
          term: 'Guardrail Metric',
          simpleMeaning: 'A safety metric (like page speed or return rate) you watch to make sure a winning test does not break something else.',
          analogy: 'Like the engine temperature gauge in a car: going faster does not help if the engine overheats.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Great CRO runs like a coordinated pit crew, linking data, psychology, statistics, code, and finance.' },
        { heading: 'The 6-step CRO loop in action (worked example)', simpleSummary: 'Follow one footwear brand from spotting a mobile leak to shipping a verified +6.4% RPS win.' },
        { heading: 'Prioritizing the roadmap with ICE and PIE', simpleSummary: 'Score ideas objectively by Impact, Confidence, and Ease so your team builds the highest-value tests first.' },
        { heading: 'The compounding flywheel of continuous testing', simpleSummary: 'Small, steady wins stack like compound interest over 12 months.' },
        { heading: 'How the pros do it: Institutional memory & guardrails', simpleSummary: 'Protect business health with guardrail metrics and log every test in a shared archive.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Review the 5-point operating system and draft 3 ICE-scored hypotheses on a live mobile store.' },
      ],
      keyTakeaway: 'Stop hunting for magic CRO hacks — build a disciplined, documented loop that ships 1 to 2 fast, evidence-backed tests every month.',
    },
    deepDive: {
      title: 'Designing an Enterprise CRO Operating Cadence',
      overview: 'At $10M+ Shopify Plus brands, the bottleneck is rarely a lack of ideas — it is execution coordination across analytics, design, Liquid engineering, QA, and leadership sign-off. A formal two-week sprint cadence keeps test velocity steady without creating theme debt.',
      realWorldScenario: 'A multi-brand Shopify Plus retailer ran 4 ad-hoc tests in six months because every test stalled in design review or broke on iOS Safari. After adopting an ICE-scored backlog, standardized QA checklists, and a shared Notion Experimentation Archive, they moved to 2 clean tests per month and turned every inconclusive result into a V2 iteration.',
      technicalPlaybook: [
        'Run a monthly quantitative funnel audit in GA4 and Shopify Analytics segmented by device (iOS, Android, Desktop) and landing page.',
        'Pair the top 2 funnel drop-offs with 30 mobile session recordings and 5-second usability checks to isolate root causes.',
        'Score all candidate hypotheses using ICE and lock the next 4 weeks of tests in a visible roadmap.',
        'Build variants directly in version-controlled Shopify theme branches or server-side flags with strict Core Web Vitals budgets.',
        'Close every test with a standardized 1-page post-mortem covering primary metric, guardrails, segment splits, and next action.',
      ],
      clientPitchTip: 'Tell founders: "We do not sell random page redesigns. We install a permanent experimentation system that protects your site speed, proves every change with math, and compounds your revenue month after month."',
    },
  },

  // =========================================================================
  // LESSON 2: m24-l2 — Diagnosing Failed & Inconclusive A/B Tests
  // =========================================================================
  {
    id: 'm24-l2',
    moduleId: 'module-24',
    slug: 'diagnosing-failed-inconclusive-ab-tests',
    title: 'Diagnosing Failed & Inconclusive A/B Tests: Post-Mortem Methodology',
    estimatedMinutes: 25,
    objectives: [
      'Explain why most well-run ecommerce A/B tests are inconclusive or negative — and why that still creates financial value.',
      'Run a 4-step forensic post-mortem to separate statistical power issues, tracking bugs, weak execution, and wrong hypotheses.',
      'Avoid data dredging (p-hacking) while using segment breakdowns responsibly to generate V2 hypotheses.',
      'Turn losing and flat tests into clear stakeholder updates and stronger follow-up iterations.',
    ],
    videoSource: {
      title: 'Visually | Shopify A/B Testing & CRO - a platform trusted by the fastest growing Shopify brands.',
      embedUrl: 'https://www.youtube-nocookie.com/embed/wMsLyvAobZY',
      channel: 'Visually',
      duration: '11:55',
      description: 'Curated technical CRO masterclass from Visually covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['Visually', 'Shopify A/B Testing & CRO', 'a platform trusted by the fastest growing Shopify brands.'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine a pharmaceutical lab testing ten candidate medicines. Seven show no measurable effect, one has unwanted side effects, and two genuinely save lives. Would anyone call the seven "no effect" trials a waste of money? Never! They stopped the company from manufacturing ineffective pills and taught scientists which chemical path to try next.

Ecommerce A/B testing works the same way. Across mature experimentation programs (from agencies like Speero and CXL to tech giants like Microsoft and Booking.com), roughly **65% to 80% of tests are flat (inconclusive) or negative**. That is not a sign of failure — it is proof that human behavior is hard to predict and that testing is doing its job.

When a proposed \$40,000 homepage or PDP redesign tests flat or negative, your A/B test just saved the merchant \$40,000 in wasted build and maintenance costs — plus protected them from shipping a change that quietly loses money. The real waste only happens when you shrug, archive the test without learning *why*, and move on.`,
        callout: {
          type: 'note',
          text: 'An inconclusive test (p > 0.05) does NOT prove the control and variant are identical. It only means the test did not detect a statistically reliable difference at the chosen sample size.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why is a statistically negative A/B test on a proposed checkout redesign still valuable to a Shopify merchant?',
          options: [
            'It prevents the business from permanently shipping a change that would have reduced revenue.',
            'It proves that checkout optimization never works on Shopify.',
            'It allows you to skip statistical significance on the next test.',
            'It automatically lowers the store’s Meta advertising costs.',
          ],
          correctIndex: 0,
          explanation: 'Preventing a bad permanent change is direct risk mitigation. Without the test, the merchant would have shipped the redesign and lost revenue every single day.',
          hint: 'What would have happened if the team had launched the redesign without testing it?',
        },
      },
      {
        heading: 'The 4 root causes of a flat or losing test',
        body: `Before you blame your idea, run a forensic check on four possible root causes — always in this exact order:

**1. Data or engineering bug (Check first!):**
Did Sample Ratio Mismatch (SRM — when a 50/50 split lands at something like 53/47) occur? Did the variant break on iOS Safari? Did your script flicker or load too late? A broken variant always looks like a losing idea.

**2. Underpowered test (Not enough traffic):**
Suppose your test only had enough visitors to detect a +15% lift, while the real lift was +5%. The test finishes "inconclusive" simply because your microscope was not strong enough to see a +5% improvement.

**3. Weak treatment (Right problem, timid execution):**
Shoppers truly cared about shipping costs, but you added a tiny 11px gray line of text below the fold that only 12% of visitors ever saw. The hypothesis was right; the design execution was invisible.

**4. Flawed hypothesis (Wrong problem):**
Visitors saw and interacted with your new feature, it worked bug-free, you had plenty of traffic, and conversion still dropped or stayed flat. Great! You just learned a real truth about your customers’ priorities.`,
        callout: {
          type: 'warning',
          text: 'Always check SRM and device-level conversion rates before interpreting a test. A single JavaScript error on mobile Safari can drag an entire winning desktop test into negative territory.',
        },
        practice: {
          type: 'scenario',
          question: 'A 50/50 A/B test finishes with 18,400 sessions in Control and 16,100 sessions in Variant, and Variant appears to lose by -4%. What should you do first?',
          options: [
            'Declare Control the winner and tell the client the hypothesis was wrong.',
            'Investigate the Sample Ratio Mismatch (SRM) and inspect tracking/implementation bugs before trusting any conversion numbers.',
            'Keep running the test for two more weeks until Variant catches up.',
            'Only report desktop numbers where the split looked closer.',
          ],
          correctIndex: 1,
          explanation: 'An 18,400 vs. 16,100 split on a 50/50 test is a severe Sample Ratio Mismatch (SRM). The experiment data is biased and untrustworthy until the technical cause is fixed.',
          hint: 'Look closely at the session counts for Control vs. Variant.',
        },
      },
      {
        heading: 'Worked example: The 4-step forensic post-mortem',
        body: `Let us diagnose an **illustrative example** from a Shopify home-goods brand. They tested adding a "Compare Materials" interactive table on the PDP. After 3 weeks (30,000 sessions per variant, clean 50/50 split), overall conversion rate was flat: Control 2.80% vs. Variant 2.83% (p = 0.72).

Instead of tossing the test in the trash, you run the **4-Step Post-Mortem**:

**Step 1 — Check micro-conversions (Did shoppers even engage?):**
You check click tracking and scroll depth. Only 9% of mobile visitors scrolled far enough to see the table, and only 3% tapped it. On desktop, 28% viewed it.

**Step 2 — Segment breakdown (Device, Traffic Source, Visitor Type):**
- Mobile (75% of traffic): Control 2.30% vs. Variant 2.28% (flat — most never saw it).
- Desktop (25% of traffic): Control 4.30% vs. Variant 4.48% (+4.2% directional lift, not yet significant alone).
- Paid Social (cold traffic): flat. Organic Search (high-intent): +6% directional lift.

**Step 3 — Qualitative check (Heatmaps & session replays):**
Watching 20 mobile replays shows that shoppers tapped the product images and price area, then bounced before reaching the bottom half of the page where the table lived.

**Step 4 — Decide: Iterate (V2) or Pivot:**
The problem (material uncertainty) may still be real, especially for high-intent searchers, but placing a heavy table deep below the fold made it invisible to 91% of mobile users.
**Decision:** Do *not* ship V1. Launch a **V2 hypothesis**: place a compact 3-icon material summary badge directly above the fold under the price, with a tap-to-open drawer for full specs.`,
        callout: {
          type: 'tip',
          text: 'Check visibility rate ("What % of visitors actually saw the changed element?") on every flat test. You cannot change the behavior of shoppers who never scrolled to your change.',
        },
        practice: {
          type: 'scenario',
          question: 'In the worked example above, only 9% of mobile shoppers scrolled down to see the new comparison table, and overall CVR was flat. What is the smartest next step?',
          options: [
            'Conclude that customers do not care about materials and never test material messaging again.',
            'Roll out the table to 100% of users anyway since it did not hurt conversion.',
            'Design a V2 iteration that surfaces key material proof above the fold where mobile shoppers actually look.',
            'Claim victory on Organic Search because it showed a +6% directional lift.',
          ],
          correctIndex: 2,
          explanation: 'Because 91% of mobile shoppers never saw the table, the test suffered from low visibility (weak execution), not necessarily a dead hypothesis. Surfacing a lighter version above the fold tests the core idea properly.',
          hint: 'If almost nobody saw the change, did you truly test the underlying idea?',
        },
      },
      {
        heading: 'Common traps: Data dredging vs. honest segmentation',
        body: `When a test finishes flat, there is a strong temptation to slice the data into 20 tiny subgroups until one looks green: *"Wait! Returning Android users from Tuesday email campaigns converted +19% higher (p = 0.04)!"*

This trap is called **data dredging** (also known as **p-hacking** or the **multiple comparisons problem**). Here is why it is dangerous:
At a 95% confidence level (alpha = 0.05), there is a 1-in-20 chance of seeing a "statistically significant" winner purely by random luck. If you check 20 unrelated segments after a flat test, you are mathematically expected to find at least one fake winner by pure coin-flip chance!

**How pros use segments safely:**
- **Rule 1:** Only declare a segment winner *directly* if you pre-registered that segment as your target before launching (and sized the test for it) or applied a multiple-testing correction (like Bonferroni).
- **Rule 2:** Use post-hoc (after-the-fact) segment insights as **clues for a V2 hypothesis**, not as proof to ship a broken V1 test.
- **Rule 3:** Watch for true **Simpson’s Paradox** or opposing device effects (for example, +10% on Desktop and -8% on Mobile due to a mobile layout bug). If you spot an opposing device effect, inspect the losing device’s UI immediately — you will often find a real bug or thumb-zone issue.`,
        callout: {
          type: 'warning',
          text: 'Never cherry-pick a tiny post-hoc segment to "save" a flat test in front of a client. Experienced executives lose trust fast when cherry-picked wins fail to show up in bank revenue.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why is slicing a flat A/B test into 25 unplanned subsegments until one shows p = 0.03 a serious mistake?',
          options: [
            'Checking many unplanned segments dramatically increases the odds of finding a false positive by random chance (data dredging).',
            'GA4 does not allow filtering by more than two segments at a time.',
            'Subsegments always have higher conversion rates than the overall site.',
            'It violates Shopify’s Checkout Extensibility terms of service.',
          ],
          correctIndex: 0,
          explanation: 'At p < 0.05, every 20 independent checks is expected to produce roughly 1 false positive purely from random noise. Post-hoc segments are great for generating V2 ideas, not declaring V1 wins.',
          hint: 'What does a 5% false-positive rate do when you run 25 separate checks?',
        },
      },
      {
        heading: 'How to share a failed test with stakeholders',
        body: `Many junior CRO specialists hide losing tests or delay reporting them. That destroys trust. Senior practitioners present flat and negative tests with the exact same calm professionalism as winners, using a 4-part template:

1. **What we tested & why:** Restate the evidence-backed hypothesis in 1 sentence.
2. **The clean result:** State the numbers honestly (e.g., *"Variant B was flat at -0.4% RPS, p = 0.68, with clean traffic split"*).
3. **What we learned:** Share the behavioral insight from heatmaps, clicks, and segments (e.g., *"Shoppers clicked the financing badge 4x more than the warranty badge, showing price sensitivity beats durability concerns"*).
4. **What we do next:** State the concrete decision — either *"Keep Control (saving dev maintenance and avoiding a drag on mobile speed)"* or *"Launch V2 targeting the above-the-fold price anchor."*

When leadership sees that every experiment either **grows revenue**, **prevents a bad launch**, or **sharpens customer understanding**, they fund your program for years.`,
        callout: {
          type: 'tip',
          text: 'Reframe your monthly report metric from "Win Rate" to "Learning Velocity + Verified Revenue Impact." It rewards disciplined science instead of timid, tiny tests.',
        },
        practice: {
          type: 'scenario',
          question: 'A major founder-requested homepage redesign just lost by -7% in Revenue Per Session (p = 0.01). How should you present this in Monday’s meeting?',
          options: [
            'Quietly archive the test and hope the founder forgets about it.',
            'Present the clean data, quantify the revenue saved by NOT launching the redesign, share what recordings revealed confused shoppers, and propose a targeted V2 fix.',
            'Tell the founder their design taste is bad and they should stop suggesting ideas.',
            'Restart the test immediately with the exact same design to see if it wins next week.',
          ],
          correctIndex: 1,
          explanation: 'Framing a losing test around protected revenue, objective user behavior, and a constructive V2 next step turns a tense moment into executive trust.',
          hint: 'Combine honesty, financial protection, and a clear next step.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Keep these five post-mortem rules on your desk:
- **Most tests do not win:** A 65%–80% non-winning rate is normal in honest experimentation; stopping bad changes protects real money.
- **Diagnose in order:** Always rule out bugs/SRM first, then statistical power, then visibility/execution, and finally the core hypothesis.
- **Check visibility and micro-conversions:** A flat test on a change only 10% of users saw is an execution problem, not a proven dead end.
- **Never p-hack:** Use post-hoc segments to spark V2 hypotheses, never to fabricate a fake V1 win.
- **Report transparently:** Every test report ends with *Result -> Learning -> Concrete Next Action*.

**Try it yourself (10-minute exercise):**
Imagine a Shopify skincare brand tested a sticky "Subscribe & Save 15%" toggle on the PDP. Overall CVR was flat (+0.2%, p = 0.81), SRM was clean, and 85% of users saw it. However, returning visitors had a +11% directional lift while new visitors dipped -5%. Write a 4-sentence stakeholder summary stating the result, the likely behavioral reason, and your V2 test plan.`,
        practice: {
          type: 'multiple-choice',
          question: 'In the skincare exercise above (returning visitors +11% directional lift, new visitors -5% dip, overall flat), what is the strongest V2 hypothesis?',
          options: [
            'Default the subscription toggle ON for every visitor including first-time buyers.',
            'Show the Subscribe & Save emphasis to returning customers (or post-purchase) while keeping one-time purchase prominent for cold first-time visitors.',
            'Declare a full sitewide win because returning visitors were +11%.',
            'Delete the subscription product from Shopify completely.',
          ],
          correctIndex: 1,
          explanation: 'First-time buyers often hesitate to commit to a recurring charge before trying the product, while returning buyers already trust it. Tailoring the offer by visitor state directly addresses the opposing behavior.',
          hint: 'Why might a first-time shopper react differently to a subscription than a repeat buyer?',
        },
      },
    ],
    mistakes: [
      'Assuming a flat test proves the customer problem does not exist, when often the design change was simply too subtle or buried below the fold.',
      'Data dredging: slicing a flat test into dozens of tiny unplanned segments until one looks positive by luck and calling it a win.',
      'Hiding losing or inconclusive tests from leadership instead of documenting the customer insight and revenue protected.',
    ],
    checklist: [
      'Verify zero Sample Ratio Mismatch (SRM) and zero mobile browser bugs before interpreting results.',
      'Check element visibility rate and micro-conversions to confirm shoppers actually saw the change.',
      'Inspect Device, Traffic Source, and New vs. Returning segments strictly for V2 hypothesis clues.',
      'Write a 1-page post-mortem with Result, Root Cause, Learning, and Iterate/Pivot decision.',
    ],
    furtherReading: [
      { title: 'Speero: The Philosophy of Inconclusive A/B Test Results', url: 'https://speero.com/blog/the-philosophy-of-inconclusive-ab-test-results' },
      { title: 'CXL: How to Handle Inconclusive A/B Test Results', url: 'https://cxl.com/blog/inconclusive-ab-test-results/' },
    ],
    simpleEnglish: {
      coreIdea: 'Most A/B tests will be flat or negative — and that is normal. A structured 4-step post-mortem turns every non-winner into saved money and a smarter V2 test.',
      simplifiedTerms: [
        {
          term: 'Sample Ratio Mismatch (SRM)',
          simpleMeaning: 'When traffic does not split the way you configured it (for example, 54/46 instead of 50/50), signaling a broken test.',
          analogy: 'Like flipping a coin 1,000 times and getting 600 heads — you know the coin is rigged, so you throw out the game.',
        },
        {
          term: 'Data Dredging (p-hacking)',
          simpleMeaning: 'Digging through dozens of tiny customer subgroups after a flat test until one looks positive purely by luck.',
          analogy: 'Like shooting an arrow at a blank wall and then painting a bullseye around wherever it landed.',
        },
        {
          term: 'Post-Mortem',
          simpleMeaning: 'A calm, structured review after a test ends to figure out why it happened and what to test next.',
          analogy: 'Like a sports team watching game film after a loss so they win the rematch.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Roughly 65%–80% of real A/B tests do not win, and stopping bad changes saves huge money.' },
        { heading: 'The 4 root causes of a flat or losing test', simpleSummary: 'Check bugs/SRM first, then sample size, then design visibility, and only then blame the idea.' },
        { heading: 'Worked example: The 4-step forensic post-mortem', simpleSummary: 'See how a flat PDP table test revealed a mobile scroll problem and inspired a smarter above-the-fold V2.' },
        { heading: 'Common traps: Data dredging vs. honest segmentation', simpleSummary: 'Use post-hoc segments to spark V2 ideas, never to fake a V1 win.' },
        { heading: 'How to share a failed test with stakeholders', simpleSummary: 'Report flat and losing tests transparently with Result, Learning, and Next Action.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Review the 5 rules and practice turning a split returning/new-visitor test into a V2 plan.' },
      ],
      keyTakeaway: 'A flat test is only a failure if you fail to diagnose why it happened — check SRM, power, visibility, and segments before moving on.',
    },
    deepDive: {
      title: 'Forensic Experimentation Analysis & V2 Iteration Loops',
      overview: 'High-velocity CRO teams treat every test as step one of a multi-round learning arc rather than a binary pass/fail exam. By combining telemetry checks (SRM chi-square tests, viewport impression events) with qualitative replays, teams routinely turn flat V1 tests into +5% to +12% V2 winners.',
      realWorldScenario: 'A Shopify Plus supplement brand tested a new bundle widget on the PDP that finished flat (-0.3% RPS). Post-mortem analysis showed an SRM-clean split, strong desktop performance (+6%), and a -4% drag on iOS Safari caused by a sticky chat launcher overlapping the bundle CTA. Fixing the z-index conflict and re-testing produced a clean +7.8% RPS win.',
      technicalPlaybook: [
        'Run an automated chi-square SRM check (flagging any p < 0.001 split imbalance) before reading conversion metrics.',
        'Fire a custom viewport impression event (via IntersectionObserver) when the modified component enters the screen so you can analyze exposed users separately.',
        'Compare micro-conversion funnels (PDP -> ATC -> Begin Checkout -> Purchase) to pinpoint where the variant gained or lost momentum.',
        'Cross-check browser/OS error logs (especially iOS Safari WebKit and in-app browsers like Instagram/TikTok) for silent JS failures.',
        'Classify every non-winner into one of four tags in your archive: Bug, Underpowered, Weak Execution (Iterate V2), or Disproved Hypothesis (Pivot).',
      ],
      clientPitchTip: 'Tell stakeholders upfront before Test #1: "Industry-wide, 7 out of 10 ideas do not beat control. Our job is to find the 3 big winners quickly while protecting you from shipping the 7 ideas that would waste budget or hurt sales."',
    },
  },

  // =========================================================================
  // LESSON 3: m24-l3 — Presenting to C-Suite & Store Founders
  // =========================================================================
  {
    id: 'm24-l3',
    moduleId: 'module-24',
    slug: 'presenting-to-c-suite-communicating-roi',
    title: 'Presenting to C-Suite & Store Founders: Communicating ROI & Revenue Impact',
    estimatedMinutes: 25,
    objectives: [
      'Translate statistical and technical metrics (p-values, RPS, LCP) into executive financial language.',
      'Calculate Annualized Revenue Impact and program ROI using conservative confidence intervals.',
      'Structure a crisp 1-page Executive Summary that wins engineering resources and retainer renewals.',
      'Avoid overclaiming certainty by presenting conservative, base, and upside financial scenarios.',
    ],
    videoSource: {
      title: 'BEST Proven Strategy To Get Sales On Shopify (Guaranteed in 2026)',
      embedUrl: 'https://www.youtube-nocookie.com/embed/CGKsaBhyaUw',
      channel: 'Silvia & Kristen (Traffic Ninjas)',
      duration: '6:40',
      description: 'Curated technical CRO masterclass from Silvia & Kristen (Traffic Ninjas) covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['BEST Proven Strategy To Get Sales On Shopify (Guaranteed in 2026)'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine you are a brilliant mechanic who just fixed a delivery company’s fleet of trucks. If you walk into the CEO’s office and spend twenty minutes explaining fuel-injector pressure valves and torque curves, their eyes will glaze over. If instead you open with *"We cut fuel spend by \$18,000 a month and prevented three highway breakdowns,"* you have their full attention in five seconds.

Technical CRO specialists make that exact mistake every week. They open executive meetings with *"Our two-tailed z-score hit 2.34, p = 0.019, and we trimmed 380ms off LCP using IntersectionObserver."*

Founders, CEOs, and CFOs care about three things first:
1. **Incremental money:** How much extra revenue and profit will this add over the next 12 months?
2. **Payback & ROI:** How quickly does this pay back the engineering or agency cost?
3. **Downside risk:** Could rolling this out break checkout, hurt brand equity, or increase returns?

Lead with the financial headline first. Put the statistical tables and Liquid code in the appendix for anyone who wants to inspect the engine.`,
        callout: {
          type: 'note',
          text: 'Use the "Pyramid Principle" (bottom line up front): Slide 1 states the dollar impact and recommendation; Slides 2–4 explain the evidence and next steps.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'When opening a quarterly CRO review with a brand’s CEO and CFO, what should appear on Slide 1?',
          options: [
            'The JavaScript code diff and CSS classes used in the winning variant.',
            'The headline financial impact (incremental revenue/margin), program ROI, and top strategic recommendation.',
            'A glossary explaining how two-tailed z-tests and p-values are calculated.',
            'Screenshots of all 14 rejected Figma mockups.',
          ],
          correctIndex: 1,
          explanation: 'Executives make capital allocation decisions. Leading with financial impact, ROI, and clear recommendations immediately connects your work to their goals.',
          hint: 'What question is the CFO silently asking during the first 30 seconds of your meeting?',
        },
      },
      {
        heading: 'The Annualized Revenue Impact formula (worked example)',
        body: `To turn an A/B test result into executive math, start with **Revenue Per Session (RPS)** — because RPS captures both Conversion Rate (CVR) and Average Order Value (AOV) in one clean number.

**Formula:**
\`Annualized Incremental Revenue = Annual Eligible Sessions × (Variant RPS - Control RPS)\`

Or, when AOV did not change and you are using CVR lift:
\`Annualized Incremental Revenue = Baseline Annual Eligible Revenue × Relative CVR Lift\`

Let us work through an **illustrative example** for a Shopify apparel store:
- Total annual store revenue: **\$12,000,000**
- Eligible traffic tested (Mobile PDP visitors, 70% of store revenue): **\$8,400,000/year**
- Control CVR: **2.40%** | Variant B CVR: **2.64%** (AOV unchanged)
- Absolute lift: \`2.64% - 2.40% = +0.24 percentage points\`
- Relative lift: \`0.24% / 2.40% = +10.0%\`
- Point-estimate Annualized Impact: \`\$8,400,000 × 0.10 = \$840,000/year\`

Notice a crucial detail many juniors miss: **only multiply by the eligible revenue**! If you tested a mobile-only PDP fix, do not multiply the +10% lift by desktop revenue or wholesale B2B revenue. CFOs spot that mistake instantly and it damages your credibility.`,
        callout: {
          type: 'warning',
          text: 'Always scope your annualized projection to the exact traffic segment tested (e.g., Mobile PDP sessions, not total company revenue including retail stores or B2B invoices).',
        },
        practice: {
          type: 'calculation',
          question: 'A desktop-only cart drawer test lifts RPS by +8% on desktop traffic. Total store revenue is $10,000,000/year, and desktop accounts for 30% of revenue ($3,000,000). What is the honest point-estimate annualized revenue impact?',
          options: [
            '$800,000/year (8% of total $10M store revenue)',
            '$240,000/year (8% of the $3M eligible desktop revenue)',
            '$300,000/year (10% of desktop revenue)',
            '$24,000/year (0.8% of desktop revenue)',
          ],
          correctIndex: 1,
          explanation: 'Because the test only ran on desktop, you apply the +8% lift strictly to the $3,000,000 eligible desktop revenue: $3,000,000 × 0.08 = $240,000/year.',
          hint: 'Apply the lift percentage only to the revenue slice that actually saw the test.',
        },
      },
      {
        heading: 'Presenting confidence intervals (Conservative, Base, Upside)',
        body: `No A/B test measures the exact future lift down to the dollar. Every lift has a **Confidence Interval** (CI — a range of plausible true values, such as +4% to +16% around a +10% point estimate).

If you walk into a boardroom and claim *"This test will add exactly \$840,000 this year,"* a sharp CFO will ask what happens if seasonality, ad-mix shifts, or statistical variance cut that number in half.

Instead, present a **3-scenario forecast table** using the lower bound of your confidence interval and a conservative **realization discount** (commonly 50%–70% of point estimate to account for novelty decay and seasonality):

| Scenario | Assumed Lift | Annualized Gross Revenue | Est. CM2 Margin (55%) |
| :--- | :---: | :---: | :---: |
| **Conservative (Low CI / Discounted)** | +4.0% | +\$336,000 | +\$184,800 |
| **Base Case (Realistic Midpoint)** | +7.0% | +\$588,000 | +\$323,400 |
| **Upside (Test Point Estimate)** | +10.0% | +\$840,000 | +\$462,000 |

Now look at your **Program ROI**: even in the **Conservative** case (+\$184,800 in contribution margin), a \$60,000 annual CRO retainer or internal budget delivers a **3.1× net margin return**! Under-promising with transparent math makes you the most trusted voice in the room.`,
        callout: {
          type: 'tip',
          text: 'CFOs love when you show Contribution Margin (gross profit after product cost, shipping, and payment fees) alongside Gross Revenue. It proves you think like an owner.',
        },
        practice: {
          type: 'scenario',
          question: 'Your A/B test shows a +9% point-estimate lift with a 95% confidence interval of [+3% to +15%]. Which statement builds the most trust with a CFO?',
          options: [
            '"This test guarantees a +15% revenue increase over the next 12 months."',
            '"This test will add exactly +9.0% every single month with zero variance."',
            '"Our point estimate is +9%, with a conservative lower-bound forecast of +3% to +5% after accounting for variance and seasonality."',
            '"Ignore the percentages; p-value was 0.02 so we definitely won."',
          ],
          correctIndex: 2,
          explanation: 'Showing the point estimate alongside a conservative lower bound demonstrates statistical honesty and protects your credibility if post-launch numbers fluctuate.',
          hint: 'Which phrasing acknowledges uncertainty while still highlighting clear value?',
        },
      },
      {
        heading: 'The 1-page Executive Summary blueprint',
        body: `Whether you are an internal CRO Lead or an agency founder, send a scannable 1-page summary before every executive review. Here is the exact 5-block layout that works in real boardrooms:

1. **Headline KPI Strip (Top of page):** Tests shipped this quarter | Win rate | Conservative annualized revenue impact | Program ROI multiple.
2. **Top 2 Wins (Before/After visuals):** Side-by-side mobile screenshots + 1-line summary of the shopper problem solved + dollar range.
3. **Top Customer Insight from Non-Winners:** Show one flat/losing test that prevented a costly mistake or taught a valuable lesson about pricing, messaging, or mobile UX.
4. **Speed & Risk Guardrails:** Confirm Core Web Vitals status (LCP, INP, CLS), zero checkout incidents, and stable refund rates.
5. **Next 30-Day Roadmap & Ask:** The top 3 ICE-scored tests queued next, plus any specific decision or dev support you need from leadership.

Keep the entire summary readable in **under 2 minutes**. Attach the full statistical appendix and GA4 links separately.`,
        callout: {
          type: 'shopify',
          text: 'Include mobile phone screenshots (390px wide) side-by-side for Control vs. Variant. Founders rarely remember test names, but they instantly understand a visual before-and-after.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why should your 1-page Executive Summary include a short section on "Guardrails & Risk"?',
          options: [
            'To fill empty white space at the bottom of the slide.',
            'To reassure leadership that conversion gains did not come at the expense of site speed, margins, or customer refunds.',
            'To explain every line of Liquid code written during the sprint.',
            'Because Shopify requires it for Plus store renewals.',
          ],
          correctIndex: 1,
          explanation: 'Executives worry about hidden trade-offs. Explicitly confirming healthy site speed, margins, and refund rates proves your wins are durable and safe to scale.',
          hint: 'What hidden downside might a founder worry about after seeing a big conversion jump?',
        },
      },
      {
        heading: 'Common traps when pitching to leadership',
        body: `Watch out for four subtle mistakes that can turn a great quarter of testing into an awkward renewal meeting:

- **Trap 1 — Adding up lifts without checking overlap:** If you won three separate PDP tests (+6%, +5%, +4%) on overlapping elements, do not blindly claim +15% stacked revenue. Flag overlap honestly or verify with a combined holdout check.
- **Trap 2 — Taking credit for paid media or seasonal spikes:** Never compare "Revenue in November vs. October" and credit CRO. Always isolate lift from controlled A/B tests, not raw month-over-month charts.
- **Trap 3 — Ignoring speed ROI:** Speed work (like cutting LCP from 3.8s to 1.9s) rarely gets applause on its own. Tie it to bounce-rate drops, paid ad Quality Score, and mobile session conversion so leadership sees it as revenue protection, not "tech chores."
- **Trap 4 — Speaking only in percentages:** "+0.18% absolute CVR lift" sounds tiny to a busy CEO. "+\$290,000 in conservative annualized revenue from one 4-hour Liquid update" sounds unmistakable.`,
        callout: {
          type: 'warning',
          text: 'Never confuse raw month-over-month store growth with A/B-tested incremental lift. If ad spend or Black Friday seasonality drove the spike, taking credit for it will destroy trust.',
        },
        practice: {
          type: 'scenario',
          question: 'Your team shaved 1.2 seconds off mobile PDP load time (LCP improved from 3.4s to 2.2s). How should you frame this to the store founder?',
          options: [
            '"We refactored Liquid loops and added fetchpriority=high to the hero image."',
            '"Faster mobile loading reduced landing-page bounce rate on paid social ads, recovering lost ad clicks and protecting mobile conversion."',
            '"Our Lighthouse score went up by 14 points, which is all that matters."',
            '"We did some backend maintenance this week."',
          ],
          correctIndex: 1,
          explanation: 'Connecting technical performance improvements directly to paid ad efficiency, lower bounce rates, and recovered revenue makes engineering work legible to business leaders.',
          hint: 'Connect the speed fix to a business cost or revenue leak the founder already cares about.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Master executive communication with five habits:
- **Bottom line up front:** Lead with dollar impact, margin, and clear decisions — put stats and code in the appendix.
- **Scope honestly:** Only multiply a test lift by the eligible revenue slice that actually saw the test.
- **Show ranges, not guarantees:** Present Conservative, Base, and Upside scenarios using confidence intervals.
- **Keep it to 1 page:** KPI strip, top visual wins, key learning from non-winners, guardrails, and next 30-day roadmap.
- **Translate percentages to dollars:** Convert "+0.20% CVR" into real annual revenue and margin.

**Try it yourself (10-minute exercise):**
A Shopify store does \$6,000,000/year total revenue. Mobile accounts for 80% (\$4,800,000). Your mobile cart drawer test lifted RPS by +6% (95% CI: +2.5% to +9.5%) at a 50% CM2 margin. Write a 3-sentence Executive Summary paragraph giving the Conservative and Base annualized revenue and CM2 profit impact.`,
        practice: {
          type: 'calculation',
          question: 'Using the exercise numbers above ($4,800,000 eligible mobile revenue, 50% CM2 margin), what is the Conservative annualized CM2 profit impact at the +2.5% lower bound?',
          options: [
            '$120,000 in CM2 profit',
            '$60,000 in CM2 profit',
            '$144,000 in CM2 profit',
            '$288,000 in CM2 profit',
          ],
          correctIndex: 1,
          explanation: 'First calculate incremental revenue: $4,800,000 × 0.025 = $120,000. Then multiply by the 50% CM2 margin: $120,000 × 0.50 = $60,000 in incremental CM2 profit.',
          hint: 'Multiply eligible mobile revenue by 2.5%, then take 50% of that for CM2 margin.',
        },
      },
    ],
    visualExample: {
      badge: 'Executive Reporting',
      title: 'Transforming a Technical Test Readout into a C-Suite ROI Brief',
      brandScenario: 'A $12M/year Shopify Plus apparel brand reviewing a winning mobile PDP fit-guide experiment.',
      hypothesis: 'Reframing statistical outputs into scoped annualized revenue, confidence-interval ranges, and margin ROI secures immediate engineering priority and budget renewal.',
      visualType: 'metrics',
      metrics: [
        { label: 'Executive Approval Time', before: '3 weeks', after: '1 meeting', lift: 'Faster sign-off', isPositive: true },
        { label: 'Scoped Base Revenue Forecast', before: 'Not stated', after: '+$588k/yr', lift: 'Board-ready', isPositive: true },
        { label: 'Conservative Margin ROI', before: 'Unclear', after: '3.1x CM2', lift: 'Funded', isPositive: true },
      ],
      baseline: {
        title: 'Technical-Only Readout (Loses the Room)',
        tag: 'Before',
        description: 'Opens with raw statistical jargon and unscoped percentages.',
        elements: [
          { label: 'p-value: 0.018 | z-score: 2.36', type: 'text', variant: 'neutral' },
          { label: '+0.24% Absolute CVR Change', type: 'stat_card', variant: 'warning' },
          { label: 'Refactored snippets/size-modal.liquid', type: 'text', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Executives cannot tell if +0.24% is worth $5,000 or $500,000.',
          'No mention of eligible traffic scope or contribution margin.',
          'Fails to show downside risk or next 30-day roadmap.',
        ],
      },
      optimized: {
        title: '1-Page C-Suite ROI Summary',
        tag: 'After',
        description: 'Leads with scoped dollars, conservative CI ranges, and guardrail health.',
        elements: [
          { label: '+$336k to +$840k Annualized Revenue', subtext: 'Scoped to $8.4M Mobile PDP traffic', type: 'stat_card', variant: 'success', highlight: true },
          { label: '3.1x Conservative CM2 Margin ROI', type: 'badge', variant: 'success' },
          { label: 'Guardrails: LCP 1.9s • Returns Flat', type: 'pill', variant: 'info' },
        ],
        critiqueOrBenefits: [
          'Scoped strictly to eligible mobile revenue for instant CFO credibility.',
          'Conservative lower bound protects trust if post-launch variance occurs.',
          'Pairs before/after mobile visuals with a clear next-sprint ask.',
        ],
      },
      keyTakeaways: [
        'Always lead with scoped annualized dollars and margin before mentioning p-values.',
        'Present Conservative, Base, and Upside scenarios using confidence intervals.',
        'Confirm guardrail health (speed, returns, margin) to remove executive risk.',
      ],
      developerNotes: 'Export clean test metrics (eligible sessions, RPS, confidence interval bounds) directly from your experimentation platform or BigQuery/GA4 view into a reusable 1-page slide template.',
    },
    mistakes: [
      'Opening executive reviews with z-scores, p-values, and code details instead of scoped financial impact.',
      'Multiplying a single-device or single-page test lift across total company revenue.',
      'Promising an exact point-estimate dollar figure without showing confidence-interval ranges or contribution margin.',
    ],
    checklist: [
      'Lead Slide 1 with scoped Annualized Revenue Impact and Contribution Margin ROI.',
      'Show Conservative, Base, and Upside scenarios rather than a single guaranteed number.',
      'Include side-by-side mobile before/after screenshots for every major test.',
      'Confirm guardrail metrics (Core Web Vitals, refunds, margin) are healthy.',
    ],
    furtherReading: [
      { title: 'CXL: How To Communicate A/B Test Results To Stakeholders', url: 'https://cxl.com/blog/communicating-ab-test-results-stakeholders/' },
      { title: 'CXL: How Can We Really Measure The ROI of Optimization?', url: 'https://cxl.com/blog/measuring-roi-optimization/' },
    ],
    simpleEnglish: {
      coreIdea: 'Executives fund results they can see on a profit-and-loss statement. Translate every A/B test into scoped dollars, conservative ranges, and protected margin.',
      simplifiedTerms: [
        {
          term: 'Annualized Revenue Impact',
          simpleMeaning: 'How much extra revenue a winning test is projected to bring in over a full 12 months on the traffic it actually touches.',
          analogy: 'Like calculating how much a $50/week raise adds up to over a full 52-week year.',
        },
        {
          term: 'Confidence Interval',
          simpleMeaning: 'The realistic low-to-high range where the true lift likely sits, rather than one single guess.',
          analogy: 'Like a weather forecast saying "between 2 and 5 inches of snow" instead of promising "exactly 3.4 inches."',
        },
        {
          term: 'Eligible Revenue',
          simpleMeaning: 'Only the slice of store sales that actually experienced the test (for example, mobile shoppers only).',
          analogy: 'If you remodel only the drive-thru lane, you measure the sales lift at the drive-thru, not inside the dining room.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Lead with money, ROI, and risk — put statistics and code in the appendix.' },
        { heading: 'The Annualized Revenue Impact formula (worked example)', simpleSummary: 'Multiply relative RPS or CVR lift strictly by eligible annual revenue.' },
        { heading: 'Presenting confidence intervals (Conservative, Base, Upside)', simpleSummary: 'Use a 3-scenario table with CM2 margin so CFOs trust your forecast.' },
        { heading: 'The 1-page Executive Summary blueprint', simpleSummary: 'Structure every review into 5 scannable blocks readable in under 2 minutes.' },
        { heading: 'Common traps when pitching to leadership', simpleSummary: 'Avoid double-counting overlapping lifts, claiming seasonal spikes, or hiding speed ROI.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Review the 5 habits and calculate conservative CM2 profit for a mobile cart test.' },
      ],
      keyTakeaway: 'When you present conservative, scoped dollar impact and margin ROI, you stop looking like a cost center and become a strategic growth partner.',
    },
    deepDive: {
      title: 'Executive Finance Alignment & Holdout Verification',
      overview: 'At enterprise scale, finance teams often question whether summed A/B test wins truly appear in top-line bank deposits. Senior CRO leaders bridge this gap by combining scoped annualized projections with periodic holdout validation and contribution-margin reporting.',
      realWorldScenario: 'A CRO agency was about to lose a $12k/month retainer because the client’s new CFO doubted their "42% cumulative CVR lift" slide (which had naively added 8 overlapping PDP tests). By auditing eligible traffic slices, applying a 60% realization discount, and tying wins directly to CM2 dollars, the agency rebuilt trust and expanded to a 12-month contract.',
      technicalPlaybook: [
        'Pull eligible session and revenue baselines directly from Shopify Analytics or GA4 filtered to the exact device, market, and page template tested.',
        'Compute 95% confidence intervals on Revenue Per Session (using bootstrap or t-test methods) rather than only conversion rate.',
        'Apply a conservative realization factor (50%–70%) and multiply by store CM2 margin % to present net profit impact.',
        'Track a rolling 12-month "Verified Program Ledger" separating confirmed wins, prevented losses, and active V2 iterations.',
        'Schedule a 15-minute pre-brief with the finance or analytics lead before quarterly board meetings so there are zero surprises on the numbers.',
      ],
      clientPitchTip: 'Tell the CFO: "We intentionally discount our test projections to the conservative end of the confidence interval. We would rather beat our forecast in your P&L than ever overpromise on a slide."',
    },
  },

  // =========================================================================
  // LESSON 4: m24-l5 — End-to-End Shopify Plus CRO Architecture
  // =========================================================================
  {
    id: 'm24-l5',
    moduleId: 'module-24',
    slug: 'masterclass-shopify-plus-cro-architecture-end-to-end',
    title: 'Masterclass: End-to-End Shopify Plus CRO Architecture (Liquid, Section Rendering, Functions & Checkout UI)',
    estimatedMinutes: 45,
    objectives: [
      'Unify all 4 modern Shopify execution layers: Server-Rendered Liquid, Bundled Section Rendering API, Shopify Functions, and Preact Checkout UI Extensions.',
      'Choose the right Shopify layer for each funnel stage to achieve zero page reloads and fast Core Web Vitals.',
      'Build a complete Add-to-Cart -> Slide-Out Drawer -> Automatic Discount Function -> Checkout UI pipeline.',
      'Avoid retired legacy patterns (Shopify Scripts, checkout.liquid, and Thank You Additional Scripts) in late-2026 builds.',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Think of a modern Shopify Plus store like a four-story restaurant designed for speed.
- **Floor 1 (Server-Rendered Liquid)** is the dining room you walk into — everything is already set on the table the instant you open the door, with zero waiting.
- **Floor 2 (AJAX Cart & Bundled Section Rendering)** is the dumbwaiter elevator — when you order a dessert, only that plate updates in a fraction of a second without resetting the whole table.
- **Floor 3 (Shopify Functions)** is the kitchen’s automated pricing computer — it calculates bundle discounts, free shipping, and validation rules securely in milliseconds where nobody can tamper with them.
- **Floor 4 (Checkout UI Extensions & Web Pixels)** is the armored cashier desk — it shows custom trust guarantees and sends privacy-safe purchase tracking without letting random scripts touch credit card fields.

In late 2026, legacy shortcuts are gone: **Shopify Scripts** stopped executing on **June 30, 2026**, \`checkout.liquid\` is long retired, and **Thank You / Order Status Additional Scripts** were sunset on **August 28, 2025** (Plus) and **August 26, 2026** (Non-Plus). Mastering all four modern layers is now mandatory for every serious Shopify CRO architect.`,
        callout: {
          type: 'shopify',
          text: 'Architectural Golden Rule: Never calculate discounts or shipping rules in client-side theme JavaScript. Always enforce them in Shopify Functions so Shop Pay, Apple Pay, and Checkout show the exact same totals.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Which Shopify layer should enforce an automatic "Spend $125, get 15% off" rule so it works identically in the cart, Checkout, and Shop Pay?',
          options: [
            'Client-side jQuery inside theme.liquid',
            'Legacy Ruby Shopify Scripts',
            'Shopify Functions (Discount Function API)',
            'A Web Pixel inside Customer Events',
          ],
          correctIndex: 2,
          explanation: 'Shopify Functions run compiled WebAssembly (Wasm) directly inside Shopify’s backend checkout engine, replacing retired Ruby Shopify Scripts and working natively across Checkout and accelerated wallets.',
          hint: 'Which layer runs secure backend pricing logic inside Shopify’s checkout engine?',
        },
      },
      {
        heading: 'Mapping the 4 modern Shopify layers (2026 edition)',
        body: `Choosing the wrong layer is the #1 source of slow pages, layout flicker, and broken checkout totals. Use this exact architecture map:

1. **Layer 1 — Edge-Cached Server Liquid (Homepage, Collection, PDP Initial Paint):**
   Renders clean HTML5, product media, pricing, and structured data straight from Shopify’s servers (including nested **Horizon-era theme blocks**). Goal: sub-2.5s LCP and zero layout shift (CLS <= 0.1).
2. **Layer 2 — AJAX Cart & Bundled Section Rendering API (PDP Add-to-Cart, Slide-Out Cart Drawer, Collection Filters):**
   Mutates cart state via \`POST /cart/add.js\` (or \`/cart/change.js\`) and asks Shopify to re-render up to **5 Liquid sections** in the exact same HTTP roundtrip — zero page reloads.
3. **Layer 3 — Shopify Functions (Wasm Backend Logic):**
   Runs compiled Rust or JavaScript-to-Wasm in milliseconds inside Shopify’s checkout engine. Uses the unified **Discount Function API** (\`cart.lines.discounts.generate.run\` and \`cart.delivery-options.discounts.generate.run\`), plus **Cart Transform** (bundles), **Delivery Customization**, **Payment Customization**, and **Cart & Checkout Validation**.
4. **Layer 4 — Checkout UI Extensions & Web Pixels API (Checkout, Thank You, Order Status):**
   Since API \`2025-10\` (current \`2026-10\`), UI extensions use **Preact** and **Polaris web components** (\`<s-banner>\`, \`<s-text>\`, \`<s-stack>\`) with a strict **64KB gzip bundle limit** per extension. Analytics and conversion tracking run in the sandboxed **Web Pixels API** (\`checkout_completed\`, etc.).`,
        callout: {
          type: 'note',
          text: 'Shopify blocks deploying extensions targeting legacy React-based API versions (2025-07 or older). All new Checkout UI extensions must use Preact + Polaris web components (s-* tags) and stay under the 64KB gzip cap.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'What is the modern tech stack and bundle-size constraint for Shopify Checkout UI Extensions in 2026?',
          options: [
            'jQuery inside checkout.liquid with no bundle limit',
            'Preact + Polaris web components (s-* tags) with a 64KB gzip limit per extension',
            'Full React + Redux inside Additional Scripts with a 500KB limit',
            'Server-rendered Ruby templates inside Script Editor',
          ],
          correctIndex: 1,
          explanation: 'Shopify shifted Checkout UI Extensions from legacy React to Preact and framework-agnostic Polaris web components (s-* tags) enforced by a 64KB gzip budget via Shopify CLI.',
          hint: 'Think of the lightweight framework and custom element prefix (s-*) Shopify enforces now.',
        },
      },
      {
        heading: 'Worked example: Zero-reload Add-to-Cart with Bundled Section Rendering',
        body: `A slow cart flow kills mobile momentum. Many older themes still make **two sequential network requests** when a user taps "Add to Cart": first \`POST /cart/add.js\`, then \`GET /cart.js\` or a separate section fetch. On 4G mobile, that doubles wait time.

With **Bundled Section Rendering**, you pass the \`sections\` list directly inside \`POST /cart/add.js\` (up to 5 section IDs). Shopify adds the item, renders the updated Liquid sections with the new cart state, and sends both the JSON and fresh HTML back in **one single roundtrip**:`,
        code: `// Production Zero-Reload Add-to-Cart + Slide-Out Drawer Update
async function addToCartWithBundledSections(variantId, quantity = 1, properties = {}) {
  const submitBtn = document.querySelector('[data-atc-button]');
  submitBtn?.setAttribute('aria-busy', 'true');

  try {
    const response = await fetch(window.Shopify.routes.root + 'cart/add.js', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        items: [{ id: Number(variantId), quantity, properties }],
        // Request up to 5 server-rendered sections in the same roundtrip
        sections: ['cart-drawer', 'header-cart-count'],
        sections_url: window.location.pathname,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.description || 'Unable to add item to cart');
    }

    const result = await response.json();

    // Guard against null if a section ID is missing or renamed
    const drawerHtml = result.sections?.['cart-drawer'];
    const drawerContainer = document.getElementById('CartDrawerContainer');
    if (drawerContainer && drawerHtml) {
      const doc = new DOMParser().parseFromString(drawerHtml, 'text/html');
      const nextInner = doc.getElementById('CartDrawerContainer');
      drawerContainer.innerHTML = nextInner ? nextInner.innerHTML : drawerHtml;
    }

    const bubbleHtml = result.sections?.['header-cart-count'];
    const bubbleContainer = document.getElementById('HeaderCartBubble');
    if (bubbleContainer && bubbleHtml) {
      bubbleContainer.innerHTML = bubbleHtml;
    }

    document.body.classList.add('cart-drawer-open');
    return result;
  } finally {
    submitBtn?.removeAttribute('aria-busy');
  }
}`,
        language: 'javascript',
        callout: {
          type: 'tip',
          text: 'Always guard with `if (result.sections?.["cart-drawer"])` — if a section ID does not exist, Shopify returns `null` for that key instead of throwing an HTTP error.',
        },
        practice: {
          type: 'code',
          question: 'In Bundled Section Rendering with POST /cart/add.js, what is the maximum number of section IDs you can request in a single payload, and what happens if one ID is misspelled?',
          options: [
            'Up to 5 sections; a misspelled section ID returns null for that key without failing the whole cart add.',
            'Up to 2 sections; a misspelled section ID crashes the entire /cart/add.js request with a 500 error.',
            'Unlimited sections; Shopify auto-corrects misspelled section IDs.',
            'Only 1 section; you must call /cart.js separately for the header bubble.',
          ],
          correctIndex: 0,
          explanation: 'Shopify’s Bundled Section Rendering supports up to 5 section IDs per cart mutation and safely returns null for any missing section key so you can guard it cleanly in JS.',
          hint: 'Remember the 5-section cap and the null-guard check in the code above.',
        },
      },
      {
        heading: 'Worked example: Syncing Cart Drawer tiers to Functions & Checkout UI',
        body: `High-converting Shopify stores pair a multi-tier cart progress bar (for example: Tier 1 = \$75 Free Express Shipping; Tier 2 = \$125 Automatic 15% Bundle Savings) with backend automation so shoppers **never have to type a promo code**.

Here is how to keep all three surfaces 100% synchronized from a **single source of truth**:
1. **Single source of truth:** Store the thresholds in a Shop Metafield (\`shop.metafields.cro.reward_tiers.value\`) so merchandisers edit numbers in one place.
2. **Cart Drawer (Liquid):** Read \`cart.total_price\` against that metafield to render the live progress bar:
3. **Checkout Engine (Shopify Function):** Read the exact same metafield inside your Discount Function (\`cart.lines.discounts.generate.run\`) so the 15% discount applies automatically the instant the cart crosses \$125.
4. **Checkout UI Extension (Preact + Polaris):** Mirror the unlocked reward banner inside Checkout using \`<s-banner>\` so Shop Pay and Express Checkout buyers see the confirmation too.`,
        code: `{% comment %} snippets/cart-reward-tiers.liquid — Single-Source Metafield Pattern {% endcomment %}
{% assign tiers = shop.metafields.cro.reward_tiers.value %}
{% assign tier_shipping_cents = tiers.shipping_cents | default: 7500 %}
{% assign tier_discount_cents = tiers.discount_cents | default: 12500 %}
{% assign current_cents = cart.total_price %}

{% if current_cents < tier_shipping_cents %}
  {% assign remaining = tier_shipping_cents | minus: current_cents | money_without_trailing_zeros %}
  {% assign pct = current_cents | times: 100 | divided_by: tier_discount_cents %}
  {% assign message = 'Add <strong>' | append: remaining | append: '</strong> more for <strong>FREE Express Shipping</strong>' %}
{% elsif current_cents < tier_discount_cents %}
  {% assign remaining = tier_discount_cents | minus: current_cents | money_without_trailing_zeros %}
  {% assign pct = current_cents | times: 100 | divided_by: tier_discount_cents %}
  {% assign message = '✓ Free Shipping unlocked! Add <strong>' | append: remaining | append: '</strong> more for <strong>15% OFF</strong>' %}
{% else %}
  {% assign pct = 100 %}
  {% assign message = 'Unlocked: <strong>FREE Express Shipping + 15% Automatic Savings</strong>' %}
{% endif %}

<div class="cart-tier-tracker" role="region" aria-label="Cart Rewards Progress">
  <p class="cart-tier-tracker__copy">{{ message }}</p>
  <div class="cart-tier-tracker__bar">
    <div class="cart-tier-tracker__fill" style="width: {{ pct | at_most: 100 }}%;"></div>
  </div>
</div>`,
        language: 'liquid',
        callout: {
          type: 'shopify',
          text: 'Pairing a Liquid progress bar with an automatic Discount Function removes manual coupon friction and ensures shoppers never lose their discount when tapping Shop Pay.',
        },
        practice: {
          type: 'scenario',
          question: 'A store advertises "Spend $125 for 15% off" in the cart drawer, but shoppers have to remember and type code SAVE15 at checkout. What architectural upgrade fixes this friction cleanly?',
          options: [
            'Make the font size of SAVE15 bigger inside the cart drawer.',
            'Store the $125 threshold in a Shop Metafield and enforce the 15% discount automatically using a Shopify Discount Function.',
            'Inject a JavaScript snippet into checkout.liquid to auto-type SAVE15.',
            'Redirect shoppers to a separate landing page before checkout.',
          ],
          correctIndex: 1,
          explanation: 'A Shopify Discount Function reading the same Shop Metafield applies the 15% discount automatically across Checkout, Shop Pay, and Apple Pay with zero manual typing.',
          hint: 'How do you eliminate manual promo codes while keeping cart and checkout thresholds synchronized?',
        },
      },
      {
        heading: 'Common traps in Shopify Plus architecture',
        body: `Even experienced developers fall into these four traps when building CRO features on Shopify:

- **Trap 1 — Hardcoding thresholds in 4 separate files:** If Marketing changes Free Shipping from \$75 to \$85 for Q4 and you hardcoded \`7500\` in the header bar, PDP, cart drawer, and Function separately, shoppers see conflicting promises and abandon checkout. Always use a Shop Metafield or Theme Setting.
- **Trap 2 — Relying on retired tracking scripts:** After the August 2026 sunset of Thank You / Order Status Additional Scripts, legacy pasted pixels silently stopped firing. Audit every client store’s **Customer Events (Web Pixels API)** to confirm \`checkout_completed\` fires cleanly with consent mode.
- **Trap 3 — Bloating the storefront with third-party cart apps:** Many drag-and-drop cart drawer apps load 300KB+ of client-side JavaScript, delaying Interaction to Next Paint (INP) and causing visible cart flicker. Native Liquid + Bundled Section Rendering is faster, cheaper, and easier to A/B test.
- **Trap 4 — Skipping multi-currency (Shopify Markets) math:** Always test your progress bar and Functions in EUR, GBP, and CAD if the brand sells internationally, using \`cart.currency\` and Market-aware pricing.`,
        callout: {
          type: 'warning',
          text: 'If a client complains that Google Ads or Meta conversion tracking suddenly dropped after August 2026, check whether their store still relied on retired Order Status "Additional Scripts" instead of the Web Pixels API.',
        },
        practice: {
          type: 'scenario',
          question: 'A non-Plus Shopify merchant notices their custom conversion tracking snippet on the Thank You page stopped firing after August 26, 2026. What is the modern replacement?',
          options: [
            'Re-paste the snippet into checkout.liquid.',
            'Migrate tracking to Shopify Customer Events using the sandboxed Web Pixels API (subscribing to checkout_completed).',
            'Move the tracking snippet into the product description.',
            'Install a legacy ScriptTag with display_scope set to order_status.',
          ],
          correctIndex: 1,
          explanation: 'Shopify retired Thank You / Order Status Additional Scripts and order_status ScriptTags. The Web Pixels API in Customer Events is the official, privacy-safe replacement.',
          hint: 'Which Shopify API handles sandboxed conversion telemetry on checkout completion?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Keep the 4-layer Shopify CRO stack crystal clear:
- **Layer 1 (Server Liquid):** Fast initial paint (LCP <= 2.5s) and clean semantic HTML using modern theme blocks.
- **Layer 2 (Bundled Section Rendering):** Single-roundtrip \`POST /cart/add.js\` updating up to 5 sections with zero page reload.
- **Layer 3 (Shopify Functions):** Sub-5ms Wasm backend logic for automatic discounts, bundles, shipping, and validation (replacing retired Shopify Scripts).
- **Layer 4 (Checkout UI Extensions & Web Pixels):** Preact + Polaris web components (< 64KB gzip) and sandboxed conversion tracking (replacing \`checkout.liquid\` and Additional Scripts).
- **One source of truth:** Drive thresholds from a single Shop Metafield across cart, Function, and Checkout.

**Try it yourself (15-minute exercise):**
Open any Shopify store in Chrome DevTools -> **Network** tab -> filter by **Fetch/XHR**. Click "Add to Cart" on a product. Inspect the request to \`/cart/add.js\`: does it include a \`sections\` parameter in the request payload, or does it fire a second separate request afterward? Note one concrete speed improvement you would pitch to the store’s dev team.`,
        practice: {
          type: 'multiple-choice',
          question: 'When inspecting a store’s Network tab during an Add-to-Cart click, what pattern indicates a well-architected zero-reload Shopify cart?',
          options: [
            'A full HTTP 302 redirect to /cart that reloads all CSS and JavaScript.',
            'A single POST /cart/add.js request containing a sections array that returns both cart JSON and fresh HTML fragments.',
            'Five sequential GET requests to third-party app servers before the drawer opens.',
            'A client-side script that reloads window.location after adding the item.',
          ],
          correctIndex: 1,
          explanation: 'Bundling section IDs inside POST /cart/add.js cuts roundtrips in half and updates the cart drawer and header count instantaneously.',
          hint: 'How many network roundtrips does Bundled Section Rendering need?',
        },
      },
    ],
    visualExample: {
      badge: 'Shopify Plus Architecture',
      title: 'Zero-Reload Cart & Automatic Function Pipeline',
      brandScenario: 'A Shopify Plus brand upgrading from a slow third-party cart app + manual promo codes to native 4-layer architecture.',
      hypothesis: 'Replacing sequential AJAX calls and manual coupon codes with Bundled Section Rendering + a Discount Function cuts mobile cart latency and removes checkout coupon friction.',
      visualType: 'cart',
      metrics: [
        { label: 'ATC-to-Drawer Open Latency (4G)', before: '920ms (2 calls)', after: '380ms (1 call)', lift: '-59% wait', isPositive: true },
        { label: 'Third-Party Cart JS Weight', before: '280 KB', after: '14 KB native', lift: '-95% JS', isPositive: true },
        { label: 'Manual Promo Code Friction', before: 'Required typing', after: 'Auto Function', lift: 'Zero typing', isPositive: true },
      ],
      baseline: {
        title: 'Legacy Multi-Call Cart + Manual Code',
        tag: 'Before',
        description: 'Sequential network requests, heavy third-party JS, and hardcoded thresholds.',
        elements: [
          { label: 'POST /cart/add.js -> wait -> GET /cart.js', type: 'alert', variant: 'danger' },
          { label: 'Use code SAVE15 at checkout!', type: 'badge', variant: 'warning' },
          { label: '3rd-Party App Bundle (280KB JS)', type: 'pill', variant: 'danger' },
        ],
        critiqueOrBenefits: [
          'Two network roundtrips make the cart feel sluggish on mobile 4G.',
          'Shoppers forget SAVE15 or leave to search Google for better codes.',
          'Hardcoded shipping threshold drifts out of sync during sales.',
        ],
      },
      optimized: {
        title: 'Native 4-Layer Shopify Plus Stack',
        tag: 'After',
        description: 'Single-call Bundled Section Rendering + Metafield-driven Discount Function + Preact Checkout banner.',
        elements: [
          { label: 'Single POST /cart/add.js + sections[]', type: 'badge', variant: 'success', highlight: true },
          { label: 'Auto 15% Discount via Shopify Function', type: 'progress', variant: 'success' },
          { label: 'Preact <s-banner> Confirmation in Checkout', type: 'pill', variant: 'info' },
        ],
        critiqueOrBenefits: [
          'Cart drawer and header bubble update in one roundtrip.',
          'Same Shop Metafield drives Liquid bar, Wasm Function, and Checkout UI.',
          'Works seamlessly inside Shop Pay and Apple Pay.',
        ],
      },
      keyTakeaways: [
        'Use Bundled Section Rendering (up to 5 sections) inside POST /cart/add.js.',
        'Enforce tiered discounts in Shopify Functions, never in client-side theme JS.',
        'Use Preact + Polaris web components (< 64KB gzip) for Checkout UI extensions.',
      ],
      developerNotes: 'Configure shop.metafields.cro.reward_tiers as JSON so Liquid, the Discount Function GraphQL input query, and the Checkout UI Extension all read the same thresholds.',
    },
    mistakes: [
      'Making two sequential fetch calls (/cart/add.js followed by /cart.js) instead of using Bundled Section Rendering.',
      'Requiring shoppers to memorize and manually type a promo code for an offer advertised in the cart drawer.',
      'Relying on retired Shopify Scripts or Thank You Additional Scripts instead of Shopify Functions and the Web Pixels API.',
    ],
    checklist: [
      'Use Bundled Section Rendering (up to 5 sections) inside POST /cart/add.js with null guards.',
      'Store reward thresholds in a single Shop Metafield shared by Liquid, Functions, and Checkout UI.',
      'Build Checkout UI Extensions with Preact + Polaris web components under the 64KB gzip cap.',
      'Verify conversion tracking runs via the sandboxed Web Pixels API (Customer Events).',
    ],
    furtherReading: [
      { title: 'Shopify Dev: Ajax Cart API & Bundled Section Rendering', url: 'https://shopify.dev/docs/api/ajax/reference/cart#bundled-section-rendering' },
      { title: 'Shopify Dev: Discount Function API', url: 'https://shopify.dev/docs/api/functions/latest/discount' },
      { title: 'Shopify Dev: Checkout UI Extensions & Web Pixels API', url: 'https://shopify.dev/docs/api/checkout-ui-extensions' },
    ],
    simpleEnglish: {
      coreIdea: 'Modern Shopify CRO runs on 4 connected layers: fast Liquid pages, single-call Bundled Section Rendering, automatic backend Functions, and lightweight Preact Checkout extensions.',
      simplifiedTerms: [
        {
          term: 'Bundled Section Rendering',
          simpleMeaning: 'Asking Shopify to add an item to the cart and return freshly updated HTML sections in one single network request.',
          analogy: 'Like ordering dinner and asking for the check at the same time so the waiter makes one trip instead of two.',
        },
        {
          term: 'Shopify Functions',
          simpleMeaning: 'Fast, secure backend code (compiled to WebAssembly) that runs custom discount, shipping, and validation rules inside Shopify Checkout.',
          analogy: 'Like an automatic cash register that applies the exact bundle discount without the cashier typing codes.',
        },
        {
          term: 'Web Pixels API',
          simpleMeaning: 'Shopify’s secure sandbox for sending analytics and ad-conversion events (like checkout_completed) without touching sensitive checkout fields.',
          analogy: 'Like a one-way security camera that counts completed sales without ever seeing inside the cash drawer.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Understand how the 4 Shopify layers work together now that legacy Scripts and Additional Scripts are retired.' },
        { heading: 'Mapping the 4 modern Shopify layers (2026 edition)', simpleSummary: 'Match each funnel stage to Liquid, Bundled Section Rendering, Functions, or Preact Checkout UI.' },
        { heading: 'Worked example: Zero-reload Add-to-Cart with Bundled Section Rendering', simpleSummary: 'Use one POST /cart/add.js request with a sections array and null guards.' },
        { heading: 'Worked example: Syncing Cart Drawer tiers to Functions & Checkout UI', simpleSummary: 'Share one Shop Metafield across your cart bar, Discount Function, and Checkout banner.' },
        { heading: 'Common traps in Shopify Plus architecture', simpleSummary: 'Avoid hardcoded thresholds, retired tracking scripts, bloated cart apps, and missing currency checks.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Inspect a live Shopify store’s /cart/add.js network call in Chrome DevTools.' },
      ],
      keyTakeaway: 'Keep presentation in Liquid, cart updates in Bundled Section Rendering, pricing rules in Shopify Functions, and checkout UI/tracking in Preact Extensions + Web Pixels.',
    },
    deepDive: {
      title: 'Unifying Cart-to-Checkout State Without Theme Debt',
      overview: 'The biggest technical failure mode on scaling Shopify Plus stores is fragmented business logic: a third-party app controls the cart bar, an old discount code handles checkout, and a separate script tracks conversions. Consolidating onto native Shopify primitives cuts page weight, eliminates race conditions, and makes A/B testing dramatically cleaner.',
      realWorldScenario: 'A $25M/year DTC brand had 3 apps fighting over their cart drawer and checkout discounts, causing a 1.1s mobile cart delay and broken Shop Pay totals. Rebuilding on native Liquid + Bundled Section Rendering + a single Discount Function cut cart JS by 90%, lifted mobile checkout completion, and saved $1,400/month in app fees.',
      technicalPlaybook: [
        'Audit installed apps and Network tab payloads on PDP and Cart to identify redundant client-side cart/upsell scripts.',
        'Define a typed Shop Metafield JSON schema for shipping and discount thresholds so merchandisers control offers without code deploys.',
        'Implement POST /cart/add.js and /cart/change.js with bundled sections (max 5) and accessible focus/ARIA state management.',
        'Deploy a Discount Function targeting cart.lines.discounts.generate.run (and delivery options if needed) compiled to Wasm.',
        'Mirror the reward confirmation in Checkout with a Preact + Polaris (<s-banner>) extension under 64KB gzip and verify checkout_completed in Web Pixels.',
      ],
      clientPitchTip: 'Tell the merchant: "Moving your cart and bundle discounts onto native Shopify Functions and Section Rendering makes your store faster on mobile, works natively inside Shop Pay, and removes monthly app bloat."',
    },
  },

  // =========================================================================
  // LESSON 5: m24-l6 — Full-Funnel Unit Economics & Contribution Margin
  // =========================================================================
  {
    id: 'm24-l6',
    moduleId: 'module-24',
    slug: 'masterclass-unit-economics-contribution-margin-ltv-cac',
    title: 'Masterclass: Full-Funnel Unit Economics, Contribution Margin (CM1/CM2/CM3) & LTV:CAC',
    estimatedMinutes: 40,
    objectives: [
      'Calculate the complete ecommerce P&L hierarchy: Net Sales, CM1, CM2, and CM3 (Net Contribution Margin).',
      'Use Contribution Margin Per Session (CMPS) to judge pricing, bundle, and free-shipping A/B tests accurately.',
      'Prove mathematically why multi-pack bundles multiply per-order profit even with a 10% customer discount.',
      'Connect CRO improvements in CVR and AOV directly to a brand’s Break-Even CAC ceiling and paid ad scale.',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine two lemonade stands on the same street.
- Stand A sells 100 cups at \$2.00 each (\$200 in sales), but spends \$1.80 per cup on fancy glass bottles and delivery. Stand A keeps only **\$20**.
- Stand B sells 80 cups at \$3.00 each (\$240 in sales) and spends \$1.00 per cup on simple cups and lemons. Stand B keeps **\$160**.

Stand A had a higher "conversion rate" (more buyers!), yet Stand B made **8 times more real profit**.

Online stores fall into this exact trap all the time. Anyone can double a Shopify store’s Conversion Rate tomorrow by offering 40% off and free overnight shipping — and bankrupt the business by Friday! That is why senior CRO practitioners do not optimize for raw Conversion Rate or even raw Gross Revenue alone. They optimize for **Contribution Margin** (the real profit left over from each order after paying variable costs).`,
        callout: {
          type: 'note',
          text: 'The Ultimate CRO Metric: Contribution Margin Per Session (CMPS) = Total CM2 Profit Dollars ÷ Total Store Sessions. Always use CMPS for price, discount, bundle, and shipping-threshold tests.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why can optimizing strictly for Conversion Rate (CVR) or Gross Revenue hurt a Shopify business during a pricing or free-shipping test?',
          options: [
            'Because deep discounts or free shipping can boost orders while shrinking the actual profit left after product, shipping, and payment costs.',
            'Because Shopify Analytics cannot track Conversion Rate and Revenue at the same time.',
            'Because higher conversion rates always cause Google to penalize Core Web Vitals.',
            'Because A/B testing tools only measure AOV, never CVR.',
          ],
          correctIndex: 0,
          explanation: 'A promotion that raises CVR while eroding margin can produce more orders that each make less (or negative) profit. Measuring Contribution Margin Per Session (CMPS) prevents unprofitable "wins."',
          hint: 'Think back to Lemonade Stand A vs. Lemonade Stand B.',
        },
      },
      {
        heading: 'The 3 tiers of Contribution Margin (CM1, CM2, CM3)',
        body: `To speak fluently with store founders and CFOs, memorize the four lines of an ecommerce order Profit & Loss (P&L) waterfall:

1. **Net Sales** = Gross Revenue − Discounts − Returns & Refunds.
2. **CM1 (Gross Product Margin)** = Net Sales − **COGS** (Cost of Goods Sold: manufacturing, product packaging, inbound freight/duties).
3. **CM2 (Order Contribution Margin)** = CM1 − **Variable Order Fulfillment Costs** (3PL pick-and-pack fees, outbound shipping postage, and payment processing fees).
   *Current Shopify Payments online credit card baselines:* Basic **2.9% + \$0.30**, Grow **2.7% + \$0.30**, Advanced **2.5% + \$0.30**, Shopify Plus **2.25% + \$0.30** (note: corporate/international cards or third-party gateways add surcharges).
4. **CM3 (Net Marketing Contribution Margin)** = CM2 − **Paid Acquisition Spend** (Meta, Google, TikTok, influencer ad spend).

**Why CRO is so powerful here:** Fixed overhead (rent, salaries, Shopify subscription) does not go up when your A/B test converts 15% more visitors. And when a bundle lifts AOV without needing a second shipping box, almost every extra dollar of **CM2** flows straight to **CM3** bottom-line profit!`,
        callout: {
          type: 'tip',
          text: 'Always ask the merchant for their average COGS %, 3PL/shipping cost per order, Shopify plan processing rate, and refund rate before designing any pricing or free-shipping test.',
        },
        practice: {
          type: 'calculation',
          question: 'An order has $100 Net Sales, $25 COGS, $8 shipping + 3PL pick/pack, and $3 payment processing fees. What are CM1 and CM2?',
          options: [
            'CM1 = $75, CM2 = $64',
            'CM1 = $64, CM2 = $75',
            'CM1 = $89, CM2 = $64',
            'CM1 = $75, CM2 = $67',
          ],
          correctIndex: 0,
          explanation: 'CM1 = Net Sales ($100) - COGS ($25) = $75. CM2 = CM1 ($75) - Fulfillment ($8) - Payment Fees ($3) = $64.',
          hint: 'Subtract COGS first for CM1, then subtract shipping/3PL and payment fees for CM2.',
        },
      },
      {
        heading: 'Worked example: Why multi-pack bundles multiply CM2 profit',
        body: `Let us run the real math on an **illustrative example** for a Shopify skincare brand selling a daily cleanser for **\$40** (on Shopify Grow plan, rounded to ~2.7% + \$0.30 processing):

**Single-Unit Order (\$40):**
- Net Sales: \$40.00
- COGS (1 unit): −\$8.00 → **CM1 = \$32.00**
- 3PL Pick/Pack + Shipping Postage: −\$7.50
- Shopify Payments Fee (2.7% + \$0.30): −\$1.38
- **Single-Unit CM2 Profit:** \`\$40.00 - \$8.00 - \$7.50 - \$1.38 = \$23.12\` (57.8% CM2)

**2-Pack Bundle ("Buy 2, Save 10%" = \$72):**
- Net Sales: \$72.00
- COGS (2 units): −\$16.00 → **CM1 = \$56.00**
- 3PL Pick/Pack + Shipping Postage (same box, tiny extra weight!): −\$8.00
- Shopify Payments Fee (2.7% + \$0.30): −\$2.24
- **2-Pack CM2 Profit:** \`\$72.00 - \$16.00 - \$8.00 - \$2.24 = \$45.76\` (63.6% CM2!)

Look at that magic: even after giving the shopper a **10% discount**, the brand’s net CM2 dollar profit nearly **doubled** (from \$23.12 to \$45.76) because shipping postage and the fixed \$0.30 transaction fee were paid only once!

Here is a runnable TypeScript helper you can use to compute **CM2** and **CMPS** for any A/B test variant:`,
        code: `// Full-Funnel Contribution Margin (CM2 & CMPS) Calculator for A/B Tests
export interface VariantEconomicsInput {
  sessions: number;
  orders: number;
  grossRevenue: number;
  discounts: number;
  refundRatePct: number;
  cogsPerOrder: number;
  shippingAnd3plPerOrder: number;
  paymentGatewayPct: number;   // e.g., 2.7 for Shopify Grow, 2.25 for Plus
  paymentGatewayFixed: number; // e.g., 0.30
}

export function calculateVariantContributionMargin(v: VariantEconomicsInput) {
  // 1. Net Sales after discounts and expected returns
  const netSales = (v.grossRevenue - v.discounts) * (1 - v.refundRatePct / 100);

  // 2. CM1 (Gross Product Margin)
  const totalCogs = v.orders * v.cogsPerOrder;
  const cm1 = netSales - totalCogs;

  // 3. CM2 (Order Contribution Margin after fulfillment & payment fees)
  const totalFulfillment = v.orders * v.shippingAnd3plPerOrder;
  const totalPaymentFees =
    netSales * (v.paymentGatewayPct / 100) + v.orders * v.paymentGatewayFixed;
  const cm2 = cm1 - totalFulfillment - totalPaymentFees;

  // 4. Per-session efficiency metrics
  const cmPerSession = cm2 / v.sessions;
  const rps = netSales / v.sessions;

  return {
    cvrPct: ((v.orders / v.sessions) * 100).toFixed(2) + '%',
    aov: '$' + (netSales / v.orders).toFixed(2),
    rps: '$' + rps.toFixed(2),
    cm2Total: '$' + Math.round(cm2).toLocaleString(),
    cmPerSession: '$' + cmPerSession.toFixed(2),
  };
}`,
        language: 'javascript',
        callout: {
          type: 'shopify',
          text: 'Notice how the function deducts `refundRatePct` before calculating CM1. An aggressive upsell that spikes returns will immediately show its true lower CMPS.',
        },
        practice: {
          type: 'code',
          question: 'In the TypeScript function above, why does `totalPaymentFees` include both a percentage of `netSales` AND `v.orders * v.paymentGatewayFixed`?',
          options: [
            'Because Shopify Payments charges a percentage rate plus a fixed per-transaction fee (e.g., $0.30) on every order.',
            'Because Shopify charges a fixed fee for every session on the store.',
            'Because fixed fees are only paid when a customer requests a refund.',
            'Because COGS is always $0.30 per order.',
          ],
          correctIndex: 0,
          explanation: 'Online credit card processing combines a percentage fee (2.25%–2.9% depending on Shopify plan) with a fixed $0.30 per order, so both must be subtracted to get accurate CM2.',
          hint: 'Look at the Shopify Payments fee format: e.g., 2.7% + $0.30.',
        },
      },
      {
        heading: 'How CRO raises the CAC ceiling and unlocks ad scale',
        body: `Many teams treat Paid Media (Meta/Google Ads) and CRO as separate worlds. In reality, **CRO controls how much a brand can afford to bid for customers**.

Define **Break-Even First-Order CAC** (Customer Acquisition Cost — the ad spend required to win one new buyer):
\`Break-Even First-Order CAC = AOV × CM2 Margin %\`

Look at this **illustrative example**:
- **Before CRO:** AOV = \$80, CM2 Margin = 60% → **Break-Even CAC = \$48**.
  If Meta ads currently cost **\$52** per new customer, the brand **loses \$4** on every first order and has to cap ad spend.
- **After CRO:** Your program lifts CVR from 2.0% to 2.5% (+25% relative lift) AND lifts AOV from \$80 to \$96 via a PDP 2-pack bundle (keeping CM2 at 60%):
  1. Because 25% more ad clicks buy, **effective Meta CAC drops by 20%** (from \$52 down to **\$41.60**!).
  2. Because AOV rose to \$96, **Break-Even CAC climbs from \$48.00 to \$57.60**.

In one quarter, the store flipped from **−\$4.00 loss per new buyer** to **+\$16.00 profit on Day 1** — before even counting 90-day repeat purchases (**LTV**, Lifetime Value)! That is how CRO turns a stagnant store into a scalable paid-media machine.`,
        callout: {
          type: 'tip',
          text: 'Check 90-day LTV:CAC alongside Day-1 CM3. A healthy DTC target is often 3:1 LTV:CAC over 12 months, with Day-1 CM2 covering at least 80%–100% of CAC so cash flow stays positive.',
        },
        practice: {
          type: 'calculation',
          question: 'A store has an AOV of $100 and a 55% CM2 margin. What is its Break-Even First-Order CAC?',
          options: [
            '$45.00',
            '$55.00',
            '$100.00',
            '$155.00',
          ],
          correctIndex: 1,
          explanation: 'Break-Even First-Order CAC = AOV × CM2 Margin % = $100 × 0.55 = $55.00. Spending more than $55 to acquire a first-time buyer produces negative Day-1 contribution margin.',
          hint: 'Multiply AOV by CM2 Margin %.',
        },
      },
      {
        heading: 'Common traps in ecommerce unit economics',
        body: `Watch out for three classic accounting mistakes during CRO experiments:

- **Trap 1 — Judging a Free-Shipping threshold test by Gross Revenue:** Lowering Free Shipping from \$75 to \$40 almost always boosts CVR and Gross Revenue. But if outbound shipping costs you \$8.50 per order on hundreds of \$45 orders, **CMPS often drops**. Always subtract actual shipping costs in your readout.
- **Trap 2 — Ignoring return rates on aggressive bundles or mystery boxes:** A mystery add-on might lift AOV by \$15 today and double customer support tickets and return shipping next month. Wait at least 14–30 days to verify return rates on major merchandising changes.
- **Trap 3 — Confusing ROAS with CM3 profit:** A 3.0× Return on Ad Spend (ROAS) sounds great on a 70% CM2 skincare brand — and loses money on a 25% CM2 electronics brand. Always translate ROAS targets into CM2 and CM3 dollars.`,
        callout: {
          type: 'warning',
          text: 'Never call a Free-Shipping or Sitewide-Discount test a winner on CVR alone. Always verify that Contribution Margin Per Session (CMPS) increased.',
        },
        practice: {
          type: 'scenario',
          question: 'Variant B lowers the Free Shipping threshold from $75 to $35. CVR rises from 2.5% to 2.9%, and Gross Revenue Per Session rises from $2.00 to $2.10, but CMPS drops from $1.12 to $0.98. What should you recommend?',
          options: [
            'Ship Variant B because Conversion Rate and Gross Revenue both went up.',
            'Keep Control ($75 threshold) because Variant B loses $0.14 in real profit per session after shipping costs.',
            'Lower the threshold further to $0 Free Shipping to get even more CVR.',
            'Hide the shipping cost until after the customer enters their credit card.',
          ],
          correctIndex: 1,
          explanation: 'CMPS captures true order profitability. Dropping from $1.12 to $0.98 means the store would lose $140,000 in profit per 1,000,000 sessions if it shipped Variant B.',
          hint: 'Which metric reflects real profit left after paying outbound shipping postage?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Keep these five unit-economics principles front and center:
- **Optimize for profit, not vanity CVR:** Use Contribution Margin Per Session (CMPS) for pricing, shipping, and bundle tests.
- **Know the waterfall:** Net Sales → subtract COGS = **CM1** → subtract shipping/3PL & payment fees = **CM2** → subtract ad spend = **CM3**.
- **Bundles amortize shipping:** Putting 2 units in 1 box saves duplicate postage, often nearly doubling CM2 dollars even with a 10% discount.
- **CRO unlocks ad scale:** Lifting CVR lowers effective CAC, and lifting AOV raises Break-Even CAC.
- **Deduct refunds:** Never celebrate an upsell without checking post-purchase return rates.

**Try it yourself (10-minute exercise):**
Pick a product you know (say, a \$50 coffee bag with \$12 COGS, \$7 shipping, and 2.5% + \$0.30 payment fees). Calculate its single-unit CM2. Then design a "Buy 2, Save 10%" offer (\$90, \$24 COGS, \$8 shipping) and compare the CM2 dollar profit of 1 bag vs. 2 bags.`,
        practice: {
          type: 'calculation',
          question: 'Using the coffee exercise ($50 single bag, $12 COGS, $7 shipping, 2.5% + $0.30 payment fee), what is the single-unit CM2 profit?',
          options: [
            '$31.00',
            '$29.45',
            '$38.00',
            '$25.50',
          ],
          correctIndex: 1,
          explanation: 'Payment fee = ($50 × 0.025) + $0.30 = $1.25 + $0.30 = $1.55. CM2 = $50.00 - $12.00 - $7.00 - $1.55 = $29.45.',
          hint: 'Subtract COGS ($12), shipping ($7), and the payment fee ($1.25 + $0.30) from $50.',
        },
      },
    ],
    visualExample: {
      badge: 'Unit Economics',
      title: 'Single Unit vs. 2-Pack Bundle CM2 Profit Multiplier',
      brandScenario: 'A Shopify skincare brand comparing single-bottle orders ($40) against a "Buy 2, Save 10%" PDP bundle ($72).',
      hypothesis: 'Amortizing 3PL pick-and-pack and outbound shipping across two units in one box nearly doubles CM2 profit per order despite a 10% customer discount.',
      visualType: 'pricing',
      metrics: [
        { label: 'Net Sales per Order', before: '$40.00', after: '$72.00', lift: '+80%', isPositive: true },
        { label: 'Shipping + 3PL Cost', before: '$7.50', after: '$8.00', lift: 'Shared box', isPositive: true },
        { label: 'CM2 Profit Dollars', before: '$23.12', after: '$45.76', lift: '+98% profit', isPositive: true },
      ],
      baseline: {
        title: 'Single-Unit Order ($40)',
        tag: '1 Unit',
        description: 'Full shipping and fixed processing fee borne by one item.',
        elements: [
          { label: 'Net Sales: $40.00', type: 'price', variant: 'neutral' },
          { label: 'COGS $8 • Ship/3PL $7.50 • Fees $1.38', type: 'text', variant: 'warning' },
          { label: 'CM2 Profit: $23.12 (57.8%)', type: 'stat_card', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Outbound shipping eats 18.8% of total revenue on a $40 order.',
          'Leaves a low Break-Even CAC ceiling of $23.12 for paid ads.',
        ],
      },
      optimized: {
        title: '2-Pack Bundle ($72 — Save 10%)',
        tag: '2 Units / 1 Box',
        description: 'Customer saves $8 while merchant nearly doubles net profit per shipment.',
        elements: [
          { label: 'Net Sales: $72.00 (Save 10%)', type: 'price', variant: 'success', highlight: true },
          { label: 'COGS $16 • Ship/3PL $8.00 • Fees $2.24', type: 'text', variant: 'info' },
          { label: 'CM2 Profit: $45.76 (63.6%)', type: 'stat_card', variant: 'success', highlight: true },
        ],
        critiqueOrBenefits: [
          'Shipping drops to just 11.1% of revenue by sharing one box.',
          'Nearly doubles Break-Even First-Order CAC from $23.12 to $45.76.',
        ],
      },
      keyTakeaways: [
        'Multi-pack bundles win for both shopper (10% savings) and merchant (+98% CM2 dollars).',
        'Always calculate CMPS when testing discounts or shipping thresholds.',
        'Higher CM2 directly unlocks higher ad-auction bids and profitable growth.',
      ],
      developerNotes: 'Implement PDP bundle tiers using Shopify Cart Transform or Discount Functions so inventory tracks individual SKUs cleanly while applying automatic bundle savings.',
    },
    mistakes: [
      'Evaluating free-shipping threshold tests using only Gross Revenue while ignoring outbound postage costs.',
      'Running sitewide percentage discounts without checking whether extra order volume covers the lost CM2 margin.',
      'Forgetting to deduct refund rates and payment gateway fees when calculating A/B test profit impact.',
    ],
    checklist: [
      'Calculate Net Sales, CM1, CM2, and CM3 accurately for any Shopify brand.',
      'Use Contribution Margin Per Session (CMPS) as the primary metric on pricing, bundle, and shipping tests.',
      'Verify Shopify Payments fee rates (Basic 2.9%, Grow 2.7%, Advanced 2.5%, Plus 2.25% + $0.30) in your model.',
      'Explain how lifting CVR and AOV raises Break-Even CAC to unlock paid acquisition scale.',
    ],
    furtherReading: [
      { title: 'Shopify: Contribution Margin — Formula and How to Calculate', url: 'https://www.shopify.com/blog/contribution-margin' },
      { title: 'Shopify: Contribution Format Income Statement', url: 'https://www.shopify.com/blog/contribution-format-income-statement' },
    ],
    simpleEnglish: {
      coreIdea: 'Real CRO optimizes profit per visitor (CMPS), not just clicks or raw sales — because smart bundles and higher conversion multiply real cash left after shipping and ads.',
      simplifiedTerms: [
        {
          term: 'Contribution Margin (CM1 / CM2 / CM3)',
          simpleMeaning: 'The profit left from an order after subtracting product cost (CM1), shipping and card fees (CM2), and ad spend (CM3).',
          analogy: 'Like your take-home pay after subtracting gas, lunch, and taxes from your daily wages.',
        },
        {
          term: 'CMPS (Contribution Margin Per Session)',
          simpleMeaning: 'Total CM2 profit divided by total store visitors — the cleanest profit scoreboard for A/B tests.',
          analogy: 'Like measuring how much profit a store makes for every person who walks through the front door.',
        },
        {
          term: 'Break-Even CAC',
          simpleMeaning: 'The maximum ad spend you can pay to win a new buyer without losing money on their first order.',
          analogy: 'Like knowing the highest price you can pay for a fishing ticket and still break even on the fish you catch.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'More orders at a loss is not a win — optimize for real profit per visitor (CMPS).' },
        { heading: 'The 3 tiers of Contribution Margin (CM1, CM2, CM3)', simpleSummary: 'Learn the exact P&L waterfall from Net Sales down to CM3 net marketing profit.' },
        { heading: 'Worked example: Why multi-pack bundles multiply CM2 profit', simpleSummary: 'See how shipping two items in one box nearly doubles profit even with a 10% discount, plus a TypeScript calculator.' },
        { heading: 'How CRO raises the CAC ceiling and unlocks ad scale', simpleSummary: 'Higher CVR lowers ad cost per buyer while higher AOV raises your Break-Even CAC.' },
        { heading: 'Common traps in ecommerce unit economics', simpleSummary: 'Avoid judging shipping tests on Gross Revenue, ignoring returns, or confusing ROAS with profit.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Review the 5 profit rules and calculate single-unit vs. bundle CM2 for a coffee store.' },
      ],
      keyTakeaway: 'Whenever you test prices, bundles, or shipping thresholds, make Contribution Margin Per Session (CMPS) your north-star metric.',
    },
    deepDive: {
      title: 'Profit-First Experimentation & Paid Media Leverage',
      overview: 'In a high-CPM paid media landscape, brands rarely scale by finding a "secret ad hack." They scale by widening the gap between CM2 per order and Customer Acquisition Cost. Profit-first CRO connects storefront merchandising directly to CFO P&L models.',
      realWorldScenario: 'A Shopify Plus beverage brand was stuck at $40k/month in Meta ad spend because single-case orders ($38 AOV, $11 shipping) left only $14 in CM2. By launching a PDP 2-case / 3-case selector backed by a Shopify Discount Function, average CM2 jumped to $31/order, allowing Meta spend to scale profitably to $180k/month.',
      technicalPlaybook: [
        'Collect SKU-level COGS, 3PL pick/pack/shipping tiers, payment gateway rates, and 30-day return rates from the merchant’s finance lead.',
        'Build a standardized CM2/CMPS calculator sheet or BigQuery view linked to your A/B testing tool’s order export.',
        'Model Break-Even First-Order CAC and 90-day LTV:CAC before setting Free Shipping thresholds or bundle discount tiers.',
        'Run price and threshold tests with CMPS as primary metric and refund rate as a 30-day post-test guardrail.',
        'Present winning tests to both the CFO (incremental CM2 dollars) and Paid Media Lead (new Break-Even CAC ceiling).',
      ],
      clientPitchTip: 'Tell founders: "We measure our work in Contribution Margin Per Session, not vanity clicks — so every bundle or shipping threshold we ship puts real cash into your bank account and lets your ads scale harder."',
    },
  },

  // =========================================================================
  // LESSON 6: m24-l7 — Complete Storefront Teardown Blueprint
  // =========================================================================
  {
    id: 'm24-l7',
    moduleId: 'module-24',
    slug: 'masterclass-100-point-complete-storefront-teardown',
    title: 'Masterclass: The Complete Storefront Teardown Blueprint (Home, Collection, PDP, Cart & Checkout)',
    estimatedMinutes: 45,
    objectives: [
      'Run a systematic, mobile-first CRO teardown across all 5 Shopify surfaces: Homepage, Collection, PDP, Cart Drawer, and Checkout.',
      'Spot the highest-impact conversion leaks backed by Baymard UX benchmarks (where average cart abandonment sits at ~70.22%).',
      'Pair every heuristic UX leak with its exact Shopify Liquid, CSS, and JavaScript fix.',
      'Protect mobile ergonomics using 100dvh safe viewports, 48px tap targets, and risk-reversal microcopy.',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Think of auditing a Shopify store like a home inspector walking through a house before a buyer signs the contract. A home inspector does not just glance at the front door and say "looks nice!" They follow a strict room-by-room checklist: roof, foundation, plumbing, electrical, and locks — so nothing expensive slips through the cracks.

That is what a **5-Surface Storefront Teardown** does. According to the **Baymard Institute’s** long-running meta-analysis across 50 ecommerce studies, the average online **cart abandonment rate is 70.22%**, and Baymard estimates the average large ecommerce site can unlock up to a **35.26% conversion lift** purely through better checkout and funnel UX design.

Always run your teardown **mobile-first** (on a real phone or 390×844 viewport), walking the exact 5 rooms a shopper passes through:
1. **Homepage** (clarity in 5 seconds)
2. **Collection & Search** (fast product discovery)
3. **Product Detail Page (PDP)** (proof, fit, and risk reversal)
4. **Slide-Out Cart Drawer** (momentum + ethical AOV expansion)
5. **Checkout & Post-Purchase** (zero surprises, instant trust)`,
        callout: {
          type: 'note',
          text: 'Baymard’s research shows top avoidable checkout drop-offs include unexpected extra costs like shipping/tax (~39%–40%), slow delivery (~20%), trust concerns (~19%), and forced account creation (~18%).',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why should you always begin a Shopify storefront teardown in a 390px mobile viewport instead of a wide desktop monitor?',
          options: [
            'Because Shopify themes do not support desktop CSS anymore.',
            'Because the majority of DTC traffic shops on mobile, where small screens expose thumb-zone, scrolling, and viewport bugs invisible on desktop.',
            'Because desktop visitors never abandon shopping carts.',
            'Because Chrome DevTools only measures Core Web Vitals on mobile.',
          ],
          correctIndex: 1,
          explanation: 'Most ecommerce traffic is mobile, and mobile screens magnify friction like buried CTAs, overlapping chat widgets, tiny tap targets, and iOS bottom-bar cutoffs.',
          hint: 'Where do most paid social and search shoppers actually experience the store?',
        },
      },
      {
        heading: 'Surfaces 1 & 2: Homepage & Collection Page teardown',
        body: `Cold shoppers decide within **5 seconds** whether your store sells what they need and looks trustworthy.

**Surface 1 — Homepage Above-the-Fold:**
- **Common Leak:** Vague poetic headline (*"Embrace the Moment"*), a heavy 10MB autoplay hero video that stalls mobile LCP, and a generic *"Explore"* button.
- **High-Converting Fix:**
  - Outcome-driven headline stating **what** you sell, **who** it is for, and the **#1 benefit**.
  - Compact social-proof strip (*"★ 4.9/5 from 8,400+ verified buyers"*).
  - Preloaded WebP hero image (\`fetchpriority="high"\`) + clear primary CTA (*"Shop Best Sellers"*).

**Surface 2 — Navigation, Search & Collection Grid:**
- **Common Leak:** 60 unsorted products with buried mobile filters, text-only menus, and full-page reloads whenever a shopper sorts by price.
- **High-Converting Fix:**
  - Visual thumbnail tiles in the mobile nav drawer + instant **Predictive Search** returning product cards with prices.
  - Sticky mobile **"Filter & Sort"** bar powered by the Section Rendering API (zero full-page reloads) + horizontal quick-filter pills (*"Best for Running"*, *"Under \$75"*).
  - Product cards showing review count, color swatches, and a quick-select size sheet instead of blind "Quick Add" buttons that add the wrong default size.`,
        callout: {
          type: 'tip',
          text: 'On multi-size apparel or footwear collections, never wire a "Quick Add" button to silently add Size Small. Open a fast bottom-sheet size picker so shoppers never add the wrong size by accident.',
        },
        practice: {
          type: 'scenario',
          question: 'During a mobile teardown of an apparel store, you notice the homepage hero uses a 9MB autoplay video with the headline "Autumn Awaits" and a button reading "Discover." What is the highest-impact fix?',
          options: [
            'Make the video 4K resolution so it looks sharper on Retina screens.',
            'Replace the heavy video with a fast, preloaded WebP hero image, a clear product-outcome headline, a review rating strip, and a direct "Shop Best Sellers" CTA.',
            'Remove the hero section completely and start the homepage with the footer.',
            'Add three pop-ups over the hero to collect emails immediately.',
          ],
          correctIndex: 1,
          explanation: 'A preloaded WebP image protects LCP (<= 2.5s), while a clear value-proposition headline, social proof, and action CTA pass the 5-second clarity test.',
          hint: 'Combine fast loading (LCP) with immediate clarity on what the store sells.',
        },
      },
      {
        heading: 'Surface 3: Product Detail Page (PDP) surgery blueprint',
        body: `Because paid social and shopping ads send most traffic straight to the **PDP**, this single template is usually your highest-ROI surface. Inspect the mobile buy-box from top to bottom:

1. **Gallery Ergonomics:** First image clearly shows the product and outcome; smooth touch-swipe carousel with pinch-to-zoom; short demo clip or scale photo in slot #2 or #3.
2. **Above-the-Fold Buy-Box:**
   - Star rating anchor link that smooth-scrolls to verified photo reviews.
   - Product Title + 1-line benefit subtitle.
   - Price + compare-at anchor (when genuinely on sale) + clear installment callout if high-AOV.
   - Scannable 3-bullet value stack answering top buyer objections.
   - Visual color swatches + thumb-friendly size buttons (**minimum 48px height**) + tap-to-open Size Guide with fit feedback (*"True to size"*).
   - Full-width, high-contrast Add-to-Cart button + **risk-reversal microcopy directly underneath** (shipping speed, guarantee, easy returns).
3. **Below-the-Fold Persuasion:**
   - Collapsible accordion tabs (Benefits, Materials/Specs, Shipping & Returns) to eliminate endless mobile scrolling.
   - Sticky Mobile Buy Bar triggered via \`IntersectionObserver\` the moment the main Add-to-Cart button scrolls out of view.

Here is a clean, lightweight Liquid snippet for risk-reversal microcopy right below the Add-to-Cart button:`,
        code: `{% comment %} snippets/pdp-trust-microbar.liquid — Placed directly below primary ATC CTA {% endcomment %}
<ul class="pdp-trust-microbar" role="list" aria-label="Purchase guarantees">
  <li class="pdp-trust-microbar__item">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
    <span>Ships within <strong>24 hours</strong></span>
  </li>
  <li class="pdp-trust-microbar__item">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
    <span><strong>60-Day</strong> Money-Back Guarantee</span>
  </li>
  <li class="pdp-trust-microbar__item">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
    </svg>
    <span>Free &amp; Easy <strong>Exchanges</strong></span>
  </li>
</ul>`,
        language: 'liquid',
        callout: {
          type: 'shopify',
          text: 'Always include `aria-hidden="true"` on decorative SVG icons inside trust strips so screen readers read clean, natural sentences instead of SVG noise.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why should shipping speed and return-guarantee microcopy sit directly underneath the primary Add-to-Cart button instead of only in the site footer?',
          options: [
            'Because Shopify requires guarantee text inside the product form tag.',
            'Because buyers feel the highest hesitation at the exact moment they consider clicking Add to Cart, and most never scroll to the footer.',
            'Because footer links do not work on mobile browsers.',
            'Because placing text under the button improves server response time.',
          ],
          correctIndex: 1,
          explanation: 'Placing risk-reversal proof right at the point of action answers last-second objections ("What if it doesn’t fit? When will it arrive?") right before the click.',
          hint: 'Where are the shopper’s eyes right when they hesitate to tap Add to Cart?',
        },
      },
      {
        heading: 'Surfaces 4 & 5: Slide-Out Cart Drawer & Checkout Extensibility',
        body: `Once a shopper taps Add to Cart, your job is to protect momentum, prevent distractions, and offer genuinely helpful add-ons:

**Surface 4 — Slide-Out Cart Drawer:**
- **Safe Mobile Height:** Use \`height: 100dvh\` and \`padding-bottom: env(safe-area-inset-bottom)\` so iOS Safari’s bottom toolbar never covers the Checkout button!
- **Reward Progress Bar:** Show exact dollars remaining for Free Shipping or automatic bundle savings (backed by a Shopify Function).
- **Collapse the Promo Box:** Never show a giant open "DISCOUNT CODE" input in the cart drawer — it triggers "coupon FOMO" and sends shoppers to Google to hunt for codes. Tuck it behind a subtle *"Have a promo code?"* toggle (or let Checkout handle it).
- **Relevant Low-Friction Add-Ons:** Show 1–2 complementary items priced under ~25% of the cart value (e.g., a \$14 care spray for \$140 boots) with 1-tap add.
- **Clear Sticky Footer:** Show estimated shipping or free-shipping status, subtotal, high-contrast Checkout CTA with lock icon, and trusted wallet badges.

**Surface 5 — Shopify Checkout & Post-Purchase:**
- **Visual Continuity:** Match checkout logo, brand colors, and fonts in the Checkout and Accounts editor so the transition feels seamless.
- **Upfront Costs & Guest Checkout:** Never force account creation before checkout; show clear delivery date estimates and guarantees via a lightweight Preact + Polaris Checkout UI Extension.
- **1-Click Post-Purchase Offer:** Present a relevant refill or accessory *after* payment confirmation (without re-entering card details) so you lift AOV with zero risk to primary checkout conversion.`,
        callout: {
          type: 'warning',
          text: 'Never use `height: 100vh` on a full-height mobile cart drawer. On iOS Safari, `100vh` ignores the dynamic address/bottom bar and pushes the Checkout button partially off-screen. Always use `100dvh`!',
        },
        practice: {
          type: 'scenario',
          question: 'You notice in mobile session recordings that shoppers open the cart drawer, see an empty "ENTER PROMO CODE" box right above Checkout, switch tabs, and never return. What is the best fix?',
          options: [
            'Make the promo code box bright red so it stands out more.',
            'Collapse the promo code field behind a subtle "Have a promo code?" link (or use automatic Shopify Functions for active promotions) so shoppers without a code stay in the funnel.',
            'Disable all discounts on the store permanently.',
            'Add a popup asking why they left.',
          ],
          correctIndex: 1,
          explanation: 'An open, prominent promo box makes shoppers feel like they are overpaying if they do not have a code, sending them off-site to coupon aggregators. Collapsing it and using automatic discounts keeps them checking out.',
          hint: 'How do you keep promo codes available for buyers who have one without distracting buyers who do not?',
        },
      },
      {
        heading: 'How the pros run a 100-point teardown in 60 minutes',
        body: `When a client pays for a comprehensive CRO audit, pros do not hand over a messy 80-slide list of random opinions. They structure the teardown into **three clean tiers**:

1. **P0 — Immediate "Just Fix It" Bugs (Do not A/B test bugs!):**
   Broken iOS checkout buttons, overlapping chat bubbles, 404 links, slow uncompressed 5MB hero images, or broken Web Pixel tracking. Fix these immediately — you never need a 3-week A/B test to prove a broken button hurts sales.
2. **P1 — High-ICE Hypotheses (Queue for A/B Testing):**
   PDP buy-box hierarchy, bundle tiers, free-shipping thresholds, risk-reversal placement, and cart upsell logic. Pair each item with a mobile screenshot, data evidence, and an ICE score.
3. **P2 — Strategic Architecture Upgrades (Quarter 2+):**
   Replacing bloated third-party apps with native Bundled Section Rendering, migrating discounts to Shopify Functions, or adopting Horizon nested theme blocks.

Always hand the client a **prioritized Top 10 Action Plan** on Page 1 so they know exactly what to fix this week vs. what to test next month.`,
        callout: {
          type: 'tip',
          text: 'Rule of thumb: Fix broken UX and performance bugs (P0) immediately. Reserve A/B testing bandwidth for genuine behavioral hypotheses (P1) where two reasonable options exist.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'During a teardown, you discover that a live chat icon covers the mobile "Proceed to Checkout" button on iPhone screens. How should you classify and handle it?',
          options: [
            'Run a 4-week A/B test to verify whether covering the Checkout button hurts conversion.',
            'Classify it as a P0 "Just Fix It" bug and resolve the CSS z-index/visibility immediately without wasting A/B test traffic.',
            'Leave it as-is because live chat is always helpful.',
            'Put it in the Q4 long-term roadmap.',
          ],
          correctIndex: 1,
          explanation: 'Broken functionality and obstructed primary CTAs are P0 bugs. Fix them right away and save your testing traffic for real optimization hypotheses.',
          hint: 'Do you need a statistical A/B test to prove a blocked Checkout button is bad?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Your 5-surface teardown blueprint in five bullets:
- **Audit mobile-first (390×844):** Catch thumb-zone, scrolling, and iOS viewport bugs where most shoppers buy.
- **Home & Collection:** Pass the 5-second clarity test, protect LCP with WebP hero images, and use zero-reload filters.
- **PDP Buy-Box:** Clear benefit headline, 48px tap targets, fit guidance, and risk-reversal microcopy right below Add to Cart.
- **Cart Drawer:** Use \`100dvh\`, collapse promo inputs, show a reward progress bar, and offer low-friction relevant add-ons.
- **Triage P0 vs. P1:** Fix bugs immediately; ICE-score behavioral hypotheses for A/B testing.

**Try it yourself (15-minute exercise):**
Pick a live Shopify store on your phone. Walk through Homepage → Collection → PDP → Cart Drawer → Checkout. Write down **1 P0 bug** (something broken, slow, or obscured) and **2 P1 A/B test hypotheses** (with exact mobile surface and expected metric).`,
        practice: {
          type: 'code',
          question: 'Which CSS declaration ensures a full-height mobile cart drawer does not have its Checkout button cut off by iOS Safari’s dynamic bottom toolbar?',
          options: [
            'height: 100vh; overflow: hidden;',
            'height: 100dvh; padding-bottom: env(safe-area-inset-bottom);',
            'height: 1200px; position: absolute;',
            'min-height: 50%; margin-bottom: -40px;',
          ],
          correctIndex: 1,
          explanation: 'Dynamic viewport height (100dvh) adapts automatically as Safari’s toolbar expands or collapses, and env(safe-area-inset-bottom) respects the iPhone home indicator bar.',
          hint: 'Think of the modern dynamic viewport unit (dvh) plus the iOS safe-area environment variable.',
        },
      },
    ],
    visualExample: {
      badge: 'Mobile Teardown',
      title: 'Mobile PDP & Cart Drawer Teardown (390×844)',
      brandScenario: 'A DTC footwear brand auditing high mobile bounce and cart abandonment on paid social traffic.',
      hypothesis: 'Adding above-the-fold risk-reversal microcopy, 48px size tiles, a 100dvh cart drawer, and a collapsed promo toggle removes top mobile friction points.',
      visualType: 'pdp',
      metrics: [
        { label: 'Industry Cart Abandonment Baseline', before: '70.22% avg', after: 'Friction reduced', lift: 'Baymard bench', isPositive: true },
        { label: 'Mobile Tap Target Ergonomics', before: '28px dropdown', after: '48px size tiles', lift: 'Thumb-ready', isPositive: true },
        { label: 'Cart Drawer CTA Visibility (iOS)', before: 'Clipped (100vh)', after: 'Full (100dvh)', lift: '100% visible', isPositive: true },
      ],
      baseline: {
        title: 'Friction-Heavy Mobile Funnel',
        tag: 'Before Teardown',
        description: 'Tiny dropdowns, buried return policy, open coupon box, and clipped 100vh drawer.',
        elements: [
          { label: 'Small Size Dropdown (28px)', type: 'variant', variant: 'danger' },
          { label: 'Add to Cart (no guarantee nearby)', type: 'button', variant: 'neutral' },
          { label: 'Open "ENTER PROMO CODE" Box in Cart', type: 'alert', variant: 'warning' },
        ],
        critiqueOrBenefits: [
          'Hard to tap size selector and no fit reassurance near CTA.',
          'Open promo box sends shoppers to Google looking for coupons.',
          '100vh drawer clips Checkout button behind iOS Safari bar.',
        ],
      },
      optimized: {
        title: 'Teardown-Optimized Mobile Funnel',
        tag: 'After Teardown',
        description: '48px size tiles, trust microbar below ATC, 100dvh cart drawer, collapsed promo link.',
        elements: [
          { label: '48px Touch Size Tiles + "True to Size"', type: 'variant', variant: 'success', highlight: true },
          { label: 'Full-Width ATC + 60-Day Guarantee Strip', type: 'button', variant: 'primary', highlight: true },
          { label: '100dvh Cart + Progress Bar + Collapsed Promo', type: 'progress', variant: 'success' },
        ],
        critiqueOrBenefits: [
          'Answers shipping and return objections right at the point of click.',
          'Keeps Checkout button 100% visible on every iOS and Android screen.',
          'Protects checkout momentum by collapsing the coupon input.',
        ],
      },
      keyTakeaways: [
        'Always audit on a 390×844 mobile viewport first.',
        'Fix P0 usability bugs (like 100vh clipping) immediately without wasting A/B tests.',
        'Place risk-reversal guarantees directly below the Add-to-Cart button.',
      ],
      developerNotes: 'Use height: 100dvh with a height: 100vh fallback before it for older browsers, and attach IntersectionObserver to trigger the sticky mobile buy bar smoothly with zero scroll-listener jank.',
    },
    mistakes: [
      'Auditing a store on a wide desktop screen instead of a 390px mobile viewport where most shoppers actually buy.',
      'Showing a prominent open coupon box in the cart drawer that drives shoppers off-site to search for promo codes.',
      'Wasting 3 weeks of A/B testing traffic on obvious P0 bugs (like obscured buttons or broken mobile layouts) instead of fixing them immediately.',
    ],
    checklist: [
      'Audit all 5 surfaces (Homepage, Collection, PDP, Cart Drawer, Checkout) on a 390×844 mobile viewport.',
      'Verify 48px minimum tap targets, 100dvh safe cart drawers, and collapsed promo code inputs.',
      'Place shipping speed and guarantee microcopy directly below the primary Add-to-Cart CTA.',
      'Separate audit findings into P0 Immediate Fixes, P1 ICE-Scored Tests, and P2 Architecture Upgrades.',
    ],
    furtherReading: [
      { title: 'Baymard Institute: Cart Abandonment Rate & Checkout UX Benchmarks', url: 'https://baymard.com/lists/cart-abandonment-rate' },
      { title: 'web.dev: Core Web Vitals & Mobile UX Standards', url: 'https://web.dev/articles/vitals' },
    ],
    simpleEnglish: {
      coreIdea: 'A complete storefront teardown walks mobile-first through 5 surfaces — Home, Collection, PDP, Cart, and Checkout — fixing broken bugs immediately and queuing high-impact UX hypotheses.',
      simplifiedTerms: [
        {
          term: '5-Second Test',
          simpleMeaning: 'Checking whether a brand-new visitor can tell what you sell and why it matters within five seconds of landing.',
          analogy: 'Like a shop window on a busy street: if walkers cannot tell what is inside in five seconds, they keep walking.',
        },
        {
          term: 'Risk-Reversal Microcopy',
          simpleMeaning: 'Short trust phrases (like "60-day guarantee • Free exchanges") placed right next to the buy button to calm buyer fear.',
          analogy: 'Like a friendly clerk saying "You can bring it right back if it does not fit" while handing you a jacket.',
        },
        {
          term: '100dvh (Dynamic Viewport Height)',
          simpleMeaning: 'A modern CSS height unit that automatically adjusts for mobile browser toolbars so buttons never get cut off.',
          analogy: 'Like a fitted sheet that stretches to match the exact mattress size instead of slipping off the edge.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Use a room-by-room mobile checklist across 5 surfaces to tackle the ~70% industry cart abandonment problem.' },
        { heading: 'Surfaces 1 & 2: Homepage & Collection Page teardown', simpleSummary: 'Pass the 5-second test, replace heavy hero videos with WebP, and use fast zero-reload mobile filters.' },
        { heading: 'Surface 3: Product Detail Page (PDP) surgery blueprint', simpleSummary: 'Optimize the mobile buy-box with 48px size tiles, fit proof, and risk-reversal microcopy right under Add to Cart.' },
        { heading: 'Surfaces 4 & 5: Slide-Out Cart Drawer & Checkout Extensibility', simpleSummary: 'Use 100dvh safe drawers, collapse promo boxes, and match checkout branding with guest checkout.' },
        { heading: 'How the pros run a 100-point teardown in 60 minutes', simpleSummary: 'Triage findings cleanly into P0 Immediate Bugs, P1 A/B Tests, and P2 Architecture Upgrades.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Run a 15-minute mobile teardown on a live Shopify store and classify 1 P0 bug and 2 P1 tests.' },
      ],
      keyTakeaway: 'Audit mobile-first across all 5 surfaces, fix P0 bugs right away, and turn the biggest P1 friction points into ICE-scored tests.',
    },
    deepDive: {
      title: 'Delivering Agency-Grade 100-Point Storefront Audits',
      overview: 'A top-tier CRO audit is both a diagnostic tool and a sales asset. By pairing every heuristic finding with real analytics drop-off data, annotated mobile screenshots, and concrete Liquid/CSS specs, you turn an audit into a 6-month implementation and testing roadmap.',
      realWorldScenario: 'During a 60-minute mobile teardown for a $15M/year home brand, the CRO lead spotted 3 P0 issues (a 100vh cart clipping Checkout on iPhone SE, a 7MB hero PNG causing 4.9s LCP, and a broken size guide link) plus 12 P1 hypotheses. Fixing the 3 P0 issues in Week 1 immediately lifted mobile checkout initiation before Test #1 even launched.',
      technicalPlaybook: [
        'Record a 5-minute cold-start mobile screen capture on a real iPhone/Android device over 4G throttling across all 5 surfaces.',
        'Cross-reference GA4 funnel drop-offs (Landing -> PDP -> ATC -> Checkout -> Purchase) by device to weight where leaks cost the most money.',
        'Run Lighthouse and CrUX field-data checks on Homepage, Collection, and PDP to flag LCP, INP, and CLS bottlenecks.',
        'Annotate every leak with a side-by-side wireframe or Liquid/CSS fix and classify it as P0 (Bug), P1 (A/B Test), or P2 (Architecture).',
        'Deliver a 1-page Top 10 Action Plan first, with the full surface-by-surface teardown in the appendix.',
      ],
      clientPitchTip: 'Offer a paid 5-surface mobile teardown as a low-risk entry project: "In 5 days we will hand you a prioritized Top 10 Action Plan — separating bugs your devs can fix Monday from high-ROI A/B tests we can run next month."',
    },
  },

  // =========================================================================
  // LESSON 7: m24-l4 — Preparing for the Master CRO Developer Certification Exam
  // =========================================================================
  {
    id: 'm24-l4',
    moduleId: 'module-24',
    slug: 'master-cro-developer-certification-prep',
    title: 'Preparing for the Master CRO Developer Certification Exam',
    estimatedMinutes: 20,
    objectives: [
      'Review the 5 core competency pillars tested across all 24 modules of the CRO Master Curriculum.',
      'Practice solving multi-step scenario questions that blend statistics, Shopify architecture, UX, and unit economics.',
      'Apply a calm 3-step exam strategy to avoid common traps like p-hacking, unscoped ROI, and legacy Shopify APIs.',
    ],
    videoSource: {
      title: 'CRO Masterclass for Supplements Brands on Shopify presented by Shoplift, Recharge, and Absolute Web',
      embedUrl: 'https://www.youtube-nocookie.com/embed/Vz51dqM41tw',
      channel: 'Shoplift',
      duration: '54:49',
      description: 'Curated technical CRO masterclass from Shoplift covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['CRO Masterclass for Supplements Brands on Shopify presented by Shoplift', 'Recharge', 'and Absolute Web'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Think of the **Grand Master CRO Developer Certification Exam** like a pilot’s final simulator check-ride. You are not asked to recite textbook definitions from memory — you are put in the cockpit of realistic Shopify Plus stores and asked to make the exact decisions a Senior Conversion Engineer makes on the job.

Maybe an A/B test shows a suspicious traffic split. Maybe a founder asks why a winning CVR test lost profit. Maybe a store’s cart drawer is lagging on mobile 4G. Every question tests whether you can connect **data + psychology + Shopify code + money** into one clear recommendation.

Scoring **80% or higher** on the 10-scenario Master Exam unlocks your **CRO Master Architect** certification badge. Let us review the 5 pillars and walk through a practice scenario together so you walk in completely prepared.`,
        callout: {
          type: 'note',
          text: 'Keep a calculator and scratchpad open during the exam. Several scenarios ask you to check CM2 profit, RPS, Break-Even CAC, or scoped annualized revenue impact.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'What score is required on the 10-scenario Grand Master CRO Developer Certification Exam to unlock the CRO Master Architect badge?',
          options: [
            '60% or higher',
            '70% or higher',
            '80% or higher',
            '100% with zero mistakes',
          ],
          correctIndex: 2,
          explanation: 'Achieving 80% or higher (at least 8 out of 10 scenarios) unlocks the CRO Master Architect badge.',
          hint: 'Check the passing threshold mentioned in the section above.',
        },
      },
      {
        heading: 'The 5 pillars of the Master Certification Exam',
        body: `Every question on the exam maps directly to one (or a combination) of these five pillars:

1. **Funnel Economics & Statistical Rigor:**
   - Revenue Per Session (RPS), Contribution Margin (CM1/CM2/CM3), CMPS, Break-Even CAC.
   - Sample size sizing, Minimum Detectable Effect (MDE), two-tailed significance, avoiding peeking, and diagnosing Sample Ratio Mismatch (SRM).
2. **Modern Shopify Technical Architecture (Late 2026):**
   - Server-rendered Liquid and nested **Horizon theme blocks**.
   - **Bundled Section Rendering API** (up to 5 sections inside \`POST /cart/add.js\`).
   - **Shopify Functions** (Discount Function API, Cart Transform, Validation — replacing retired Shopify Scripts).
   - **Checkout UI Extensions** (Preact + Polaris web components \`<s-*>\`, 64KB gzip cap) and **Web Pixels API** (replacing \`checkout.liquid\` and Thank You Additional Scripts).
   - Native **Shopify Rollouts** (Experiments on Grow plan and higher) for theme/block A/B testing alongside third-party tools.
3. **Mobile Ergonomics & Core Web Vitals:**
   - Good thresholds at the 75th percentile: **LCP <= 2.5s**, **INP <= 200ms**, **CLS <= 0.1**.
   - Mobile thumb zones, 48px tap targets, \`100dvh\` cart drawers, and \`IntersectionObserver\` sticky buy bars.
4. **Behavioral Psychology & Conversion Copy:**
   - 5-second clarity, risk-reversal microcopy, anchoring, decoy/bundle tiers, loss aversion, and ethical persuasion (no fake countdown timers or dark patterns).
5. **Program Management & Executive ROI:**
   - ICE scoring, 4-step post-mortems, guardrail metrics, scoped annualized revenue with confidence intervals, and 1-page C-suite briefs.`,
        callout: {
          type: 'shopify',
          text: 'Watch for outdated distractor options on technical questions! Any option recommending `checkout.liquid`, Ruby Shopify Scripts, or Thank You "Additional Scripts" in 2026 is a trap.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Which set of Core Web Vitals thresholds represents "Good" performance at the 75th percentile of mobile page loads?',
          options: [
            'LCP <= 4.0s, INP <= 500ms, CLS <= 0.25',
            'LCP <= 2.5s, INP <= 200ms, CLS <= 0.1',
            'LCP <= 1.0s, FID <= 100ms, CLS <= 0.5',
            'LCP <= 3.0s, TTI <= 300ms, CLS <= 0.2',
          ],
          correctIndex: 1,
          explanation: 'Google’s "Good" Core Web Vitals thresholds at the 75th percentile are LCP <= 2.5s, INP <= 200ms (which replaced FID), and CLS <= 0.1.',
          hint: 'Remember: 2.5 seconds, 200 milliseconds, and 0.1.',
        },
      },
      {
        heading: 'Worked example: Solving a multi-pillar exam scenario',
        body: `Let us solve a full **illustrative exam scenario** that combines 3 pillars (Statistics + Shopify Architecture + Unit Economics):

**Scenario:**
A Shopify Plus brand runs a 50/50 A/B test on a new mobile cart drawer bundle offer ("Buy 2, Save 10%"). After 14 days:
- Control: 15,020 sessions | 360 orders | \$28,800 Net Sales | \$16,200 CM2
- Variant: 14,980 sessions | 375 orders | \$33,750 Net Sales | \$20,100 CM2
- Mobile LCP stayed at 1.9s; return rates are unchanged.
- However, the developer implemented the 10% discount using a manual promo code \`BUNDLE10\` that shoppers have to type at checkout.

**Step-by-step analysis:**
1. **Check SRM first:** 15,020 vs. 14,980 is a clean ~50/50 split — data is trustworthy.
2. **Check CMPS (profit per session):**
   - Control CMPS = \`\$16,200 / 15,020 = \$1.08\`
   - Variant CMPS = \`\$20,100 / 14,980 = \$1.34\` (+24% CMPS lift!)
3. **Check Guardrails:** LCP (1.9s <= 2.5s) and returns are healthy.
4. **Spot the architectural upgrade for permanent rollout:** Before shipping permanently, replace the manual \`BUNDLE10\` promo code with an automatic **Shopify Discount Function** (\`cart.lines.discounts.generate.run\`) reading the threshold from a Shop Metafield so shoppers never have to type a code in Checkout or Shop Pay.

Notice how combining all four checks gives you the exact Master-level answer.`,
        callout: {
          type: 'tip',
          text: 'On every exam scenario, run the same 4-step mental checklist: (1) Is the data clean (no SRM/peeking)? (2) Did profit (CMPS/RPS) actually rise? (3) Are guardrails safe? (4) Is the Shopify architecture modern?',
        },
        practice: {
          type: 'calculation',
          question: 'In the worked scenario above, what was the Revenue Per Session (RPS) for Control ($28,800 Net Sales / 15,020 sessions) vs. Variant ($33,750 Net Sales / 14,980 sessions)?',
          options: [
            'Control $1.92 vs. Variant $2.25',
            'Control $80.00 vs. Variant $90.00',
            'Control $1.08 vs. Variant $1.34',
            'Control $2.40 vs. Variant $2.50',
          ],
          correctIndex: 0,
          explanation: 'RPS = Net Sales ÷ Sessions. Control = $28,800 / 15,020 = $1.92; Variant = $33,750 / 14,980 = $2.25. ($80 and $90 are AOV; $1.08 and $1.34 are CMPS.)',
          hint: 'Divide Net Sales by Sessions (not by Orders).',
        },
      },
      {
        heading: 'Common exam traps to watch out for',
        body: `When reading tricky scenario questions, watch for these five classic exam distractors:

- **Trap 1 — Stopping early ("peeking"):** An option celebrating a winner after 4 days because "p reached 0.04 this morning" is always wrong unless a pre-planned sequential testing method is explicitly used.
- **Trap 2 — Confusing AOV, CVR, RPS, and CMPS:** Read carefully whether the question asks for per-order (AOV, CM2) or per-session (RPS, CMPS) math.
- **Trap 3 — Unscoped ROI math:** If a test only ran on mobile or one collection, never multiply the lift by total store revenue.
- **Trap 4 — Retired Shopify APIs:** Reject any answer relying on \`checkout.liquid\`, Ruby Shopify Scripts (sunset June 30, 2026), or Thank You Additional Scripts (sunset Aug 2025/2026).
- **Trap 5 — Testing obvious P0 bugs:** If a mobile Checkout button is clipped or broken, fix it immediately — do not waste 3 weeks A/B testing a bug.`,
        callout: {
          type: 'warning',
          text: 'Read every word of the scenario before looking at the options. A single detail — like "Control had 12,000 sessions and Variant had 9,800 sessions" — can completely change the right answer!',
        },
        practice: {
          type: 'scenario',
          question: 'An exam scenario states: "On Day 3 of a planned 21-day test, Variant B shows +14% CVR with p = 0.038. The founder wants to stop the test today and launch." What is the correct Master CRO answer?',
          options: [
            'Stop the test immediately and ship Variant B to capture the +14% lift right away.',
            'Explain the peeking problem (novelty effects, weekday bias, and inflated false-positive rates) and continue running until the pre-calculated sample size and full weekly cycle are complete.',
            'Switch traffic to 90% Variant B and 10% Control on Day 4.',
            'Delete the test because Day 3 results are always wrong.',
          ],
          correctIndex: 1,
          explanation: 'Stopping early the moment p dips below 0.05 dramatically inflates false positives and misses weekend/payday behavior cycles. Always run to the pre-calculated sample size and full 7-day multiples.',
          hint: 'What statistical trap happens when you stop a fixed-horizon test early on Day 3?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Before you click into the Grand Master Certification Exam, do this quick 4-point pre-flight check:
- **Metrics ready:** RPS = Revenue ÷ Sessions; CMPS = CM2 ÷ Sessions; Break-Even CAC = AOV × CM2 %.
- **Stats ready:** Check SRM first, run full 7-day cycles to planned sample size, never p-hack post-hoc segments.
- **Shopify 2026 stack ready:** Liquid + Horizon blocks → Bundled Section Rendering (max 5) → Shopify Functions (Wasm) → Preact + Polaris Checkout UI (< 64KB gzip) + Web Pixels API.
- **Speed & UX ready:** LCP <= 2.5s, INP <= 200ms, CLS <= 0.1, mobile-first 390px teardowns, \`100dvh\` cart drawers, P0 bugs fixed immediately.

**Try it yourself (5-minute warm-up):**
Without looking back at your notes, write down on a piece of paper: (1) the 3 Core Web Vitals thresholds, (2) the CM1 → CM2 → CM3 formulas, and (3) the 4 modern Shopify execution layers. Check your answers against this lesson — then launch the Grand Master Certification Exam with confidence!`,
        practice: {
          type: 'multiple-choice',
          question: 'Which combination represents the complete, modern 2026 Shopify CRO engineering stack from storefront to post-purchase?',
          options: [
            'Liquid + Bundled Section Rendering + Shopify Functions + Preact Checkout UI Extensions & Web Pixels API',
            'jQuery + checkout.liquid + Ruby Shopify Scripts + Order Status Additional Scripts',
            'WordPress + iframe checkout + manual coupon popups + client-side price math',
            'Single-page React app + sequential /cart.js polling + legacy ScriptTags',
          ],
          correctIndex: 0,
          explanation: 'The modern 2026 Shopify CRO stack unifies server-rendered Liquid, Bundled Section Rendering, Wasm Shopify Functions, Preact + Polaris Checkout UI Extensions, and the sandboxed Web Pixels API.',
          hint: 'Pick the stack that uses zero retired legacy APIs.',
        },
      },
    ],
    mistakes: [
      'Rushing through multi-step exam scenarios without checking for hidden red flags like SRM, early peeking, or unscoped revenue.',
      'Focusing only on front-end code while ignoring Contribution Margin (CM2/CMPS) and executive business impact.',
      'Selecting outdated Shopify implementation patterns (checkout.liquid, Shopify Scripts, or Additional Scripts) instead of modern Functions, Preact UI Extensions, and Web Pixels.',
    ],
    checklist: [
      'Review the 5 exam pillars: Economics/Stats, Shopify 2026 Architecture, Speed/UX, Psychology/Copy, and Executive ROI.',
      'Keep a calculator ready for RPS, CM1/CM2/CMPS, Break-Even CAC, and scoped annualized revenue math.',
      'Check every scenario for SRM, peeking, guardrail health, and P0 vs. P1 classification before picking an answer.',
    ],
    furtherReading: [
      { title: 'Shopify Dev: Shopify Functions Overview', url: 'https://shopify.dev/docs/api/functions' },
      { title: 'Shopify Dev: Web Pixels API Overview', url: 'https://shopify.dev/docs/api/web-pixels-api' },
      { title: 'web.dev: Core Web Vitals Documentation', url: 'https://web.dev/articles/vitals' },
    ],
    simpleEnglish: {
      coreIdea: 'The Master Certification Exam tests real-world decision making across 5 pillars — data & math, modern Shopify engineering, mobile speed & UX, buyer psychology, and executive ROI.',
      simplifiedTerms: [
        {
          term: 'Peeking Problem',
          simpleMeaning: 'Checking an A/B test every day and stopping early the first time it looks like a winner, which creates fake wins.',
          analogy: 'Like calling a basketball game over after the first quarter just because your team is ahead by 4 points.',
        },
        {
          term: 'Shopify Rollouts',
          simpleMeaning: 'Shopify’s built-in tool (under Markets > Rollouts) for scheduling theme launches and running native A/B Experiments on Grow plans and higher.',
          analogy: 'Like a stage dimmer switch that lets you test new lighting on half the audience before flipping it on for everyone.',
        },
        {
          term: 'P0 vs. P1 Triage',
          simpleMeaning: 'Fixing broken bugs (P0) immediately while saving A/B testing time for genuine design or pricing hypotheses (P1).',
          analogy: 'In an ER, you stop the bleeding first (P0) before running long-term nutrition tests (P1).',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Treat the 10-scenario Master Exam like a pilot check-ride; 80%+ earns the CRO Master Architect badge.' },
        { heading: 'The 5 pillars of the Master Certification Exam', simpleSummary: 'Review the exact formulas, 2026 Shopify APIs, Core Web Vitals, psychology, and executive frameworks tested.' },
        { heading: 'Worked example: Solving a multi-pillar exam scenario', simpleSummary: 'Walk through a combined SRM, CMPS, guardrail, and Shopify Function scenario step by step.' },
        { heading: 'Common exam traps to watch out for', simpleSummary: 'Spot the 5 classic distractors: peeking, metric mix-ups, unscoped ROI, retired APIs, and testing bugs.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Complete a 5-minute formula and stack warm-up before starting the final certification exam.' },
      ],
      keyTakeaway: 'Slow down, run your 4-step check (Data Clean -> Profit Up -> Guardrails Safe -> Modern Shopify Stack), and you will ace the Master Certification Exam.',
    },
    deepDive: {
      title: 'Operating at Principal / Master CRO Architect Level',
      overview: 'Passing the Master Certification Exam marks the transition from executing isolated tactics to owning end-to-end commercial outcomes. Master CRO Architects sit at the intersection of engineering, finance, and consumer psychology.',
      realWorldScenario: 'In final-round interviews for Lead CRO Engineer roles at $50M+ Shopify Plus brands, candidates are almost always given a live store teardown + a messy A/B test dataset with hidden SRM or margin erosion. Candidates who check data integrity first, compute CMPS, and propose native Shopify Functions over bloated apps stand out immediately.',
      technicalPlaybook: [
        'Always verify data integrity (SRM, tracking fires, device splits) before interpreting any conversion metric.',
        'Evaluate experiments on RPS and CMPS alongside guardrail metrics (Core Web Vitals, refund rate, checkout error rate).',
        'Architect solutions natively on Shopify’s 2026 primitives: Horizon Liquid blocks, Bundled Section Rendering, Wasm Functions, Preact Checkout UI, and Web Pixels.',
        'Prioritize roadmaps transparently with ICE scoring and archive every test post-mortem for institutional memory.',
        'Communicate results to founders and CFOs in scoped annualized revenue, confidence-interval ranges, and contribution-margin ROI.',
      ],
      clientPitchTip: 'When showcasing your CRO Master Architect credential to clients or employers, pair it with a 1-page live portfolio teardown showing a P0 bug fix, an ICE-scored test roadmap, and a CM2 profit projection.',
    },
  },
];

export default LESSONS;

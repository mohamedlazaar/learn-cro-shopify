import { Lesson } from '../../../types/curriculum';

const LESSONS: Lesson[] = [
  {
    id: 'copy-m5-l1',
    moduleId: 'copy-module-5',
    slug: 'unique-value-proposition-and-above-the-fold-hero',
    title: 'Crafting an Unmistakable Unique Value Proposition (UVP) & Hero Section',
    estimatedMinutes: 50,
    objectives: [
      'Write a Unique Value Proposition (UVP) using the 3-Part Formula (What it is + For whom + Unique outcome)',
      'Assemble all 5 pieces of a high-converting above-the-fold hero section for desktop and mobile',
      'Pass the Competitor Swap Test and "Onlyness" Test so competitors cannot claim your exact headline',
      'Measure and validate hero clarity using 5-second tests and readability benchmarks',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine walking into a busy Saturday farmers’ market where twelve stalls sell honey. The first stall has a fancy sign that reads: *"Nature’s Golden Excellence."* The stall right beside it has a plain chalkboard sign that reads: *"Raw Wildflower Honey From Local Hives — Unfiltered, Never Heated, Free Taste Spoon."*

Which stall do you walk toward in two seconds? The second one. You instantly know what it is, why it is different, and what to do next.

Online, that chalkboard sign is your **Unique Value Proposition (UVP)** — a short, plain-English promise explaining what you sell, who it helps, and why a buyer should pick you over the ten other browser tabs they have open. Conversion optimization expert Peep Laja (founder of CXL and Wynter) calls the UVP the #1 factor deciding whether a visitor stays or leaves.

A UVP lives inside your **hero section** — the top block of a webpage that appears **above the fold** (the part of the screen visible before a visitor scrolls). Eye-tracking research from the **Nielsen Norman Group (NN/g)** shows that visitors spend roughly **57% of their page-viewing time above the fold**, and **74%** within the first two screenfuls. If your hero is blurry or full of corporate buzzwords, your **bounce rate** (the percentage of visitors who leave immediately without taking action) climbs fast.

Notice what a UVP is *not*:
• It is **not** a brand slogan (*"Think Different"* or *"Just Do It"* only work after decades of billion-dollar advertising).
• It is **not** a mission statement (*"Empowering human potential through synergy"* tells a buyer nothing).

A real UVP answers three buyer questions in plain English:
1. **Relevancy:** How does this solve my specific problem?
2. **Quantified Value:** What concrete, measurable result will I get?
3. **Unique Differentiation:** Why should I buy from *you* instead of a cheaper or better-known competitor?`,
        callout: {
          type: 'tip',
          text: 'The Competitor Swap Test: Cover your brand logo in the hero section and drop your #1 competitor’s logo there instead. If your headline and subheadline still make 100% sense for them, you wrote a category description — not a Unique Value Proposition.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Which test best verifies whether your hero headline is truly differentiated rather than a generic industry claim?',
          options: [
            'The Competitor Swap Test: replace your logo with your top competitor’s logo and check if the headline still fits them unchanged.',
            'The Word-Count Test: check that your headline has fewer than five words so it looks minimal.',
            'The Adjective Audit: verify that you used at least three power words like "innovative" or "seamless."',
            'The Internal Vote: ask five coworkers which headline sounds the most inspiring to them.',
          ],
          correctIndex: 0,
          explanation: 'If your top competitor could put their logo above your headline and it still fits them, your copy lacks unique differentiation. Real UVPs highlight a specific audience, mechanism, or outcome competitors cannot easily claim.',
          hint: 'Think about what happens when you swap out your brand name for a rival brand.',
        },
      },
      {
        heading: 'The 3-Part UVP Formula and the "Onlyness" Test',
        body: `You do not need creative genius to write a sharp UVP. You need a repeatable structure. Use the **3-Part UVP Formula**:

**What it is** (clear product category) + **For whom** (specific buyer or situation) + **Unique outcome** (tangible result or mechanism).

To pressure-test differentiation, pair it with brand strategist Marty Neumeier’s **"Onlyness" Test**: fill in the blank — *"Our product is the ONLY [category] that [unique mechanism or benefit] for [specific customer]."* Even if you do not print the word "only" on the page, that sentence forces you to find your real edge.

Keep your wording simple. Data from **Unbounce’s Conversion Benchmark Report** (covering tens of thousands of landing pages) found an overall median conversion rate of **6.6%**, while pages written at a **5th-to-7th grade reading level** achieved an **11.1% median conversion rate** — more than double the **5.3% median** of complex, professional-level copy. Simple words convert better because busy brains hate extra work.

**Worked Example — Before / After UVP Teardowns**

**1. B2B SaaS (Agency Project Management):**
• *Before (Generic):* "Work Smarter Together. The Future of Seamless Collaboration."
• *After (3-Part Formula):* **H1:** "Ship Client Projects On Time — Without Endless Status Meetings." **Subhead:** "Visual timelines, automated client updates, and time-tracking built specifically for 5–50 person creative agencies."

**2. Ecommerce (Senior Dog Supplements):**
• *Before (Generic):* "Pure Wellness for Your Best Friend."
• *After (3-Part Formula):* **H1:** "Help Your Senior Dog Climb Stairs Again in 30 Days." **Subhead:** "Vet-formulated hip and joint chews with clinical-dose glucosamine and green-lipped mussel — loved by 48,000+ picky dogs."

**3. Online Coaching (Freelance Copywriting):**
• *Before (Generic):* "Unlock Your Full Potential Today."
• *After (3-Part Formula):* **H1:** "Land Your First $5,000/mo Freelance Copywriting Retainer in 90 Days." **Subhead:** "Step-by-step outreach scripts, portfolio templates, and weekly live critiques for new B2B writers."`,
        callout: {
          type: 'warning',
          text: 'Cut "weasel words" like next-generation, seamless, world-class, revolutionary, and empowering. Every competitor uses them, so readers mentally skip right past them.',
        },
        practice: {
          type: 'scenario',
          question: 'A B2B software hero reads — H1: "Next-Generation Cloud Intelligence." Subhead: "Empowering modern teams to scale effortlessly." What is the biggest conversion flaw?',
          options: [
            'The headline is too long for mobile screens.',
            'It fails to state what the product actually is, who it is for, or what concrete outcome it delivers.',
            'It is too narrow and accidentally excludes small businesses.',
            'It relies too heavily on technical numbers that intimidate beginners.',
          ],
          correctIndex: 1,
          explanation: '"Next-Generation Cloud Intelligence" could be a database, a security scanner, an analytics app, or an AI chatbot. Visitors bounce when they have to burn mental energy guessing what you sell.',
          hint: 'Apply the 3-Part Formula: can you tell what it is, who it is for, and what result it gives?',
        },
      },
      {
        heading: 'The 5-Piece Hero Section Blueprint',
        body: `Once your UVP is sharp, you need to assemble it inside a clean, scannable **above-the-fold hero layout**. High-converting hero sections consistently combine five pieces:

1. **H1 Headline (6–12 words):** The main outcome or promise. Clear, specific, and scannable in under 3 seconds.
2. **Subheadline (1–2 short sentences):** Explains what the product *actually is*, who it serves, and how it delivers the H1 promise.
3. **3 Micro-Value Bullets (optional):** Fast scannable boosters (speed, ease, or a standout differentiator) for visitors who skim.
4. **Primary CTA (Call-to-Action) + Click Trigger:** One action-focused button (*"Start My 14-Day Free Trial"*) paired with a **click trigger** — a tiny 1-line anxiety-reducer right underneath the button (*"No credit card required • Set up in 3 minutes"*).
5. **Social Proof Anchor + Contextual Visual:** A star rating, customer count, or recognizable client logos near the headline, plus a real product visual (a clean screenshot or product-in-use photo, never generic stock art).

**Worked Example — Clean Hero HTML Structure**
Below is a simple, semantic HTML skeleton showing how all five hero pieces fit together without bloat:`,
        code: `<section class="hero" aria-label="Product value proposition">
  <!-- 5. Social Proof Anchor (builds instant trust before the pitch) -->
  <p class="hero__proof">★ 4.9/5 from 2,400+ creative agencies</p>

  <!-- 1. H1 Headline: clear end-benefit in 9 words -->
  <h1 class="hero__title">
    Ship Client Projects On Time — Without Status Meetings.
  </h1>

  <!-- 2. Subheadline: what it is + who it is for + how it works -->
  <p class="hero__subtitle">
    Visual timelines, automated client updates, and time-tracking built
    for 5–50 person creative agencies.
  </p>

  <!-- 3. Optional Micro-Value Bullets -->
  <ul class="hero__bullets">
    <li>Import Trello or Asana boards in 60 seconds</li>
    <li>Clients see live progress without logging in</li>
    <li>Spot over-budget projects before they eat your margin</li>
  </ul>

  <!-- 4. Primary CTA + Click Trigger (removes sign-up anxiety) -->
  <a href="/signup" class="hero__cta">Start Free 14-Day Trial →</a>
  <p class="hero__click-trigger">
    No credit card required • Cancel in 1 click
  </p>
</section>`,
        language: 'html',
        callout: {
          type: 'shopify',
          text: 'Check your hero on a 390px-wide mobile screen before launching. On many Shopify themes, an oversized banner photo or tall announcement bar pushes the H1 and Primary CTA completely below the fold on phones.',
        },
        practice: {
          type: 'code',
          question: 'Which hero CTA block best applies the Primary CTA + Click Trigger pattern?',
          options: [
            '<button>Submit</button><p>Terms and conditions apply to all users.</p>',
            '<a href="/trial">Start Free 14-Day Trial →</a><p>No credit card required • Set up in 3 minutes</p>',
            '<a href="/trial">Start Trial</a> <a href="/demo">Book Demo</a> <a href="/blog">Read Blog</a>',
            '<button>Learn More About Our Journey</button>',
          ],
          correctIndex: 1,
          explanation: 'Option B pairs a specific, value-oriented CTA ("Start Free 14-Day Trial →") with a clear click trigger that directly removes financial and time anxiety ("No credit card required • Set up in 3 minutes").',
          hint: 'Look for one clear action button plus a short line underneath that reduces buyer risk.',
        },
      },
      {
        heading: 'Worked Example: Why Hero Clarity Pays Off in Real Revenue',
        body: `Why do senior CRO (Conversion Rate Optimization) teams test the hero section before touching the footer or checkout? Because **100% of landing page visitors see the hero**, whereas only a fraction scroll to the bottom. A small lift at the top multiplies across every single visitor.

Let’s walk through an **illustrative example** for a Shopify store selling ergonomic desk mats:
• **Monthly paid traffic:** 25,000 visitors at $1.20 per click = **$30,000/month** in ad spend.
• **Average Order Value (AOV):** $80.
• **Baseline Hero** (*"Elevate Your Workspace Aesthetic"* — no proof, no click trigger):
  • Conversion Rate (CVR): **2.0%**
  • Monthly orders: \`25,000 × 0.02 = 500 orders\`
  • Monthly revenue: \`500 × $80 = $40,000\`
• **Optimized Hero** (*"Stop Wrist Fatigue With a 5mm Cushioned Vegan-Leather Desk Mat"* + 4.9★ rating from 6,100 buyers + *"Free 2-day shipping • 60-day comfort guarantee"*):
  • Conversion Rate (CVR): **2.5%**
  • Monthly orders: \`25,000 × 0.025 = 625 orders\`
  • Monthly revenue: \`625 × $80 = $50,000\`

Notice the two ways practitioners report this gain (do not mix them up!):
• **Percentage-point lift:** \`2.5% - 2.0% = +0.5 percentage points\`.
• **Relative lift:** \`(2.5 - 2.0) / 2.0 = +25% relative lift\`.

That single hero rewrite adds **+$10,000 per month (+$120,000/year)** in revenue from the exact same $30,000 ad budget — zero extra traffic required.`,
        callout: {
          type: 'note',
          text: 'Before burning weeks on an A/B test, validate your new hero with a 5-second test (using tools like Lyssna) or targeted buyer feedback (like Wynter for B2B). If 8 out of 10 testers can repeat what you sell and why it matters after 5 seconds, you are ready to test live.',
        },
        practice: {
          type: 'calculation',
          question: 'Illustrative scenario: A landing page gets 20,000 visitors/month with a $50 AOV. Rewriting the hero UVP lifts conversion rate from 2.0% to 2.4%. How much extra monthly revenue does that generate?',
          options: [
            '$2,000/month',
            '$4,000/month',
            '$8,000/month',
            '$20,000/month',
          ],
          correctIndex: 1,
          explanation: 'At 2.0%, 20,000 visitors produce 400 orders ($20,000). At 2.4%, they produce 480 orders ($24,000). That is 80 extra orders × $50 AOV = $4,000/month in added revenue (a 20% relative lift).',
          hint: 'Calculate orders before (20,000 × 0.02) and orders after (20,000 × 0.024), then multiply the difference by $50.',
        },
      },
      {
        heading: 'How the pros do it: 4 common hero traps to avoid',
        body: `Even experienced marketers slip into subtle hero mistakes that quietly drain conversions. Watch out for these four traps:

1. **The "False Floor" (Illusion of Completeness):** NN/g research warns that a full-screen hero box with a sharp horizontal border at the bottom of the viewport tricks the brain into thinking the page has ended. Let the next section (such as a client logo bar or product preview) peek slightly above the fold so visitors naturally scroll.
2. **Broken Message Match:** **Message match** means your hero headline mirrors the exact promise of the ad, email, or search result the visitor just clicked. If your Meta ad promises *"30% Off Senior Dog Joint Chews,"* but your hero says *"Welcome to Paws & Co. Pet Nutrition,"* shoppers feel lost and hit the Back button.
3. **Competing CTAs:** Putting *"Start Free Trial,"* *"Book a Demo,"* *"Watch Tour,"* and *"Read Case Studies"* side-by-side splits attention and slows decisions. Keep one high-contrast primary CTA (and at most one low-contrast secondary text link if needed).
4. **Decorative Stock Photos:** Smiling people shaking hands in a glass office tell the buyer nothing. Show the actual software dashboard, the physical product in someone’s hands, or a quick before/after visual that proves your headline.`,
        callout: {
          type: 'tip',
          text: 'Pro habit: Open your ad and your landing page side by side on a phone. Your hero H1 should echo the exact core phrase from your ad headline so the visitor feels instant relief ("Yes, I’m in the right place").',
        },
        practice: {
          type: 'scenario',
          question: 'Your Google Search ad says "CRM Built for Solo Real Estate Agents." When users click, they land on a full-screen stock photo of a skyline with the headline "Welcome to NovaCorp — Empowering Growth" and four equal-sized buttons. What should you fix first?',
          options: [
            'Add a dark-mode toggle so the skyline photo looks sharper.',
            'Fix message match and clarity: rewrite the H1 to match the ad ("The Simple CRM Built for Solo Real Estate Agents"), swap the stock skyline for a real app screenshot, and cut down to one primary CTA.',
            'Remove the subheadline so there is less text above the fold.',
            'Move the headline below the skyline photo so the image gets full attention.',
          ],
          correctIndex: 1,
          explanation: 'The page breaks message match, hides what the product is, uses meaningless stock art, and splits focus across four buttons. Aligning the H1 with the ad, showing the real product, and focusing on one primary CTA solves all four issues.',
          hint: 'Compare what the ad promised to what the visitor actually sees in the first 5 seconds.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `You now have the exact blueprint senior conversion copywriters use to turn confusing headers into clear, persuasive hero sections:

• **Clarity beats cleverness:** A UVP is not a poetic slogan; it answers what the product is, who it serves, and why it is uniquely better.
• **Pass the Competitor Swap Test:** If your top rival could paste their logo above your headline and it still fits, sharpen your audience, outcome, or mechanism.
• **Write at a 5th–7th grade reading level:** Simple, concrete words outperform corporate jargon by more than 2x in Unbounce’s benchmark data.
• **Assemble all 5 hero pieces:** H1 outcome headline + mechanism subhead + optional 3 bullets + Primary CTA with a click trigger + social proof and a real product visual.
• **Protect the mobile fold & message match:** Make sure your H1 and primary button fit on a phone screen and echo the exact ad promise that brought the visitor there.

**Try it yourself (10-minute drill):**
Pick a real Shopify store or SaaS homepage you visited recently. Cover the logo and run the **Competitor Swap Test**. Then open a blank note and rewrite their hero section in under 60 words total:
1. One 6–12 word H1 headline using the 3-Part Formula.
2. One 1–2 sentence subheadline explaining what it is and how it works.
3. One primary CTA button + one click trigger line underneath.
Show your rewrite to a friend for 5 seconds, hide it, and ask: *"What does this company sell, and why should I care?"*`,
        callout: {
          type: 'tip',
          text: 'Save your before/after hero rewrites in a personal swipe file. Three strong teardowns make an instant, high-trust portfolio piece for landing freelance CRO or copywriting clients.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Which hero combination follows every core principle from this lesson?',
          options: [
            'H1: "Redefining Hydration." Subhead: "Crafted for modern explorers." CTA: "Explore Now" + no proof.',
            'H1: "Keep Water Ice-Cold for 36 Hours — Zero Metallic Taste." Subhead: "Ceramic-lined 32oz travel bottle that fits standard cup holders." CTA: "Shop Bottles — Free Shipping" + Click Trigger: "60-day leakproof guarantee" + 4.9★ (8,400+ reviews).',
            'H1: "Our Mission Is Sustainability." Subhead: "Founded in 2019 in Portland, Oregon by two hikers." CTA: "Read Our Story" + "Shop" + "Wholesale" + "Blog."',
            'H1: "Best-in-Class Insulated Hydration Ecosystem." Subhead: "Synergistic thermal-retention architecture for optimal liquid homeostasis." CTA: "Submit."',
          ],
          correctIndex: 1,
          explanation: 'Option B states a concrete outcome (ice-cold 36 hours, zero metallic taste), explains the unique mechanism (ceramic-lined, fits cup holders) in plain English, pairs a clear CTA with a risk-reversing click trigger, and anchors trust with specific reviews.',
          hint: 'Check for plain English, a concrete outcome, a unique mechanism, a click trigger, and specific social proof.',
        },
      },
    ],
    visualExample: {
      badge: 'HERO UVP TEARDOWN',
      title: 'Before vs. After: Senior Dog Joint Chews Hero Section',
      brandScenario:
        'A Shopify pet wellness brand spends $18,000/month on Meta ads driving cold mobile traffic to its main landing page. Click-through rate is strong, but 71% of visitors bounce above the fold.',
      hypothesis:
        'Replacing a vague brand slogan with a specific 3-Part UVP headline, mechanism subhead, star-rating anchor, and risk-reversing click trigger will lift above-the-fold engagement and overall conversion rate.',
      visualType: 'copywriting',
      metrics: [
        { label: '5-Second Clarity Score (Illustrative)', before: '32%', after: '90%', lift: '+58 pts', isPositive: true },
        { label: 'Landing Page CVR (Illustrative)', before: '1.8%', after: '2.6%', lift: '+44% rel.', isPositive: true },
        { label: 'Hero Bounce Rate (Illustrative)', before: '71%', after: '49%', lift: '-22 pts', isPositive: true },
      ],
      baseline: {
        title: 'Vague Brand-Slogan Hero',
        tag: 'BASELINE',
        description: 'Sounds warm internally, but fails the 5-second test and Competitor Swap Test.',
        elements: [
          { label: 'Pure Wellness for Your Best Friend', subtext: 'H1 Headline (could be food, beds, grooming, or insurance)', type: 'text', variant: 'danger' },
          { label: 'Crafted with love and nature’s finest ingredients.', subtext: 'Subhead (zero product category or mechanism)', type: 'text', variant: 'neutral' },
          { label: 'Shop Now', type: 'button', variant: 'neutral' },
          { label: 'Read Our Story', type: 'button', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Fails Competitor Swap Test: any pet brand in the world could use this exact headline.',
          'No social proof or review count above the fold to reassure skeptical pet owners.',
          'Competing secondary CTA ("Read Our Story") pulls paid ad traffic away from the offer.',
        ],
      },
      optimized: {
        title: '5-Piece Conversion UVP Hero',
        tag: 'OPTIMIZED',
        description: 'Communicates product, audience, outcome, proof, and risk reversal in under 5 seconds.',
        elements: [
          { label: '★ 4.9/5 from 48,000+ Senior Dog Owners', type: 'badge', variant: 'success' },
          { label: 'Help Your Senior Dog Climb Stairs Again in 30 Days', subtext: 'H1 Headline (specific audience + emotional outcome + timeframe)', type: 'text', variant: 'primary', highlight: true },
          { label: 'Vet-formulated hip & joint chews with clinical-dose glucosamine and green-lipped mussel — picky-dog approved.', subtext: 'Mechanism Subhead (what it is + why it works)', type: 'text', variant: 'info' },
          { label: 'Try Risk-Free — Save 20% Today →', type: 'button', variant: 'success', highlight: true },
          { label: '90-Day "Happy Mobility" Money-Back Guarantee • Free US Shipping', type: 'pill', variant: 'success' },
        ],
        critiqueOrBenefits: [
          'Passes 5-second test: visitors immediately know it is vet-formulated joint chews for senior dogs.',
          'Click trigger directly below the CTA removes the #1 objection ("What if my picky dog refuses to eat it?").',
          'Single high-contrast CTA keeps mobile shoppers focused on one clear next step.',
        ],
      },
      keyTakeaways: [
        'Lead with the specific, tangible transformation the buyer wants — not an abstract brand value.',
        'Use the subheadline to name the exact product category and unique mechanism in plain English.',
        'Always pair your hero CTA with a 1-line click trigger and an above-the-fold proof anchor.',
      ],
      developerNotes:
        'Keep hero images under 320px height on mobile viewports (390×844) or stack the H1, subhead, and primary CTA above the image so the conversion button renders cleanly above the mobile fold without CLS (Cumulative Layout Shift).',
    },
    deepDive: {
      title: 'Operationalizing UVP Testing With Message Testing & Live A/B Experiments',
      overview:
        'Great UVPs are not brainstormed in a vacuum — they are mined from Voice-of-Customer (VoC) data, validated qualitatively in 24–48 hours via message testing, and then proven quantitatively via split tests.',
      realWorldScenario:
        'A $4M/year Shopify skincare brand runs paid search and Meta ads to a hero claiming "Clean Clinical Beauty Reimagined." Bounce rate is 68%. Mining 400 five-star reviews reveals buyers rarely mention "clean beauty" — 62% rave that the serum calms overnight redness without stinging sensitive skin. Rewriting the hero around "Calm Red, Stinging Skin Overnight — Zero Fragrance, Dermatologist Tested" unlocks immediate message-market fit.',
      technicalPlaybook: [
        'Step 1 (VoC Mining): Export 100+ 4- and 5-star reviews plus pre-purchase support tickets; tag exact phrases describing the desired outcome and #1 alternative buyers tried before.',
        'Step 2 (Draft 3 UVP Angles): Write three distinct hero variants using the 3-Part Formula (e.g., Speed angle, Pain-relief angle, and Mechanism/Ingredient angle) at a 5th–7th grade reading level.',
        'Step 3 (Pre-Test Qualitatively): Run a 5-second clarity test on Lyssna (15–25 target shoppers) or a B2B message test on Wynter to check clarity, relevance, and differentiation before writing code.',
        'Step 4 (Mobile-First Implementation): Build the winning variant in your Shopify theme or landing page builder, verifying that H1, subhead, social proof, CTA, and click trigger all fit cleanly on a 390px mobile viewport.',
        'Step 5 (Measure & Iterate): Split-test the new hero against control, tracking Primary CTA click-through rate, bounce rate, and completed-order conversion rate until statistical significance is reached.',
      ],
      clientPitchTip:
        'Never tell a founder their current headline is "bad." Instead, show them a 5-second test report where 14 out of 20 real shoppers could not guess what the company sells — data removes ego and gets instant buy-in.',
    },
    mistakes: [
      'Writing a vague slogan as the H1 and failing to explain what the product actually is in the subheadline.',
      'Pushing the primary CTA below the fold on mobile screens due to oversized hero banners or tall header bars.',
      'Omitting a click trigger (risk reversal) and social proof anchor right beside the hero CTA button.',
    ],
    checklist: [
      'Hero H1 communicates the core outcome clearly in 6–12 words at a 5th–7th grade reading level.',
      'Subheadline explicitly states what the product is, who it is for, and how it works.',
      'Passed the Competitor Swap Test and verified message match with the referring ad or search query.',
      'Included a social proof anchor, single primary CTA, and click trigger visible above the fold on mobile.',
    ],
    furtherReading: [
      { title: 'CXL: How to Create a Useful Value Proposition (With Examples)', url: 'https://cxl.com/blog/value-proposition-examples-how-to-create/' },
      { title: 'Nielsen Norman Group: Scrolling and Attention', url: 'https://www.nngroup.com/articles/scrolling-and-attention/' },
      { title: 'Unbounce: Conversion Benchmark Report', url: 'https://unbounce.com/conversion-benchmark-report/' },
    ],
    simpleEnglish: {
      coreIdea:
        'Your hero section is your website’s 5-second first impression. It must clearly state what you sell, who it is for, and why it is better than other choices — before the visitor scrolls.',
      simplifiedTerms: [
        {
          term: 'Unique Value Proposition (UVP)',
          simpleMeaning: 'A short, plain promise explaining what your product is, who it helps, and why it is different.',
          analogy: 'Like a clear farmers’ market chalkboard sign that tells you why one honey jar beats the other eleven stalls.',
        },
        {
          term: 'Above the Fold',
          simpleMeaning: 'The top part of a webpage you see immediately on your screen without scrolling down.',
          analogy: 'Like the top half of a folded newspaper sitting on a newsstand — it decides whether you pick it up.',
        },
        {
          term: 'Click Trigger',
          simpleMeaning: 'A short, reassuring line right under a button that removes fear of clicking (like "No credit card needed").',
          analogy: 'Like a store clerk saying "Try it on for free — zero pressure" right as you reach for a jacket.',
        },
      ],
      sectionSummaries: [
        {
          heading: 'The big idea in plain English',
          simpleSummary: 'Visitors spend most of their attention at the top of the page, so your UVP must immediately explain relevancy, value, and differentiation.',
        },
        {
          heading: 'The 3-Part UVP Formula and the "Onlyness" Test',
          simpleSummary: 'Combine what it is, who it is for, and the unique outcome using simple 5th–7th grade language that competitors cannot copy.',
        },
        {
          heading: 'The 5-Piece Hero Section Blueprint',
          simpleSummary: 'Stack five clear pieces above the fold: H1 headline, mechanism subhead, optional bullets, CTA with click trigger, and proof plus a real visual.',
        },
        {
          heading: 'Worked Example: Why Hero Clarity Pays Off in Real Revenue',
          simpleSummary: 'Because every visitor sees the hero, lifting conversion rate by even half a percentage point can add thousands of dollars without extra ad spend.',
        },
        {
          heading: 'How the pros do it: 4 common hero traps to avoid',
          simpleSummary: 'Avoid false floors that stop scrolling, mismatched ad-to-page promises, competing buttons, and generic stock photos.',
        },
        {
          heading: 'Recap and try it yourself',
          simpleSummary: 'Review the 5 hero rules and practice rewriting a real brand’s hero section in under 60 words.',
        },
      ],
      keyTakeaway:
        'Clarity always beats cleverness: if a stranger cannot tell what you sell and why it matters in 5 seconds, rewrite your hero before spending another dollar on traffic.',
    },
  },
  {
    id: 'copy-m5-l2',
    moduleId: 'copy-module-5',
    slug: 'full-landing-page-copy-architecture',
    title: 'Full Landing Page Copy Architecture: Message Hierarchy, Proof & Objections',
    estimatedMinutes: 55,
    objectives: [
      'Architect a full high-converting landing page from hero to final CTA using Momoko Price’s Message Hierarchy',
      'Map each of the 8 landing page blocks to a specific job in the buyer’s decision journey',
      'Pair every major claim with adjacent, specific social proof and turn VoC anxieties into objection-crushing FAQs',
      'Wireframe landing page copy before visual design and audit pages for readability and navigation leaks',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Think of a great **landing page** like a calm, helpful 1-on-1 conversation with a specialist in a running-shoe store. The specialist does not yell *"BUY NOW!"* the second you walk in, and they do not hand you a 40-page textbook either. Instead, they follow a natural order: first they confirm you are in the right aisle, then they ask about your foot pain, explain why a specific shoe solves it, share what other runners noticed, answer your worries about sizing and returns, and finally invite you to try a pair on.

A **landing page** is a standalone webpage built for **one specific audience and one single conversion goal** (like buying a product, booking a demo, or starting a trial). That makes it very different from a **homepage**, which acts like an airport terminal sending many types of visitors to different gates.

Beginners often build landing pages backward: they pick a pretty template first, then stuff random sentences into empty boxes. Senior conversion copywriters do the opposite. They use **Message Hierarchy** (a framework taught by Momoko Price at CXL) to order every section around how a real human brain makes a buying decision — powered by **Voice-of-Customer (VoC)** research (exact quotes gathered from customer reviews, surveys, and support tickets).`,
        callout: {
          type: 'note',
          text: 'Copy-First Design ("Wireframing with Words"): Popularized by Joanna Wiebe (Copyhackers) and Momoko Price, this rule means you always lay out your landing page copy inside a rough vertical wireframe (Google Docs, Notion, or Figma) BEFORE visual design starts. Never squeeze real sales arguments into tiny "Lorem Ipsum" boxes.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why do conversion experts advise against sending paid ad traffic directly to a company’s general homepage?',
          options: [
            'Homepages load slower than landing pages on all browsers.',
            'Homepages serve many audiences and goals at once, which dilutes message match and distracts ad visitors from taking one focused action.',
            'Search engines penalize websites that send paid ads to their homepage.',
            'Homepages cannot legally display customer testimonials or pricing.',
          ],
          correctIndex: 1,
          explanation: 'A homepage is built for multiple visitor types (job seekers, existing customers, press, new shoppers). A dedicated landing page matches the exact ad promise and removes distractions to focus on one conversion goal.',
          hint: 'Think about the airport-terminal vs. 1-on-1 conversation analogy.',
        },
      },
      {
        heading: 'Momoko Price’s Message Hierarchy: Mapping the Buyer’s Brain',
        body: `Before you write a single section heading, you need to know *what* order to present your arguments. Momoko Price’s **Message Hierarchy** organizes your VoC research into four sequential psychological layers:

1. **Motivation (Why should I care?):** Mirror the buyer’s desired outcome or current frustration using their exact words so they think, *"Finally, someone gets me."*
2. **Value (What do I get, and why is it unique?):** Deliver your UVP, explain your **unique mechanism** (the specific reason your product works where others failed), and show tangible outcomes.
3. **Anxiety (What could go wrong?):** Preempt doubts about price, fit, setup effort, or trust using proof, demos, and risk-reversing guarantees.
4. **Call-to-Action (What do I do next?):** Give one clear, low-friction next step.

**Worked Example — Turning 4 Raw VoC Quotes Into Page Architecture ($240 Ergonomic Travel Backpack)**
Suppose you mine 200 customer reviews and pre-purchase support chats for a travel backpack:

• **VoC Motivation Quote:** *"My shoulders used to ache after two hours walking through airports."*
  → *Becomes Problem Bridge H2:* **"Tired of Carry-On Bags That Wreck Your Shoulders Before You Even Board?"**
• **VoC Value Quote:** *"The weight-distributing harness makes 25 pounds feel like 10."*
  → *Becomes Unique Mechanism Block:* **"Patented Load-Shift Harness Transfers 60% of Weight Off Your Shoulders."**
• **VoC Anxiety Quote:** *"Will this actually fit under strict European budget airline seats?"*
  → *Becomes Feature Proof + Top FAQ:* **"Guaranteed Personal-Item Fit (40 × 30 × 20 cm) on Ryanair, EasyJet & Delta."**
• **VoC CTA Trigger:** *"I only bought it because returns were free if it felt too big."*
  → *Becomes CTA Click Trigger:* **"Try It on Your Next Trip — 45-Day Free Returns."**

Notice how nothing was invented out of thin air. Real buyer language became the exact backbone of the page.`,
        callout: {
          type: 'tip',
          text: 'Match page length to buyer risk and awareness: a free checklist or $15 impulse buy needs a short page, while a $240 backpack or $300/month B2B tool needs a longer page with deeper proof and objection handling.',
        },
        practice: {
          type: 'scenario',
          question: 'During VoC research for a meal-delivery service, 35% of survey respondents say: "I want healthy dinners, but I hate subscriptions that trap me and make it impossible to cancel." Which Message Hierarchy layer does this belong to, and how should you use it?',
          options: [
            'Motivation layer — turn it into a humorous blog post.',
            'Anxiety layer — address it directly with a "Skip or Cancel in 1 Click" badge next to the pricing CTA, a screenshot of the 1-click button, and a top FAQ.',
            'Value layer — ignore it because mentioning cancellation might encourage people to leave.',
            'Design layer — hide the cancellation policy in the footer legal text.',
          ],
          correctIndex: 1,
          explanation: 'Fear of being trapped in a subscription is a major Anxiety (friction) blocker. Addressing it openly right beside the CTA and in the FAQ removes fear and increases sign-ups.',
          hint: 'Does "hate subscriptions that trap me" describe a desire, a unique feature, or a fear of what could go wrong?',
        },
      },
      {
        heading: 'The 8-Block Conversion Landing Page Blueprint',
        body: `When you turn your Message Hierarchy into an actual page, most high-converting landing pages follow an **8-Block Persuasive Flow**:

1. **Hero Section (Above the Fold):** UVP H1 + Mechanism Subhead + Social Proof Anchor + Primary CTA & Click Trigger + Product Visual.
2. **Problem / Agitation Bridge:** Show you deeply understand the frustration of the "Old Way" using mined VoC phrases.
3. **Solution & Unique Mechanism:** Introduce your product as the "New Way" and explain *why* it works where cheaper alternatives failed.
4. **3–4 Outcome-Driven Feature Blocks:** Pair a product visual with short copy using the **FAB Ladder** (*Feature → Advantage → Benefit*, or *"Feature → so you can → Outcome"*).
5. **Specific Social Proof & Case Studies:** Real customer quotes tied to measurable outcomes (names, roles, or photos).
6. **How It Works (3 Simple Steps):** Dissolve implementation **friction** (the mental effort required to get started) by showing how easy it is: Step 1 → Step 2 → Step 3.
7. **Offer, Guarantee & Objection-Crushing FAQ:** Present the offer clearly, add a strong guarantee, and answer the top 5–6 VoC anxieties.
8. **Final CTA Section:** Restate the core transformation, repeat the guarantee, and show one high-contrast final button.

**Worked Example — Copy Wireframe Snippet (Blocks 1–4 in Markdown)**
Here is how a conversion copywriter hands off a copy-first wireframe to a designer:`,
        code: `## [BLOCK 1: HERO — 2-Column Split: Copy Left, Product Visual Right]
- Eyebrow Proof: ★ 4.9/5 from 3,800+ frequent flyers
- H1: Pack 5 Days of Clothes in One Under-Seat Backpack — Zero Checked-Bag Fees
- Subhead: Airline-approved 35L clamshell backpack with a load-shifting
  harness built for one-bag travelers.
- CTA Button: Build Your Pack ($240) →
- Click Trigger: Free 2-day shipping • 45-day travel trial • Lifetime warranty

## [BLOCK 2: PROBLEM BRIDGE — Centered Narrow Column]
- H2: Checking a Bag Costs $70+ Round-Trip — And Still Leaves You Waiting at Carousel 4
- Body: Bulky rollers force gate-checks, and cheap backpacks dig into your
  shoulders by Gate B12.

## [BLOCK 3: UNIQUE MECHANISM — Product Cutaway Diagram + 3 Callouts]
- H2: Meet the AeroPack 35L: Clamshell Packing Meets Hiking-Grade Comfort
- Callout 1: Opens flat like a suitcase (no digging to the bottom)
- Callout 2: Load-shift frame moves 60% of weight onto your core
- Callout 3: Sized to 40 × 30 × 20 cm for strict European & US airlines

## [BLOCK 4: FEATURE-TO-OUTCOME BLOCK — Alternating Image/Text]
- H3: Dedicated 16" Padded Laptop Vault — Breeze Through Airport Security
- Body: Unzip one lay-flat sleeve without exposing your clothes, so you clear
  TSA in 15 seconds flat.`,
        language: 'markdown',
        callout: {
          type: 'warning',
          text: 'Never write "How It Works" with 7 complicated steps. Keep it to 3 crisp steps (e.g., 1. Pick your plan → 2. Connect your store in 2 minutes → 3. Watch automated emails recover carts) so the buyer can mentally rehearse succeeding.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why does the 8-Block Blueprint include a dedicated "How It Works (3 Simple Steps)" section?',
          options: [
            'To add extra words so the page looks longer on desktop monitors.',
            'To lower perceived effort friction and help the buyer mentally picture how simple it is to get the promised result.',
            'Because Google Ads requires numbered lists on every landing page.',
            'To replace the need for a value proposition in the hero section.',
          ],
          correctIndex: 1,
          explanation: 'Even when prospects want your outcome, they hesitate if getting started feels confusing or time-consuming. A crisp 3-step breakdown removes effort friction.',
          hint: 'Think about what stops a motivated buyer from clicking when a product feels complicated.',
        },
      },
      {
        heading: 'Strategic Proof & Objection Placement',
        body: `One of the biggest differences between beginner and senior landing pages is *where* they place proof.

Beginners dump every testimonial into one lonely slider at the bottom of the page — where more than half of visitors never scroll. Senior conversion copywriters **pair proof directly with claims** all the way down the page:

• **Made a speed claim** (*"Set up in 5 minutes"*)? Drop a 1-sentence customer quote right underneath it: *"I had it live before my morning coffee cooled down. — Marcus T., Agency Owner."*
• **Made a durability or fit claim?** Place a verified customer photo or measurement callout right next to that exact paragraph.
• **Making the price ask?** Place a quick value comparison and your money-back guarantee right beside the pricing card — not three scrolls away.

**Worked Example — Before / After Proof & FAQ Rewrite**

**Testimonial:**
• *Before (Generic fluff):* *"Great product! Fast shipping and awesome team. 5 stars!" — Sarah*
• *After (Claim-paired, specific):* *"I took the AeroPack on 6 Ryanair and EasyJet flights across Europe — it slid under every single seat and saved me over €200 in bag fees." — Sarah K., Dublin*

**FAQ Section:**
Never waste FAQ slots on vanity questions (*"What inspired your company name?"*). Pull every FAQ straight from your VoC Anxiety column:
• *Before:* *"Q: Who founded AeroPack?"*
• *After:* *"Q: Will this really fit under strict European budget airline seats? A: Yes — at 40 × 30 × 20 cm, it meets personal-item rules for Ryanair, EasyJet, Wizz Air, and major US carriers. If it ever gets rejected at a gate, we refund 100% plus your gate fee."*`,
        callout: {
          type: 'shopify',
          text: 'On mobile Shopify landing pages, place your 5–6 objection-crushing FAQs inside clean collapsible accordions right above the final CTA. That keeps the page scannable while letting cautious buyers open the exact answers they need.',
        },
        practice: {
          type: 'scenario',
          question: 'Your VoC research shows 40% of prospects hesitate to buy your $240 ergonomic backpack because they worry it will not fit under strict European airline seats. Where should you address this?',
          options: [
            'Put the centimeter dimensions quietly on a separate Shipping Policy page.',
            'Address it head-on in a feature block ("Airline-Approved Personal Item Size"), a visual dimension callout, a frequent-flyer review paired right beside it, AND the #1 FAQ.',
            'Avoid mentioning airlines so you do not plant doubts in the shopper’s mind.',
            'Wait until the post-purchase confirmation email to explain how to pack it.',
          ],
          correctIndex: 1,
          explanation: 'Major buying objections never disappear when you hide them — they cause silent bounces. Meeting the #1 objection proactively with visual proof, a targeted review, and a top FAQ turns a deal-breaker into a selling point.',
          hint: 'Should you hide a major objection, or answer it right where the buyer’s doubt appears?',
        },
      },
      {
        heading: 'Common traps (and how the pros audit a landing page)',
        body: `Before publishing any landing page, run three fast pro audits to catch the traps that silently kill conversion rates:

**1. The Navigation Leak Audit**
On a dedicated paid-ad landing page, keeping a 10-link header menu (*"Blog," "Careers," "Press," "About Us"*) acts like poking holes in a bucket.
*Illustrative math:* Suppose you pay **$1.50 per click** for **10,000 monthly visitors** ($15,000 ad spend). If **18% of visitors (1,800 people)** click top-navigation links and wander off before reading your offer, you just burned **\`1,800 × $1.50 = $2,700/month\`** in wasted ad spend. Remove or minimize header links on paid landing pages so the only clear exits are scrolling or clicking the CTA.

**2. The "Work Backward From the CTA" Check**
Joanna Wiebe (Copyhackers) recommends auditing your draft from the bottom up: look at your primary CTA button, then check every single section above it and ask, *"Does this block directly help the reader feel ready to click that button?"* If a paragraph is just company history or filler, cut it.

**3. The Skim Test & Readability Check**
Read **only** your H1, H2s, H3s, and CTA buttons from top to bottom. Because most web visitors scan before reading, your headings alone should tell the entire persuasive story. Then run your body copy through a readability checker (like Hemingway Editor) and aim for a **5th–7th grade reading level** — where Unbounce’s Conversion Benchmark Report saw an **11.1% median conversion rate** versus **5.3%** for dense, professional-level copy.`,
        callout: {
          type: 'tip',
          text: 'Pro Skim-Test Trick: Print your landing page or zoom out to 50% in your browser. Highlight only the headlines, bolded bullets, and buttons. If a stranger cannot grasp the offer, proof, and guarantee from those highlighted lines alone, strengthen your headings.',
        },
        practice: {
          type: 'calculation',
          question: 'Illustrative scenario: You spend $2.00 per click to send 8,000 visitors/month to a paid-ad landing page. Your analytics show 15% of visitors click top-header links ("Blog" and "About Us") and exit without converting. How much monthly ad spend is leaking through those header links?',
          options: [
            '$1,200/month',
            '$2,400/month',
            '$3,000/month',
            '$4,800/month',
          ],
          correctIndex: 1,
          explanation: '15% of 8,000 visitors = 1,200 leaked clicks. Multiplying 1,200 clicks × $2.00/click = $2,400/month in ad spend lost before visitors even reach your offer.',
          hint: 'First find 15% of 8,000 visitors, then multiply that number by $2.00 per click.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Great landing pages are not lucky accidents — they are structured conversations engineered around buyer psychology:

• **One audience, one goal:** Send paid traffic to dedicated landing pages with stripped-down navigation, never a cluttered general homepage.
• **Follow Message Hierarchy:** Order your pitch around Motivation → Value → Anxiety → Call-to-Action, built directly from real VoC quotes.
• **Use the 8-Block Blueprint:** Guide the reader smoothly from Hero → Problem Bridge → Unique Mechanism → FAB Feature Blocks → Specific Proof → 3-Step How It Works → Offer/FAQ → Final CTA.
• **Pair claims with proof:** Place specific, outcome-backed testimonials right next to the claims they prove, and use every FAQ slot to crush a real buying anxiety.
• **Wireframe with words first & run the Skim Test:** Lay out copy before visual design, write at a 5th–7th grade reading level, and verify your headings alone tell the whole story.

**Try it yourself (15-minute drill):**
Open a blank Google Doc or Notion page and build a mini **Copy Wireframe** for a product you love (or your own store):
1. Write the H1/H2 headings for all **8 Blocks** in order.
2. Under Block 4 (Features), write two **FAB Ladder** bullets (*Feature → so you can → Outcome*).
3. Pair one specific customer review right underneath a bold claim.
4. Write **4 objection-crushing FAQs** answering real buyer worries (price, fit/compatibility, setup time, and refund policy).`,
        callout: {
          type: 'note',
          text: 'Before handing your wireframe to a designer or building it in Shopify, read it aloud from top to bottom. Anywhere you stumble or run out of breath is a sentence to shorten.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'When auditing a finished landing page draft using the "Skim Test," what are you checking for?',
          options: [
            'That every section uses the exact same word count for visual symmetry.',
            'That a scanner reading ONLY the H1, H2s, H3s, and CTA buttons can still understand the core promise, mechanism, proof, and next step.',
            'That the page contains zero bullet points so it reads like a magazine article.',
            'That all customer testimonials are grouped neatly inside one slider at the bottom.',
          ],
          correctIndex: 1,
          explanation: 'Because most visitors scan before committing to read, your headings and CTAs must carry the complete persuasive arc on their own.',
          hint: 'Think about how a busy visitor on a phone moves down a page in 10 seconds.',
        },
      },
    ],
    visualExample: {
      badge: 'LANDING PAGE ARCHITECTURE',
      title: 'Before vs. After: Proof-Paired Landing Page Flow',
      brandScenario:
        'A direct-to-consumer travel gear brand runs Google and Meta ads to a $240 carry-on backpack landing page. Visitors scroll halfway down, then drop off right before the price section.',
      hypothesis:
        'Re-architecting the page around the 8-Block Blueprint — removing header leaks, pairing airline-fit proof directly with claims, adding a 3-step How It Works block, and replacing fluff FAQs with VoC objection busters — will reduce mid-page drop-off and lift checkout starts.',
      visualType: 'copywriting',
      metrics: [
        { label: 'Scroll-to-Offer Rate (Illustrative)', before: '38%', after: '64%', lift: '+26 pts', isPositive: true },
        { label: 'Add-to-Cart Rate (Illustrative)', before: '4.1%', after: '6.3%', lift: '+54% rel.', isPositive: true },
        { label: 'Header Nav Exit Rate (Illustrative)', before: '19%', after: '3%', lift: '-16 pts', isPositive: true },
      ],
      baseline: {
        title: 'Template-First, Proof-Dumped Page',
        tag: 'BASELINE',
        description: 'Built around a generic theme layout with a leaky nav bar and unproven claims.',
        elements: [
          { label: '10-Link Header Menu (Blog, About, Careers, Press...)', type: 'alert', variant: 'danger' },
          { label: 'Generic Feature List ("Water-Resistant Nylon • YKK Zippers")', subtext: 'Specs with zero buyer outcomes', type: 'text', variant: 'neutral' },
          { label: 'Bottom Carousel: "Love it! 5 stars!"', subtext: 'Isolated at bottom where 62% never scroll', type: 'text', variant: 'warning' },
          { label: 'Fluff FAQ: "What inspired your brand name?"', type: 'text', variant: 'danger' },
        ],
        critiqueOrBenefits: [
          '19% of paid visitors leak out of the top navigation bar before seeing the offer.',
          'Material specs never connect to real travel outcomes (comfort, speed, zero bag fees).',
          'Top VoC fear (European airline under-seat fit) is never answered before the price ask.',
        ],
      },
      optimized: {
        title: '8-Block Message-Hierarchy Page',
        tag: 'OPTIMIZED',
        description: 'Copy-first wireframe pairing every claim with specific proof and VoC objection busters.',
        elements: [
          { label: 'Distraction-Free Header (Logo + Single Sticky CTA)', type: 'badge', variant: 'success' },
          { label: 'FAB Feature Block + Paired Quote', subtext: '"Slid under every Ryanair seat — saved €200 in bag fees." — Sarah K.', type: 'stat_card', variant: 'success', highlight: true },
          { label: 'How It Works (3 Steps): Pack Flat → Slide Under Seat → Walk Past Baggage Claim', type: 'progress', variant: 'info' },
          { label: 'Objection-Crushing FAQ Accordion + 45-Day Free Return Guarantee', type: 'pill', variant: 'success', highlight: true },
        ],
        critiqueOrBenefits: [
          'Stripped-down header cuts navigation leaks from 19% down to 3%.',
          'Specific customer proof sits right beside the airline-fit claim so skepticism dissolves immediately.',
          '3-step visual breakdown and VoC-backed FAQs remove effort and fit friction right above the final CTA.',
        ],
      },
      keyTakeaways: [
        'Treat every landing page as a single-goal conversation — strip out competing navigation links.',
        'Never strand testimonials in a bottom carousel; pair specific proof directly next to every bold claim.',
        'Build your FAQ directly from your top 5–6 VoC Anxiety quotes so it closes hesitant buyers.',
      ],
      developerNotes:
        'Use native HTML <details>/<summary> elements (or accessible Shopify theme accordions) for the FAQ section so mobile pages stay compact, fast-loading, and keyboard-accessible without heavy JavaScript libraries.',
    },
    deepDive: {
      title: 'Building a Copy-First Wireframe System for High-Velocity CRO Teams',
      overview:
        'High-performing CRO agencies and in-house growth teams separate messaging architecture from visual polish. By locking in Message Hierarchy and VoC proof inside a low-fidelity copy wireframe first, teams cut design revision cycles in half and ship higher-converting experiments.',
      realWorldScenario:
        'A B2B SaaS company selling automated bookkeeping to Shopify merchants spends $45,000/month on Google Ads sending traffic to a designer-led page full of abstract illustrations and generic copy. Rebuilding the page from a 1-page Momoko Price Message Hierarchy wireframe — adding a 3-step onboarding walkthrough, pairing G2 reviews next to accuracy claims, and turning top sales-call objections into FAQs — lifts demo bookings without increasing ad spend.',
      technicalPlaybook: [
        'Step 1 (Message-Mining Spreadsheet): Collect 150+ VoC quotes from reviews, support tickets, and sales calls; tag each quote as Motivation, Value, or Anxiety and rank by frequency.',
        'Step 2 (Wireframe With Words): Draft all 8 blocks vertically inside a structured Google Doc or Figma wireframe with explicit layout annotations (e.g., "[2-col split: product screenshot right, paired quote below]").',
        'Step 3 (Skim & Readability Pass): Audit all H1–H3 headings alone to confirm they tell the complete story, then simplify body copy to a 5th–7th grade reading level.',
        'Step 4 (Distraction & Proof Audit): Strip non-essential header nav links on paid landing pages, verify every major claim has adjacent proof, and confirm the FAQ covers the top 5 VoC anxieties.',
        'Step 5 (Instrument & Measure): Track scroll depth (25%/50%/75%/100%), FAQ accordion opens, and CTA clicks by section in GA4 or heatmaps (e.g., Microsoft Clarity / Hotjar) to pinpoint where future iterations will have the highest impact.',
      ],
      clientPitchTip:
        'Send clients your copy inside a rough vertical wireframe (with section labels and proof placeholders) instead of a plain wall of text in a Word doc. Clients immediately visualize the buyer journey and approve copy twice as fast.',
    },
    mistakes: [
      'Writing copy to fit pre-made "Lorem Ipsum" template boxes instead of wireframing with words first.',
      'Dumping generic 5-word testimonials ("Love this!!") into a bottom carousel instead of pairing specific proof with claims.',
      'Keeping a full website navigation menu on paid-ad landing pages and wasting FAQ slots on company trivia instead of real buying objections.',
    ],
    checklist: [
      'Structured the landing page around the 8-Block Blueprint and Momoko Price’s Message Hierarchy.',
      'Paired every major claim with adjacent, specific proof (numbers, named quotes, or product visuals).',
      'Built the FAQ section directly from the top 5–6 Anxiety quotes in your VoC research.',
      'Passed the Skim Test (headings alone tell the story), removed header nav leaks, and checked readability.',
    ],
    furtherReading: [
      { title: 'Copyhackers: Copy-First Design & Wireframing with Words', url: 'https://copyhackers.com/2017/04/copy-first-design/' },
      { title: 'Unbounce: Conversion Benchmark Report', url: 'https://unbounce.com/conversion-benchmark-report/' },
      { title: 'CXL: How to Create a Useful Value Proposition', url: 'https://cxl.com/blog/value-proposition-examples-how-to-create/' },
    ],
    simpleEnglish: {
      coreIdea:
        'A great landing page works like a helpful 1-on-1 sales conversation: it follows a clear order — hook their interest, explain the unique solution, prove every claim right away, answer their biggest worries, and ask for one clear action.',
      simplifiedTerms: [
        {
          term: 'Message Hierarchy',
          simpleMeaning: 'The step-by-step order in which a page presents ideas so they match how a buyer thinks.',
          analogy: 'Like telling a story in order — beginning, middle, and ending — instead of jumping straight to the last chapter.',
        },
        {
          term: 'Wireframing with Words',
          simpleMeaning: 'Laying out your page copy in simple vertical boxes before a designer picks colors, fonts, or templates.',
          analogy: 'Like drawing the floor plan of a house before buying paint and curtains.',
        },
        {
          term: 'FAB Ladder',
          simpleMeaning: 'Turning a dry product detail (Feature) into what it does (Advantage) and why the buyer cares (Benefit).',
          analogy: 'Not just saying "thick rubber sole," but saying "thick rubber sole → absorbs shock → so your knees do not ache after work."',
        },
      ],
      sectionSummaries: [
        {
          heading: 'The big idea in plain English',
          simpleSummary: 'Unlike a busy homepage, a landing page focuses on one audience and one goal using a natural, research-backed conversation order.',
        },
        {
          heading: 'Momoko Price’s Message Hierarchy: Mapping the Buyer’s Brain',
          simpleSummary: 'Turn real customer quotes into four sequential layers: Motivation, Value, Anxiety, and Call-to-Action.',
        },
        {
          heading: 'The 8-Block Conversion Landing Page Blueprint',
          simpleSummary: 'Build your page in 8 logical blocks from Hero to Final CTA, laying out the words in a rough wireframe before visual design.',
        },
        {
          heading: 'Strategic Proof & Objection Placement',
          simpleSummary: 'Put specific customer quotes right next to the claims they prove, and use every FAQ to answer a real buying worry.',
        },
        {
          heading: 'Common traps (and how the pros audit a landing page)',
          simpleSummary: 'Remove leaky top navigation links, cut paragraphs that do not support the CTA, and pass the Skim Test at a simple reading level.',
        },
        {
          heading: 'Recap and try it yourself',
          simpleSummary: 'Review the full architecture checklist and draft a mini 8-block copy wireframe with claim-paired proof and 4 objection-crushing FAQs.',
        },
      ],
      keyTakeaway:
        'Never design first and cram words in later: wireframe your landing page around real customer quotes, pair every bold claim with immediate proof, and turn top buyer worries into your closing FAQs.',
    },
  },
];

export default LESSONS;

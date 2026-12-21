import { Lesson } from '../../../types/curriculum';

const LESSONS: Lesson[] = [
  {
    id: 'copy-m12-l1',
    moduleId: 'copy-module-12',
    slug: 'creative-briefs-copy-wireframes-and-stakeholder-buy-in',
    title: 'Creative Briefs, Presenting Copy Wireframes & Winning Stakeholder Buy-In',
    estimatedMinutes: 55,
    objectives: [
      'Run a complete 7-Question Discovery Brief so you never write blind or get stuck in endless revisions',
      'Build clean, annotated Copy Wireframes in Figma, Balsamiq, or Google Docs that clients and designers love',
      'Present your copy with Voice of Customer (VoC) evidence to win stakeholder buy-in on the first round',
      'Handle subjective client feedback calmly using customer proof, 5-second tests, and A/B experiments',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine hiring a builder for your dream home. You would never say, *"Just build something cool by Friday!"* and walk away. You would get a house you never wanted.

A good architect follows three steps first:
1. **Ask clear questions** about your needs and style. In copywriting, this is a **Creative Brief** — a short planning sheet that locks in goals, audience, and tone rules before you write.
2. **Draw a simple floor plan** showing where each room goes. In copywriting, this is a **Copy Wireframe** — a basic black-and-white layout showing where headlines, bullets, and buttons sit.
3. **Walk you through the plan** so everyone agrees. In business, this is **Stakeholder Buy-In** — getting approval from the decision-makers who sign off on the page.

Many beginners skip these steps. They write in a plain doc, email it, and ask, *"What do you think?"* That invites vague replies like *"Make it punchier."* When you lead with a brief, present inside a wireframe, and back your words with customer proof, you earn trust as a conversion partner.`,
        practice: {
          type: 'multiple-choice',
          question: 'Why does presenting copy inside a Copy Wireframe usually lead to faster client approval than sending a plain text document?',
          options: [
            'Clients can see how the headline, subhead, bullets, and button work together visually instead of guessing how raw paragraphs will look on a page.',
            'Wireframes automatically translate copy into final HTML and CSS code for developers.',
            'Wireframes hide weak headlines behind colorful branding and photography.',
            'Clients are legally not allowed to request edits once copy is placed inside a wireframe.',
          ],
          correctIndex: 0,
          explanation: 'Non-writers struggle to picture how a plain document will look on a live website. A simple wireframe removes that imagination gap so stakeholders evaluate the actual page flow and message.',
          hint: 'Think about the "imagination gap" between reading a wall of text and seeing a page layout.',
        },
      },
      {
        heading: 'The 7-Question Copywriting Discovery Brief',
        body: `Never write a headline without answering these seven essentials:

1. **Single Conversion Goal:** The one main action a visitor should take (buy, book a demo, start a trial).
2. **Traffic Source & Awareness Level:** Where visitors click from (cold Meta ad, Google search, warm email). **Awareness Level** means how much the reader already knows about their problem and your product.
3. **Target Reader (ICP):** Your **ICP** (Ideal Customer Profile) is the one specific buyer you are writing for — never "everyone."
4. **Unique Mechanism & Offer:** A **Unique Mechanism** is the specific reason your product works better than alternatives, plus exact price, shipping, and guarantee.
5. **VoC & Analytics Assets:** **VoC** (Voice of Customer) means real buyer words from reviews, support tickets, and surveys. Also request Google Analytics 4 (GA4) and heatmap access (such as Microsoft Clarity).
6. **Brand Voice Guardrails:** 3 words for what the brand **IS** and 3 words for what it **IS NOT**.
7. **Approval Stakeholders:** Every person who has final sign-off.

### Worked Example: Mini Brief for *BrewCalm* (Shopify DTC Coffee)
* **Goal:** First-time purchase of the 2-bag Starter Kit (\$34).
* **Traffic & Awareness:** Cold Meta video ads targeting coffee drinkers with acid reflux (Problem-Aware).
* **ICP:** Professionals (30–50) who miss morning coffee but quit due to stomach burn.
* **Unique Mechanism:** Slow-roasted low-acid beans (illustrative spec) + 30-day "Love It or It's Free" guarantee.
* **VoC Assets:** 75 competitor Amazon reviews + 40 post-purchase surveys.
* **Brand Voice:** **IS** Warm, Practical, Science-Friendly. **IS NOT** Never Hypey, Never Preachy, Never Corporate.
* **Stakeholders:** Maya (Founder — final sign-off) and Dan (Head of Growth).`,
        callout: {
          type: 'warning',
          text: 'Watch out for "hidden stakeholders" — like a silent co-founder or legal advisor who never joined the kickoff call. Always ask: "Besides you, who else needs to approve this before it goes live?"',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why is defining what a brand voice is NOT (for example, "Never hypey, never corporate") just as important as defining what it IS?',
          options: [
            'It lets you skip Voice of Customer research completely.',
            'It sets clear boundaries because words like "friendly" mean different things to different people, cutting down subjective rewrite rounds.',
            'It replaces the need to confirm the product offer and guarantee.',
            'It guarantees the page will rank higher in Google search results.',
          ],
          correctIndex: 1,
          explanation: 'One founder’s "friendly" might sound "silly" to another. Adding "Not snarky, not overly casual" aligns everyone on tone before you draft a single line.',
          hint: 'Clear boundaries stop "this just does not sound like us" surprises later.',
        },
      },
      {
        heading: 'Building an Annotated Copy Wireframe (Copy Leads Design)',
        body: `Senior conversion teams follow one golden rule: **Copy leads design.** A designer cannot choose the right layout, photo, or button spacing until they know the exact message hierarchy.

A **Copy Wireframe** does not need fancy colors or custom fonts. In fact, keeping it plain black-and-white (called **low-fidelity**) is better because clients focus on the words instead of arguing over shades of blue. Popular tools in 2026 include **Figma** (standard for web and ecommerce teams), **Balsamiq** (sketch-style blocks that look intentionally rough), or clean **Google Docs tables**.

Every wireframe block should include two extra layers:
* **Layout & Designer Notes:** Tell the designer what visual belongs next to the copy (for example, *"Show a close-up of steaming coffee next to a calm stomach-comfort badge"*).
* **VoC Margin Comments:** Explain *why* a headline or bullet exists using real customer proof.

### Worked Example: Naked Text vs. Annotated Copy Wireframe (*BrewCalm*)

**Before (Weak Plain Doc):**
> Headline: Welcome to BrewCalm Coffee. Our beans are specially roasted to be gentle on your stomach. Buy our starter kit today and enjoy coffee again.

**After (Annotated Copy Wireframe Block):**
\`\`\`text
+-------------------------------------------------------------------+
| [EYEBROW]  4.9★ from 1,200+ sensitive-stomach coffee drinkers     |
| [HERO H1]  Real Morning Coffee — Zero Acid Burn                   |
| [SUBHEAD]  Slow-roasted low-acid beans that taste like a bold     |
|            medium roast, without the 10 a.m. stomach regret.      |
| [CTA BTN]  Try the 2-Bag Starter Kit ($34)                        |
| [TRIGGER]  30-day empty-bag guarantee • Free U.S. shipping        |
| [VISUAL]   Split layout: Dark mug pour on right; no cartoon icons |
+-------------------------------------------------------------------+
  [MARGIN NOTE — VoC PROOF]:
  "28 of 75 mined competitor reviews (illustrative example) complained
   that low-acid coffee 'tastes like weak tea.' That is why the subhead
   directly promises 'bold medium roast' right under the H1."
\`\`\`

Notice the difference: a **Click Trigger** (the short reassuring line right under the button) calms buyer anxiety, and the margin note shows the exact customer reason behind the words.`,
        callout: {
          type: 'tip',
          text: 'Keep your wireframe strictly black, white, and gray. As soon as you add brand colors or stock photos, stakeholders start critiquing the art instead of approving the copy.',
        },
        practice: {
          type: 'scenario',
          question: 'You finished drafting a Shopify landing page for a client who has an in-house Figma designer. What is the best way to hand over your copy so both the founder and the designer stay aligned?',
          options: [
            'Paste all the text into a single unformatted email body so the founder can read it quickly on their phone.',
            'Deliver a low-fidelity Copy Wireframe (in Figma or a structured table) labeled with [H1], [Subhead], [CTA], [Click Trigger], visual direction notes, and VoC margin comments.',
            'Hire your own graphic designer to build a final coded Shopify theme before the founder reads the words.',
            'Send only the headlines first and write the body copy after the designer finishes the page layout.',
          ],
          correctIndex: 1,
          explanation: 'A structured, annotated Copy Wireframe gives the founder clear page context and gives the designer exact hierarchy and visual cues before high-fidelity UI work begins.',
          hint: 'Remember: copy leads design, and low-fidelity structure prevents layout misunderstandings.',
        },
      },
      {
        heading: 'Presenting Copy & Handling Subjective Feedback',
        body: `How you *present* copy matters as much as the words. Never drop a link in Slack and ask, *"What do you think?"* Open questions invite random personal taste.

Use the **3-Step Walkthrough Method**:
1. **Record a 3-to-5-minute Loom video** (or host a short call) before the client reads alone. Recap the Discovery Brief goal and top VoC findings first.
2. **Walk section by section:** Explain the job of each block (e.g., *"Section 2 answers the #1 support-ticket objection"*).
3. **Ask guided questions:** *"Are all prices and product facts accurate? Does any line break our Brand Voice guardrails? Did we miss a buyer objection?"*

### Worked Example: Turning "Make It More Inspirational" Into a Win
Suppose Maya asks to change the Hero H1 to *"Awaken Your Ritual."* Use **Validate → Prove → Test**:
> *"I love the warmth of 'Awaken Your Ritual' — it fits the brand nicely. For cold Meta visitors, though, our 5-second goal is to show what this is and why it won't hurt their stomach. In our review mining, buyers searched for 'zero acid burn' and 'real coffee taste.'*
>
> *Two great options: (1) Keep 'Real Morning Coffee — Zero Acid Burn' as the Hero H1 and use 'Awaken Your Ritual' for our Brand Story section, or (2) Run a quick 5-second test on Lyssna (formerly UsabilityHub) or an A/B test so shoppers pick the winner. Which feels better to you?"*

This protects conversions, respects the founder, and positions you as a strategic advisor.`,
        callout: {
          type: 'note',
          text: 'A 5-second test (on tools like Lyssna) shows your hero section to real people for 5 seconds, hides it, and asks what the product does. It settles "clever vs. clear" debates with real user evidence in under an hour.',
        },
        practice: {
          type: 'scenario',
          question: 'A client asks to replace your clear, benefit-driven Hero H1 with a vague slogan ("Elevate Your Everyday"). What is the strongest senior copywriter response?',
          options: [
            'Change it immediately without comment so the client stays happy.',
            'Refuse firmly and tell the client that vague slogans are amateur marketing.',
            'Validate their brand vision, share the VoC evidence and 5-second clarity rationale behind your H1, and propose either placing their slogan in a Brand Story section or A/B testing both headlines.',
            'Quietly leave your headline in the final file and hope they do not notice.',
          ],
          correctIndex: 2,
          explanation: 'The Validate → Prove → Test method respects the client’s brand pride while anchoring the decision in customer data and objective testing rather than personal ego.',
          hint: 'Shift the discussion from "my taste vs. your taste" to "what customers understand in 5 seconds."',
        },
      },
      {
        heading: 'How the pros do it: Running zero-drama revision rounds',
        body: `Even great copywriters lose hours to messy revisions when they do not set clear project rules. Here is how experienced conversion copywriters keep projects smooth and profitable:

1. **Cap and structure your revision rounds:** Include **2 consolidated rounds of revisions** in your agreement. "Consolidated" means all stakeholders put their comments in one shared wireframe by one deadline — not five separate emails across three weeks.
2. **Prevent Scope Creep early:** **Scope Creep** happens when small "quick extras" (like adding 3 new pop-ups or rewriting the About page) sneak into a project without updating the price or timeline. When a client asks for an extra asset, say: *"Happy to add that! I'll send a quick add-on quote and updated timeline before we start."*
3. **Lock copy before visual design:** Get written sign-off on the Copy Wireframe before the designer builds high-fidelity screens. Fixing a headline inside a finished Shopify layout costs far more time than fixing it in a wireframe.
4. **Use a "Copy Parking Lot":** Create a small box at the bottom of your doc called *Parking Lot*. Whenever a stakeholder pitches a catchy line that doesn't fit the Hero, save it there for social posts, packaging, or email subject lines. People feel heard, and the conversion page stays sharp.

### Worked Example: The Math of Skipping the Brief (Illustrative)
Imagine you charge a flat project fee of **\$1,500** for a landing page:
* **Without a Brief & Wireframe:** You spend 6 hours writing, then 14 hours across 4 chaotic revision rounds = **20 hours total (\$75/hour effective rate)**.
* **With a Brief, Wireframe & Loom Walkthrough:** You spend 1.5 hours on the brief, 6.5 hours researching and wireframing, and 2 hours on 1 clean revision round = **10 hours total (\$150/hour effective rate)** — and the client is *happier* because the process felt effortless.`,
        practice: {
          type: 'calculation',
          question: 'Suppose you charge a flat fee of $1,800 for a landing page. With a Discovery Brief and Copy Wireframe, the whole project takes 12 hours (1 revision round). Without them, messy feedback stretches the project to 24 hours. How much higher is your effective hourly rate when you use the Brief and Wireframe?',
          options: [
            '$50 per hour higher ($125/hr vs. $75/hr)',
            '$75 per hour higher ($150/hr vs. $75/hr)',
            '$100 per hour higher ($175/hr vs. $75/hr)',
            '$150 per hour higher ($225/hr vs. $75/hr)',
          ],
          correctIndex: 1,
          explanation: 'At 12 hours, $1,800 / 12 = $150/hour. At 24 hours, $1,800 / 24 = $75/hour. Using a brief and wireframe doubles your effective hourly rate — $75/hour higher.',
          hint: 'Divide $1,800 by 12 hours, then divide $1,800 by 24 hours, and subtract the two results.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Let's lock in the core system for working with clients and teams like a senior conversion copywriter:

* **Start with the 7-Question Discovery Brief:** Confirm the single conversion goal, traffic source, Awareness Level, ICP, Unique Mechanism, VoC assets, Brand Voice (IS and IS NOT), and final decision-makers before writing.
* **Copy leads design:** Present your work inside a low-fidelity **Copy Wireframe** (Figma, Balsamiq, or structured Google Docs tables) with visual notes and VoC margin comments.
* **Guide the review:** Send a 3-to-5-minute Loom walkthrough and ask targeted accuracy/brand questions instead of *"What do you think?"*
* **Defend with evidence, not ego:** When subjective feedback arrives, use **Validate → Prove → Test** (VoC quotes, a 5-second test on Lyssna, or an A/B test).
* **Protect your process:** Use 2 consolidated revision rounds and a Copy Parking Lot to prevent scope creep.

### Try It Yourself (15-Minute Practice)
Pick a real Shopify product page or SaaS homepage you visited this week:
1. Fill out a quick **7-Question Discovery Brief** for that page (including 3 Brand Voice "IS" words and 3 "IS NOT" words).
2. Sketch one **Annotated Hero Wireframe** block (\`[H1]\`, \`[Subhead]\`, \`[CTA]\`, \`[Click Trigger]\`, \`[Visual Note]\`) in a Google Doc table or Figma frame.
3. Add **two margin notes** explaining why your headline and click trigger will reduce buyer hesitation.`,
        practice: {
          type: 'multiple-choice',
          question: 'What is the correct end-to-end order for a smooth, professional copywriting client workflow?',
          options: [
            'Draft in a plain doc → Design the final page → Send a Discovery Brief → Ask for feedback',
            'Complete the 7-Question Discovery Brief → Research VoC → Build an Annotated Copy Wireframe → Present with a Loom walkthrough & guided feedback questions',
            'Record a Loom video → Write the final copy → Skip stakeholder alignment → Publish directly',
            'Design the final colors in Figma → Ask stakeholders for favorite slogans → Fill in placeholder text',
          ],
          correctIndex: 1,
          explanation: 'Aligning on the Discovery Brief first, grounding the copy in VoC research, wireframing the hierarchy, and walking stakeholders through the logic prevents wasted work and wins Round-1 approval.',
          hint: 'Think of the architect analogy: questions first, blueprint second, walkthrough third.',
        },
      },
    ],
    visualExample: {
      id: 'vis-copy-m12-l1',
      badge: 'Client Presentation',
      title: 'Naked Google Doc vs. Annotated Copy Wireframe',
      brandScenario: 'BrewCalm (Shopify DTC Low-Acid Coffee) — Cold Meta Ad Landing Page Review',
      hypothesis: 'Presenting copy inside a low-fidelity wireframe with VoC margin annotations and a 4-minute Loom walkthrough will cut subjective client rewrites and speed up Round-1 sign-off.',
      visualType: 'copywriting',
      metrics: [
        { label: 'Revision Rounds (Illustrative)', before: '4 rounds', after: '1 round', lift: '-75% rework', isPositive: true },
        { label: 'Time to Sign-Off (Illustrative)', before: '14 days', after: '3 days', lift: '4.7x faster', isPositive: true },
        { label: 'Stakeholder Clarity', before: 'Subjective', after: 'VoC-backed', lift: 'Aligned', isPositive: true },
      ],
      baseline: {
        title: 'Raw Unformatted Copy Doc',
        tag: 'HIGH FRICTION',
        description: 'Sent via email with "Let me know what you think!" — no visual hierarchy, no designer notes, and no research rationale.',
        elements: [
          { label: 'Wall of Plain Paragraphs', subtext: 'No distinction between H1, subhead, or click trigger', type: 'text', variant: 'danger' },
          { label: 'Zero Research Citations', subtext: 'Client assumes headlines are personal guesses', type: 'alert', variant: 'warning' },
          { label: 'Open-Ended Prompt', subtext: '"Can we make it punchier?" — 19 conflicting comments', type: 'badge', variant: 'danger' },
        ],
        critiqueOrBenefits: [
          'Clients cannot picture how the words sit above the fold on mobile or desktop.',
          'Without VoC proof, feedback turns into personal opinion battles.',
          'Designers guess at layout hierarchy and accidentally shrink key proof elements.',
        ],
      },
      optimized: {
        title: 'Annotated Copy Wireframe + Loom',
        tag: 'ROUND-1 APPROVAL',
        description: 'Low-fidelity layout blocks in Figma/Docs paired with VoC margin notes, designer cues, and a 4-minute video walkthrough.',
        elements: [
          { label: '[H1] Real Morning Coffee — Zero Acid Burn', subtext: 'Margin Note: Echoes exact phrase from 28 mined reviews', type: 'stat_card', variant: 'success', highlight: true },
          { label: '[CTA] Try the 2-Bag Starter Kit ($34)', subtext: '[Click Trigger] 30-day empty-bag guarantee • Free shipping', type: 'button', variant: 'primary' },
          { label: '[Designer Note] Split Hero Layout', subtext: 'Dark steaming mug on right; keep badge clean above H1', type: 'pill', variant: 'info' },
        ],
        critiqueOrBenefits: [
          'Removes the imagination gap so stakeholders see page flow immediately.',
          'Anchors every headline choice in real customer quotes, not writer ego.',
          'Gives designers clear hierarchy cues before high-fidelity UI work starts.',
        ],
      },
      keyTakeaways: [
        'Low-fidelity black-and-white wireframes keep feedback focused on message clarity, not brand colors.',
        'Pairing each major section with a 1-sentence VoC margin note neutralizes arbitrary rewrite requests.',
        'A 3–5 minute Loom walkthrough sets the strategic frame before stakeholders leave a single comment.',
      ],
      developerNotes: 'When collaborating with Figma designers or Shopify developers, label every wireframe slot with semantic tags ([EYEBROW], [H1], [SUBHEAD], [CTA], [CLICK_TRIGGER]) so copy maps cleanly to Shopify theme section settings.',
    },
    simpleEnglish: {
      coreIdea: 'Great copywriters do not just write and hope for the best. They plan with a short brief, show the words inside a simple page layout (a wireframe), and explain every choice using real customer quotes.',
      simplifiedTerms: [
        {
          term: 'Creative Brief',
          simpleMeaning: 'A short planning sheet that lists the page goal, target buyer, offer, and brand tone rules before writing starts.',
          analogy: 'Like a recipe card you check before turning on the stove so you do not forget key ingredients.',
        },
        {
          term: 'Copy Wireframe',
          simpleMeaning: 'A plain black-and-white sketch of a webpage showing where each headline, bullet list, and button goes.',
          analogy: 'Like a simple house floor plan drawn on paper before anyone buys paint or furniture.',
        },
        {
          term: 'Stakeholder Buy-In',
          simpleMeaning: 'Getting the people who approve the project (like founders or managers) to agree with your strategy and sign off.',
          analogy: 'Like getting everyone in a road-trip car to agree on the map route before you start driving.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Plan first, show copy in a simple layout, and explain your reasons so clients approve faster.' },
        { heading: 'The 7-Question Copywriting Discovery Brief', simpleSummary: 'Lock in the goal, traffic source, buyer, offer, customer research, voice rules, and approvers before drafting.' },
        { heading: 'Building an Annotated Copy Wireframe (Copy Leads Design)', simpleSummary: 'Put copy in black-and-white blocks with designer notes and customer-quote margin comments.' },
        { heading: 'Presenting Copy & Handling Subjective Feedback', simpleSummary: 'Send a short Loom video, ask focused questions, and answer taste-based edits with data and tests.' },
        { heading: 'How the pros do it: Running zero-drama revision rounds', simpleSummary: 'Cap consolidated revision rounds, stop scope creep early, and use a Parking Lot for extra slogans.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Review the 5-step client system and practice writing a mini brief and annotated hero wireframe.' },
      ],
      keyTakeaway: 'Never send a naked document and ask "What do you think?" Present an annotated Copy Wireframe backed by Voice of Customer proof.',
    },
    deepDive: {
      title: 'Enterprise Stakeholder Alignment & Copy-First Handoff',
      overview: 'In growing ecommerce and SaaS teams, copy rarely fails because of grammar — it fails because founders, growth marketers, legal reviewers, and designers pull the page in four different directions. A structured brief-to-wireframe workflow aligns every team around one measurable conversion goal.',
      realWorldScenario: 'A Shopify Plus supplement brand had gone through three freelance copywriters in six months because the founder kept rejecting drafts as "too salesy" while the paid-media manager rejected softer drafts as "too vague." By introducing a 7-Question Discovery Brief (with explicit Brand Voice IS/IS NOT guardrails), a Figma Copy Wireframe annotated with 40 post-purchase survey quotes, and a 5-second test on Lyssna, both leaders approved the new landing page in one revision round.',
      technicalPlaybook: [
        'Run a 30-minute kickoff call to fill out the 7-Question Discovery Brief and get written sign-off on the single conversion goal and approver list.',
        'Audit GA4 landing-page behavior, Microsoft Clarity scroll maps, and 50+ customer reviews to build a tagged VoC spreadsheet (Motivation, Value, Anxiety).',
        'Draft the messaging hierarchy in a clean document first, then transfer it into a low-fidelity Figma or Balsamiq wireframe with [H1], [Subhead], [CTA], and [Click Trigger] labels.',
        'Attach concise VoC margin comments to every major headline and objection block, then record a 4-minute Loom walkthrough explaining the research and layout flow.',
        'Collect all stakeholder feedback in one consolidated round using comment-only permissions; resolve any remaining headline debate with a 5-second test on Lyssna or a live A/B split test.',
      ],
      clientPitchTip: 'Tell prospects during your sales call: "You will never have to stare at a wall of plain text and guess how it fits your store. I deliver a low-fidelity Copy Wireframe with customer-research notes and a short video walkthrough so your designer can build right away." This immediately separates you from low-cost writers.',
    },
    mistakes: [
      'Starting to write before confirming the traffic source, Awareness Level, single conversion goal, and final approvers.',
      'Delivering raw, unformatted paragraphs without wireframe hierarchy, designer notes, or VoC margin comments.',
      'Defending copy with "I just think it sounds better" instead of customer quotes, 5-second tests, and conversion principles.',
    ],
    checklist: [
      'Completed the 7-Question Discovery Brief (including Brand Voice IS and IS NOT guardrails) before drafting.',
      'Delivered copy inside a low-fidelity Copy Wireframe in Figma, Balsamiq, or structured Google Docs tables.',
      'Annotated key headlines and objection blocks with VoC data and recorded a 3–5 minute Loom walkthrough.',
      'Set clear revision rules (2 consolidated rounds) and created a Parking Lot for off-brief brand slogans.',
    ],
    furtherReading: [
      { title: 'Nielsen Norman Group: UX Stakeholder Engagement 101', url: 'https://www.nngroup.com/articles/ux-stakeholder-engagement/' },
      { title: 'Nielsen Norman Group: Stakeholder Analysis for UX Projects', url: 'https://www.nngroup.com/articles/stakeholder-analysis/' },
      { title: 'Nielsen Norman Group: UX Research Methods Glossary (Five-Second Tests)', url: 'https://www.nngroup.com/articles/ux-research-methods-glossary/' },
    ],
  },
  {
    id: 'copy-m12-l2',
    moduleId: 'copy-module-12',
    slug: 'copywriting-portfolio-and-final-teardown-capstone',
    title: 'Building a Job-Winning Copywriting Portfolio & Final Copy Teardown Capstone',
    estimatedMinutes: 60,
    objectives: [
      'Build a high-converting copywriting portfolio from scratch using 3 to 5 proof-backed Spec Case Studies',
      'Structure every portfolio piece around research, strategy, and annotated Before/After rewrites',
      'Use value-first Loom teardowns to land your first freelance clients without spammy cold emails',
      'Execute the complete Final Copy Teardown Capstone polished with the 7-Sweep Editing System',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine hiring a chef for an important dinner. One candidate hands you a bag of 40 grocery receipts and says, *"Trust me, I cook a lot."* The second serves a thoughtful **3-course tasting menu** and explains why they chose each ingredient.

Who gets hired? The second chef — every time.

Most beginners make the "grocery receipt" mistake: they send 25 random Google Docs with zero context. Busy founders will not guess what those docs were for.

A winning **Copywriting Portfolio** is a tasting menu of **3 to 5 focused Case Studies** — short visual stories showing the problem, your customer research, your strategy, and your rewritten copy.

In 2026, this matters more than ever. Any AI tool can write smooth, generic sentences in seconds. Companies pay good copywriters for **how you think**: mining real **VoC** (Voice of Customer) insights, spotting why a page leaks sales, and writing specific, testable copy that moves real buyers.`,
        practice: {
          type: 'multiple-choice',
          question: 'What separates a top-tier conversion copywriting portfolio from an average beginner portfolio?',
          options: [
            'Listing 50 unannotated links to random blog posts and social captions.',
            'Showcasing 3 to 5 focused Case Studies that reveal your VoC research, psychological strategy, Before/After rewrites, and clear reasoning behind key lines.',
            'Spending two months building custom 3D animations on your personal website before writing any samples.',
            'Hiding all writing samples behind a "Book a Call to See My Work" form.',
          ],
          correctIndex: 1,
          explanation: 'Clients hire conversion copywriters for a repeatable research-and-strategy system, not lucky sentences. Showing 3–5 well-explained Case Studies proves how you think and solve conversion problems.',
          hint: 'Think of the chef analogy: a curated tasting menu with clear reasoning beats a pile of raw links.',
        },
      },
      {
        heading: 'Building a Proof-Backed Portfolio From Scratch (Spec Case Studies)',
        body: `A common beginner worry is: *"How do I build a portfolio if I have zero paid clients yet?"*

The answer is **Spec Work** (short for "speculative work") — realistic sample projects you create on your own for real brands to show what you can do. You do not need permission to analyze a public webpage and write a better version for your portfolio, as long as you label it honestly as a **"Spec Rewrite"** or **"Independent Teardown."**

### The 3-Piece Starter Portfolio
You only need three strong pieces to cover almost every ecommerce or SaaS client brief:
1. **Landing Page or PDP Teardown & Rewrite:** A full **PDP** (Product Detail Page) or SaaS homepage rewrite with Before/After visuals.
2. **3-Part Lifecycle Email Sequence:** A Welcome or Abandoned Cart flow (3 short emails) annotated with the psychological goal of each email.
3. **3-Angle Paid Ad + Message-Matched Hero Pack:** Three different ad hooks (for example, Pain, Social Proof, and Unique Mechanism) paired with a matching **Above-the-Fold** Hero section (the top part of a webpage visible before scrolling). **Message Match** means the landing page headline immediately echoes the exact promise of the ad.

### Worked Example: A Beginner's Notion Portfolio Lineup
Host your portfolio on a clean, fast tool like **Notion** (free and quick), **Carrd**, **Framer**, or **Webflow**. Do not waste weeks tweaking fonts. Here is a crisp 3-piece lineup for someone targeting Shopify wellness stores:
* **Case Study 1 (Spec Teardown):** *CloudRest Silk Sleep Mask* — Above-the-Fold PDP Rewrite & Objection FAQ.
* **Case Study 2 (Spec Sequence):** *PeakHydrate Electrolytes* — 3-Email Abandoned Cart Recovery Flow.
* **Case Study 3 (Spec Funnel):** *BrewCalm Low-Acid Coffee* — 3 Meta Ad Angles + Message-Matched Landing Page Hero.`,
        callout: {
          type: 'warning',
          text: 'Always label spec pieces clearly as "Spec Case Study" or "Independent Teardown." Never imply that a brand hired you if they did not — honesty builds instant credibility with senior hiring managers.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'When including a Spec Case Study of a real brand in your portfolio, what is the right professional practice?',
          options: [
            'Put the brand’s logo under "Clients I Have Worked With" so your site looks more impressive.',
            'Label it honestly as a "Spec Rewrite" or "Independent Teardown," show the real public VoC research you gathered, and explain your testable conversion hypotheses.',
            'Invent fake A/B test lift numbers like "+62% revenue" to make the case study more exciting.',
            'Only write about imaginary fake companies so nobody can check your research.',
          ],
          correctIndex: 1,
          explanation: 'Hiring managers love honest spec teardowns of real brands because they can verify your VoC research and compare your rewrite against the live page. Inventing client relationships or fake metrics destroys trust immediately.',
          hint: 'Real brands + honest labeling + real public review research = maximum credibility.',
        },
      },
      {
        heading: 'The 5-Part Case Study Blueprint (Worked Example)',
        body: `Never paste copy by itself. Structure every portfolio piece using these five scannable sections so a busy founder can read it in two minutes:

1. **The Brief & Conversion Problem:** What is the page, who is the buyer, and what is leaking conversions?
2. **VoC Research Findings:** Paste 3–5 real quotes you mined from public reviews (Amazon, G2, Reddit, or Trustpilot). This step alone puts you ahead of most applicants.
3. **Strategic Diagnosis:** State the visitor's **Awareness Level**, **Market Sophistication** (how crowded and skeptical the market is), and your copy framework (such as **PAS**: Problem → Agitate → Solve).
4. **Before vs. After (Annotated):** Show the original copy next to your rewrite, with 3–4 short callout notes explaining *why* you made each change.
5. **Results or Testable Hypothesis:** Share real A/B metrics if it was a live client project. If it is spec work, write a clear hypothesis explaining what metric you would test (for example, Add-to-Cart rate).

### Worked Example: Mini Spec Case Study (*CloudRest* Sleep Mask — Illustrative)
* **Problem:** The live PDP headline says *"Sleep Better Tonight — Luxury Silk Mask."* It sounds identical to 50 cheaper masks on Amazon and ignores why buyers return masks.
* **VoC Quotes Mined (from public reviews):**
  * *"Light still leaks around my nose bridge at 6 a.m."*
  * *"Flat masks squish my eyelashes and feel uncomfortable."*
  * *"I wash mine weekly — cheap silk falls apart."*
* **Strategy:** Solution-Aware shoppers in a crowded market. Lead with the specific physical mechanism (contoured blackout cups) and kill wash-care anxiety near the button.
* **Before Hero:** *"Sleep Better Tonight. 100% Mulberry Silk. [Add to Cart]"*
* **After Hero (Annotated):**
  * **H1:** *100% Blackout Sleep — Zero Pressure on Your Eyelashes* *(Note: Directly solves the #1 & #2 VoC complaints.)*
  * **Subhead:** *Deep-molded 3D silk eye cups block streetlamps and sunrise light around your nose bridge so you can blink freely all night.* *(Note: Explains the Unique Mechanism visually.)*
  * **CTA & Click Trigger:** *Try CloudRest Risk-Free (\$38)* — *Machine-washable with included mesh bag • 60-night sleep guarantee.* *(Note: Kills wash-care and fit anxiety right at the click.)*
* **Testable Hypothesis:** Replacing the generic luxury claim with specific blackout + lash-space benefits will increase Add-to-Cart rate and reduce bounce rate on cold mobile traffic.`,
        callout: {
          type: 'tip',
          text: 'Keep every Case Study scannable! Use bold subheads, short paragraphs, and clear Before/After boxes so a founder skimming on their phone gets your value in 60 seconds.',
        },
        practice: {
          type: 'scenario',
          question: 'You just finished a Spec Case Study rewriting a SaaS homepage, so you do not have real Google Analytics or A/B test results yet. What should you put in the "Results / Impact" section?',
          options: [
            'Leave the section completely blank and hope the client does not ask.',
            'Estimate a random number like "+40% signups" and present it as a guaranteed result.',
            'State clearly that it is a spec teardown, then write a specific testable hypothesis (the primary metric you would measure, such as Free Trial Click-Through Rate, and why your VoC changes should move it).',
            'Delete the case study until a client pays you to run an A/B test.',
          ],
          correctIndex: 2,
          explanation: 'Writing a sharp, measurable hypothesis shows you think like a CRO (Conversion Rate Optimization) strategist even before touching a client’s live site.',
          hint: 'Be honest about spec status while proving you know which conversion metric matters.',
        },
      },
      {
        heading: 'Landing Your First Client With a Value-First Teardown',
        body: `Most cold emails say: *"Hi, I'm a passionate copywriter looking for clients. Need any copy?"* Founders delete those immediately because they ask for work without proving value.

Flip the script with a **Value-First Loom Teardown**:
1. Pick a real Shopify store or SaaS product you like whose homepage or PDP has vague copy.
2. Mine 20–30 of their public reviews in 20 minutes.
3. Rewrite just their **Above-the-Fold Hero** (or 1 Abandoned Cart email) in a clean wireframe.
4. Record a friendly **3-minute Loom video**:
   * **0:00–0:45:** One genuine compliment + 2 quotes you found in their reviews.
   * **0:45–2:15:** Your Before vs. After wireframe and *why* it clarifies the offer faster.
   * **2:15–3:00:** Zero-pressure close (*"Feel free to use these lines — reply 'yes' if you want the Figma link."*).

### Worked Example: 4-Sentence Outreach Email
> **Subject:** Quick 3-min Hero teardown for [Brand Name] (from your reviews)
>
> Hi [Founder Name], big fan of [Specific Product]. While reading 25 of your customer reviews, I noticed buyers kept praising [Specific Benefit], even though it isn't above the fold on your product page.
>
> I built a quick Before/After Hero wireframe and recorded a 3-minute walkthrough here: [Loom Link]. No strings attached — feel free to use any lines, or reply "send it" if you'd like the editable doc.
>
> Best, [Your Name]`,
        callout: {
          type: 'note',
          text: 'Five deeply researched, personalized teardowns almost always outperform 100 generic copy-pasted cold emails. Every teardown you record can also become a portfolio Case Study!',
        },
        practice: {
          type: 'scenario',
          question: 'Which cold outreach message is most likely to earn a positive reply from a busy Shopify store founder?',
          options: [
            'A 6-paragraph biography listing every copywriting book you have read and asking for a 30-minute discovery call.',
            'A short, polite email pointing out one specific insight from their customer reviews, paired with a 3-minute Loom video showing a free Before/After Hero rewrite.',
            'A blunt message telling the founder their current website copy is terrible and costing them thousands of dollars.',
            'An automated blast sent to 500 stores with the subject line "Need a copywriter?"',
          ],
          correctIndex: 1,
          explanation: 'Leading with genuine research on their own customers and a helpful, no-pressure 3-minute rewrite immediately proves your skill and earns trust without insulting their current site.',
          hint: 'Show value first, stay respectful, and keep the ask tiny.',
        },
      },
      {
        heading: 'Common traps & Executing Your Final Teardown Capstone',
        body: `Before you launch your portfolio and complete your capstone, watch out for three classic traps:

* **Trap 1: Endless website tinkering.** Spending four weeks picking portfolio colors and logos is procrastination in disguise. Publish 3 strong Case Studies in Notion or Carrd this week and start sharing them.
* **Trap 2: Skipping the 7-Sweep Edit.** Your first draft is never your final draft. Always run the **7-Sweep Edit** (a 7-pass editing system checking Clarity, Voice & Tone, "So What?" value, Proof, Specificity, Heightened Emotion, and Zero Risk) before publishing a single portfolio piece.
* **Trap 3: Giving up after 3 outreach emails.** Client outreach is a small-numbers funnel. Consistency wins.

### Your Final Copy Teardown Capstone (Step-by-Step)
To graduate from the Copywriting Mastery Track, complete the **Final Copy Teardown Capstone** in this module's lab using this exact 5-step checklist:
1. **Pick a Real Target:** Choose a live ecommerce PDP or SaaS landing page with vague, generic copy.
2. **Mine 10+ Real VoC Insights:** Group verbatim customer quotes into **Motivation** (what they want), **Value** (what they love), and **Anxiety** (what holds them back).
3. **Write Your Strategic Diagnosis:** Identify the traffic source, Awareness Level, Market Sophistication, and chosen copy framework.
4. **Rewrite 3 Core Assets:**
   * Complete Above-the-Fold Hero (\`H1\`, \`Subhead\`, \`3 Benefit Bullets\`, \`CTA\`, \`Click Trigger\`)
   * 1 Objection-Crushing FAQ (answering the #1 buyer anxiety)
   * 1 Message-Matched Paid Ad (whose hook matches your new H1)
5. **Polish & Annotate:** Run the 7-Sweep Edit and add short margin notes explaining the VoC proof behind every major choice.`,
        practice: {
          type: 'calculation',
          question: 'Illustrative outreach math: Suppose you send 20 tailored Value-First Loom Teardowns over a month. If 25% of founders reply to start a conversation, and 20% of those conversations turn into paid client projects, how many new paid clients do you land?',
          options: [
            '1 new paid client (5 replies × 20%)',
            '2 new paid clients (10 replies × 20%)',
            '4 new paid clients (20 replies × 20%)',
            '5 new paid clients (25% of 20)',
          ],
          correctIndex: 0,
          explanation: '20 teardowns × 25% reply rate = 5 replies. Then 5 replies × 20% close rate = 1 new paid client. Even modest conversion rates work reliably when your teardowns are genuinely useful.',
          hint: 'First find 25% of 20 to get total replies, then take 20% of that number.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `You now have the full conversion copywriting operating system — from customer psychology and VoC mining to headlines, landing pages, PDPs, emails, ads, UX microcopy, 7-Sweep editing, client wireframes, and portfolio case studies.

Here is your launch recap:
* **Quality over quantity:** 3 to 5 proof-backed Case Studies beat 50 unannotated links every time.
* **No clients? Use Spec Work:** Build a Landing Page/PDP teardown, a 3-email sequence, and a 3-angle Ad + Hero pack — labeled honestly as Spec Case Studies.
* **Show how you think:** Follow the 5-Part Case Study format (Brief/Problem → Real VoC Quotes → Strategy → Annotated Before/After → Results or Testable Hypothesis).
* **Lead with value:** Send short, polite 3-minute Loom teardowns grounded in a brand's own customer reviews.
* **Keep sharpening the craft:** Build a weekly **Swipe File** (a personal folder of great headlines, ads, and pages with notes on *why* they work), read your drafts out loud, and test relentlessly.

### Try It Yourself (20-Minute Kickoff)
Kick off your first portfolio piece right now:
1. Pick one real ecommerce product or SaaS tool you use.
2. Find **5 real customer quotes** from Amazon, G2, Trustpilot, or Reddit.
3. Open a fresh Notion page or Google Doc and write a 1-page mini Case Study outline: **Problem → 5 VoC Quotes → Before/After Hero → Testable Hypothesis**.`,
        practice: {
          type: 'multiple-choice',
          question: 'What is the most reliable long-term habit for becoming a world-class conversion copywriter after finishing this course?',
          options: [
            'Memorizing long lists of rare adjectives from a thesaurus.',
            'Consistently mining real VoC data, dissecting winning pages in a Swipe File, writing regularly, and measuring real-world conversion feedback.',
            'Avoiding competitor reviews so your writing stays completely original.',
            'Stopping after your first draft so you never overthink a headline.',
          ],
          correctIndex: 1,
          explanation: 'World-class copywriters combine continuous customer immersion (VoC), deliberate Swipe File study, regular writing/editing practice, and real-world testing feedback.',
          hint: 'Great copywriting is a repeatable research-and-testing habit, not a vocabulary contest.',
        },
      },
    ],
    visualExample: {
      id: 'vis-copy-m12-l2',
      badge: 'Portfolio Upgrade',
      title: 'Raw Links Folder vs. 5-Part Spec Case Study',
      brandScenario: 'CloudRest Silk Sleep Mask (Spec Ecommerce PDP Teardown for a Beginner Portfolio)',
      hypothesis: 'Replacing a raw Google Drive folder of unannotated docs with 3 structured Case Studies (featuring real VoC quotes, annotated Before/After wireframes, and testable hypotheses) will dramatically increase interview and client-call callbacks.',
      visualType: 'copywriting',
      metrics: [
        { label: 'Recruiter Skim Time', before: '15 sec exit', after: '2+ min read', lift: 'High engagement', isPositive: true },
        { label: 'Strategic Proof', before: 'None shown', after: 'VoC + Strategy', lift: 'Differentiated', isPositive: true },
        { label: 'Perceived Level', before: 'Junior writer', after: 'CRO Copywriter', lift: 'Premium tier', isPositive: true },
      ],
      baseline: {
        title: 'Generic Portfolio Folder',
        tag: 'IGNORED',
        description: 'A Google Drive link containing 20 unorganized docs with zero context, no customer research, and no explanation of results.',
        elements: [
          { label: '20 Raw Google Docs', subtext: 'No brief, no target audience, no Before/After context', type: 'text', variant: 'danger' },
          { label: '"Sleep Better Tonight"', subtext: 'Generic headline with no VoC proof or differentiation', type: 'alert', variant: 'warning' },
          { label: 'Generic Bio Pitch', subtext: '"Passionate writer who loves crafting engaging content"', type: 'badge', variant: 'danger' },
        ],
        critiqueOrBenefits: [
          'Looks indistinguishable from generic AI-generated writing samples.',
          'Forces busy founders to guess what problem the copy was meant to solve.',
          'Provides zero evidence of research rigor or conversion thinking.',
        ],
      },
      optimized: {
        title: '5-Part Annotated Spec Case Study',
        tag: 'CLIENT-READY',
        description: 'Clean Notion/Framer Case Study walking through the leaky PDP, 3 real VoC quotes, strategy diagnosis, annotated Before/After Hero, and A/B hypothesis.',
        elements: [
          { label: 'VoC Research Snapshot', subtext: '3 verbatim review quotes: light leak, squished lashes, washing fear', type: 'pill', variant: 'info' },
          { label: 'After H1: 100% Blackout Sleep — Zero Pressure on Your Eyelashes', subtext: 'Annotated with exact customer-quote proof + 3D cup mechanism', type: 'stat_card', variant: 'success', highlight: true },
          { label: 'Testable A/B Hypothesis', subtext: 'Primary KPI: Mobile Add-to-Cart Rate • Honest "Spec Teardown" tag', type: 'badge', variant: 'primary' },
        ],
        critiqueOrBenefits: [
          'Proves strategic research thinking in under 60 seconds of skimming.',
          'Shows clear mastery of Awareness Levels, Unique Mechanism, and Click Triggers.',
          'Doubles as a ready-to-send Value-First Loom Teardown for client outreach.',
        ],
      },
      keyTakeaways: [
        'Hiring managers buy your thinking process, not just polished sentences.',
        'Real public VoC quotes turn a beginner Spec Case Study into unmistakable proof of skill.',
        'Always pair your Before/After rewrite with 3–4 short annotations and a clear testable hypothesis.',
      ],
      developerNotes: 'Publish Case Studies on a fast, mobile-friendly page (Notion, Framer, Webflow, or Carrd) with crisp high-contrast Before/After screenshots so busy founders can read your annotations on a phone without pinching and zooming.',
    },
    simpleEnglish: {
      coreIdea: 'You do not need past paid clients to build a great copywriting portfolio. Create 3 to 5 honest Spec Case Studies that show your customer research, your strategy, and your Before/After rewrites.',
      simplifiedTerms: [
        {
          term: 'Spec Work',
          simpleMeaning: 'A realistic sample project you create on your own for a real brand (without being hired) to prove your skills.',
          analogy: 'Like a pastry chef baking three sample cakes for their window display so walk-in customers can see their skill.',
        },
        {
          term: 'Case Study',
          simpleMeaning: 'A short, structured story explaining the problem, your research, your strategy, and the final copy you wrote.',
          analogy: 'Like a doctor’s chart showing the symptoms, the test results, and why a specific treatment was chosen.',
        },
        {
          term: 'Swipe File',
          simpleMeaning: 'A personal folder where you save great ads, headlines, and webpages along with notes on why they work.',
          analogy: 'Like an artist’s sketchbook full of favorite techniques you can study whenever you start a new piece.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'A portfolio of 3–5 strategic Case Studies beats a messy folder of raw writing links.' },
        { heading: 'Building a Proof-Backed Portfolio From Scratch (Spec Case Studies)', simpleSummary: 'Create 3 core spec pieces (PDP/Landing Page, 3-Email Flow, Ads + Hero) and label them honestly.' },
        { heading: 'The 5-Part Case Study Blueprint (Worked Example)', simpleSummary: 'Show the Problem, real VoC Quotes, Strategy, Annotated Before/After, and Results or Hypothesis.' },
        { heading: 'Landing Your First Client With a Value-First Teardown', simpleSummary: 'Send short, polite 3-minute Loom teardowns based on real customer reviews instead of generic pitches.' },
        { heading: 'Common traps & Executing Your Final Teardown Capstone', simpleSummary: 'Avoid website procrastination, polish with the 7-Sweep Edit, and complete your 5-step Capstone.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Review the portfolio system and draft your first 1-page mini Case Study outline today.' },
      ],
      keyTakeaway: 'Clients pay for research-backed thinking, not generic words. Build 3–5 VoC-driven Case Studies and lead client outreach with helpful 3-minute Loom teardowns.',
    },
    deepDive: {
      title: 'Positioning as a Research-Led Conversion Copywriter in the AI Era',
      overview: 'As generative AI makes generic, grammatically correct copy practically free, market demand has shifted sharply toward conversion copywriters who own customer research, qualitative synthesis, messaging hierarchy, and experimentation. A case-study portfolio is your clearest proof that you operate at this strategic level.',
      realWorldScenario: 'A junior copywriter with zero agency experience wanted to break into Shopify DTC retainers. Instead of applying to job boards with a resume, she built three Notion Spec Case Studies (a PDP teardown, a 3-part cart-recovery sequence, and a 3-angle Meta ad + Hero pack), each citing 15+ real customer reviews. She sent 18 personalized 3-minute Loom teardowns to mid-sized Shopify brands, booked 4 founder calls, and signed her first \$2,000/month conversion copywriting retainer within five weeks (illustrative career path).',
      technicalPlaybook: [
        'Choose one focus niche (such as Shopify DTC ecommerce or B2B SaaS) so all 3–5 portfolio Case Studies speak directly to the same buyer type.',
        'Build your 3 anchor Spec Case Studies: (1) Above-the-Fold PDP or Landing Page Teardown, (2) 3-Email Welcome or Abandoned Cart Sequence, and (3) 3-Angle Paid Ad + Message-Matched Hero Pack.',
        'Mine 15–30 real customer quotes per project from Amazon, G2, Reddit, or Trustpilot, tagging each quote by Motivation, Value, and Anxiety.',
        'Present each Case Study in a scannable 5-part layout on Notion, Framer, or Carrd with clear Before/After wireframes, margin annotations, honest "Spec Teardown" labels, and a measurable A/B hypothesis.',
        'Turn each teardown into value-first outreach: send a respectful 5-sentence email + 3-minute Loom video to 5 well-matched founders per week, tracking replies and refining your hook.',
      ],
      clientPitchTip: 'In interviews or discovery calls, walk through one Case Study in 3 minutes using the exact sequence: "Here is what customers were complaining about in reviews → Here is what the old Hero missed → Here is the rewritten wireframe and the exact metric we would test." Showing a calm, repeatable system closes deals faster than any resume.',
    },
    mistakes: [
      'Uploading raw Google Docs of copy with zero context, VoC research, or explanation of why choices were made.',
      'Waiting for a paid client before building samples instead of publishing 3 honest, strategic Spec Case Studies.',
      'Pitching prospects with generic "I am a passionate writer" emails instead of leading with a specific, VoC-backed Loom teardown of their page.',
    ],
    checklist: [
      'Built 3 to 5 focused portfolio Case Studies (Landing Page/PDP, 3-Part Email Sequence, 3-Angle Ad + Message-Matched Hero).',
      'Included real VoC quotes, strategic diagnosis, annotated Before/After comparisons, and honest Spec labels where applicable.',
      'Drafted a respectful 5-sentence outreach template paired with a 3-minute Value-First Loom Teardown structure.',
      'Completed the Final Copy Teardown Capstone and polished every asset with the 7-Sweep Editing System.',
    ],
    furtherReading: [
      { title: 'Nielsen Norman Group: 5 Steps to Creating a UX Portfolio', url: 'https://www.nngroup.com/articles/5-steps-to-creating-a-ux-design-portfolio/' },
      { title: 'Nielsen Norman Group: Presenting Your Case Study in an Interview', url: 'https://www.nngroup.com/articles/presenting-ux-case-study-interview/' },
      { title: 'Nielsen Norman Group: UX Writing Study Guide', url: 'https://www.nngroup.com/articles/ux-writing-study-guide/' },
    ],
  },
];

export default LESSONS;

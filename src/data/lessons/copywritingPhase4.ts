import { Lesson } from '../../types/curriculum';

export const COPYWRITING_PHASE_4_LESSONS: Lesson[] = [
  // =========================================================================
  // MODULE 10: Ruthless Self-Editing & Proof Stacking (copy-module-10)
  // =========================================================================
  {
    id: 'copy-m10-l1',
    moduleId: 'copy-module-10',
    slug: 'joanna-wiebe-7-sweep-editing-system',
    title: 'The 7-Sweep Editing System: Cutting Fluff, Rhythm & Readability',
    estimatedMinutes: 45,
    objectives: [
      'Apply Joanna Wiebe’s 7-Sweep Editing System to polish rough drafts into high-converting copy',
      'Cut 30–40% of wordiness, adverbs, passive voice, and throat-clearing intros',
      'Use the Read-Aloud Test and Grade 6–8 readability targets to maximize comprehension and flow',
    ],
    sections: [
      {
        heading: 'Joanna Wiebe’s 7-Sweep Editing Framework',
        body: `Great copy isn't written — it is **edited**. First drafts are supposed to be messy. Instead of editing randomly, Copyhackers founder **Joanna Wiebe** developed the **7-Sweep Editing System**, where you read through your draft 7 focused times — fixing ONE specific dimension per pass:

1. **Clarity Sweep:** Is every single sentence 100% unmistakable on the first read? Delete jargon, clever puns, and vague pronouns.
2. **Voice & Tone Sweep:** Does this sound like a real human speaking to one friend, or a stiff legal committee?
3. **So-What? Sweep:** Challenge every feature and claim — did you clearly connect it to a benefit the reader actually cares about?
4. **Prove-It Sweep:** Circle every claim ("fast", "trusted", "easy"). Did you back it up with proof right next to it?
5. **Specificity Sweep:** Replace vague words (*"many customers"*, *"save time"*) with crisp numbers (*"14,200+ Shopify founders"*, *"save 6.5 hours every week"*).
6. **Heightened Emotion Sweep:** Are your verbs and imagery vivid? Swap dull verbs (*"helps you make"*) for active sensory verbs (*"locks in"*, *"cuts"*, *"triggers"*).
7. **Zero-Risk Sweep:** Are guarantees, privacy assurances, and friction-reducers present right beside every CTA?`,
        callout: {
          type: 'tip',
          text: 'Never edit while writing your first draft! Writing uses your creative generative brain; editing uses your analytical critic brain. Draft fast and messy, walk away for 20 minutes, then run your 7 Sweeps ruthlessly.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why does Joanna Wiebe’s 7-Sweep Editing System inspect only ONE dimension per pass (e.g., Clarity pass, then Specificity pass, then Prove-It pass)?',
          options: [
            'To make editing take 7 times longer so freelancers can bill more hours.',
            'Because trying to fix clarity, tone, proof, and specificity all at once overwhelms working memory and lets weak claims slip through.',
            'Because you must always write exactly 7 paragraphs.',
            'Because grammar checkers don’t work on landing pages.',
          ],
          correctIndex: 1,
          explanation: 'Single-focus sweeps catch far more flaws — during a Prove-It sweep you spot unsupported claims you completely missed while checking grammar or tone.',
          hint: 'Think about multitasking vs. focused single-variable checklists.',
        },
      },
      {
        heading: 'The Red-Ink Diet: Cutting 40% of Fluff & The Read-Aloud Test',
        body: `Most first drafts contain 30–40% "fluff" that slows down the Slippery Slide. Hunt and delete these 5 killers:
• **Throat-Clearing Intros:** Delete the first 1–2 warm-up sentences (*"In today's fast-paced digital world, businesses are always looking for..."*). Start at sentence 3!
• **Weasel Words & Weak Adverbs:** Delete *"very"*, *"really"*, *"actually"*, *"basically"*, *"just"*, *"in order to"* (replace *"in order to"* with *"to"*).
• **Passive Voice:** Change *"Your skin will be hydrated by our serum"* → *"Our serum locks in 24-hour hydration."*
• **Nominalizations (Verbs turned into clunky nouns):** Change *"Make an improvement to your conversion rate"* → *"Lift your conversion rate."*

**Two Mandatory Final Tests:**
1. **The Read-Aloud Test:** Read every single word out loud. Anywhere you stumble, run out of breath, or sound like a robot — rewrite it immediately.
2. **Grade 6–8 Readability (Hemingway App):** Even PhDs and CEOs prefer easy-to-read web copy when tired or scrolling on a phone. Aim for Grade 6–8 readability.`,
        practice: {
          type: 'scenario',
          question: 'Apply the Red-Ink Diet to this sentence: "In today’s modern business landscape, our innovative platform is specifically designed in order to help teams make an improvement to their email response times very quickly." Which edit is strongest?',
          options: [
            'In today’s fast-paced landscape, our very innovative platform helps teams improve response times quickly.',
            'Cut your team’s email response time in half — starting today.',
            'Our platform is utilized by modern businesses for the improvement of email speeds.',
            'Make an improvement to your email response times with our innovative software.',
          ],
          correctIndex: 1,
          explanation: 'It deletes the throat-clearing intro ("In today’s modern business landscape"), cuts "in order to" and "very", eliminates nominalizations ("make an improvement to"), and replaces fluff with a punchy, active 10-word benefit.',
          hint: 'Cut throat-clearing, nominalizations, weak adverbs, and passive phrasing.',
        },
      },
    ],
    mistakes: [
      'Leaving "In today’s fast-paced world..." throat-clearing openings in live copy.',
      'Writing at a Grade 13 academic reading level to "sound smart" — which actually lowers comprehension and trust.',
      'Skipping the Read-Aloud Test before publishing or sending copy to a client.',
    ],
    checklist: [
      'Completed all 7 focused editing sweeps (Clarity, Voice, So-What, Prove-It, Specificity, Emotion, Zero-Risk).',
      'Cut throat-clearing intros, weak adverbs, passive voice, and nominalizations by 25–40%.',
      'Read the entire piece aloud and checked readability (Grade 6–8 target).',
    ],
    furtherReading: [
      { title: 'Hemingway Editor (Free Readability & Fluff Checker)', url: 'https://hemingwayapp.com/' },
    ],
  },
  {
    id: 'copy-m10-l2',
    moduleId: 'copy-module-10',
    slug: 'proof-stacking-and-specificity-upgrades',
    title: 'Proof Stacking, Specificity Upgrades & Turning Weak Claims into Evidence',
    estimatedMinutes: 50,
    objectives: [
      'Upgrade vague marketing adjectives into concrete, verifiable proof points',
      'Deploy 6 distinct types of conversion proof (Data, Customer Voice, Visual Demo, Third-Party Authority, Mechanism, Guarantee)',
      'Master the "Claim → Proof → Implication" micro-structure',
    ],
    sections: [
      {
        heading: 'The Rule of Specificity: Why Odd Numbers Beat Round Claims',
        body: `Legendary copywriter **Claude Hopkins** (*Scientific Advertising*) discovered a timeless law of human psychology: **Platitudes roll off the mind like water off a duck's back, while specific facts stick like glue.**

Watch what happens when you swap vague claims for concrete specificity:
• *Vague:* "Thousands of happy customers" → *Specific:* **"14,382 verified 5-star reviews"**
• *Vague:* "Fast shipping" → *Specific:* **"Order by 2 PM EST, ships same day from Ohio"**
• *Vague:* "Long battery life" → *Specific:* **"42 hours of continuous playback — 3 full cross-country flights on one charge"**
• *Vague:* "Save a lot of money" → *Specific:* **"Cuts your $420/mo agency retainer down to $49/mo"**

Notice how specificity doesn't just sound more believable — it helps the reader **visualize the product in their actual life** ("3 full cross-country flights").`,
        practice: {
          type: 'multiple-choice',
          question: 'Why does "14,382 verified buyers" generally feel more credible to readers than "Over 10,000 happy customers"?',
          options: [
            'Because 14,382 is a prettier number.',
            'Because precise, non-rounded numbers signal real measurement rather than rough marketing exaggeration.',
            'Because readers hate the word "customers."',
            'Because exact numbers are required by law on all websites.',
          ],
          correctIndex: 1,
          explanation: 'Specific, exact numbers subconsciously trigger "this was actually measured," whereas rounded claims ("thousands", "over 10,000") trigger marketing skepticism.',
          hint: 'Think about how your brain reacts to "about 100%" vs. "94.3% in a 12-week clinical trial."',
        },
      },
      {
        heading: 'The 6 Types of Proof You Can Stack on Any Page',
        body: `Whenever you make a bold promise, immediately ask: *"If a skeptical stranger says 'Yeah, right — prove it!', what is my answer?"* Stack multiple proof types so both emotional and analytical buyers are convinced:

1. **Statistical / Clinical Proof:** Measured study outcomes (*"89% of testers reported deeper sleep within 14 nights"*).
2. **Verbatim Customer Proof (Specific Testimonials):** Always bold the single punchiest quote line above the full review, and include **Name + Photo + Specific Context** (*"Maya R., Verified Buyer — Side Sleeper"*).
3. **Visual / Demonstration Proof:** Before/after photos, 10-second GIFs of the product working, or live interactive calculators.
4. **Authority & Press Proof:** Certifications, dermatologist/engineer endorsements, awards, or media logos (*"As seen in Wirecutter"*).
5. **Logical Mechanism Proof:** Explaining *how* it works in plain English makes the outcome feel inevitable.
6. **Skin-in-the-Game Proof (Guarantee):** Putting your own money on the line proves you stand behind every claim.`,
        practice: {
          type: 'scenario',
          question: 'Which customer testimonial is formatted for maximum conversion impact on a landing page?',
          options: [
            '"Great product, fast delivery! 5 stars!" — User123',
            'Headline: "Cut my weekly invoicing from 4 hours to 12 minutes." Quote: "I used to dread Friday afternoons chasing late payments. Since switching in March, every client pays within 48 hours." — Daniel K., Freelance Brand Designer (with photo)',
            '"Highly recommended!! A+++" — Anonymous',
            'A 600-word unformatted wall of text with no bold headline.',
          ],
          correctIndex: 1,
          explanation: 'It includes a scannable bold pull-quote with a specific before/after metric, a relatable story, and real human attribution (name, role, photo).',
          hint: 'Look for scannability, concrete before/after metrics, and authentic identity.',
        },
      },
    ],
    mistakes: [
      'Making bold claims ("#1 fastest", "best quality") with zero adjacent proof.',
      'Using anonymous, generic testimonials ("Love it! — J.S.") that look fabricated.',
      'Leaving long testimonials without a bold 1-line pull-quote headline for skimmers.',
    ],
    checklist: [
      'Replaced every vague adjective ("fast", "many", "high-quality") with concrete, measurable specifics.',
      'Stacked at least 3 distinct proof types across the page (e.g., Data + Specific Testimonials + Mechanism).',
      'Added bold scannable pull-quote headlines and real buyer context to every testimonial.',
    ],
    furtherReading: [
      { title: 'Scientific Advertising by Claude Hopkins (Classic Reference)', url: 'https://www.scientificadvertising.com/' },
    ],
  },

  // =========================================================================
  // MODULE 11: A/B Testing Copy, Analytics & Ethics (copy-module-11)
  // =========================================================================
  {
    id: 'copy-m11-l1',
    moduleId: 'copy-module-11',
    slug: 'testing-copy-hypotheses-5-second-tests-and-ab-experiments',
    title: 'Testing Copy Hypotheses: 5-Second Tests, Heatmaps & A/B Experiments',
    estimatedMinutes: 45,
    objectives: [
      'Validate hero copy clarity BEFORE launch using 5-Second Tests (Lyssna / Wynter)',
      'Read scroll maps and click maps to spot exactly where readers lose interest in your copy',
      'Design statistically valid copy A/B tests with clear hypotheses and primary conversion metrics',
    ],
    sections: [
      {
        heading: 'Pre-Launch Copy Validation: The 5-Second Test & Message Testing',
        body: `Don't wait for an expensive A/B test to discover your hero headline is confusing. Test your copy *before* publishing using two fast qualitative tools:

**1. The 5-Second Test (Lyssna / UsabilityHub):**
Show 15–20 people in your target audience your hero section for **exactly 5 seconds**, then hide it and ask:
• *What does this company sell?*
• *Who is this product for?*
• *What is the main benefit you remember?*
If fewer than **80% of respondents** answer accurately, rewrite your H1 and subhead before writing a single line of code!

**2. B2B / ICP Message Testing (Wynter):**
Put your full landing page wireframe in front of 12–15 verified members of your Ideal Customer Profile (e.g., VPs of Marketing or Shopify Founders) and have them highlight exactly where they feel **clarity, confusion, skepticism, or excitement**.`,
        callout: {
          type: 'tip',
          text: 'Even with $0 budget, you can run a DIY 5-Second Test with 5 friends or peers who don’t know your project: flash the screen for 5 seconds, close the laptop, and ask "What did you just see?" Their hesitation will expose every unclear phrase immediately.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'In a 5-Second Test of your landing page hero section, what benchmark tells you your Value Proposition is clear enough to ship?',
          options: [
            'At least 20% of testers like the background color.',
            'At least 80% of testers can accurately explain what the product is, who it is for, and the main benefit after a 5-second glance.',
            'Testers memorize your company’s phone number.',
            '100% of testers say the headline is funny.',
          ],
          correctIndex: 1,
          explanation: 'If 80%+ of cold viewers accurately grasp the product, audience, and core benefit in 5 seconds, your hero copy passes clarity validation.',
          hint: 'The 5-second test measures instant comprehension, not aesthetic taste.',
        },
      },
      {
        heading: 'Designing Copy A/B Tests That Actually Move the Needle',
        body: `When A/B testing copy on live traffic, avoid the rookie trap of testing microscopic changes (*"Get Started"* vs. *"Get Started Now"* — tiny changes rarely reach statistical significance on moderate traffic).

Instead, test **big strategic copy hypotheses** grounded in your VoC research:
• **Value Prop Angle Test:** Pain/Loss-Aversion headline (PAS) vs. Aspirational Outcome headline (BAB).
• **Awareness / Length Test:** Short Product-Aware page vs. Long-Form Mechanism + Proof page.
• **Offer / Risk-Reversal Test:** Standard 30-day return policy vs. Bold 60-day empty-bottle guarantee + click trigger.

**Structured Copy Hypothesis Format:**
*"Because [VoC/Heatmap Evidence], changing [Copy Element] from [Control] to [Variant] for [Audience] will increase [Primary Metric: CVR / RPS / Lead Rate] by addressing [Psychological Friction/Desire]."*

Always run tests for at least **2 full business cycles (14 days)** and never stop early when a variant looks ahead on Day 3 (the Peeking Trap).`,
        practice: {
          type: 'scenario',
          question: 'Scroll maps show 65% of visitors bounce above the fold on your landing page, and on-site polls reveal visitors don’t understand how your product differs from cheaper Amazon versions. Which A/B test is highest impact?',
          options: [
            'Testing a 2px border radius change on the footer icons.',
            'Testing a rewritten Hero UVP + Unique Mechanism subhead + "Us vs. Generic" comparison callout above the fold.',
            'Changing the period at the end of the H1 to an exclamation mark.',
            'Testing a new font weight on the Privacy Policy link.',
          ],
          correctIndex: 1,
          explanation: 'Big behavioral problems (65% above-the-fold bounce + differentiation confusion) require a bold messaging test focused on UVP clarity and Unique Mechanism.',
          hint: 'Match the scale of your copy test to the scale of the user friction.',
        },
      },
    ],
    mistakes: [
      'A/B testing tiny synonym swaps on low-traffic sites where results will never reach statistical significance.',
      'Declaring a copy winner after 48 hours before hitting required sample size and 14-day business cycle coverage.',
      'Measuring only button clicks (CTR) without checking downstream Revenue Per Session (RPS) or qualified leads.',
    ],
    checklist: [
      'Ran a 5-Second Clarity Test on the hero section before launching.',
      'Wrote a structured, evidence-backed copy hypothesis before starting an A/B test.',
      'Committed to a 14-day minimum runtime and downstream revenue/conversion guardrails.',
    ],
    furtherReading: [
      { title: 'CXL: How to A/B Test Copywriting Effectively', url: 'https://cxl.com/blog/ab-testing-copy/' },
    ],
  },
  {
    id: 'copy-m11-l2',
    moduleId: 'copy-module-11',
    slug: 'ethical-copywriting-white-hat-persuasion-vs-dark-patterns',
    title: 'Ethical Copywriting: White-Hat Persuasion vs. Dark Patterns & Compliance',
    estimatedMinutes: 45,
    objectives: [
      'Draw a crystal-clear line between ethical persuasion and manipulative dark patterns',
      'Spot and eliminate deceptive copy tactics (fake urgency, confirmshaming, hidden auto-renewals, fabricated proof)',
      'Write compliant health, financial, and testimonial copy that protects clients from FTC and ad-platform bans',
    ],
    sections: [
      {
        heading: 'Ethical Persuasion vs. Manipulative Dark Patterns',
        body: `Copywriting is a superpower — and like any superpower, it can build beloved 10-year brands or burn trust overnight.

**Ethical Persuasion (White-Hat):** Helps the *right* buyer clearly see real value, overcome genuine uncertainty, and make a confident decision they will be glad they made 30 days later.
**Dark Patterns (Black-Hat):** Tricks, pressures, or shames someone into taking an action they wouldn't take if they had full clarity.

5 Dark Patterns Great Copywriters Refuse to Write:
1. **Fake Scarcity / Evergreen Countdown Timers:** *"Only 2 left in stock!"* when the warehouse has 5,000 units, or a timer that resets every time you refresh.
2. **Confirmshaming:** Manipulative opt-out links like *"No thanks, I hate saving money and want to stay broke."* (Use respectful opt-outs: *"No thanks, maybe later"*).
3. **Hidden Subscriptions / Roach Motels:** Burying auto-renewal terms in 8px gray font so customers accidentally sign up for monthly charges.
4. **Fabricated Testimonials or Cherry-Picked Atypical Results:** Inventing fake reviews or promising outlier results as typical.
5. **Fear-Mongering Without Relief:** Exploiting insecurities cruelly rather than empathizing constructively.`,
        callout: {
          type: 'warning',
          text: 'Beyond ethics, dark patterns destroy business economics: they spike chargebacks, refund rates, 1-star Trustpilot reviews, Meta ad account bans, and FTC enforcement fines.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Which email popup opt-out link is an example of "Confirmshaming" (a manipulative dark pattern)?',
          options: [
            '"No thanks, I’ll browse at full price."',
            '"No thanks, I prefer wasting hours on messy spreadsheets and losing clients."',
            '"Maybe later"',
            '"Close"',
          ],
          correctIndex: 1,
          explanation: 'Confirmshaming tries to guilt or insult users into opting in. Respectful, neutral opt-out links preserve brand dignity and long-term trust.',
          hint: 'Which option tries to make the reader feel foolish for clicking "No"?',
        },
      },
      {
        heading: 'Compliance Basics: FTC Rules & Ad Platform Policies',
        body: `Professional copywriters protect their clients from account bans and legal trouble:
• **Health & Supplement Claims:** Never claim a supplement or skincare product *"cures, treats, or prevents"* a medical disease unless FDA-approved. Focus on structure/function benefits (*"supports restful sleep"*, *"helps soothe dry skin"*).
• **Meta / TikTok Personal Attribute Policy:** Never call out sensitive personal attributes directly with *"you"* in ad copy (e.g., avoid *"Are you overweight and depressed?"* — instead use third-person storytelling or benefit framing: *"A gentle daily routine for sustainable energy"*).
• **Truthful Pricing & Testimonials:** Compare-at prices must be genuine historical prices, and paid endorsements/affiliates must be clearly disclosed.`,
        practice: {
          type: 'scenario',
          question: 'A wellness client asks you to write a Meta ad headline: "Cure Your Chronic Anxiety in 7 Days With Our Ashwagandha Gummies!" How should a senior copywriter respond?',
          options: [
            'Write it verbatim because the client is always right.',
            'Flag the compliance risk immediately (unsubstantiated disease cure claim violates FTC rules and Meta ad policies) and rewrite it into a strong, compliant benefit hook like "Unwind Naturally After Stressful Days — Clinically Studied KSM-66 Ashwagandha."',
            'Keep the word "Cure" but put it in quotation marks.',
            'Hide the claim in the image instead of the caption.',
          ],
          correctIndex: 1,
          explanation: 'A great copywriter protects the client’s ad account and legal standing while still crafting persuasive, compliant copy grounded in real ingredients and outcomes.',
          hint: 'Protect both the buyer and the client’s brand/ad account.',
        },
      },
    ],
    mistakes: [
      'Using fake countdown timers or invented "Only 3 left!" urgency badges.',
      'Writing confirmshaming popup close links that irritate visitors.',
      'Making unsubstantiated medical or guaranteed income claims that get Meta/Google ad accounts permanently banned.',
    ],
    checklist: [
      'Every urgency, scarcity, and proof claim is 100% truthful and verifiable.',
      'Eliminated confirmshaming, hidden billing terms, and deceptive opt-outs.',
      'Verified ad and landing page claims comply with FTC guidelines and Meta/Google policies.',
    ],
    furtherReading: [
      { title: 'Deceptive Design (Dark Patterns Taxonomy & Examples)', url: 'https://www.deceptive.design/' },
    ],
  },

  // =========================================================================
  // MODULE 12: Copywriting Portfolio, Client Briefs & Capstone (copy-module-12)
  // =========================================================================
  {
    id: 'copy-m12-l1',
    moduleId: 'copy-module-12',
    slug: 'creative-briefs-copy-wireframes-and-stakeholder-buy-in',
    title: 'Creative Briefs, Presenting Copy Wireframes & Winning Stakeholder Buy-In',
    estimatedMinutes: 55,
    objectives: [
      'Run a thorough Copywriting Discovery Brief so you never write blind or suffer endless revisions',
      'Deliver professional annotated Copy Wireframes in Google Docs or Figma that designers love',
      'Present copy decisions backed by VoC evidence so stakeholders approve on the first round',
    ],
    sections: [
      {
        heading: 'The 7-Question Copywriting Discovery Brief',
        body: `Amateurs say *"Sure, I'll write your landing page by Friday!"* and immediately start typing. Pros never write a word without a completed **Creative Brief** covering 7 essentials:

1. **Single Conversion Goal:** What exact action defines success (purchase, demo booked, email signup)?
2. **Traffic Source & Awareness Level:** Where are visitors coming from (cold Meta ad, branded Google search, warm email)?
3. **Target Reader (ICP):** Who is the One Reader, and what keeps them up at night?
4. **Unique Mechanism & Offer:** What makes this different from the top 3 alternatives, and what is the exact price/guarantee?
5. **Existing VoC & Analytics Assets:** Access to reviews, support tickets, past surveys, heatmaps, and top-performing ads.
6. **Brand Voice Guardrails:** 3 words describing what the brand IS (e.g., *Warm, Direct, Nerdy*) and 3 words it is NOT (*Never Corporate, Never Snarky, Never Hypey*).
7. **Approval Stakeholders:** Who has final sign-off? (Always align upfront so a hidden stakeholder doesn't derail the project on revision #3.)`,
        practice: {
          type: 'multiple-choice',
          question: 'Why is defining "What our brand voice is NOT" (e.g., "Never hypey, never corporate") just as useful as defining what it IS?',
          options: [
            'It doubles the length of the invoice.',
            'It creates crisp guardrails that prevent mismatched tone and drastically reduces subjective client revision rounds.',
            'It allows you to ignore VoC research.',
            'It replaces the need for a Unique Value Proposition.',
          ],
          correctIndex: 1,
          explanation: 'Words like "friendly" mean different things to different founders. Pairing them with "Not snarky / Not overly casual" aligns tone expectations before drafting begins.',
          hint: 'Clear boundaries prevent subjective "this doesn’t sound like us" feedback.',
        },
      },
      {
        heading: 'Presenting Annotated Copy Wireframes (Winning Round-1 Approval)',
        body: `Never hand a client a naked wall of text in a plain document and ask *"What do you think?"* That invites random personal opinions (*"Can we make it punchier?"*).

Instead, present a **Structured Copy Wireframe** with two superpowers:
1. **Visual Layout Hierarchy:** Use clean boxes/tables showing \`[HERO H1]\`, \`[SUBHEAD]\`, \`[CTA BUTTON]\`, \`[CLICK TRIGGER]\`, \`[VISUAL DIRECTION NOTE]\` so stakeholders can *see* the page flow.
2. **Evidence Margin Comments:** Attach short Loom walkthroughs or margin notes explaining **WHY** each headline exists using VoC data:
   *"Margin Note: I led with 'Zero Metallic Taste' in the H1 because 34 out of 80 mined competitor reviews cited metallic taste as their #1 regret."*

When a stakeholder argues with your opinion, it's ego vs. ego. When your copy is backed by 34 verbatim customer quotes, **nobody argues with the customer!**`,
        callout: {
          type: 'tip',
          text: 'Pro Client Move: Always send a 4-minute Loom video walking through your copy wireframe before the client reads it alone. Explain the VoC research, the Awareness strategy, and the exact job of each section — your first-round approval rate will skyrocket.',
        },
        practice: {
          type: 'scenario',
          question: 'A client replies to your landing page draft: "I don’t love the headline — can we change it to something more inspirational like ‘Elevate Your Everyday’?" How should a senior conversion copywriter respond?',
          options: [
            'Immediately change it to "Elevate Your Everyday" without comment.',
            'Respectfully validate their brand vision, show the VoC evidence and 5-second clarity rationale behind your specific headline, and propose A/B testing both headlines (or keeping the brand poetry for an About/Brand section while protecting the conversion H1).',
            'Tell them they don’t understand marketing.',
            'Quit the project immediately.',
          ],
          correctIndex: 1,
          explanation: 'Pairing diplomatic collaboration with VoC evidence and offering an objective A/B test (or 5-second test) resolves subjective disputes professionally and positions you as a strategic partner.',
          hint: 'Anchor the conversation in customer data and testable outcomes rather than personal taste.',
        },
      },
    ],
    mistakes: [
      'Starting to write before confirming the traffic source, awareness level, and single conversion goal.',
      'Delivering raw, unformatted paragraphs without visual wireframe structure or VoC rationale comments.',
      'Defending copy with "I just think it sounds better" instead of customer research and conversion principles.',
    ],
    checklist: [
      'Completed the 7-Question Discovery Brief before drafting.',
      'Delivered copy inside a clean, scannable Copy Wireframe with visual notes for the designer.',
      'Annotated key headlines and objection blocks with VoC data and recorded a brief walkthrough.',
    ],
    furtherReading: [
      { title: 'Copyhackers: How to Present Copy to Clients', url: 'https://copyhackers.com/presenting-copy/' },
    ],
  },
  {
    id: 'copy-m12-l2',
    moduleId: 'copy-module-12',
    slug: 'copywriting-portfolio-and-final-teardown-capstone',
    title: 'Building a Job-Winning Copywriting Portfolio & Final Copy Teardown Capstone',
    estimatedMinutes: 60,
    objectives: [
      'Build a high-converting copywriting portfolio even if you have zero prior paid clients (Spec Case Studies)',
      'Structure every portfolio piece as a strategic Case Study (Problem → VoC Research → Strategy → Before/After → Rationale)',
      'Execute a complete end-to-end Copy Teardown & Rewrite Capstone ready for live client outreach',
    ],
    sections: [
      {
        heading: 'How to Build a Proof-Backed Portfolio (Even From Scratch)',
        body: `Hiring managers and freelance clients don't care how many courses you watched — they care about **how you think** and **whether your words can sell**. You only need **3 to 5 killer portfolio pieces** to land high-paying roles or retainers.

No paid clients yet? Build **Spec Rewrite Case Studies** of real brands in your target niche (e.g., Shopify DTC brands or B2B SaaS):
• **Piece 1:** Full Landing Page or Ecommerce PDP Teardown & Rewrite (with Before/After screenshots).
• **Piece 2:** 3-Part Welcome or Abandoned Cart Email Sequence (annotated with psychological rationale).
• **Piece 3:** 3-Angle Meta Ad + Message-Matched Hero Section Pack.

**The Winning Case Study Format (Don't Just Paste Copy!):**
1. **The Brief & Problem:** What was leaking on the original page?
2. **VoC Research Findings:** Show 4–5 real quotes you mined from their Amazon/G2/Reddit reviews! (This alone puts you ahead of 95% of applicants.)
3. **Strategic Diagnosis:** Awareness Level, Market Sophistication, and chosen framework (e.g., PAS + Unique Mechanism).
4. **Before vs. After Wireframe:** Side-by-side comparison with 3–5 callout annotations explaining every strategic decision.
5. **Expected Impact / Results:** Real A/B lift metrics if live, or clear testable hypotheses if spec.`,
        callout: {
          type: 'tip',
          text: 'Want to land your first freelance copywriting client fast? Pick a real Shopify or SaaS brand you genuinely admire, mine 30 of their customer reviews, rewrite their above-the-fold Hero + 1 Abandoned Cart email, and record a friendly 3-minute Loom teardown with zero strings attached.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'What separates a top-5% copywriting portfolio from an average beginner portfolio?',
          options: [
            'Having 50 unannotated links to random blog posts.',
            'Showing 3–5 focused Case Studies that reveal the VoC research, psychological strategy, Before/After rewrites, and clear rationale behind every headline.',
            'Using the most complex animated website template possible.',
            'Hiding all writing samples behind a "Contact Me to View" form.',
          ],
          correctIndex: 1,
          explanation: 'Clients hire copywriters for their strategic thinking and research rigor, not just pretty sentences. Showing your VoC quotes and Before/After reasoning proves you can repeat results for them.',
          hint: 'Think about what proves you didn’t just get lucky — you have a repeatable system.',
        },
      },
      {
        heading: 'Your Final Copywriting Mastery Capstone Checklist',
        body: `You now command the complete conversion copywriting operating system — from Eugene Schwartz's psychology and Momoko Price's VoC mining to headlines, landing pages, PDPs, emails, ads, UX microcopy, 7-Sweep editing, and testing.

To graduate from the Copywriting Mastery Track, execute your **Final Copy Teardown Capstone** (available in this module's lab):
1. Select a real ecommerce PDP or SaaS landing page with weak, generic copy.
2. Mine at least 10 real VoC insights (Motivation, Value, Anxiety).
3. Diagnose Awareness Level and Market Sophistication.
4. Rewrite the complete above-the-fold Hero (H1, Subhead, 3 Bullets, CTA, Click Trigger), 1 Objection-Crushing FAQ, and 1 Message-Matched Meta Ad.
5. Run the 7-Sweep Edit and annotate every strategic decision.

**Remember:** Copywriting is a craft sharpened by daily practice. Keep building your Swipe File, read great copy aloud, talk to real customers, and test relentlessly!`,
        practice: {
          type: 'multiple-choice',
          question: 'What is the single most reliable habit for becoming a world-class copywriter after finishing this course?',
          options: [
            'Memorizing dictionary adjectives.',
            'Consistently practicing VoC research, dissecting real winning pages in a Swipe File, writing daily, and measuring real-world conversion results.',
            'Never reading competitor or customer reviews.',
            'Writing only one headline per project so you don’t overthink.',
          ],
          correctIndex: 1,
          explanation: 'Mastery comes from combining deliberate daily writing practice, continuous VoC customer immersion, swipe-file analysis, and real-world performance feedback.',
          hint: 'Combine research, deliberate practice, and real-world feedback.',
        },
      },
    ],
    mistakes: [
      'Uploading raw Google Docs of copy with zero context, research, or explanation of why choices were made.',
      'Waiting for a paid client before creating portfolio samples instead of publishing 3 strategic Spec Case Studies.',
      'Pitching prospective clients with "I’m a passionate writer" instead of leading with a specific VoC-backed teardown of their own page.',
    ],
    checklist: [
      'Selected 3–5 focused portfolio Case Studies (Landing Page, Email Sequence, Paid Ads).',
      'Included VoC research quotes, strategic diagnosis, and annotated Before/After comparisons in every case study.',
      'Completed the Final Copy Teardown Capstone and polished it with the 7-Sweep Editing System.',
    ],
    furtherReading: [
      { title: 'Copyhackers: How to Build a Copywriting Portfolio That Gets Clients', url: 'https://copyhackers.com/copywriting-portfolio/' },
    ],
  },
];

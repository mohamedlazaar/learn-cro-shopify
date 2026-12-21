import { Lesson } from '../../types/curriculum';

export const COPYWRITING_PHASE_2_LESSONS: Lesson[] = [
  // =========================================================================
  // MODULE 4: Headlines, Subheads & Scroll-Stopping Hooks (copy-module-4)
  // =========================================================================
  {
    id: 'copy-m4-l1',
    moduleId: 'copy-module-4',
    slug: 'ogilvy-80-cent-rule-4-us-and-headline-formulas',
    title: 'Ogilvy’s 80-Cent Rule, The 4 U’s & Proven Headline Formulas',
    estimatedMinutes: 45,
    objectives: [
      'Apply David Ogilvy’s 80-Cent Rule and treat headline writing as the highest-leverage task in copywriting',
      'Audit and strengthen any headline using the 4 U’s (Urgent, Unique, Ultra-Specific, Useful)',
      'Deploy 6 battle-tested headline formulas tailored to different awareness levels',
      'Use the 25-Headline Method to move past clichés and uncover breakout angles',
    ],
    sections: [
      {
        heading: 'David Ogilvy’s 80-Cent Rule',
        body: `Advertising legend **David Ogilvy** famously wrote in *Ogilvy on Advertising*:
> *"On the average, five times as many people read the headline as read the body copy. When you have written your headline, you have spent eighty cents out of your dollar."*

If your headline fails to stop the scroll and promise a clear benefit, even the greatest body copy in the world goes unread.

Ogilvy's timeless headline discoveries (still validated in modern A/B tests):
• **Specificity beats superlatives:** Ogilvy's most famous Rolls-Royce headline wasn't *"The Best Luxury Car Ever Made."* It was *"At 60 miles an hour the loudest noise in this new Rolls-Royce comes from the electric clock."*
• **Include a concrete benefit or news:** Words like *"How to"*, *"New"*, *"Now"*, *"Finally"*, and specific numbers consistently pull readers in.
• **Flag your exact audience:** Calling out who it's for (*"For Shopify Founders Spending $10k+/mo on Meta Ads"*) instantly filters in high-intent buyers.`,
        callout: {
          type: 'tip',
          text: 'The 25-Headline Rule (Upworthy / Copyhackers): Never stop at your first headline. Headlines 1–10 are usually clichés everyone else writes. Headlines 11–20 get sharper. Your breakout winner almost always hides between #21 and #25.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why did David Ogilvy’s Rolls-Royce headline ("At 60 miles an hour the loudest noise in this new Rolls-Royce comes from the electric clock") outperform generic luxury headlines?',
          options: [
            'Because it used abstract adjectives like "luxurious" and "world-class."',
            'Because it proved engineering quietness through a vivid, ultra-specific, verifiable fact rather than an empty boast.',
            'Because it was under 5 words long.',
            'Because it offered a 50% discount.',
          ],
          correctIndex: 1,
          explanation: 'Concrete, specific proof creates an instant mental image that readers believe automatically — whereas generic boasts ("best", "quietest") trigger skepticism.',
          hint: 'Compare "Show, don’t tell" specificity vs. generic adjectives.',
        },
      },
      {
        heading: 'The 4 U’s Headline Audit Framework',
        body: `Created by AWAI master copywriters Michael Masterson and Mark Ford, the **4 U's** give you an instant scoring rubric for any headline or email subject line. Aim to score strongly on at least **3 out of 4**:

1. **Useful:** Does it promise a clear, tangible benefit to the reader?
2. **Urgent:** Does it give a reason to read or act *now* rather than later?
3. **Unique:** Does it introduce a fresh angle, mechanism, or unexpected twist competitors aren't saying?
4. **Ultra-Specific:** Does it use concrete numbers, timeframes, or vivid details instead of vague generalities?

Watch a weak headline transform through the 4 U's:
• **0/4 (Weak):** *"Improve Your Email Marketing"*
• **2/4 (Better):** *"How to Write Better Ecommerce Emails Fast"*
• **4/4 (Winner):** *"How 3 Plain-Text Abandoned Cart Emails Recovered $42,800 in 14 Days (Without Offering a Single Discount)"*`,
        practice: {
          type: 'scenario',
          question: 'Evaluate this headline: "7-Minute Mobility Routine That Relieves Desk-Worker Lower Back Stiffness by Friday — No Equipment Needed." Which of the 4 U’s does it hit?',
          options: [
            'Only Useful',
            'Useful (relieves back stiffness), Ultra-Specific (7-minute, desk-worker, no equipment), Urgent (by Friday), and Unique (no equipment fast routine)',
            'None of them, because it is too specific',
            'Only Urgent',
          ],
          correctIndex: 1,
          explanation: 'It scores 4/4: concrete benefit (Useful), exact timeframe and audience (Ultra-Specific), immediate deadline ("by Friday" = Urgent), and friction-removal twist ("No Equipment" = Unique).',
          hint: 'Check each of the 4 U’s one by one against the words in the headline.',
        },
      },
      {
        heading: '6 Battle-Tested Headline Formulas You Can Deploy Today',
        body: `Never stare at a blinking cursor. Plug your VoC research into these 6 proven conversion structures:

1. **Outcome + Without Pain (Objection Crusher):**
   *"[Get Desired Outcome] — Without [Most Hated Friction/Objection]."*
   Example: *"Launch High-Converting Landing Pages in 15 Minutes — Without Touching Code or Hiring a Designer."*
2. **Value Prop Formula (Who + What + Outcome):**
   *"The [Product Category] Built for [Specific Audience] Who Want [Specific Result]."*
3. **The "Even If" Formula (Skepticism Buster):**
   *"How to [Achieve Result] in [Timeframe] — Even If [Biggest Obstacle]."*
4. **The "Finally" Formula (Problem-Aware Relief):**
   *"Finally, a [Product] That Actually [Solves Persistent Frustration]."*
5. **Social Proof + Outcome:**
   *"Why [Number]+ [Audience] Switched from [Old Way] to [Your Product]."*
6. **Direct Question Hook (Problem-Aware Ads):**
   *"Still [Doing Frustrating Old Way] Every [Frequency]?"*`,
        practice: {
          type: 'multiple-choice',
          question: 'Which headline formula is specifically designed to neutralize a prospect’s biggest objection right inside the headline?',
          options: [
            'The Brand Slogan Formula',
            'The "Outcome + Without Pain" or "Even If" Formula (e.g., "Without touching code" / "Even if you hate sales")',
            'The Company Founding Year Formula',
            'The One-Word Noun Formula',
          ],
          correctIndex: 1,
          explanation: 'Adding "Without [hated friction]" or "Even if [limiting belief]" preemptively dissolves the reader’s first skeptical thought before they can bounce.',
          hint: 'Look for formulas that directly address what the reader fears or doubts.',
        },
      },
    ],
    mistakes: [
      'Stopping after writing 2–3 headlines instead of pushing to 15–25 variations.',
      'Using vague superlatives ("revolutionary", "world-class", "cutting-edge") instead of ultra-specific facts.',
      'Writing a clever headline that requires the reader to read three paragraphs just to understand what the product does.',
    ],
    checklist: [
      'Wrote at least 15–25 headline variations before selecting the top 3.',
      'Scored the winning headline against the 4 U’s (at least 3/4 strong).',
      'Included concrete specificity (numbers, timeframe, audience, or objection removal).',
    ],
    furtherReading: [
      { title: 'Copyblogger: How to Write Magnetic Headlines', url: 'https://copyblogger.com/magnetic-headlines/' },
    ],
  },
  {
    id: 'copy-m4-l2',
    moduleId: 'copy-module-4',
    slug: 'subheads-leads-and-fascination-bullets',
    title: 'Subheads, Leads & Fascination Bullets That Pull Readers Down the Page',
    estimatedMinutes: 50,
    objectives: [
      'Write scannable subheads that pass the "Skim Test" so scanners still get the full sales argument',
      'Choose among the 6 classic Great Leads (Offer, Promise, Problem-Solution, Secret, Proclamation, Story)',
      'Craft irresistible "Fascination" bullet points that blend curiosity with concrete benefit',
    ],
    sections: [
      {
        heading: 'The Skim Test: Writing Subheads for Modern Scanners',
        body: `Eye-tracking studies from Nielsen Norman Group prove that **79% of web visitors scan pages rather than reading word-for-word.** They jump from headline → subhead → bold callout → bullet list → CTA.

If a visitor reads **ONLY your H1 and your H2 subheads** from top to bottom, they should still understand your entire sales argument!

Compare weak "label" subheads vs. conversion subheads:
• **Weak Label Subheads:** *"About Us" → "Features" → "Testimonials" → "Pricing"* (Says nothing! Wasted prime real estate.)
• **Conversion Subheads:**
  1. *"Why Most Ergonomic Chairs Fail After 90 Minutes"* (Problem/Mechanism)
  2. *"Dynamic Lumbar Support That Adjusts Automatically as You Move"* (Value)
  3. *"Trusted by 11,400+ Remote Engineers & Designers"* (Proof)
  4. *"Try It in Your Home Office for 60 Days — $0 Return Shipping"* (Risk Reversal)`,
        callout: {
          type: 'tip',
          text: 'The Skim Test Drill: Copy all your H1 and H2 headlines onto a blank page in order. Read them aloud as a 6-sentence story. If they don’t persuade on their own, rewrite every generic label subhead.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'What is the "Skim Test" for evaluating web page subheads?',
          options: [
            'Making sure every subhead is exactly one word long.',
            'Verifying that if a scanner reads ONLY your headline and subheads, they still absorb your complete value proposition, proof, and offer.',
            'Checking that subheads are written in all capital letters.',
            'Removing all body copy so only subheads remain.',
          ],
          correctIndex: 1,
          explanation: 'Most readers scan first and only read body paragraphs under subheads that hook them. Replacing dead labels ("Features", "FAQ") with benefit-driven subheads captures scanners.',
          hint: 'Think about how 79% of visitors actually consume web pages.',
        },
      },
      {
        heading: 'Choosing the Right Lead (Michael Masterson’s Great Leads)',
        body: `The **Lead** (the opening 1–3 paragraphs right below your headline) bridges the headline into the body argument. Your lead type should match Eugene Schwartz's Awareness Level:

• **Direct Leads (for Most Aware / Product-Aware):**
  1. *Offer Lead:* Jump straight into the deal, price, or guarantee.
  2. *Promise Lead:* Open with your boldest, most specific transformation claim.
• **Middle Leads (for Solution-Aware / Problem-Aware):**
  3. *Problem-Solution Lead:* Empathize immediately with the burning pain (PAS).
  4. *Secret Lead:* Tease a little-known mechanism or insider discovery (*"The 3-second checkout tweak Apple uses..."*).
• **Indirect Leads (for Unaware):**
  5. *Proclamation Lead:* Open with a bold, contrarian, or shocking statement (*"Everything you were told about stretching tight hamstrings is backward."*).
  6. *Story Lead:* Drop the reader right into a vivid, emotional moment (*"At 2:14 AM, my phone lit up with the email every founder dreads..."*).`,
        practice: {
          type: 'scenario',
          question: 'You are writing an advertorial for an Unaware cold audience introducing a new magnesium sleep drink. Which Lead type works best?',
          options: [
            'Offer Lead ("Buy 2 Get 1 Free Today!")',
            'Story or Proclamation Lead that hooks curiosity around why 68% of adults wake up tired at 3 AM before ever mentioning the drink.',
            'A technical ingredient nutrition label.',
            'A direct checkout button with no copy.',
          ],
          correctIndex: 1,
          explanation: 'Unaware readers reject direct product pitches immediately. An indirect Story or Proclamation lead pulls them in through emotion and curiosity first.',
          hint: 'Match indirect leads to low awareness, and direct leads to high awareness.',
        },
      },
      {
        heading: 'Fascination Bullets: Curiosity + Benefit',
        body: `Direct-response masters like **Gary Bencivenga** and **Mel Martin** treated bullet points ("Fascinations") as mini-headlines. Weak bullets just list boring topics (*"Includes 12 video lessons"*). Great bullets combine a **specific benefit + a curiosity gap** so the reader *has* to know more:

Proven Bullet Formulas:
• **The "How to" Bullet:** *How to turn 3-star competitor reviews into ready-to-publish hero headlines in under 20 minutes.*
• **The "Mistake" Bullet:** *The #1 checkout button word that quietly slashes mobile conversions by up to 18% (and the 3-word swap that fixes it).*
• **The "Specific Number + Mechanism" Bullet:** *The 4-sentence post-purchase survey that hands you a year's worth of high-converting Meta ad angles.*
• **The "Even If" Bullet:** *Why you don't need a massive email list to hit $10k launches — even if you're starting with fewer than 500 subscribers.*

**Formatting Rule:** Keep bullet lists to 3–7 items, bold the lead-in phrase for scanners, and place your **strongest bullets first and last** (Serial Position Effect).`,
        practice: {
          type: 'multiple-choice',
          question: 'Where should you place your two strongest bullet points in a 5-bullet list, based on the Serial Position Effect?',
          options: [
            'In positions #2 and #3 (the middle).',
            'In position #1 (Primacy) and position #5 (Recency — first and last).',
            'Randomly shuffled.',
            'All bullets should be equally vague.',
          ],
          correctIndex: 1,
          explanation: 'Readers remember the first item (Primacy Effect) and the last item (Recency Effect) far better than the middle. Always anchor your list with your two strongest bullets.',
          hint: 'Think about which items your eye naturally lingers on in a list.',
        },
      },
    ],
    mistakes: [
      'Using generic label subheads ("Features", "Our Story", "Pricing") that waste prime scanning attention.',
      'Writing flat, feature-only bullet points ("Includes PDF workbook", "24/7 support") with zero curiosity or outcome.',
      'Stacking 15 unbroken bullet points in a giant wall of text instead of grouping 3–6 punchy bullets.',
    ],
    checklist: [
      'Passed the Skim Test: reading only H1 + H2s tells a complete persuasive story.',
      'Selected a Lead style that matches the traffic source’s Awareness Level.',
      'Upgraded boring feature bullets into benefit + curiosity Fascinations, with the strongest first and last.',
    ],
    furtherReading: [
      { title: 'Great Leads Summary (Michael Masterson & John Forde)', url: 'https://www.awai.com/great-leads/' },
    ],
  },

  // =========================================================================
  // MODULE 5: Value Propositions, Homepages & Landing Pages (copy-module-5)
  // =========================================================================
  {
    id: 'copy-m5-l1',
    moduleId: 'copy-module-5',
    slug: 'unique-value-proposition-and-above-the-fold-hero',
    title: 'Crafting an Unmistakable Unique Value Proposition (UVP) & Hero Section',
    estimatedMinutes: 50,
    objectives: [
      'Build a Unique Value Proposition using the 3-Part Formula (What it is + For whom + Unique Outcome)',
      'Assemble all 5 anatomy pieces of a high-converting above-the-fold Hero section',
      'Pass the "Onlyness" Test and avoid generic value propositions competitors could also claim',
    ],
    sections: [
      {
        heading: 'What a Unique Value Proposition (UVP) Actually Is',
        body: `According to Peep Laja (CXL), your **Unique Value Proposition (UVP)** is the #1 factor determining whether visitors stay or bounce. A UVP is NOT a catchy slogan ("Think Different") and NOT a mission statement ("Empowering human potential").

A real UVP clearly answers three buyer questions in plain English:
1. **Relevancy:** How does this solve my problem or improve my situation?
2. **Quantified Value:** What specific, tangible benefits will I get?
3. **Unique Differentiation:** Why should I buy from *you* instead of the 10 other tabs I have open?

**The Hero UVP Blueprint:**
• **H1 Headline (The End-Benefit / Promise):** 6–12 words. Clear, specific, outcome-focused.
• **Subheadline (The "How" + Who It's For):** 1–2 sentences explaining what the product *actually is*, who it serves, and how it delivers the H1 promise.
• **3 Micro-Value Bullets (Optional):** Fast scannable boosters (e.g., speed, ease, key differentiator).
• **Primary CTA + Click Trigger:** Action-oriented button + tiny anxiety-reducer underneath ("Free 14-day trial • No credit card required").
• **Social Proof Anchor:** Star rating, customer count, or recognizable logos right above or below the headline.`,
        callout: {
          type: 'tip',
          text: 'The Competitor Swap Test: Cover your brand logo in the hero section and put your #1 competitor’s logo there instead. If the headline and subhead still make 100% sense for them, your UVP is not differentiated enough.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Which of the following is the best test to verify whether your Unique Value Proposition is truly differentiated?',
          options: [
            'Count how many adjectives appear in the headline.',
            'The Competitor Swap Test: if your top competitor could put their logo above your headline and it still fits them, your UVP lacks real differentiation.',
            'Check whether the headline rhymes.',
            'Ask the CEO if they personally like the phrasing.',
          ],
          correctIndex: 1,
          explanation: 'If a competitor could claim your exact hero headline unchanged, you have a category claim — not a *Unique* Value Proposition.',
          hint: 'What happens if you replace your brand name with your competitor’s?',
        },
      },
      {
        heading: 'Before / After UVP Teardowns Across Industries',
        body: `Look at how applying the UVP blueprint transforms vague heroes into conversion machines:

**1. B2B SaaS (Project Management):**
• *Before:* "Work Smarter Together. The Future of Seamless Collaboration."
• *After:* **H1:** "Ship Client Projects On Time — Without Endless Status Meetings." **Subhead:** "Visual timelines, automated client updates, and time-tracking built specifically for 5–50 person creative agencies."

**2. Ecommerce (Pet Supplements):**
• *Before:* "Pure Wellness for Your Best Friend."
• *After:* **H1:** "Help Your Senior Dog Climb Stairs Again in 30 Days." **Subhead:** "Vet-formulated hip & joint chews with clinical-dose glucosamine and green-lipped mussel — loved by 48,000+ picky dogs."

**3. Coaching / Info Product:**
• *Before:* "Unlock Your Full Potential Today."
• *After:* **H1:** "Land Your First $5,000/mo Freelance Copywriting Retainer in 90 Days." **Subhead:** "Step-by-step cold outreach scripts, portfolio templates, and weekly live copy critiques."`,
        practice: {
          type: 'scenario',
          question: 'A SaaS hero says: "H1: Next-Generation Cloud Intelligence. Subhead: Empowering modern teams to scale effortlessly." What is the biggest flaw?',
          options: [
            'The font is too small.',
            'It fails to state what the product actually is, who it is for, or what concrete outcome it delivers.',
            'It is too specific and excludes enterprises.',
            'It uses too many numbers.',
          ],
          correctIndex: 1,
          explanation: '"Next-Generation Cloud Intelligence" could be a database, a security tool, an HR app, or an AI chatbot. Visitors bounce when they have to burn calories guessing what you sell.',
          hint: 'Apply the 5-second test: do you know what this software actually does?',
        },
      },
    ],
    mistakes: [
      'Writing a vague H1 and failing to explain what the product actually is in the subhead.',
      'Pushing the primary CTA below the fold on mobile screens due to oversized hero banners or fluffy copy.',
      'Omitting a click trigger (risk reversal) right underneath the hero CTA button.',
    ],
    checklist: [
      'Hero H1 communicates the core outcome in under 12–14 words.',
      'Subheadline explicitly states what the product is, who it’s for, and how it works.',
      'Passed the Competitor Swap Test and included social proof + click trigger above the fold.',
    ],
    furtherReading: [
      { title: 'CXL: How to Create a Useful Value Proposition', url: 'https://cxl.com/blog/value-proposition-examples-how-to-create/' },
    ],
  },
  {
    id: 'copy-m5-l2',
    moduleId: 'copy-module-5',
    slug: 'full-landing-page-copy-architecture',
    title: 'Full Landing Page Copy Architecture: Message Hierarchy, Proof & Objections',
    estimatedMinutes: 50,
    objectives: [
      'Architect a complete high-converting landing page from hero to final CTA using Momoko Price’s Message Hierarchy',
      'Map every section of the page to a specific psychological job in the buyer’s decision journey',
      'Weave social proof and objection-crushing FAQs at exact points of friction',
    ],
    sections: [
      {
        heading: 'The 8-Block Conversion Landing Page Blueprint',
        body: `Great landing pages aren't random blocks of pretty text — they follow a **persuasive conversation flow** that mirrors how a skilled salesperson talks to a prospect in person:

1. **Hero Section (Above the Fold):** UVP Headline + Mechanism Subhead + Social Proof + Primary CTA + Product Visual.
2. **Problem / Agitation Bridge:** Show you deeply understand the frustration of the "Old Way" (using VoC quotes).
3. **Solution & Unique Mechanism:** Introduce your product as the "New Way" and explain *why* it works where other options failed.
4. **3–4 Outcome-Driven Feature Blocks:** Alternate visual + headline + short body copy using the FAB ladder (*"Feature → so you can → Outcome"*).
5. **Social Proof & Specific Case Studies:** Real customer quotes tied to measurable results (not generic "Great service!").
6. **How It Works (3 Simple Steps):** Dissolve complexity friction by showing how effortless onboarding or usage is (Step 1 → Step 2 → Step 3).
7. **Offer, Guarantee & Objection-Crushing FAQ:** Answer the top 5–6 anxieties you mined in VoC research (shipping, setup time, compatibility, refunds).
8. **Final CTA Section:** Restate the core transformation, repeat the guarantee, and give a high-contrast final button.`,
        callout: {
          type: 'note',
          text: 'Copy-First Design ("Wireframing with Words"): Always write the landing page copy inside a rough wireframe (Google Doc, Notion, or Figma) BEFORE the visual designer picks layouts. Never force conversion copy into tiny "Lorem Ipsum" boxes.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why should a conversion copywriter include a "How It Works (3 Simple Steps)" section on a landing page?',
          options: [
            'To fill empty white space on desktop monitors.',
            'To reduce perceived implementation friction and help the buyer mentally rehearse how easy it is to get the result.',
            'Because Google penalizes pages without numbered lists.',
            'To replace the need for a hero value proposition.',
          ],
          correctIndex: 1,
          explanation: 'Even when prospects want your outcome, they hesitate if the process feels complicated or time-consuming. A crisp 3-step visual breakdown destroys effort friction.',
          hint: 'Think about the Friction (f) variable in the MECLABS formula.',
        },
      },
      {
        heading: 'Strategic Proof & Objection Placement',
        body: `Beginners dump all testimonials into one lonely carousel at the bottom of the page (where 60% of visitors never scroll). Senior conversion copywriters **pair proof directly with claims** throughout the page:

• Made a speed claim (*"Set up in 5 minutes"*)? Place a 1-sentence customer quote right beneath it: *"I had it live before my coffee cooled down. — Marcus T."*
• Made a price ask? Place an ROI comparison and a 30-day money-back guarantee right beside the price box.
• Writing the FAQ section? Never waste FAQ slots on fluff (*"What inspired your brand name?"*). Use every single FAQ to crush a real VoC buying objection (*"Will this work if I have sensitive skin?"*, *"Can I cancel in one click?"*, *"What if it doesn't fit?"*).`,
        practice: {
          type: 'scenario',
          question: 'Your VoC research shows 40% of prospects hesitate to buy your $240 ergonomic backpack because they worry it won’t fit under strict European airline seats. Where should you address this?',
          options: [
            'Hide the dimensions on a separate Shipping Policy page.',
            'Address it directly in a feature block ("Airline-Approved Personal Item Size"), a visual dimension callout, a customer review from a frequent flyer, AND the top FAQ.',
            'Avoid mentioning airlines so you don’t remind them of the problem.',
            'Only mention it in the post-purchase confirmation email.',
          ],
          correctIndex: 1,
          explanation: 'Major objections must be met head-on with concrete proof across the buying path — never hidden. Addressing it proactively turns a deal-breaker into a selling point.',
          hint: 'Hiding a top objection never makes it go away — it makes shoppers bounce.',
        },
      },
    ],
    mistakes: [
      'Writing copy to fit pre-made Lorem Ipsum boxes instead of wireframing with words first.',
      'Dumping generic 5-word testimonials ("Love this!!") at the bottom instead of pairing specific proof with claims.',
      'Treating the FAQ as an afterthought instead of an objection-crushing closing weapon.',
    ],
    checklist: [
      'Structured the page around the 8-block persuasive conversation flow.',
      'Paired every major claim with adjacent specific proof (numbers, reviews, or demos).',
      'Built the FAQ section directly from the top 5–6 Anxiety quotes in your VoC spreadsheet.',
    ],
    furtherReading: [
      { title: 'Copyhackers: Wireframing with Words', url: 'https://copyhackers.com/2017/04/copy-first-design/' },
    ],
  },

  // =========================================================================
  // MODULE 6: Ecommerce PDP Copy & Long-Form Sales Pages (copy-module-6)
  // =========================================================================
  {
    id: 'copy-m6-l1',
    moduleId: 'copy-module-6',
    slug: 'ecommerce-pdp-copy-and-sensory-descriptions',
    title: 'High-Converting Ecommerce Product Descriptions & Sensory Benefit Copy',
    estimatedMinutes: 50,
    objectives: [
      'Write scannable, high-converting Shopify/ecommerce Product Detail Page (PDP) copy',
      'Use sensory language to bridge the "tactile gap" since online shoppers cannot touch, smell, or try products',
      'Structure product titles, micro-value stacks, collapsible specs, and comparison tables for mobile buyers',
    ],
    sections: [
      {
        heading: 'Bridging the Online Tactile Gap with Sensory Copy',
        body: `In a physical store, shoppers pick up a jacket, feel the weight of the fabric, test the zipper, and imagine wearing it. Online, **your words must replace all five senses.**

Compare Manufacturer Spec Copy vs. Sensory Conversion Copy (Cast-Iron Skillet):
• **Manufacturer Spec:** *"10-inch pre-seasoned cast iron skillet. Heavy-duty construction. Oven safe to 500°F."*
• **Sensory Conversion Copy:** *"Hear the restaurant-grade sizzle the second your steak hits the pan. Hand-polished to a glass-smooth finish and triple-seasoned with organic grapeseed oil, this 10-inch skillet delivers crispy, edge-to-edge sears — and wipes clean in 30 seconds without sticking."*

Notice the sensory triggers:
• **Sound:** *restaurant-grade sizzle*
• **Touch:** *glass-smooth finish*
• **Sight/Taste:** *crispy, edge-to-edge sears*
• **Friction Removal:** *wipes clean in 30 seconds without sticking*`,
        callout: {
          type: 'tip',
          text: 'Never paste raw manufacturer descriptions onto an ecommerce PDP! Not only do they bore shoppers, they create duplicate content across dozens of competing retailers and give zero reason to buy from your store.',
        },
        practice: {
          type: 'scenario',
          question: 'Which product description best bridges the online "tactile gap" for a $95 merino wool hoodie?',
          options: [
            '100% Merino Wool. Available in S, M, L, XL. Machine washable.',
            'Cloud-soft 220gsm merino wool that feels weightless against bare skin, breathes on brisk morning walks, and stays odor-free for 5 days of travel — zero itch, guaranteed.',
            'High-quality premium wool sweater crafted for modern lifestyles.',
            'Our best-selling hoodie of 2026! Buy now while supplies last.',
          ],
          correctIndex: 1,
          explanation: 'It lets the shopper *feel* the garment ("cloud-soft", "weightless", "zero itch") while linking the material spec (220gsm merino) to concrete real-world benefits (breathes, odor-free for 5 days).',
          hint: 'Look for sensory words that let the shopper feel and picture wearing the product.',
        },
      },
      {
        heading: 'The High-Converting Mobile PDP Copy Hierarchy',
        body: `On mobile (where 70–80% of ecommerce traffic lives), shoppers will NOT read a 400-word essay inside the buy box. Structure your PDP copy in layers so both fast skimmers and detail-oriented researchers convert:

1. **Product Title + 1-Line Benefit Subtitle:** *AeroBrew Travel Press — Barista-Grade Espresso Anywhere in 90 Seconds.*
2. **3–4 Scannable Outcome Bullets (Above the ATC Button):** Bold lead-in + concise benefit.
3. **Anti-Anxiety Buy-Box Microcopy (Below the ATC Button):** *"Free 2-Day Shipping • 60-Day Taste Guarantee • 12,000+ 5-Star Reviews."*
4. **Collapsible Accordions for Deep Details:** *Materials & Sizing*, *How to Use*, *Shipping & Free Returns* — keeps the buy box clean while answering every researcher's question.
5. **Us vs. Them Comparison Table (Below the Fold):** Visually contrast your product against the generic alternative using 4–6 concrete criteria.`,
        practice: {
          type: 'multiple-choice',
          question: 'Why are collapsible accordions ("Sizing & Fit", "Ingredients", "Shipping & Returns") so effective on mobile ecommerce PDPs?',
          options: [
            'They hide important product flaws from shoppers.',
            'They keep the above-the-fold buy box clean and fast to scan while letting detail-oriented buyers expand answers on demand.',
            'They force shoppers to click more times before checking out.',
            'They replace the need for product photos.',
          ],
          correctIndex: 1,
          explanation: 'Progressive disclosure via accordions satisfies both fast System-1 skimmers and thorough System-2 researchers without bloating mobile scroll length.',
          hint: 'Think about balancing visual cleanliness with complete information.',
        },
      },
    ],
    visualExample: {
      badge: 'PDP COPY TRANSFORMATION',
      title: 'Manufacturer Spec Sheet vs. Sensory Conversion PDP',
      brandScenario: 'A Shopify DTC coffee gear brand selling a $78 insulated pour-over mug saw high traffic but a 3.2% Add-to-Cart rate.',
      hypothesis: 'Replacing dry factory specs with a benefit subtitle, sensory bullet stack, and risk-reversal microcopy beneath the ATC button will boost ATC and CVR.',
      visualType: 'copywriting',
      metrics: [
        { label: 'Add-to-Cart Rate', before: '3.2%', after: '5.8%', lift: '+81.2%', isPositive: true },
        { label: 'Product Page CVR', before: '1.6%', after: '2.7%', lift: '+68.8%', isPositive: true },
        { label: 'Return Rate', before: '6.4%', after: '4.1%', lift: '-35.9%', isPositive: true },
      ],
      baseline: {
        title: 'Factory Spec Copy (Before)',
        tag: 'DRY & GENERIC',
        description: 'Lists raw materials with zero emotional benefit, sensory imagery, or objection handling.',
        elements: [
          { label: 'ThermoMug 16oz — Matte Black', type: 'text', variant: 'neutral' },
          { label: 'Double-wall stainless steel. BPA-free lid. 16oz capacity. Hand wash recommended.', type: 'text', variant: 'danger' },
          { label: 'Add to Cart — $78', type: 'button', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Sounds identical to a $14 Amazon mug — fails to justify the $78 price tag.',
          'Zero sensory appeal or daily-life transformation.',
          'No shipping, warranty, or return reassurance near the button.',
        ],
      },
      optimized: {
        title: 'Sensory Benefit PDP (After)',
        tag: 'SENSORY + PROOF',
        description: 'Justifies the premium price through ceramic-lined taste protection, leakproof commute confidence, and a lifetime guarantee.',
        elements: [
          { label: 'ThermoMug 16oz — Zero Metallic Taste, Piping Hot for 12 Hours', type: 'text', variant: 'primary', highlight: true },
          { label: '✓ True-Taste Ceramic Lining — savor pure coffee aroma, never tinny steel', type: 'pill', variant: 'success' },
          { label: '✓ 100% Bag-Safe Twist Lock — toss it in your laptop bag with zero leaks', type: 'pill', variant: 'success' },
          { label: 'Add to Cart — $78 (Free Express Shipping)', type: 'button', variant: 'success', highlight: true },
          { label: '60-Day Commute Trial • Lifetime Leakproof Warranty', type: 'badge', variant: 'info' },
        ],
        critiqueOrBenefits: [
          'Directly solves the #1 VoC complaint about steel mugs (metallic taste + bag leaks).',
          'Justifies the $78 premium through tangible daily-use value.',
          'Microcopy below the CTA eliminates price and quality anxiety.',
        ],
      },
      keyTakeaways: [
        'Premium prices require premium storytelling — specs alone commoditize your product.',
        'Use sensory words ("piping hot", "pure aroma", "never tinny steel") to trigger taste and touch.',
        'Pair the Add-to-Cart button with shipping and warranty reassurance.',
      ],
      developerNotes: 'Render the 3–4 bullet value stack via Shopify product metafields so every SKU displays tailored benefits without hardcoding Liquid templates.',
    },
    mistakes: [
      'Copy-pasting dull supplier/manufacturer spec sheets as your product description.',
      'Writing giant 300-word unbroken paragraphs above the Add-to-Cart button on mobile.',
      'Forgetting to justify a premium price point against cheaper generic alternatives.',
    ],
    checklist: [
      'Added a benefit-driven subtitle right beneath the product title.',
      'Included sensory language that bridges touch, taste, sound, or visual feel.',
      'Placed 3–4 scannable outcome bullets and anti-anxiety microcopy around the CTA.',
    ],
    furtherReading: [
      { title: 'Shopify Guide: How to Write Product Descriptions That Sell', url: 'https://www.shopify.com/blog/8211159-9-simple-ways-to-write-product-descriptions-that-sell' },
    ],
  },
  {
    id: 'copy-m6-l2',
    moduleId: 'copy-module-6',
    slug: 'long-form-sales-pages-mechanism-value-stack-and-guarantees',
    title: 'Long-Form Sales Pages: The Unique Mechanism, Value Stack & Risk-Reversal',
    estimatedMinutes: 55,
    objectives: [
      'Structure a high-converting long-form sales page for high-ticket offers, courses, or launches',
      'Articulate a compelling Unique Mechanism (Mechanism of the Problem + Mechanism of the Solution)',
      'Build a Value Stack with price anchoring so the price feels like a fraction of the value',
      'Engineer bold, specific Risk-Reversal guarantees that boost conversions without spiking refunds',
    ],
    sections: [
      {
        heading: 'The Unique Mechanism: Why "This Time Is Different"',
        body: `When selling a $300–$3,000 offer, your prospect has almost certainly tried other solutions before and been disappointed. To win their trust, you need two halves of a **Unique Mechanism** (a concept refined by Eugene Schwartz and Todd Brown):

1. **The Unique Mechanism of the Problem (UMP):** Explain the *real, hidden root cause* why past solutions failed them. This removes self-blame ("It wasn't your fault!").
   *Example:* "Standard posture braces actually weaken your back muscles over time because they do the work *for* you instead of training muscle memory."
2. **The Unique Mechanism of the Solution (UMS):** Give a clear, memorable name to the specific method or component inside your offer that fixes that root cause.
   *Example:* "Our **Bio-Feedback Micro-Pulse Strap** gently vibrates only when you slouch past 15 degrees — training your own core muscles to stay upright automatically in 14 days."`,
        callout: {
          type: 'tip',
          text: 'Naming your mechanism (e.g., "The 7-Sweep Editing System", "Bio-Identical Ceramide Matrix") makes your solution proprietary and impossible for prospects to price-shop on Amazon.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why is explaining the "Unique Mechanism of the Problem" (why past solutions failed) so persuasive on a long-form sales page?',
          options: [
            'It makes the prospect feel guilty about past mistakes.',
            'It removes self-blame and gives the prospect a logical reason to believe your new approach will succeed where old ones failed.',
            'It lets you avoid mentioning your own product.',
            'It makes the sales page shorter.',
          ],
          correctIndex: 1,
          explanation: 'Skeptical buyers think "Nothing works for me." Showing the hidden flaw in previous solutions restores hope and primes them to embrace your Unique Mechanism of the Solution.',
          hint: 'Think about how a buyer feels when they realize past failures weren’t their fault.',
        },
      },
      {
        heading: 'Price Anchoring & The Irresistible Value Stack',
        body: `Price is never judged in isolation — it is always judged relative to an **Anchor**. Before revealing your price on a sales page, establish two anchors:

1. **The Cost of the Alternative / Inaction:** *"Hiring a senior conversion copywriter for one landing page costs $4,000–$8,000. Leaving a 1.2% leaky page unfixed costs you $15,000+ in wasted ad spend every quarter."*
2. **The Value Stack:** Break your offer into distinct, named deliverables (core product + templates + bonuses + support) with realistic standalone values, then show the total value vs. today's price.

**Value Stack Rule:** Every bonus must solve the **next logical problem** your buyer will face after buying the core offer — never pad a stack with random, low-value filler PDFs that erode credibility.`,
        practice: {
          type: 'scenario',
          question: 'You are selling a $297 Copywriting Mastery Course. Which bonus adds the strongest conversion lift to your Value Stack?',
          options: [
            'A generic 5-page motivational quote wallpaper pack.',
            'A Done-For-You "Swipe & Deploy" Library of 25 Annotated Landing Page & Email Templates + Client Discovery Brief Checklist (solves the "blank page" problem right after finishing the course).',
            'A 10% coupon to an unrelated coffee shop.',
            'An extra 20 hours of unedited raw lectures.',
          ],
          correctIndex: 1,
          explanation: 'Great bonuses accelerate time-to-result and solve the immediate next friction point (turning theory into live client deliverables).',
          hint: 'Ask: What is the very next obstacle the buyer faces right after saying yes?',
        },
      },
      {
        heading: 'Risk-Reversal Guarantees That Erase Buying Fear',
        body: `Every purchase involves a transfer of risk. If you make the customer carry 100% of the risk ("All sales final"), conversions plummet. **Risk Reversal** shifts the risk onto your shoulders — signaling supreme confidence in your product:

Types of High-Converting Guarantees:
• **Unconditional Guarantee (Best for ecommerce/digital):** *"Try it for 60 days. If you don't love it for any reason — even if the bottle is completely empty — email us one line and we'll refund 100% of your money."*
• **Conditional / Action-Based Guarantee (Best for coaching/B2B):** *"Complete the 4 modules and launch your first rewritten landing page. If it doesn't beat your control or earn back 3x your tuition, we'll refund every penny."*
• **Anti-Hassle Micro-Guarantee:** Explicitly remove the hidden effort of returning (*"Free prepaid return label included in every box — no restocking fees, no awkward phone calls"*).

Counterintuitively, **stronger, longer guarantees (60–100 days) usually LOWER refund rates** because buyers feel less rushed and trust the brand more.`,
        practice: {
          type: 'multiple-choice',
          question: 'What typically happens when a brand upgrades a weak "7-day unopened return policy" to a bold, specific "60-day empty-bottle money-back guarantee"?',
          options: [
            'Refunds immediately jump to 80% and bankrupt the business.',
            'Conversion rates rise significantly because buying anxiety drops, and refund rates often stay flat or even decrease because buyers feel zero rush.',
            'Nobody reads guarantee sections.',
            'It only works for software, never physical products.',
          ],
          correctIndex: 1,
          explanation: 'Across thousands of CRO experiments, strong risk-reversal guarantees consistently lift conversions far more than any marginal change in refunds, often lowering refunds due to reduced buyer’s remorse.',
          hint: 'Think about how a generous guarantee signals product quality and lowers anxiety.',
        },
      },
    ],
    mistakes: [
      'Dropping the price early on a long-form sales page before establishing Value, Mechanism, and Anchors.',
      'Stuffing the Value Stack with inflated, fake "$997 value!" filler bonuses that insult the reader’s intelligence.',
      'Using cold legalistic refund text ("Returns subject to 15% restocking fee") instead of warm, human Risk Reversal.',
    ],
    checklist: [
      'Defined both the Unique Mechanism of the Problem and the Unique Mechanism of the Solution.',
      'Anchored the price against the cost of alternatives or inaction before revealing the offer.',
      'Crafted a bold, human, friction-free Risk-Reversal guarantee right beside the checkout CTA.',
    ],
    furtherReading: [
      { title: 'Copyhackers: How to Write a Long-Form Sales Page', url: 'https://copyhackers.com/sales-page-copywriting/' },
    ],
  },
];

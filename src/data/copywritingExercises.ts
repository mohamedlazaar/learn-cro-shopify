import { Exercise } from '../types/curriculum';

export const COPYWRITING_EXERCISES: Exercise[] = [
  // =========================================================================
  // Module 1: Conversion Copywriting & Buyer Psychology
  // =========================================================================
  {
    id: 'ex-copy-m1-writeup',
    moduleId: 'copy-module-1',
    slug: 'diagnose-awareness-and-rewrite-hero',
    title: 'Copy Lab: Awareness Diagnosis & Clarity Hero Rewrite',
    type: 'writeup',
    difficulty: 'easy',
    xp: 30,
    minWordCount: 120,
    prompt: `A DTC brand selling posture-correcting desk chairs ($349) currently runs cold Meta ads to remote workers with lower back pain, sending them to a hero that says: "Elevate Your Daily Flow. Redefine Sitting."
1. Diagnose the exact Awareness Level (1–5) and Market Sophistication Stage (1–5).
2. Explain 2 MECLABS flaws in the current hero.
3. Rewrite the H1 Headline, Subheadline, and CTA Button obeying the Rule of One and Clarity > Cleverness.`,
    starterWriteup: `1. Awareness Level & Market Sophistication Diagnosis:
- Awareness Level: 
- Market Sophistication Stage (and why): 

2. MECLABS Critique of Current Hero:
- Flaw 1: 
- Flaw 2: 

3. Rewritten Hero (Rule of One + Clarity > Cleverness):
- H1 Headline: 
- Subheadline: 
- Primary CTA + Click Trigger: `,
    rubric: [
      { criterion: 'Accurate Awareness & Sophistication Diagnosis', points: 5, description: 'Correctly identifies Problem-Aware or Solution-Aware traffic and Stage 3+ sophistication.' },
      { criterion: 'MECLABS Critique', points: 5, description: 'Pinpoints low value clarity (v) and motivation mismatch (m).' },
      { criterion: 'Clear, Specific Rewritten Hero', points: 10, description: 'Passes 5-second test with concrete audience, pain/outcome, and low-friction CTA.' },
    ],
  },
  {
    id: 'ex-copy-m1-mcq',
    moduleId: 'copy-module-1',
    slug: 'match-headline-to-schwartz-awareness',
    title: 'Diagnostic: Matching Headlines to Eugene Schwartz’s Awareness Levels',
    type: 'multiple-choice',
    difficulty: 'easy',
    xp: 20,
    prompt: 'A cold prospect feels exhausted every afternoon at 3 PM, drinks three coffees, and has never heard of electrolyte hydration powders. Which headline best matches their Awareness Level?',
    options: [
      '"Save 25% on HydroPeak Electrolytes — Today Only!"',
      '"Why Your 3 PM Brain Fog Isn’t a Caffeine Shortage (And the 30-Second Mineral Fix)"',
      '"HydroPeak vs. Liquid IV: Compare Our Sodium-Potassium Ratio"',
      '"Upgrade Your Hydration Lifestyle Today."',
    ],
    correctIndex: 1,
    explanation: 'The prospect is Problem-Aware (feels 3 PM brain fog) but unaware of electrolyte solutions. Leading with their exact symptom and a curiosity mechanism hooks them immediately without pitching too early.',
  },

  // =========================================================================
  // Module 2: Voice-of-Customer (VoC) & Message Mining
  // =========================================================================
  {
    id: 'ex-copy-m2-writeup',
    moduleId: 'copy-module-2',
    slug: 'voc-review-mining-to-headline-workshop',
    title: 'Copy Lab: Turn Raw Customer Reviews Into High-Converting Copy',
    type: 'writeup',
    difficulty: 'medium',
    xp: 35,
    minWordCount: 130,
    prompt: `You mined these 4 real reviews for a smart insulated travel mug ($58):
- "I ruined my MacBook charger last winter when my old 'leakproof' lid popped open in my backpack."
- "Every stainless mug makes my $6 pour-over taste like pennies."
- "Honestly thought $58 for a mug was insane until I realized it keeps coffee hot for my entire 8-hour shift."
- "Does it actually fit in a standard car cup holder? My last wide tumbler didn't."

1. Sort each quote into Motivation, Value, or Anxiety.
2. Write 2 VoC-powered Hero Headlines using the customers' exact emotional vocabulary.
3. Write 2 objection-crushing bullets addressing the anxieties above.`,
    starterWriteup: `1. VoC Bucket Tagging:
- Quote 1 (MacBook leak): 
- Quote 2 (tastes like pennies): 
- Quote 3 ($58 skepticism / 8-hr heat): 
- Quote 4 (car cup holder): 

2. Two VoC-Powered Hero Headlines:
- Headline A: 
- Headline B: 

3. Two Objection-Crushing Bullets:
- Bullet 1: 
- Bullet 2: `,
    rubric: [
      { criterion: 'Accurate VoC Bucketing', points: 5, description: 'Correctly classifies Motivation/Pain, Value, and Anxiety.' },
      { criterion: 'Verbatim Language Usage', points: 10, description: 'Weaves concrete customer phrases (e.g., laptop/bag safety, metallic taste, 8-hour heat) into punchy headlines.' },
      { criterion: 'Objection-Crushing Bullets', points: 5, description: 'Directly neutralizes the price and cup-holder anxieties.' },
    ],
  },
  {
    id: 'ex-copy-m2-fill',
    moduleId: 'copy-module-2',
    slug: 'voc-message-mining-three-buckets',
    title: 'Formula Drill: The 3 Core VoC Message-Mining Buckets',
    type: 'fill-blank',
    difficulty: 'easy',
    xp: 20,
    prompt: 'Fill in the three core categorization buckets from Momoko Price’s CXL Message-Mining framework.',
    blanks: [
      { id: 'b1', label: 'Bucket 1 (Pain points, purchase triggers & desired outcomes)', answer: 'motivation', hint: 'Starts with M — why they started looking' },
      { id: 'b2', label: 'Bucket 2 (Unique benefits, aha moments & beloved features)', answer: 'value', hint: 'Starts with V — what delighted them after buying' },
      { id: 'b3', label: 'Bucket 3 (Uncertainties, skepticism & pre-purchase objections)', answer: 'anxiety', hint: 'Starts with A — what almost stopped them from buying' },
    ],
    explanation: 'Momoko Price’s Message-Mining system maps directly to MECLABS: Motivation (why they want it), Value (why yours wins), and Anxiety (what makes them hesitate).',
  },

  // =========================================================================
  // Module 3: Persuasion Frameworks & Psychological Triggers
  // =========================================================================
  {
    id: 'ex-copy-m3-writeup',
    moduleId: 'copy-module-3',
    slug: 'pas-and-fab-so-what-rewrite',
    title: 'Copy Lab: PAS Paragraph & FAB "So What?" Ladder',
    type: 'writeup',
    difficulty: 'medium',
    xp: 35,
    minWordCount: 140,
    prompt: `Take a boring product feature for a noise-canceling AI microphone app for remote workers:
Feature: "Real-time neural background noise suppression."

1. Run this feature through the 3-step FAB + "So What?" Ladder (Feature → Advantage → Functional Benefit → Emotional Benefit).
2. Write a 100+ word PAS (Problem-Agitate-Solve) section for a landing page targeting remote consultants who take client calls from noisy apartments or cafés. Include at least 1 Sugarman Seed of Curiosity.`,
    starterWriteup: `1. FAB + "So What?" Ladder:
- Feature: Real-time neural background noise suppression.
- Advantage: 
- Functional Benefit: 
- Emotional Benefit: 

2. PAS Landing Page Section:
[Problem]

[Agitate]

[Seed of Curiosity + Solve]`,
    rubric: [
      { criterion: 'Complete FAB Ladder', points: 6, description: 'Clearly steps from tech spec to tangible functional and emotional benefit.' },
      { criterion: 'Vivid Problem & Agitation', points: 8, description: 'Paints relatable remote-call embarrassment (barking dogs, espresso machines) before pitching.' },
      { criterion: 'Smooth Solve & Curiosity Bridge', points: 6, description: 'Transitions effortlessly into the product as relief.' },
    ],
  },
  {
    id: 'ex-copy-m3-fill',
    moduleId: 'copy-module-3',
    slug: 'classic-copywriting-formulas-drill',
    title: 'Formula Drill: PAS, AIDA & BAB Acronym Mastery',
    type: 'fill-blank',
    difficulty: 'easy',
    xp: 20,
    prompt: 'Fill in the missing key steps of the three core conversion copywriting formulas.',
    blanks: [
      { id: 'b1', label: 'The "A" in PAS (turning up emotional tension before solving)', answer: 'agitate', hint: 'Starts with A — amplify the cost of inaction' },
      { id: 'b2', label: 'The "D" in AIDA (building emotional & logical want)', answer: 'desire', hint: 'Starts with D — right before Action' },
      { id: 'b3', label: 'The "B" at the end of BAB (your product connecting Before to After)', answer: 'bridge', hint: 'Starts with B — connects two worlds' },
    ],
    explanation: 'PAS = Problem-Agitate-Solve; AIDA = Attention-Interest-Desire-Action; BAB = Before-After-Bridge.',
  },

  // =========================================================================
  // Module 4: Headlines, Subheads & Scroll-Stopping Hooks
  // =========================================================================
  {
    id: 'ex-copy-m4-writeup',
    moduleId: 'copy-module-4',
    slug: 'ten-headline-challenge-and-fascination-bullets',
    title: 'Copy Lab: The 10-Headline Sprint & 3 Fascination Bullets',
    type: 'writeup',
    difficulty: 'medium',
    xp: 40,
    minWordCount: 140,
    prompt: `Replace this weak headline for an online sleep coaching program: "Get Better Sleep Tonight."
1. Write 10 distinct headlines using different angles (Outcome + Without Pain, Even If, Social Proof, Specific Number, Contrarian, Question Hook).
2. Star your #1 winner and score it on the 4 U's (Useful, Urgent, Unique, Ultra-Specific).
3. Write 3 curiosity-driven Fascination Bullets for the program's sales page.`,
    starterWriteup: `10 Headline Variations:
1. (Outcome + Without Pain): 
2. (Even If): 
3. (Social Proof): 
4. (Specific Number): 
5. (Contrarian): 
6. (Question Hook): 
7. 
8. 
9. 
10. 

Top Winner & 4 U's Score:
- Winner: 
- 4 U's Rationale: 

3 Fascination Bullets:
• 
• 
• `,
    rubric: [
      { criterion: '10 Distinct Angles', points: 8, description: 'Generates genuinely varied angles rather than repeating one phrase.' },
      { criterion: '4 U’s Evaluation', points: 6, description: 'Winner demonstrates concrete specificity and clear reader benefit.' },
      { criterion: 'Curiosity + Benefit Bullets', points: 6, description: 'Bullets create intrigue without reading like dull topic labels.' },
    ],
  },
  {
    id: 'ex-copy-m4-mcq',
    moduleId: 'copy-module-4',
    slug: 'diagnose-strongest-4-us-headline',
    title: 'Diagnostic: Picking the Highest-Scoring 4 U’s Headline',
    type: 'multiple-choice',
    difficulty: 'easy',
    xp: 20,
    prompt: 'Which headline for a B2B Shopify speed-optimization agency scores strongest across the 4 U’s (Useful, Urgent, Unique, Ultra-Specific)?',
    options: [
      'Make Your Website Faster Today',
      'We Optimize Shopify Stores With Passion and Excellence',
      'Cut Your Shopify Mobile Load Time Under 1.8 Seconds in 7 Days — Without Deleting Your Revenue Apps',
      'Fast Websites Convert Better Than Slow Websites',
    ],
    correctIndex: 2,
    explanation: 'It is Useful (faster load time), Ultra-Specific (<1.8s, Shopify mobile), Urgent (in 7 days), and Unique (without deleting revenue apps — crushing the #1 merchant fear).',
  },

  // =========================================================================
  // Module 5: Value Propositions, Homepages & Landing Pages
  // =========================================================================
  {
    id: 'ex-copy-m5-writeup',
    moduleId: 'copy-module-5',
    slug: 'saas-hero-and-landing-page-wireframe',
    title: 'Copy Lab: SaaS Hero UVP + 5-Section Landing Page Wireframe',
    type: 'writeup',
    difficulty: 'hard',
    xp: 45,
    minWordCount: 180,
    prompt: `Draft a complete above-the-fold Hero + Skim-Test Subhead Wireframe for "InvoiceFlow" — an automated invoicing and late-payment reminder tool built for freelance video editors ($19/mo, 14-day free trial).
Include:
1. Hero Section (Social Proof Badge, H1, Subhead, 3 Micro-Bullets, Primary CTA, Click Trigger) that passes the Competitor Swap Test.
2. Four benefit-driven H2 Subheads for the rest of the page (Problem, Mechanism, How It Works, Objection-Crushing FAQ) that pass the Skim Test.
3. Two realistic Objection-Crushing FAQ Q&As.`,
    starterWriteup: `=== HERO SECTION ===
Social Proof: 
H1: 
Subheadline: 
3 Micro-Bullets:
• 
• 
• 
Primary CTA: 
Click Trigger: 

=== SKIM-TEST PAGE H2 SUBHEADS ===
1. Problem H2: 
2. Mechanism H2: 
3. How It Works (3 Steps) H2: 
4. Guarantee / Final CTA H2: 

=== 2 OBJECTION-CRUSHING FAQS ===
Q1: 
A1: 

Q2: 
A2: `,
    rubric: [
      { criterion: 'Hero UVP Clarity & Specificity', points: 8, description: 'Clearly states what it is, who it is for (freelance video editors), and concrete outcome.' },
      { criterion: 'Skim-Test Subheads', points: 6, description: 'Every H2 persuades on its own — zero generic labels like "Features" or "About".' },
      { criterion: 'Objection-Crushing FAQs', points: 6, description: 'Directly neutralizes real buyer doubts (awkward client reminders, setup time, canceling).' },
    ],
  },
  {
    id: 'ex-copy-m5-fill',
    moduleId: 'copy-module-5',
    slug: 'uvp-three-pillars-drill',
    title: 'Formula Drill: The 3 Essential Questions Every UVP Must Answer',
    type: 'fill-blank',
    difficulty: 'easy',
    xp: 20,
    prompt: 'Complete the 3 core elements of a high-converting Unique Value Proposition according to CXL.',
    blanks: [
      { id: 'b1', label: 'Element 1: How your product solves the user’s problem', answer: 'relevancy', hint: 'Starts with R — why it matters to them' },
      { id: 'b2', label: 'Element 2: Specific, measurable benefits delivered', answer: 'value', hint: 'Quantified _____' },
      { id: 'b3', label: 'Element 3: Why buy from you instead of competitors', answer: 'differentiation', hint: 'Starts with D — what makes you unique' },
    ],
    explanation: 'A true UVP combines Relevancy (solves my problem), Quantified Value (specific benefits), and Unique Differentiation (why you over alternatives).',
  },

  // =========================================================================
  // Module 6: Ecommerce PDP Copy & Long-Form Sales Pages
  // =========================================================================
  {
    id: 'ex-copy-m6-writeup',
    moduleId: 'copy-module-6',
    slug: 'sensory-pdp-and-risk-reversal-rewrite',
    title: 'Copy Lab: Sensory Ecommerce PDP + Anti-Anxiety Guarantee',
    type: 'writeup',
    difficulty: 'medium',
    xp: 40,
    minWordCount: 160,
    prompt: `Rewrite a dull factory product description for a $115 Weighted Bamboo Cooling Blanket (15 lbs, glass microbeads, machine-washable removable bamboo cover):
1. Write a Product Title + 1-Line Benefit Subtitle.
2. Write a 60–80 word sensory story paragraph that bridges the online tactile gap (feel, temperature, weight, sleep outcome).
3. Write 4 bold-lead scannable PDP bullets.
4. Write a warm, human 60-Night Risk-Reversal Guarantee block to sit right below the Add-to-Cart button.`,
    starterWriteup: `Title & Benefit Subtitle:
[Product Name] — 

Sensory Description Paragraph:


4 Scannable Outcome Bullets:
• 
• 
• 
• 

60-Night Risk-Reversal Guarantee:
`,
    rubric: [
      { criterion: 'Sensory Tactile Language', points: 8, description: 'Uses concrete sensory words (cool-to-the-touch, gentle hug, silent glass beads) instead of factory specs.' },
      { criterion: 'Scannable Outcome Bullets', points: 6, description: 'Pairs features with real benefits in clean, mobile-friendly bullets.' },
      { criterion: 'Human Risk-Reversal Guarantee', points: 6, description: 'Eliminates return friction and skepticism in reassuring, non-legalistic prose.' },
    ],
  },
  {
    id: 'ex-copy-m6-mcq',
    moduleId: 'copy-module-6',
    slug: 'unique-mechanism-sales-page-diagnostic',
    title: 'Diagnostic: Identifying a Strong Unique Mechanism',
    type: 'multiple-choice',
    difficulty: 'medium',
    xp: 20,
    prompt: 'Which sentence best articulates a Unique Mechanism for a Stage 4 saturated skincare market?',
    options: [
      '"Our cream uses the best natural ingredients to make you look younger."',
      '"Unlike surface moisturizers that evaporate in 2 hours, our Bio-Lipid Micro-Encapsulation delivers ceramides 3 layers deep to seal moisture for 48 hours."',
      '"Trusted by celebrities around the world for radiant beauty."',
      '"Buy one jar, get the second jar 50% off this weekend!"',
    ],
    correctIndex: 1,
    explanation: 'It explains BOTH why old solutions fail (surface moisturizers evaporate) AND names the specific mechanism of the solution (Bio-Lipid Micro-Encapsulation delivering ceramides deeper).',
  },

  // =========================================================================
  // Module 7: Email Copywriting & Lifecycle Sequences
  // =========================================================================
  {
    id: 'ex-copy-m7-writeup',
    moduleId: 'copy-module-7',
    slug: 'three-part-welcome-or-cart-email-sequence',
    title: 'Copy Lab: Write a 3-Email Abandoned Cart Sequence (Psychology First)',
    type: 'writeup',
    difficulty: 'hard',
    xp: 45,
    minWordCount: 200,
    prompt: `Write a complete 3-email Abandoned Cart recovery sequence for an artisanal DTC matcha brand ($44 starter kit).
- Email 1 (2 Hours): Helpful, zero-discount reminder.
- Email 2 (24 Hours): Crush the #1 VoC objection ("I'm worried matcha tastes bitter/grassy or takes too long to whisk") + social proof (still NO discount).
- Email 3 (48 Hours): Final nudge with a free frother bonus or 10% first-order incentive + P.S. guarantee.
Include Subject Line (<45 chars) + Preview Text + Body + Single CTA for each email.`,
    starterWriteup: `=== EMAIL 1 (2 Hours — Helpful Reminder, No Discount) ===
Subject: 
Preview Text: 
Body:

CTA: 

=== EMAIL 2 (24 Hours — Objection Crusher + Proof) ===
Subject: 
Preview Text: 
Body:

CTA: 

=== EMAIL 3 (48 Hours — Final Nudge + P.S.) ===
Subject: 
Preview Text: 
Body:

CTA: 
P.S.: `,
    rubric: [
      { criterion: 'Inbox Envelope (Subject + Preview)', points: 6, description: 'Concise mobile-friendly subject lines paired with complementary preview text.' },
      { criterion: 'Psychology-First Sequencing', points: 8, description: 'Protects margins in Emails 1 & 2 before introducing an incentive in Email 3.' },
      { criterion: 'Voice, Scannability & P.S.', points: 6, description: 'Short mobile paragraphs, conversational tone, single CTA, and strong P.S.' },
    ],
  },
  {
    id: 'ex-copy-m7-mcq',
    moduleId: 'copy-module-7',
    slug: 'email-subject-preview-pair-diagnostic',
    title: 'Diagnostic: Choosing the Highest-Converting Subject + Preview Pair',
    type: 'multiple-choice',
    difficulty: 'easy',
    xp: 20,
    prompt: 'Which Subject Line + Preview Text pair is strongest for a welcome email delivering a free Copywriting Swipe File?',
    options: [
      'Subject: "Newsletter #1 — Welcome!" | Preview: "View this email in your browser"',
      'Subject: "Your 25-Headline Swipe File is inside" | Preview: "Plus the 1 formula that doubled our landing page CVR..."',
      'Subject: "OPEN NOW!!! FREE GIFT INSIDE!!!" | Preview: "Unsubscribe here if you no longer wish to receive emails"',
      'Subject: "Re: Your unpaid invoice" | Preview: "Just kidding, download our swipe file!"',
    ],
    correctIndex: 1,
    explanation: 'Option B delivers immediately on the subscriber’s expectation (high relevance), uses preview text to add genuine curiosity, and avoids spam triggers or deceptive clickbait.',
  },

  // =========================================================================
  // Module 8: Paid Social & Search Ad Copy
  // =========================================================================
  {
    id: 'ex-copy-m8-writeup',
    moduleId: 'copy-module-8',
    slug: 'meta-ad-angles-and-ugc-script-lab',
    title: 'Copy Lab: 3-Angle Meta Ad Pack + 30-Second UGC Script',
    type: 'writeup',
    difficulty: 'medium',
    xp: 40,
    minWordCount: 180,
    prompt: `You are writing paid social ads for "SnapDesk" — a $69 foldable aluminum laptop stand that raises screens to eye level and fits in any sleeve.
1. Write 3 distinct Meta Primary Text opening hooks (each under 125 characters before "...See More"):
   - Angle A: Pain / PAS
   - Angle B: Contrarian Myth-Buster
   - Angle C: VoC Confession
2. Write a natural, conversational 30-second UGC Video Script (Hook → Problem → Demo → Proof → CTA).`,
    starterWriteup: `=== 3 META AD HOOKS (<125 chars each) ===
Angle A (Pain / PAS): 

Angle B (Contrarian): 

Angle C (VoC Confession): 

=== 30-SECOND UGC VIDEO SCRIPT ===
[0:00-0:03 Hook]: 
[0:03-0:10 Problem]: 
[0:10-0:20 Demo/Mechanism]: 
[0:20-0:26 Proof/Outcome]: 
[0:26-0:30 CTA + Risk Reversal]: `,
    rubric: [
      { criterion: 'Scroll-Stopping Hooks (<125 chars)', points: 8, description: 'Three genuinely distinct angles that hook immediately without starting with the brand name.' },
      { criterion: 'Conversational UGC Cadence', points: 6, description: 'Sounds natural when spoken aloud — zero stiff corporate buzzwords.' },
      { criterion: 'Complete 5-Beat UGC Arc', points: 6, description: 'Includes visual demo moment, proof, and low-friction CTA.' },
    ],
  },
  {
    id: 'ex-copy-m8-fill',
    moduleId: 'copy-module-8',
    slug: 'google-rsa-and-message-match-drill',
    title: 'Formula Drill: Paid Search Limits & Message Match',
    type: 'fill-blank',
    difficulty: 'easy',
    xp: 20,
    prompt: 'Fill in the key Google Search Ad copy constraints and conversion alignment terms.',
    blanks: [
      { id: 'b1', label: 'Maximum character limit for a single Google RSA Headline', answer: '30', hint: 'Two-digit number' },
      { id: 'b2', label: 'Maximum character limit for a single Google RSA Description', answer: '90', hint: 'Three times the headline limit' },
      { id: 'b3', label: 'Alignment between ad promise and landing page H1 (two words)', answer: 'message match', hint: 'M______ M____' },
    ],
    explanation: 'Google RSAs allow up to 30 characters per headline and 90 per description. Maintaining exact Message Match between the ad and landing page H1 prevents immediate bounces and boosts Quality Score.',
  },

  // =========================================================================
  // Module 9: UX Microcopy, CTAs & Friction Elimination
  // =========================================================================
  {
    id: 'ex-copy-m9-writeup',
    moduleId: 'copy-module-9',
    slug: 'checkout-ux-microcopy-and-cta-audit',
    title: 'Copy Lab: Friction-Killing Form & Checkout Microcopy Overhaul',
    type: 'writeup',
    difficulty: 'medium',
    xp: 35,
    minWordCount: 130,
    prompt: `A SaaS signup and checkout flow has a 62% abandonment rate. Rewrite these 5 broken UX microcopy elements:
1. Primary Button: "Submit" (for a free 14-day trial of a podcast editing app) → Rewrite CTA + Click Trigger.
2. Phone Number Field: "Phone *" → Add reassuring "why we ask" helper text.
3. Password Error: "ERROR: Invalid password syntax." → Rewrite into a warm, helpful, non-blaming error.
4. Empty Dashboard State: "No projects found." → Rewrite into an encouraging action prompt.
5. Popup Opt-Out Link: "No thanks, I prefer terrible audio quality." → Replace confirmshaming with ethical copy.`,
    starterWriteup: `1. CTA Button + Click Trigger:
- Button: 
- Click Trigger: 

2. Phone Field Label + Helper Text:
- 

3. Human Password Error Message:
- 

4. Encouraging Empty State:
- 

5. Ethical Popup Opt-Out Link:
- `,
    rubric: [
      { criterion: 'Value-First CTA & Click Trigger', points: 6, description: 'Passes the "I Want To..." test and neutralizes credit-card/setup fear.' },
      { criterion: 'Reassuring Form Helper Text', points: 4, description: 'Clearly explains user benefit of sharing phone number with zero spam assurance.' },
      { criterion: 'Human Error, Empty State & Ethical Opt-Out', points: 10, description: 'Warm, non-blaming, actionable recovery copy and zero confirmshaming.' },
    ],
  },
  {
    id: 'ex-copy-m9-mcq',
    moduleId: 'copy-module-9',
    slug: 'identify-frictionless-cta-microcopy',
    title: 'Diagnostic: Value Words vs. Friction Words on CTAs',
    type: 'multiple-choice',
    difficulty: 'easy',
    xp: 20,
    prompt: 'A B2B analytics tool wants cold blog readers to try their free ROI calculator. Which CTA + Click Trigger combination will generate the lowest friction and highest clicks?',
    options: [
      'Button: "Submit Information" | Subtext: "Required fields marked with *"',
      'Button: "Calculate My Store’s ROI →" | Subtext: "Takes 45 seconds • Instant results, no email required"',
      'Button: "Register for Sales Demo" | Subtext: "Our account executive will call you within 5 days"',
      'Button: "Proceed" | Subtext: "Terms and conditions apply"',
    ],
    correctIndex: 1,
    explanation: 'It uses a clear value-first micro-commitment ("Calculate My Store’s ROI") paired with a Click Trigger that eliminates time and spam anxiety ("45 seconds • no email required").',
  },

  // =========================================================================
  // Module 10: Ruthless Self-Editing & Proof Stacking
  // =========================================================================
  {
    id: 'ex-copy-m10-writeup',
    moduleId: 'copy-module-10',
    slug: 'red-ink-edit-and-proof-upgrade',
    title: 'Copy Lab: The Red-Ink 40% Cut & Specificity Upgrade',
    type: 'writeup',
    difficulty: 'medium',
    xp: 40,
    minWordCount: 100,
    prompt: `Apply Joanna Wiebe's 7-Sweep Editing System and the Red-Ink Diet to ruthlessly rewrite this bloated 96-word paragraph. Cut the word count by at least 40% while replacing vague adjectives with concrete, realistic specificity and proof:

BLOAT DRAFT:
"In today's incredibly fast-paced and competitive modern digital landscape, busy ecommerce entrepreneurs are constantly struggling in order to make an improvement to their email marketing performance. Our truly innovative and revolutionary software platform is specifically designed by passionate experts to help you basically automate your marketing campaigns very quickly and easily. Thousands of happy customers really love utilizing our world-class solution to save a lot of time and generate much more revenue for their online businesses every single month. Sign up today to experience the future of email marketing excellence!"`,
    starterWriteup: `Edited Copy (Target: 35–55 punchy, specific words):


What I Cut & Upgraded (List 3 specific edits using the 7-Sweep / Red-Ink rules):
1. 
2. 
3. `,
    rubric: [
      { criterion: 'Aggressive Fluff Reduction', points: 8, description: 'Eliminates throat-clearing intro, weak adverbs, nominalizations, and empty superlatives.' },
      { criterion: 'Concrete Specificity & Proof', points: 7, description: 'Replaces "thousands", "save a lot of time", and "much more revenue" with concrete numbers and outcomes.' },
      { criterion: 'Clear Editing Rationale', points: 5, description: 'Names the specific editing sweeps and rules applied.' },
    ],
  },
  {
    id: 'ex-copy-m10-fill',
    moduleId: 'copy-module-10',
    slug: 'seven-sweep-editing-drill',
    title: 'Formula Drill: Mastering the 7-Sweep Editing System',
    type: 'fill-blank',
    difficulty: 'easy',
    xp: 20,
    prompt: 'Fill in three critical sweeps from Joanna Wiebe’s 7-Sweep Editing System.',
    blanks: [
      { id: 'b1', label: 'Sweep 1: Ensuring every sentence is unmistakable on first read', answer: 'clarity', hint: 'Starts with C — beats cleverness' },
      { id: 'b2', label: 'Sweep 5: Replacing vague words ("many", "fast") with exact numbers', answer: 'specificity', hint: 'Starts with S' },
      { id: 'b3', label: 'Final audio check: Reading every sentence out ____ to catch clunky rhythm', answer: 'loud', hint: 'Read-A____ Test' },
    ],
    explanation: 'The 7-Sweep Editing System isolates Clarity, Voice, So-What, Prove-It, Specificity, Emotion, and Zero-Risk — always finished with the Read-Aloud Test.',
  },

  // =========================================================================
  // Module 11: A/B Testing Copy, Analytics & Ethics
  // =========================================================================
  {
    id: 'ex-copy-m11-writeup',
    moduleId: 'copy-module-11',
    slug: 'write-copy-ab-hypothesis-and-ethical-rewrite',
    title: 'Copy Lab: Evidence-Backed Copy A/B Hypothesis & Ethical Rewrite',
    type: 'writeup',
    difficulty: 'medium',
    xp: 35,
    minWordCount: 130,
    prompt: `A supplement brand's landing page currently has:
- A fake countdown timer that resets on every page reload ("Sale ends in 04:59!")
- A popup opt-out saying "No thanks, I like feeling exhausted every morning"
- An uncompliant headline: "Cure Your Insomnia Permanently in 3 Nights!"
- Scroll maps showing 60% of mobile visitors bounce before scrolling past the hero.

1. Write a structured, evidence-backed Copy A/B Test Hypothesis for a new hero variant.
2. Rewrite all 3 unethical/uncompliant elements into high-converting, ethical, FTC/Meta-compliant copy.`,
    starterWriteup: `1. Structured Copy A/B Test Hypothesis:
Because [evidence]..., changing [control] to [variant] for [audience] will increase [metric] by...

2. Ethical & Compliant Rewrites:
- Honest Urgency / Offer Replacement: 
- Respectful Popup Opt-Out: 
- Compliant, High-Converting Headline: `,
    rubric: [
      { criterion: 'Rigorous Hypothesis Structure', points: 7, description: 'Ties observed behavioral evidence to a specific copy change and measurable conversion metric.' },
      { criterion: 'Eliminates Dark Patterns', points: 6, description: 'Removes fake urgency and confirmshaming cleanly.' },
      { criterion: 'Compliant Persuasive Headline', points: 7, description: 'Removes medical "cure" claim while retaining strong sleep-benefit appeal.' },
    ],
  },
  {
    id: 'ex-copy-m11-mcq',
    moduleId: 'copy-module-11',
    slug: 'spot-copy-testing-and-ethics-traps',
    title: 'Diagnostic: Copy Testing Rigor & Dark Pattern Detection',
    type: 'multiple-choice',
    difficulty: 'medium',
    xp: 20,
    prompt: 'On Day 3 of an A/B test comparing two hero headlines, Variant B is ahead by +18% CVR with 140 total visitors per variant. What is the right action?',
    options: [
      'Stop the test immediately and publish Variant B as a proven winner.',
      'Keep the test running until you reach the pre-calculated sample size and complete at least 14 full days (2 business cycles) to avoid the Peeking Trap.',
      'Change the subheadline mid-test to make Variant B win faster.',
      'Add a fake countdown timer to Variant B.',
    ],
    correctIndex: 1,
    explanation: '140 visitors and 3 days is far too noisy to trust. Stopping early ("peeking") creates false positives over 30% of the time.',
  },

  // =========================================================================
  // Module 12: Copywriting Portfolio, Client Briefs & Capstone
  // =========================================================================
  {
    id: 'ex-copy-m12-writeup',
    moduleId: 'copy-module-12',
    slug: 'final-copywriting-mastery-teardown-capstone',
    title: 'Capstone Project: Full VoC-Backed Landing Page Teardown & Portfolio Case Study',
    type: 'writeup',
    difficulty: 'hard',
    xp: 75,
    minWordCount: 250,
    prompt: `Create a portfolio-ready Spec Case Study for ANY real or realistic ecommerce/SaaS brand of your choice (or use "SleepCloud — $149 Ergonomic Side-Sleeper Pillow").
Deliver all 5 sections of a senior copywriter's Case Study:
1. Brief & Strategic Diagnosis (Target Reader, Traffic Source, Awareness Level, Market Sophistication).
2. VoC Research Snapshot (3 realistic Motivation, Value, and Anxiety insights).
3. Annotated Hero Wireframe (Social Proof, H1, Subhead, 3 Bullets, Primary CTA, Click Trigger) + 2 Margin Rationale Notes explaining WHY your copy beats the control.
4. One Message-Matched Meta Ad Hook (<125 chars).
5. One 7-Sweep Editing Note showing how you tightened a rough sentence into its final version.`,
    starterWriteup: `# PORTFOLIO CASE STUDY: [Brand / Product Name]

## 1. Brief & Strategic Diagnosis
- Target Reader (One Reader): 
- Traffic Source & Awareness Level: 
- Market Sophistication & Unique Mechanism: 

## 2. VoC Research Snapshot
- Motivation Insight: 
- Value Insight: 
- Anxiety / Top Objection: 

## 3. Annotated Hero Copy Wireframe
- Social Proof: 
- H1 Headline: 
- Subheadline: 
- 3 Outcome Bullets:
  • 
  • 
  • 
- Primary CTA + Click Trigger: 
- [Margin Note 1 — Why this H1?]: 
- [Margin Note 2 — How we crushed the top Anxiety]: 

## 4. Message-Matched Meta Ad Hook (<125 chars)
- 

## 5. 7-Sweep Editing Transformation
- Rough Draft: 
- Final Polished Line: `,
    rubric: [
      { criterion: 'Strategic Diagnosis & VoC Grounding', points: 10, description: 'Accurately aligns Awareness, Sophistication, Mechanism, and VoC buckets.' },
      { criterion: 'Annotated Hero Wireframe Quality', points: 15, description: 'Crystal-clear UVP, persuasive bullets, value-first CTA, click trigger, and evidence-backed margin notes.' },
      { criterion: 'Message Match & 7-Sweep Polish', points: 10, description: 'Seamless ad-to-hero alignment and sharp before/after self-editing.' },
    ],
  },
  {
    id: 'ex-copy-m12-mcq',
    moduleId: 'copy-module-12',
    slug: 'presenting-copy-wireframes-to-clients',
    title: 'Diagnostic: Winning First-Round Stakeholder Approval',
    type: 'multiple-choice',
    difficulty: 'easy',
    xp: 20,
    prompt: 'What is the most effective way to deliver a completed landing page copy draft to a client so they approve it without endless subjective rewrites?',
    options: [
      'Paste raw unformatted text into an email body and ask "Let me know if you like it!"',
      'Deliver a structured Copy Wireframe annotated with VoC customer quotes and conversion rationale, accompanied by a 4-minute Loom walkthrough explaining the strategy.',
      'Refuse to make any revisions under any circumstances.',
      'Send 15 completely different landing pages and ask the client to mix and match sentences.',
    ],
    correctIndex: 1,
    explanation: 'Presenting structured wireframes backed by VoC evidence and a brief walkthrough shifts the conversation from subjective taste ("I like/dislike this word") to strategic customer alignment.',
  },
];

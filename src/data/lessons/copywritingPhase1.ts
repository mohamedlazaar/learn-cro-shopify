import { Lesson } from '../../types/curriculum';

export const COPYWRITING_PHASE_1_LESSONS: Lesson[] = [
  // =========================================================================
  // MODULE 1: Conversion Copywriting & Buyer Psychology (copy-module-1)
  // =========================================================================
  {
    id: 'copy-m1-l1',
    moduleId: 'copy-module-1',
    slug: 'what-conversion-copywriting-actually-is',
    title: 'What Conversion Copywriting Actually Is: Clarity, Rule of One & MECLABS',
    estimatedMinutes: 40,
    objectives: [
      'Differentiate conversion copywriting from creative and brand writing',
      'Apply the Rule of One to sharpen page focus',
      'Use the MECLABS heuristic to diagnose conversion friction',
      'Optimize headlines for clarity using real-world testing',
    ],
    sections: [
      {
        heading: 'Conversion Copywriting vs. Brand Writing & Content Marketing',
        body: `Most beginners treat copywriting like creative writing — trying to sound witty, poetic, or impressive. In reality, conversion copywriting (a discipline pioneered by Joanna Wiebe of Copyhackers) is "salesmanship in print" powered by research and buyer psychology. Its single job is to move a specific reader to take a measurable next step: click a button, start a trial, subscribe, or buy.

Compare the three writing disciplines:
• Content Marketing: Educates or entertains to build long-term trust (e.g., blog articles, newsletters, guides).
• Brand Copywriting: Shapes emotional perception and identity (e.g., Nike's "Just Do It" — effective only after billions in brand spend).
• Conversion Copywriting: Uses Voice-of-Customer (VoC) data, psychological framing, and structured persuasion to drive immediate, measurable action on landing pages, PDPs, emails, and ads.

The Golden Rule of Conversion Copy: **Clarity always beats cleverness.** A confused mind never buys. When a visitor lands on your page, they give you roughly 5 seconds to answer three questions: What is this? Who is it for? Why should I care right now?`,
        callout: {
          type: 'tip',
          text: 'Joanna Wiebe’s 80/20 Rule: 80% of great copywriting is research (reading customer reviews, interviews, support tickets, and competitor positioning). Only 20% is putting words on the page.',
        },
        practice: {
          type: 'workbench',
          instruction: 'Evaluate two hero headlines for a sleep-tech startup selling side-sleeper noise-canceling earbuds. Choose the one that follows conversion copy best and rewrite it to be even stronger.',
          exampleOptimized: 'Original A: "Silence the Chaos. Awaken Your Dreamscape." \nOriginal B: "Block Out Snoring & Street Noise All Night — Side-Sleeper Earbuds That Never Hurt." \n\nStronger Version: "Finally, Side-Sleepers Can Block Out Snoring & Street Noise — Without Ear Pain."',
          question: 'Select the winning headline and explain why it converts.',
          options: [
            'Headline A, because poetic metaphors make the brand feel more luxurious.',
            'Headline B, because it immediately communicates the product, pain solved, and key differentiator.',
            'Headline A, because shorter headlines always outperform longer ones.',
            'Neither — conversion copy should avoid mentioning specific pain points.',
          ],
          correctIndex: 1,
          explanation: 'Headline B passes the 5-second clarity test immediately. It tells the reader what the product is, what pain it solves, and removes a major objection (ear pain).',
        },
      },
      {
        heading: 'The Rule of One: Why Trying to Say Everything Says Nothing',
        body: `Made famous by direct-response legends like Michael Masterson (AWAI) and Joanna Wiebe, **The Rule of One** is the fastest way to rescue weak, bloated copy. Every single page, email, or ad should be built around:

1. **One Reader:** Write to one vivid, specific person — not "everyone." Use "you" instead of "our customers."
2. **One Big Idea:** A single core insight or angle that frames the argument.
3. **One Core Promise:** One unmistakable transformation.
4. **One Clear Offer & CTA:** One primary action. Hick's Law teaches us that extra CTAs split attention and lower conversions.`,
        callout: {
          type: 'note',
          text: 'Writing to "everyone" makes your copy feel generic to everyone. Narrowing to one vivid reader makes even adjacent readers lean in because the specificity signals real expertise.',
        },
        practice: {
          type: 'workbench',
          instruction: 'Critique the following "Weak" headline and rewrite it to follow the Rule of One.',
          exampleOptimized: 'Weak: "All-in-one finance, HR, invoicing, analytics, and team collaboration for startups, agencies, freelancers, and enterprises." \n\nOptimized: "Send invoices and get paid 2x faster — built specifically for solo freelance designers."',
          question: 'Which of these is NOT a pillar of the Rule of One?',
          options: [
            'One specific target reader',
            'One core Big Idea',
            'One unmistakable promise',
            'One single sentence per webpage',
          ],
          correctIndex: 3,
          explanation: 'The Rule of One is about strategic focus on one reader, idea, promise, and offer — not page length.',
        },
      },
      {
        heading: 'The MECLABS Conversion Sequence Heuristic',
        body: `Copywriting isn't guesswork — it maps directly to human decision math. The **MECLABS Conversion Sequence Heuristic** models the probability of a conversion as:

C = 4m + 3v + 2(i - f) - 2a

• m (Motivation): Channel existing desire.
• v (Clarity of Value Prop): Why buy from you?
• i (Incentive): Nudge action.
• f (Friction): Eliminate difficulty.
• a (Anxiety): Neutralize doubt.`,
        code: `// MECLABS Copy Audit Diagnostic Template
1. Motivation Match (4x): Does the H1 mirror the ad/search intent?
2. Value Clarity (3x): Can a stranger explain the offer in 5s?
3. Incentive vs Friction (2x): Is the reward bigger than the effort?
4. Anxiety Neutralized (-2x): Are proof/guarantees visible near the CTA?`,
        practice: {
          type: 'workbench',
          instruction: 'Use the MECLABS heuristic to diagnose why a landing page might have high traffic but low conversions.',
          exampleOptimized: 'Checklist: \n1. Does the H1 match the ad headline? (Motivation) \n2. Are you offering a discount that ignores friction? (Incentive vs Friction)',
          question: 'Which factors carry the highest weight in the conversion formula?',
          options: [
            'Incentive and Friction',
            'Motivation and Clarity of Value Proposition',
            'Anxiety and Incentive',
            'Friction and Anxiety',
          ],
          correctIndex: 1,
          explanation: 'Motivation and Clarity of Value Proposition dominate conversion outcomes.',
        },
      },
    ],
    visualExample: {
      badge: 'BEFORE / AFTER COPY TEARDOWN',
      title: 'Clarity vs. Cleverness on a DTC Sleep Brand Hero',
      brandScenario: 'A Shopify sleep-tech brand selling cooling bamboo sheets ($189) had a 1.1% landing page conversion rate from Meta ads.',
      hypothesis: 'Replacing vague lifestyle poetry with a specific, VoC-backed value proposition and anti-anxiety microcopy will lift Add-to-Cart rate and CVR.',
      visualType: 'copywriting',
      metrics: [
        { label: 'Landing Page CVR', before: '1.10%', after: '2.35%', lift: '+113.6%', isPositive: true },
        { label: 'Hero Scroll Depth', before: '41%', after: '72%', lift: '+31 pts', isPositive: true },
        { label: '5-Second Clarity Score', before: '28%', after: '91%', lift: '+63 pts', isPositive: true },
      ],
      baseline: {
        title: 'Vague Brand Poetry (Control)',
        tag: 'CLEVER & CONFUSING',
        description: 'Sounds poetic but fails to explain what the product is, who it helps, or why it beats regular cotton sheets.',
        elements: [
          { label: 'Reimagine Your Nightly Sanctuary', type: 'text', variant: 'danger' },
          { label: 'Crafted with passion for those who dream beyond the ordinary.', type: 'text', variant: 'neutral' },
          { label: 'Explore Collection', type: 'button', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Fails the 5-second test: visitor cannot tell if this sells mattresses, tea, candles, or sheets.',
          'Generic CTA creates no urgency or outcome expectation.',
          'Zero social proof or risk reversal above the fold.',
        ],
      },
      optimized: {
        title: 'Clear Conversion Copy (Winner)',
        tag: 'CLARITY + RULE OF ONE',
        description: 'Directly speaks to hot sleepers using exact customer language, concrete proof, and a value-first CTA.',
        elements: [
          { label: '★★★★★ 4.9/5 from 8,400+ Hot Sleepers', type: 'badge', variant: 'success' },
          { label: 'Stay 7° Cooler All Night — Without Waking Up in Sweat', type: 'text', variant: 'primary', highlight: true },
          { label: '100% organic bamboo-lyocell sheets engineered for hot sleepers and night sweats.', type: 'text', variant: 'info' },
          { label: 'Try Risk-Free for 100 Nights →', type: 'button', variant: 'success', highlight: true },
        ],
        critiqueOrBenefits: [
          'Passes the 5-second test instantly: exact product + reader + outcome.',
          'Specificity builds instant credibility.',
          'CTA removes anxiety by highlighting the trial period.',
        ],
      },
      keyTakeaways: [
        'Never make visitors guess what you sell in the hero headline.',
        'Replace abstract adjectives with concrete sensory outcomes.',
        'Pair value proposition with proof and risk reversal.',
      ],
      developerNotes: 'Keep hero H1 under 14 words on mobile.',
    },
    mistakes: [
      'Writing clever puns as the primary H1.',
      'Addressing "we/our company" instead of "you".',
      'Cramming multiple offers onto a single landing page.',
    ],
    checklist: [
      'Can a stranger pass the 5-second test?',
      'Does the page obey the Rule of One?',
      'Have you audited motivation, clarity, friction, and anxiety?',
    ],
    furtherReading: [
      { title: 'Copyhackers: Conversion Copywriting 101', url: 'https://copyhackers.com/conversion-copywriting/' },
      { title: 'MECLABS Conversion Sequence Heuristic', url: 'https://meclabs.com/education/conversion-sequence-heuristic' },
    ],
  },
  {
    id: 'copy-m1-l2',
    moduleId: 'copy-module-1',
    slug: 'eugene-schwartz-awareness-and-market-sophistication',
    title: 'Eugene Schwartz’s 5 Levels of Awareness & Market Sophistication',
    estimatedMinutes: 45,
    objectives: [
      'Diagnose prospect awareness stages',
      'Match headline styles to awareness levels',
      'Identify market sophistication stages',
      'Avoid awareness-mismatch pitfalls',
    ],
    sections: [
      {
        heading: 'The 5 Levels of Prospect Awareness',
        body: `In *Breakthrough Advertising*, Eugene Schwartz revealed the most important strategic concept in copywriting: **you cannot write the same headline for every prospect.** You must match your lead to their awareness:

1. Unaware: Pitching is forbidden. Lead with identity hooks.
2. Problem-Aware: Empathize with pain.
3. Solution-Aware: Why your approach/mechanism is better.
4. Product-Aware: Differentiate with proof.
5. Most Aware: Focus on the offer.`,
        callout: {
          type: 'warning',
          text: 'The #1 cause of failing paid social ads is Awareness Mismatch: showing "Most Aware" discount headlines to cold "Problem-Aware" prospects.',
        },
        practice: {
          type: 'workbench',
          instruction: 'Match the appropriate copy lead to an awareness level.',
          exampleOptimized: 'Scenario: Remote workers with neck tension, unaware of your product. \nLead: "Struggling with 3 PM neck tension? Here is the secret to fixing it while you work."',
          question: 'Which lead style matches a Problem-Aware audience?',
          options: [
            'Discount-focused: "25% Off Today!"',
            'Pain-empathetic: Lead by calling out the specific tension and pain.',
            'Technical: List aluminum alloys.',
            'Storytelling: A totally unrelated story.',
          ],
          correctIndex: 1,
          explanation: 'Meeting them at Problem-Aware with empathy earns attention.',
        },
      },
      {
        heading: 'The 5 Stages of Market Sophistication',
        body: `Awareness is about what the reader knows; **Market Sophistication** is about how many competing promises the market has already heard:

• Stage 1: Be First (simple claim).
• Stage 2: Enlarge the Claim.
• Stage 3: Unique Mechanism (explain HOW you deliver).
• Stage 4: Expand the Mechanism.
• Stage 5: Identity & Experience.`,
        callout: {
          type: 'tip',
          text: 'Most niches today are Stage 3+. If your headline only promises generic results, skeptical buyers will scroll past. Name your Unique Mechanism!',
        },
        practice: {
          type: 'workbench',
          instruction: 'Create a "Unique Mechanism" headline for a saturated market (e.g., keto supplements).',
          exampleOptimized: 'Generic: "Lose Weight with Keto." \nMechanism-Focused: "The Cold-Thermogenesis Protocol That Burns Stubborn Visceral Fat While You Sleep."',
          question: 'When a market becomes skeptical of big claims, what do you introduce?',
          options: [
            'Larger exclamation points.',
            'A Unique Mechanism.',
            'A lower price.',
            'Generic slogans.',
          ],
          correctIndex: 1,
          explanation: 'Introducing a named, credible Unique Mechanism restores belief.',
        },
      },
    ],
    mistakes: [
      'Running discount copy to cold audiences.',
      'Using Stage 1 generic promises in Stage 4 markets.',
      'Cutting proof for high-ticket items.',
    ],
    checklist: [
      'Identify awareness level (1–5) before writing.',
      'Audit competitor headlines to diagnose sophistication.',
      'Define a clear Unique Mechanism.',
    ],
    furtherReading: [
      { title: 'Eugene Schwartz’s 5 Levels of Awareness Explained', url: 'https://copyhackers.com/2015/10/copywriting-formula/' },
    ],
  },

  // =========================================================================
  // MODULE 2: Voice-of-Customer (VoC) & Message Mining (copy-module-2)
  // =========================================================================
  {
    id: 'copy-m2-l1',
    moduleId: 'copy-module-2',
    slug: 'momoko-price-message-mining-system',
    title: 'Momoko Price’s Message Mining System: Harvesting Customer Language',
    estimatedMinutes: 45,
    objectives: [
      'Execute Message Mining to eliminate blank-page syndrome',
      'Extract verbatim phrases from reviews and social',
      'Bucket data into Motivation, Value, and Anxiety',
      'Identify swipe-worthy emotional phrases',
    ],
    sections: [
      {
        heading: 'Why Customers Write Better Copy',
        body: `Momoko Price’s **Message Mining** is the process of scouring the internet for instances of target customers talking about your problem, and lifting their words directly into your copy.

Why?
• Zero Translation Friction: Customers recognize their own monologue.
• Authentic Emotion: Marketers say "improve efficiency"; customers say "I stopped wrestling with broken spreadsheets."
• Uncovers Objections: Reveals why people *actually* hesitate.`,
        callout: {
          type: 'tip',
          text: 'Inspect 3-star and 4-star reviews first. 5-stars are often generic; 3/4-stars reveal nuanced objections and comparisons.',
        },
        practice: {
          type: 'workbench',
          instruction: 'Mine a sample review for a "Value" phrase.',
          exampleOptimized: 'Raw: "It was a bit expensive but honestly it saved me 5 hours of work in one day." \nExtracted Value: "Save 5 hours of work in one day."',
          question: 'Why are 3/4-star reviews high-value?',
          options: [
            'They are short.',
            'They reveal nuanced pros, cons, and hesitations.',
            'They are written by pros.',
            'They have good SEO keywords.',
          ],
          correctIndex: 1,
          explanation: '3/4-star reviewers articulate both what drew them to buy AND what friction they experienced.',
        },
      },
      {
        heading: 'The 3 Message-Mining Buckets',
        body: `Bucket quotes into:
1. Motivation (Pain, prompts, outcomes).
2. Value (Benefits, features, "Aha!" moments).
3. Anxiety (Hesitations, risks, objections).`,
        code: `// Sample VoC Message-Mining Structure
| Source | Quote | Bucket |
|--------|-------|--------|
| Amazon | "Skeptical it would fix my neck" | Anxiety |
| Reddit | "3 PM knots vanished" | Value |`,
        practice: {
          type: 'workbench',
          instruction: 'Practice bucketing a raw review quote.',
          exampleOptimized: 'Quote: "I almost didn’t buy because I feared the taste, but it’s actually smooth." \nBucketing: Anxiety (Taste), Value (Smooth).',
          question: 'Identify the buckets in this quote: "I thought this would be too hard to setup, but it took minutes."',
          options: [
            'Motivation / Anxiety',
            'Anxiety / Value',
            'Brand / Price',
            'Only Motivation',
          ],
          correctIndex: 1,
          explanation: 'It captures both an anxiety (setup difficulty) and a value (ease/speed).',
        },
      },
    ],
    mistakes: [
      'Skipping mining for brainstorming in a vacuum.',
      'Only reading 5-star reviews.',
      'Replacing vivid words with sterile buzzwords.',
    ],
    checklist: [
      'Collected 50+ verbatim quotes.',
      'Tagged quotes by Motivation, Value, or Anxiety.',
      'Identified top 3 objections and top 3 desired outcomes.',
    ],
    furtherReading: [
      { title: 'CXL: Product Messaging & Message Mining Guide', url: 'https://cxl.com/blog/message-mining/' },
    ],
  },
  {
    id: 'copy-m2-l2',
    moduleId: 'copy-module-2',
    slug: 'customer-interviews-surveys-and-voc-swipe-files',
    title: 'Customer Interviews, Surveys & Building a High-Converting VoC Swipe File',
    estimatedMinutes: 45,
    objectives: [
      'Design high-response surveys',
      'Ask JTBD interview questions',
      'Build a structured VoC Swipe File',
    ],
    sections: [
      {
        heading: 'High-Insight Surveys',
        body: `Ask visitors: "What is your #1 unanswered question?"
Ask recent buyers (Momoko Price framework):
1. What was happening in your life? (Motivation)
2. What other options did you consider? (Competitors)
3. Biggest hesitation? (Anxiety)
4. What convinced you? (Value)
5. How would you describe us to a friend? (Natural Prop)`,
        callout: {
          type: 'tip',
          text: 'Use open-ended text boxes. Multiple-choice only confirms your own biases.',
        },
        practice: {
          type: 'workbench',
          instruction: 'Design an open-ended survey question for a cart abandonment flow.',
          exampleOptimized: 'Question: "What is the one thing that made you hesitate to complete your order today?"',
          question: 'Why avoid multiple-choice research?',
          options: [
            'It is slow.',
            'It forces customers into your vocabulary, not theirs.',
            'It violates privacy.',
            'Customers hate buttons.',
          ],
          correctIndex: 1,
          explanation: 'Open-ended questions reveal vocabulary and blind spots.',
        },
      },
    ],
    mistakes: [
      'Asking leading/hypothetical questions.',
      'Interviewing only "power users" (forgetting buyer friction).',
      'Leaving quotes unorganized.',
    ],
    checklist: [
      'Drafted 5-question open-ended survey.',
      'Prepared JTBD interview script.',
      'Created VoC Matrix.',
    ],
    furtherReading: [
      { title: 'Copyhackers: How to Run Customer Interviews for Copy', url: 'https://copyhackers.com/customer-interviews/' },
    ],
  },

  // =========================================================================
  // MODULE 3: Persuasion Frameworks & Psychological Triggers (copy-module-3)
  // =========================================================================
  {
    id: 'copy-m3-l1',
    moduleId: 'copy-module-3',
    slug: 'mastering-pas-aida-bab-and-fab-frameworks',
    title: 'Mastering PAS, AIDA, BAB & FAB (The "So What?" Benefit Ladder)',
    estimatedMinutes: 50,
    objectives: [
      'Structure arguments using PAS and AIDA',
      'Use BAB to paint transformation',
      'Apply FAB and "So What?" ladder',
      'Match formulas to audience/asset',
    ],
    sections: [
      {
        heading: 'PAS: Problem-Agitate-Solve',
        body: `1. Problem: Name specific pain (no pitch).
2. Agitate: Make the pain vivid (create urgency).
3. Solve: Position product as the rescue.`,
        practice: {
          type: 'workbench',
          instruction: 'Rewrite a boring feature list using PAS.',
          exampleOptimized: 'Problem: "Tired of manual data entry?" \nAgitate: "Spending your Sunday nights wrestling spreadsheets instead of with your family?" \nSolve: "Automate your data entry in seconds with [Product]."',
          question: 'Why "Agitate" works?',
          options: [
            'It is annoying.',
            'It leverages loss aversion, making the reader crave relief.',
            'It increases SEO.',
            'It uses bullet points.',
          ],
          correctIndex: 1,
          explanation: 'It creates urgency by emphasizing the cost of inaction.',
        },
      },
      {
        heading: 'The "So What?" Benefit Ladder (FAB)',
        body: `Feature → Advantage → Benefit → Emotional Benefit.
Ask "So what?" until you reach the emotional core.`,
        practice: {
          type: 'workbench',
          instruction: 'Climb the ladder for: "Our app loads in under 1 second."',
          exampleOptimized: 'Feature: App loads in <1s. \nBenefit: You don\'t wait. \nEmotional Benefit: You feel calm and in control, not frustrated.',
          question: 'What is the goal of the "So What?" ladder?',
          options: [
            'More words.',
            'Connecting specs to emotional outcomes.',
            'Fixing grammar.',
            'SEO optimization.',
          ],
          correctIndex: 1,
          explanation: 'It anchors technical features to emotional desires.',
        },
      },
    ],
    mistakes: [
      'Listing features without benefit translation.',
      'Using PAS without actual agitation.',
    ],
    checklist: [
      'Matched framework to goal.',
      'Ran features through "So What?" ladder.',
      'Used bridge phrases ("so you can").',
    ],
    furtherReading: [
      { title: 'Copyhackers: Copywriting Formulas', url: 'https://copyhackers.com/2015/10/copywriting-formula/' },
    ],
  },
];

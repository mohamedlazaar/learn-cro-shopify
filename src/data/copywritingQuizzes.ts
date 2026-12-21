import { Quiz } from '../types/curriculum';

export const COPYWRITING_QUIZZES: Quiz[] = [
  // Module 1
  {
    id: 'quiz-copy-module-1',
    moduleId: 'copy-module-1',
    slug: 'quiz-copy-module-1',
    title: 'Boss Quiz: Conversion Copywriting & Buyer Psychology',
    questions: [
      {
        question: 'What is the primary rule separating conversion copywriting from poetic brand slogans?',
        options: [
          'Clarity always beats cleverness — a confused visitor never buys.',
          'Conversion copywriting avoids mentioning the product’s concrete benefits.',
          'Clever puns always lift conversion rates on cold traffic.',
          'Conversion copy should never exceed 20 words.',
        ],
        correctIndex: 0,
        explanation: 'Conversion copywriting prioritizes immediate comprehension and measurable action over witty wordplay.',
      },
      {
        question: 'In Joanna Wiebe’s 80/20 rule of conversion copywriting, how is time allocated?',
        options: [
          '80% designing graphics, 20% writing.',
          '80% research (VoC, interviews, analytics, competitors), 20% writing and editing.',
          '80% brainstorming clever puns, 20% formatting.',
          '80% writing the footer, 20% writing the headline.',
        ],
        correctIndex: 1,
        explanation: 'Great copy is assembled from deep customer research, not invented out of thin air.',
      },
      {
        question: 'In the MECLABS formula C = 4m + 3v + 2(i - f) - 2a, what does "3v" represent?',
        options: [
          'Three visual banners',
          'Clarity of the Value Proposition (weight 3 — the second strongest conversion driver)',
          'Video playback speed',
          'Viral coefficient',
        ],
        correctIndex: 1,
        explanation: 'Motivation (4m) and Value Proposition Clarity (3v) carry the highest mathematical weights in conversion.',
      },
      {
        question: 'According to Eugene Schwartz, how should you open copy for a "Most Aware" audience?',
        options: [
          'Tell a 2,000-word indirect story without mentioning the product.',
          'Lead directly with the product name, offer, price, or special deal.',
          'Explain what the basic problem is from scratch.',
          'Hide the price until they book a discovery call.',
        ],
        correctIndex: 1,
        explanation: 'Most Aware prospects already know and trust your product — they just need a clear, frictionless offer.',
      },
      {
        question: 'When a market reaches Stage 3 of Market Sophistication (saturated with competing big promises), what restores prospect belief?',
        options: [
          'Making an even more exaggerated, unbelievable claim.',
          'Introducing a credible Unique Mechanism explaining HOW your solution works differently.',
          'Removing all headlines from the page.',
          'Copying your #1 competitor’s headline word for word.',
        ],
        correctIndex: 1,
        explanation: 'When claims lose credibility in a crowded market, explaining a fresh, believable Unique Mechanism unlocks trust.',
      },
    ],
  },

  // Module 2
  {
    id: 'quiz-copy-module-2',
    moduleId: 'copy-module-2',
    slug: 'quiz-copy-module-2',
    title: 'Boss Quiz: Voice-of-Customer (VoC) & Message Mining',
    questions: [
      {
        question: 'What is "Message Mining" as taught by Momoko Price (CXL)?',
        options: [
          'Using AI to invent fictional customer personas.',
          'Harvesting verbatim customer phrases, pain points, desires, and objections from reviews, forums, surveys, and support logs.',
          'Mining cryptocurrency on landing pages.',
          'Copying slogans from Fortune 500 billboard ads.',
        ],
        correctIndex: 1,
        explanation: 'Message Mining captures the exact language real customers already use so your copy mirrors their internal monologue.',
      },
      {
        question: 'If you are launching a brand-new product with zero customer reviews, where should you mine VoC data?',
        options: [
          'Skip research and guess.',
          'Mine reviews of your top 3–5 direct competitors on Amazon, G2, Trustpilot, Reddit, and niche forums.',
          'Only ask your immediate family.',
          'Copy text from Wikipedia.',
        ],
        correctIndex: 1,
        explanation: 'Competitor reviews and niche Reddit communities reveal the exact frustrations, desires, and gaps of your target market.',
      },
      {
        question: 'Why are 3-star and 4-star reviews uniquely valuable during VoC research?',
        options: [
          'They are easier to export to CSV.',
          'They reveal both what motivated the buyer AND the exact hesitations, flaws, or comparisons they weighed.',
          'They never mention competitors.',
          'They are always written by verified influencers.',
        ],
        correctIndex: 1,
        explanation: 'Mid-star reviews unpack real pre-purchase anxieties and nuanced product strengths that 5-star "Love it!" reviews omit.',
      },
      {
        question: 'In a Jobs-to-be-Done (JTBD) customer interview, which question produces the richest copywriting material?',
        options: [
          '"Would you buy feature X next year?"',
          '"Take me back to the struggling moment that finally made you start searching for a solution — what happened?"',
          '"Rate our brand color palette from 1 to 10."',
          '"Do you think our copy sounds professional?"',
        ],
        correctIndex: 1,
        explanation: 'Past specific behaviors and struggling moments reveal authentic emotional triggers, whereas hypothetical questions yield polite noise.',
      },
      {
        question: 'What are the three core categorization buckets in a VoC Message-Mining spreadsheet?',
        options: [
          'Fonts, Colors, and Layouts',
          'Motivation, Value, and Anxiety',
          'Traffic, Impressions, and Bounce Rate',
          'SEO, PPC, and PR',
        ],
        correctIndex: 1,
        explanation: 'Tagging verbatim quotes into Motivation (pain/desire), Value (unique benefits), and Anxiety (objections) maps directly to high-converting page sections.',
      },
    ],
  },

  // Module 3
  {
    id: 'quiz-copy-module-3',
    moduleId: 'copy-module-3',
    slug: 'quiz-copy-module-3',
    title: 'Boss Quiz: Persuasion Frameworks & Psychological Triggers',
    questions: [
      {
        question: 'Which psychological bias makes PAS (Problem-Agitate-Solve) so consistently effective?',
        options: [
          'Loss Aversion — humans are roughly twice as motivated to escape felt pain as to pursue an equivalent abstract gain.',
          'Color Psychology',
          'Banner Blindness',
          'Confirmation Bias only',
        ],
        correctIndex: 0,
        explanation: 'PAS harnesses Loss Aversion by naming a felt problem and making the cost of inaction vivid before offering relief.',
      },
      {
        question: 'When is Before-After-Bridge (BAB) often a better fit than PAS?',
        options: [
          'For aspirational products where painting a desirable future state inspires action more naturally than heavy pain agitation.',
          'For emergency plumbing repairs only.',
          'Never — BAB is obsolete.',
          'Only for privacy policies.',
        ],
        correctIndex: 0,
        explanation: 'BAB shines for aspirational transformations (design tools, fitness, lifestyle, courses) by contrasting current friction with an inspiring future.',
      },
      {
        question: 'What is the purpose of asking "So what?" repeatedly during the FAB framework?',
        options: [
          'To delete all product features from the page.',
          'To climb from dry technical features to tangible functional benefits and deeper emotional outcomes.',
          'To make the copy sound sarcastic.',
          'To shorten every sentence to 2 words.',
        ],
        correctIndex: 1,
        explanation: 'Asking "So what?" forces you to connect every spec ("220gsm merino") to what it actually means in the buyer’s life ("weightless warmth with zero itch").',
      },
      {
        question: 'What is Joseph Sugarman’s "Slippery Slide" principle?',
        options: [
          'Putting animated sliders on your homepage.',
          'Crafting every element (headline, first line, paragraph) with the sole purpose of compelling the reader to read the very next line.',
          'Dropping prices every 24 hours.',
          'Using italic font for all body copy.',
        ],
        correctIndex: 1,
        explanation: 'The Slippery Slide builds effortless downward momentum so the reader glides all the way to the CTA without friction.',
      },
      {
        question: 'Giving away a genuinely useful free calculator or audit before asking for a sale leverages which Cialdini principle?',
        options: [
          'Scarcity',
          'Reciprocity',
          'Confirmshaming',
          'Decoy Pricing',
        ],
        correctIndex: 1,
        explanation: 'Reciprocity creates natural goodwill and a psychological desire to give back after receiving real value upfront.',
      },
    ],
  },

  // Module 4
  {
    id: 'quiz-copy-module-4',
    moduleId: 'copy-module-4',
    slug: 'quiz-copy-module-4',
    title: 'Boss Quiz: Headlines, Subheads & Scroll-Stopping Hooks',
    questions: [
      {
        question: 'What did David Ogilvy mean by his famous "80-Cent Rule"?',
        options: [
          'Every headline should mention an 80-cent discount.',
          'Five times more people read the headline than the body copy — so when you write the headline, you have spent 80 cents of your advertising dollar.',
          'Copywriters should charge 80 cents per word.',
          '80% of headlines should be questions.',
        ],
        correctIndex: 1,
        explanation: 'Your headline is the highest-leverage line on the page; if it fails to hook attention, the body copy goes unread.',
      },
      {
        question: 'What are the 4 U’s of high-converting headline writing?',
        options: [
          'Upbeat, Unusual, Unforgettable, Unlimited',
          'Useful, Urgent, Unique, Ultra-Specific',
          'Universal, Understated, Unified, Unbiased',
          'User-friendly, Updated, Uncluttered, Urgent',
        ],
        correctIndex: 1,
        explanation: 'Scoring strongly on Useful, Urgent, Unique, and Ultra-Specific turns flat headlines into scroll-stoppers.',
      },
      {
        question: 'Why do senior copywriters practice the "25-Headline Method"?',
        options: [
          'To put all 25 headlines on the same landing page.',
          'Because the first 10 ideas are usually clichés — pushing past #15 forces fresher, sharper, differentiated angles.',
          'Because Google requires 25 H1 tags.',
          'To hit a minimum billable word count.',
        ],
        correctIndex: 1,
        explanation: 'Clearing out obvious clichés early unlocks original, high-converting angles in headlines #15–#25.',
      },
      {
        question: 'How do you check whether your landing page subheads pass the "Skim Test"?',
        options: [
          'Ensure every subhead is a 1-word label like "Features" or "About".',
          'Read ONLY the H1 and H2 subheads in order — they should communicate your entire value proposition, proof, and offer on their own.',
          'Make sure all subheads are gray and low contrast.',
          'Remove all bullet points under subheads.',
        ],
        correctIndex: 1,
        explanation: 'Since 79% of web readers scan, benefit-driven subheads capture skimmers and pull them into sections they care about.',
      },
      {
        question: 'Where should your two strongest Fascination Bullets be placed in a 5-bullet list?',
        options: [
          'Positions 2 and 3',
          'Positions 1 (first) and 5 (last), leveraging the Serial Position Effect',
          'Positions 3 and 4',
          'Order has zero impact on recall',
        ],
        correctIndex: 1,
        explanation: 'Primacy and Recency effects mean readers remember the first and last bullets far better than middle ones.',
      },
    ],
  },

  // Module 5
  {
    id: 'quiz-copy-module-5',
    moduleId: 'copy-module-5',
    slug: 'quiz-copy-module-5',
    title: 'Boss Quiz: Value Propositions & Landing Page Architecture',
    questions: [
      {
        question: 'What is the "Competitor Swap Test" for a Hero Value Proposition?',
        options: [
          'Linking to your competitor’s website from your hero.',
          'Swapping your logo with your top competitor’s logo — if your headline still fits them unchanged, it lacks true differentiation.',
          'Copying your competitor’s pricing table.',
          'Running ads on your competitor’s brand name.',
        ],
        correctIndex: 1,
        explanation: 'A true Unique Value Proposition cannot be claimed identically by every competitor in your category.',
      },
      {
        question: 'What does "Wireframing with Words" (Copy-First Design) mean?',
        options: [
          'Deleting all images from a website.',
          'Structuring and writing the persuasive page flow BEFORE visual design layouts are locked, rather than squeezing copy into Lorem Ipsum boxes.',
          'Writing copy only in monospace fonts.',
          'Using ASCII art instead of buttons.',
        ],
        correctIndex: 1,
        explanation: 'Design should serve and amplify the persuasive message hierarchy — not truncate it to fit arbitrary template boxes.',
      },
      {
        question: 'Where should social proof (customer quotes and data) be placed on a landing page?',
        options: [
          'Hidden exclusively in a carousel at the very bottom of the footer.',
          'Paired directly beside major claims, in the hero, and adjacent to pricing/CTAs throughout the page.',
          'Only on a separate /testimonials page.',
          'Nowhere — let the product speak for itself.',
        ],
        correctIndex: 1,
        explanation: 'Pairing specific proof right where skepticism arises neutralizes doubt immediately before visitors bounce.',
      },
      {
        question: 'What should fill your landing page’s FAQ section?',
        options: [
          'Fun trivia about the founder’s favorite books.',
          'The top 5–6 real buying objections and anxieties mined from VoC research (shipping, setup, compatibility, refunds).',
          'Generic filler questions no customer ever asks.',
          'Repeated versions of the hero headline.',
        ],
        correctIndex: 1,
        explanation: 'High-converting FAQs function as a final objection-crushing closer right before checkout.',
      },
      {
        question: 'What psychological role does a "How It Works (3 Simple Steps)" block play?',
        options: [
          'It lowers perceived effort friction by helping the buyer visualize how easy it is to get the promised result.',
          'It increases page weight.',
          'It replaces the need for a CTA.',
          'It only applies to physical hardware.',
        ],
        correctIndex: 0,
        explanation: 'Visualizing 3 simple steps dissolves complexity anxiety and boosts buyer confidence.',
      },
    ],
  },

  // Module 6
  {
    id: 'quiz-copy-module-6',
    moduleId: 'copy-module-6',
    slug: 'quiz-copy-module-6',
    title: 'Boss Quiz: Ecommerce PDP Copy & Long-Form Sales Pages',
    questions: [
      {
        question: 'Why is sensory language critical on ecommerce Product Detail Pages (PDPs)?',
        options: [
          'Because online shoppers cannot touch, smell, taste, or try the product — vivid sensory words bridge the tactile gap.',
          'Because Google ranks sensory adjectives higher.',
          'Because sensory words replace the need for product dimensions.',
          'Because manufacturer spec sheets are copyrighted.',
        ],
        correctIndex: 0,
        explanation: 'Sensory imagery lets shoppers mentally experience holding, wearing, or tasting the product, justifying premium prices.',
      },
      {
        question: 'How should mobile PDP copy serve both fast skimmers and thorough researchers?',
        options: [
          'Put a 1,000-word unbroken essay above the Add-to-Cart button.',
          'Use a benefit subtitle + 3–4 scannable bullets + CTA microcopy above the fold, with collapsible accordions for deep specs, sizing, and shipping.',
          'Delete all product text and show only photos.',
          'Hide the price until checkout.',
        ],
        correctIndex: 1,
        explanation: 'Layered progressive disclosure keeps the buy box clean for fast buyers while giving detail-seekers full answers on tap.',
      },
      {
        question: 'On a long-form sales page, why should you establish a Price Anchor before revealing the price?',
        options: [
          'So the buyer evaluates your price relative to the higher cost of alternatives or inaction — making your offer feel like a bargain.',
          'To confuse the reader about what the product costs.',
          'Because credit card processors require price anchoring.',
          'To hide the guarantee.',
        ],
        correctIndex: 0,
        explanation: 'Human brains judge price relatively; anchoring against costlier alternatives frames the real value clearly.',
      },
      {
        question: 'What makes a bonus inside a Value Stack genuinely lift conversions?',
        options: [
          'Slapping an inflated "$1,997 Value!" sticker on a 2-page filler PDF.',
          'Solving the immediate next logical obstacle the buyer will face after buying the core product.',
          'Adding 20 unrelated e-books.',
          'Offering a bonus that contradicts the main product.',
        ],
        correctIndex: 1,
        explanation: 'Relevant, high-utility bonuses accelerate time-to-result and make the offer feel complete.',
      },
      {
        question: 'What typically happens when a brand strengthens its guarantee from "7-day unopened returns" to a "60-day risk-free trial"?',
        options: [
          'Conversions rise significantly because risk shifts off the buyer, and refund rates often stay flat or even drop.',
          'Refunds automatically hit 90%.',
          'Conversion rate drops by half.',
          'Customers stop reading the product title.',
        ],
        correctIndex: 0,
        explanation: 'Bold risk reversal builds immense trust and removes buying anxiety while reducing rushed buyer’s remorse.',
      },
    ],
  },

  // Module 7
  {
    id: 'quiz-copy-module-7',
    moduleId: 'copy-module-7',
    slug: 'quiz-copy-module-7',
    title: 'Boss Quiz: Email Copywriting & Lifecycle Sequences',
    questions: [
      {
        question: 'What is the ideal mobile-friendly length for an email subject line?',
        options: [
          '120–160 characters',
          '35–45 characters (paired with complementary custom preview text)',
          'Exactly 3 characters',
          'Length does not matter on mobile screens',
        ],
        correctIndex: 1,
        explanation: 'Mobile mail clients truncate long subjects after ~40 characters; crisp subjects + custom preview text maximize opens.',
      },
      {
        question: 'Why should promotional and story emails almost always include a "P.S."?',
        options: [
          'Skimmers naturally jump straight to the bottom of an email, making the P.S. the second most-read line for restating the offer, guarantee, and CTA.',
          'Email clients require a P.S. to avoid the Spam folder.',
          'It replaces the need for a subject line.',
          'It lowers click-through rate intentionally.',
        ],
        correctIndex: 0,
        explanation: 'The P.S. captures skimmers who scrolled past the body copy and gives them one clear reason to click.',
      },
      {
        question: 'Why is offering a 15% discount in Email #1 of an Abandoned Cart flow (1 hour after exit) usually a mistake?',
        options: [
          'Many shoppers simply got distracted and will buy at full price with a helpful reminder — instant discounts erode margin and train coupon-hunting.',
          'Discount codes never work in email.',
          'Shoppers hate saving money.',
          'Email #1 is never opened.',
        ],
        correctIndex: 0,
        explanation: 'Lead with helpful reminder (Email 1) and objection/proof (Email 2), reserving incentives only for true holdouts in Email 3.',
      },
      {
        question: 'What is the "1-Email = 1-Goal" rule?',
        options: [
          'Only send 1 email per year.',
          'Focus every email on one single big idea and one primary CTA so competing links don’t split attention and kill clicks.',
          'Include only 1 sentence per email.',
          'Only email 1 subscriber at a time.',
        ],
        correctIndex: 1,
        explanation: 'Applying the Rule of One to email prevents choice paralysis and drives far higher click-through rates.',
      },
      {
        question: 'Why do plain-text "Founder Check-In" emails often beat glossy HTML image blasts in Abandoned Cart and Welcome flows?',
        options: [
          'They feel like a genuine 1-to-1 message from a real human rather than a mass marketing flyer, boosting both trust and Primary-tab placement.',
          'HTML emails cannot contain links.',
          'Plain-text emails are automatically pinned to the top of Gmail.',
          'They hide the product name.',
        ],
        correctIndex: 0,
        explanation: 'Conversational plain-text emails bypass banner blindness and invite real replies, strengthening deliverability and trust.',
      },
    ],
  },

  // Module 8
  {
    id: 'quiz-copy-module-8',
    moduleId: 'copy-module-8',
    slug: 'quiz-copy-module-8',
    title: 'Boss Quiz: Paid Social & Search Ad Copy',
    questions: [
      {
        question: 'Why should a cold Meta or TikTok ad almost NEVER open with "Introducing [Brand Name]!"?',
        options: [
          'Because cold scrollers do not know or care about your brand yet — they only stop for a hook about THEIR pain, curiosity, or desired outcome.',
          'Because Meta bans brand names in captions.',
          'Because brand names use too many characters.',
          'Because only Google Search allows brand names.',
        ],
        correctIndex: 0,
        explanation: 'Interruption feeds demand an instant reader-centric hook in the first 3 seconds or first 125 characters.',
      },
      {
        question: 'In a 30-second UGC video ad script, what happens during seconds 0:00–0:03?',
        options: [
          'Company history and legal disclaimer.',
          'A visual + verbal scroll-stopping Pattern Interrupt Hook.',
          'The checkout guarantee.',
          'Slow fade-in of the brand logo.',
        ],
        correctIndex: 1,
        explanation: 'If you lose the viewer in the first 3 seconds, the remaining 27 seconds are never watched.',
      },
      {
        question: 'What are the character limits for Google Responsive Search Ads (RSAs)?',
        options: [
          '100 chars per headline, 300 chars per description',
          '30 chars per headline, 90 chars per description',
          '15 chars per headline, 40 chars per description',
          'Unlimited characters',
        ],
        correctIndex: 1,
        explanation: 'Google RSAs strictly enforce 30-character headlines and 90-character descriptions.',
      },
      {
        question: 'What is "Message Match" in paid advertising?',
        options: [
          'Making sure the ad promise and vocabulary align directly with the landing page H1 above the fold so visitors confirm they are in the right place.',
          'Using the exact same ad for 5 years.',
          'Matching your ad copy to your competitor’s ad.',
          'Sending every ad to the About Us page.',
        ],
        correctIndex: 0,
        explanation: 'Airtight Message Match preserves the scent trail, slashes bounce rates, and improves Google Ads Quality Score.',
      },
      {
        question: 'When testing Meta ad copy, what yields the biggest performance breakthroughs?',
        options: [
          'Testing punctuation tweaks on one paragraph.',
          'Testing distinct psychological angles (Pain/PAS, Contrarian, Us vs. Them, Founder Story) paired with fresh 3-second hooks.',
          'Changing only the copyright year.',
          'Running zero text above the video.',
        ],
        correctIndex: 1,
        explanation: 'Distinct angles tap into different buyer motivations and consistently uncover breakout winners.',
      },
    ],
  },

  // Module 9
  {
    id: 'quiz-copy-module-9',
    moduleId: 'copy-module-9',
    slug: 'quiz-copy-module-9',
    title: 'Boss Quiz: UX Microcopy, CTAs & Friction Elimination',
    questions: [
      {
        question: 'How does Joanna Wiebe’s "I Want To..." Button Test evaluate a CTA?',
        options: [
          'Put "I want to..." before your button text — strong CTAs complete the sentence with a clear value/reward ("Get My Free Audit") rather than a chore ("Submit").',
          'Every button must literally start with the words "I want to".',
          'Buttons must always be 1 word long.',
          'Buttons should hide what happens next.',
        ],
        correctIndex: 0,
        explanation: 'Framing CTAs around what the user *gets* rather than what they must *do* lowers friction and increases clicks.',
      },
      {
        question: 'What is a "Click Trigger" in conversion copywriting?',
        options: [
          'A JavaScript click event listener.',
          'A concise anxiety-reducing line placed directly beside or beneath a CTA button (e.g., "No credit card required • Cancel anytime").',
          'A flashing neon border around a button.',
          'A popup that blocks the button.',
        ],
        correctIndex: 1,
        explanation: 'Click Triggers neutralize the buyer’s #1 last-second fear right at the exact moment of decision.',
      },
      {
        question: 'Why should form field labels NEVER exist solely inside placeholder text?',
        options: [
          'Once a user starts typing, the placeholder vanishes — hurting memory, error correction, and accessibility.',
          'Placeholders do not work in Chrome.',
          'Placeholders make forms load slower.',
          'Placeholders are banned on Shopify.',
        ],
        correctIndex: 0,
        explanation: 'Always use persistent visible labels above inputs so users never lose context while filling out a form.',
      },
      {
        question: 'What is the best UX microcopy fix when users abandon a checkout form at the "Phone Number" field?',
        options: [
          'Make the field label all-caps.',
          'Add concise helper text explaining the user benefit (e.g., "For SMS delivery tracking only — zero spam calls").',
          'Display a threatening warning message.',
          'Hide the field label.',
        ],
        correctIndex: 1,
        explanation: 'Explaining *why* sensitive data is needed removes privacy suspicion instantly.',
      },
      {
        question: 'Which three elements define a great UX error message?',
        options: [
          'Error code, legal disclaimer, and red flashing text.',
          'Plain-English explanation of what happened, zero user blame, and a clear step to fix it.',
          'One word: "Invalid."',
          'Redirecting the user back to the homepage and clearing the form.',
        ],
        correctIndex: 1,
        explanation: 'Helpful, non-blaming recovery copy keeps frustrated users moving smoothly toward completion.',
      },
    ],
  },

  // Module 10
  {
    id: 'quiz-copy-module-10',
    moduleId: 'copy-module-10',
    slug: 'quiz-copy-module-10',
    title: 'Boss Quiz: Ruthless Self-Editing & Proof Stacking',
    questions: [
      {
        question: 'Why should you separate drafting from editing?',
        options: [
          'Drafting uses generative creativity while editing uses analytical critique — doing both simultaneously causes writer’s block and stiff copy.',
          'Because editors and writers are legally required to be different people.',
          'Because first drafts should always be published unedited.',
          'To increase word count.',
        ],
        correctIndex: 0,
        explanation: 'Writing fast and messy first, then applying structured editing sweeps, produces sharper and faster copy.',
      },
      {
        question: 'What is a "throat-clearing intro" that should be cut during self-editing?',
        options: [
          'A punchy 5-word hook.',
          'Generic warm-up filler like "In today’s fast-paced digital world, businesses are always looking for ways to grow..."',
          'A specific customer quote.',
          'A clear value proposition.',
        ],
        correctIndex: 1,
        explanation: 'Deleting the first 1–2 warm-up sentences almost always reveals a much sharper real opening right beneath them.',
      },
      {
        question: 'What readability grade level is ideal for high-converting web and email copy?',
        options: [
          'Grade 14–16 (academic journal level)',
          'Grade 6–8 (clear, conversational, effortless to scan on mobile)',
          'Grade 1 (single-syllable words only)',
          'Readability has no effect on conversion',
        ],
        correctIndex: 1,
        explanation: 'Even highly educated executives prefer clear, Grade 6–8 prose when skimming online.',
      },
      {
        question: 'Why do exact, non-rounded numbers ("14,382 verified buyers") outperform round claims ("Thousands of customers")?',
        options: [
          'Precise numbers signal genuine measurement and truthfulness, whereas rounded platitudes trigger marketing skepticism.',
          'Exact numbers are shorter.',
          'Readers cannot understand the word "thousands".',
          'Exact numbers improve page load speed.',
        ],
        correctIndex: 0,
        explanation: 'Claude Hopkins’ Law of Specificity proves concrete facts stick in the mind while vague boasts slide off.',
      },
      {
        question: 'How should you format a customer testimonial on a landing page for maximum impact?',
        options: [
          'Anonymous quote with no headline.',
          'Bold 1-line pull-quote highlighting the concrete result + short story + real name, photo, and buyer context.',
          'A 500-word unformatted block of italic text.',
          'Five star icons with no text.',
        ],
        correctIndex: 1,
        explanation: 'Bold pull-quotes catch skimmers immediately, while real attribution makes the proof undeniable.',
      },
    ],
  },

  // Module 11
  {
    id: 'quiz-copy-module-11',
    moduleId: 'copy-module-11',
    slug: 'quiz-copy-module-11',
    title: 'Boss Quiz: A/B Testing Copy, Analytics & Ethics',
    questions: [
      {
        question: 'What does a 5-Second Test validate before you launch a new landing page?',
        options: [
          'Whether the server responds in 5 seconds.',
          'Whether cold viewers can accurately identify what you sell, who it’s for, and the main benefit in a 5-second glance (target: 80%+).',
          'Whether users can read the entire Terms of Service in 5 seconds.',
          'Whether the checkout form works.',
        ],
        correctIndex: 1,
        explanation: '5-Second Tests catch unclear Value Propositions cheaply before spending ad budget or A/B test traffic.',
      },
      {
        question: 'Which copy A/B test is most likely to produce a meaningful, statistically significant lift?',
        options: [
          'Changing a comma to a semicolon in the footer.',
          'Testing two fundamentally different Hero UVP angles grounded in VoC research (e.g., Pain/PAS vs. Outcome/Mechanism).',
          'Changing "Get Started" to "Get Started!"',
          'Testing 14 variations simultaneously on 200 visitors.',
        ],
        correctIndex: 1,
        explanation: 'Bold, research-backed messaging hypotheses move buyer behavior far more reliably than microscopic word tweaks.',
      },
      {
        question: 'What is "Confirmshaming"?',
        options: [
          'Asking users to confirm their email address twice.',
          'A dark pattern that uses guilt or insults in an opt-out link (e.g., "No thanks, I love wasting money").',
          'Confirming a shipping address at checkout.',
          'Sending an order confirmation receipt.',
        ],
        correctIndex: 1,
        explanation: 'Confirmshaming erodes brand goodwill; ethical copywriters always use neutral, respectful opt-outs.',
      },
      {
        question: 'Why should wellness and supplement copywriters avoid words like "cures" or "treats disease" in ads and PDPs?',
        options: [
          'They violate FTC regulations and Meta/Google ad policies, risking legal penalties and permanent ad account bans.',
          'Those words are too short.',
          'Shoppers don’t know what "cure" means.',
          'They lower page speed.',
        ],
        correctIndex: 0,
        explanation: 'Compliant structure/function benefit copy protects clients legally while still persuading effectively.',
      },
      {
        question: 'What is the "Peeking Trap" in copy A/B testing?',
        options: [
          'Looking at competitor websites.',
          'Stopping an A/B test early the first time a variant looks ahead (e.g., Day 3) before reaching statistical sample size and 14-day business cycle coverage.',
          'Previewing a landing page on mobile.',
          'Checking Google Analytics once a month.',
        ],
        correctIndex: 1,
        explanation: 'Early stopping inflates false positive rates dramatically — always let tests run to their pre-committed sample size and duration.',
      },
    ],
  },

  // Module 12
  {
    id: 'quiz-copy-module-12',
    moduleId: 'copy-module-12',
    slug: 'quiz-copy-module-12',
    title: 'Boss Quiz: Portfolio, Client Briefs & Copywriting Mastery',
    questions: [
      {
        question: 'What should a professional copywriter ALWAYS complete before writing the first headline for a client?',
        options: [
          'A Discovery / Creative Brief confirming the single conversion goal, traffic source, awareness level, ICP, unique mechanism, VoC assets, and final decision-maker.',
          'A logo redesign.',
          'Three unsolicited social media posts.',
          'A 10-page invoice before asking any questions.',
        ],
        correctIndex: 0,
        explanation: 'A thorough Discovery Brief prevents misaligned drafts and cuts revision cycles in half.',
      },
      {
        question: 'Why is presenting an annotated Copy Wireframe with VoC margin notes so effective for winning Round-1 client approval?',
        options: [
          'It anchors every headline and section in real customer evidence rather than subjective personal opinion.',
          'It prevents the client from reading the copy.',
          'It replaces the need for a web developer.',
          'It guarantees the client never asks questions.',
        ],
        correctIndex: 0,
        explanation: 'When stakeholders see that a headline came directly from 30+ verified customer reviews, debates shift from personal taste to customer data.',
      },
      {
        question: 'How can a new copywriter build a job-winning portfolio with zero prior paid clients?',
        options: [
          'Wait until someone hires them without seeing any work.',
          'Publish 3–5 strategic Spec Rewrite Case Studies of real brands showing VoC research, diagnosis, Before/After wireframes, and clear conversion rationale.',
          'List 100 links to unrelated school essays.',
          'Copy someone else’s portfolio.',
        ],
        correctIndex: 1,
        explanation: 'Clients hire you for your research rigor and strategic thinking — Spec Case Studies prove both immediately.',
      },
      {
        question: 'A stakeholder asks to replace your clear, VoC-backed H1 with a vague slogan ("Elevate Your World"). What is the best senior response?',
        options: [
          'Argue angrily until they back down.',
          'Acknowledge their brand goal, share the VoC/5-second clarity evidence behind your H1, and suggest A/B testing both (or using the slogan in a secondary brand section).',
          'Quietly delete the H1 and leave the hero blank.',
          'Accept it with zero explanation even though it will hurt conversions.',
        ],
        correctIndex: 1,
        explanation: 'Collaborative, data-grounded advocacy protects conversions while building long-term client trust.',
      },
      {
        question: 'Which outreach strategy lands freelance copywriting clients fastest?',
        options: [
          'Sending a generic copy-pasted resume saying "I am a passionate writer."',
          'Mining 20–30 real reviews of a brand you admire, crafting a mini Before/After hero or email teardown, and sending a personalized 3-minute Loom video.',
          'Commenting "Hire me!" on random LinkedIn posts.',
          'Waiting passively for inbound traffic on a brand-new website.',
        ],
        correctIndex: 1,
        explanation: 'Demonstrating value upfront with a tailored, VoC-backed teardown proves your skill instantly and leverages Cialdini’s Reciprocity principle.',
      },
    ],
  },
];

import { Lesson } from '../../../types/curriculum';

const LESSONS: Lesson[] = [
  {
    id: 'copy-m4-l1',
    moduleId: 'copy-module-4',
    slug: 'ogilvy-80-cent-rule-4-us-and-headline-formulas',
    title: 'Ogilvy’s 80-Cent Rule, The 4 U’s & Proven Headline Formulas',
    estimatedMinutes: 45,
    objectives: [
      'Apply David Ogilvy’s 80-Cent Rule and treat the headline as the highest-leverage part of any page or ad',
      'Audit and strengthen any headline using the 4 U’s framework (Useful, Urgent, Unique, Ultra-Specific)',
      'Write clear, specific headlines using 6 proven formulas built from real customer language',
      'Use the 25-Headline Method to move past clichés and generic AI drafts to find breakout angles',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Think about the last time you opened ten browser tabs to compare a product. You probably closed seven of them in under five seconds. You did not read the full page. You glanced at the top headline, decided "this is not for me," and left.

A headline works like the **front window of a shop on a busy street**. Even if the products inside are life-changing, nobody walks through the door if the window looks empty, confusing, or boring.

Advertising pioneer **David Ogilvy** captured this truth in his famous **80-Cent Rule**:

> *"On the average, five times as many people read the headline as read the body copy. When you have written your headline, you have spent eighty cents out of your dollar."*

Here is what those terms mean in plain English:
• **Body copy** is the main text below your headline—paragraphs, product details, and stories.
• **Scroll-stop** means grabbing a distracted reader’s attention fast enough that their thumb pauses on a phone screen.
• **A/B test** means showing Version A of a page to half your visitors and Version B to the other half to see which version gets more clicks or sales.

On modern mobile screens, Ogilvy’s rule matters even more than it did in print newspapers. A visitor sees your headline, maybe a short subhead, and one image before they ever scroll. If your headline fails, the rest of your page never gets a chance to sell.`,
        callout: {
          type: 'note',
          text: 'Spend at least 30% to 50% of your writing time on the headline. A great headline can rescue average body copy, but great body copy can rarely rescue a weak headline.',
        },
        practice: {
          type: 'calculation',
          question: 'Suppose 1,000 shoppers land on your product page and read the headline. Following Ogilvy’s classic 5-to-1 ratio, roughly how many of those shoppers will read the body copy below it?',
          options: [
            '50 shoppers',
            '200 shoppers',
            '500 shoppers',
            '800 shoppers',
          ],
          correctIndex: 1,
          explanation: 'Five times as many people read the headline as read the body copy. Dividing 1,000 by 5 gives 200 readers—which is why your headline must do the heavy lifting immediately.',
          hint: 'Divide the number of headline readers (1,000) by 5.',
        },
      },
      {
        heading: 'Specificity beats vague hype (Ogilvy’s Rolls-Royce lesson)',
        body: `Beginners often try to sound impressive with big adjectives like *"revolutionary," "world-class," "premium,"* or *"the best."* Readers ignore these words because every competitor uses them. They sound like empty boasting.

Instead, **specificity** (concrete facts, exact numbers, and vivid details) builds instant trust. When you give a clear, verifiable detail, the reader’s brain pictures it automatically.

**Worked Example 1: The Classic Rolls-Royce Ad**
Ogilvy spent three weeks reading engineering manuals before writing his most famous car headline. He did not write *"The Quietest Luxury Car Ever Built."* He wrote:
> *"At 60 miles an hour the loudest noise in this new Rolls-Royce comes from the electric clock."*

Notice how that single fact proves the car is whisper-quiet without ever using the word "quiet" or "luxury."

**Worked Example 2: A Modern Shopify Coffee Grinder**
• **Before (Vague hype):** *"Experience World-Class Coffee Every Morning."*
• **After (Ultra-specific):** *"Grind 40g of Espresso in 11 Seconds — Quiet Enough Not to Wake the Kids."*

The "After" headline gives an exact dose (40g), an exact speed (11 seconds), and a real-life benefit parents immediately feel (no waking the house at 6 AM).

Usability research from **Nielsen Norman Group (NN/g)** adds one more practical rule for the web: **frontload your first 2 words**. People scan the left side of headlines first. Put your strongest benefit or topic at the very start—never waste the opening words on your company name.`,
        callout: {
          type: 'tip',
          text: 'Check the first 2–3 words of your headline. "Grind 40g..." or "Stop Lower-Back Pain..." carries instant meaning. "Welcome to Acme Co..." wastes your most valuable screen space.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why did Ogilvy’s Rolls-Royce headline ("At 60 miles an hour the loudest noise in this new Rolls-Royce comes from the electric clock") beat generic luxury headlines?',
          options: [
            'It used high-status adjectives like "prestigious" and "world-class" to signal luxury.',
            'It proved quiet engineering with one vivid, specific, believable detail instead of an empty claim.',
            'It was shorter than five words, which made it faster to scan.',
            'It led with a limited-time price discount to create urgency.',
          ],
          correctIndex: 1,
          explanation: 'Specific, concrete facts create an instant mental picture and feel trustworthy, whereas vague superlatives ("best," "quietest") trigger skepticism.',
          hint: 'Think about "show, don’t tell"—which option describes proving a claim with a concrete fact?',
        },
      },
      {
        heading: 'The 4 U’s Headline Audit Framework',
        body: `How do you know if a headline is strong before you publish it? Use the **4 U’s Framework**, created by master copywriter **Michael Masterson** (the pen name of Mark Ford) at the American Writers & Artists Institute (AWAI).

Score every headline from 0 to 4. Aim to hit **at least 3 out of 4**:

1. **Useful:** Does it promise a clear, practical benefit the reader actually wants?
2. **Urgent:** Does it give a reason to read or act *now* instead of "someday"?
3. **Unique:** Does it share a fresh angle, method, or twist competitors are not saying?
4. **Ultra-Specific:** Does it use concrete numbers, timeframes, or exact details instead of vague promises?

**Worked Example: Upgrading an Email Marketing Headline (Illustrative)**
Watch how one weak headline improves step by step:

• **Score 0/4 (Weak):** *"Improve Your Email Marketing"*
  *Why it fails:* No specific outcome, no urgency, nothing unique, and totally vague.
• **Score 2/4 (Better):** *"How to Write Better Ecommerce Emails in 15 Minutes"*
  *What improved:* Useful (better ecommerce emails) and Ultra-Specific (15 minutes). Still sounds like dozens of other articles.
• **Score 4/4 (Strong):** *"How 3 Plain-Text Cart Emails Recovered $18,400 in 14 Days — Without Offering a Discount"* *(illustrative example)*
  *Scorecard:* **Useful** (recovers lost sales), **Urgent** (fast 14-day result), **Unique** (plain-text + no discount), **Ultra-Specific** (3 emails, $18,400, 14 days).`,
        callout: {
          type: 'warning',
          text: 'Urgency does NOT require fake countdown timers or "Act now!" hype. Showing a fast, concrete timeline ("in 7 minutes," "by Friday," "before Q4") creates natural, believable urgency.',
        },
        practice: {
          type: 'scenario',
          question: 'Audit this headline using the 4 U’s: "7-Minute Mobility Routine That Eases Desk-Worker Lower-Back Stiffness by Friday — No Equipment Needed." Which U’s does it hit?',
          options: [
            'Useful and Ultra-Specific only, because there is no discount deadline.',
            'All 4 U’s: Useful (eases stiffness), Ultra-Specific (7-minute, desk-worker, lower-back), Urgent (by Friday), and Unique (no equipment needed).',
            'Urgent and Unique only, because it mentions a day of the week.',
            'Useful only, because mobility routines are common.',
          ],
          correctIndex: 1,
          explanation: 'It scores 4/4: clear benefit (Useful), exact time and audience (Ultra-Specific), near-term payoff "by Friday" (Urgent), and a friction-removing twist "No Equipment Needed" (Unique).',
          hint: 'Check each of the 4 U’s one by one against the exact phrases in the headline.',
        },
      },
      {
        heading: '6 battle-tested headline formulas (using Voice of Customer)',
        body: `Great copywriters do not invent headlines from thin air. They plug **Voice of Customer (VoC)** research—the exact words real buyers write in reviews, surveys, and support chats—into proven headline structures.

Here are 6 reliable formulas you can use on landing pages, Shopify hero sections, and ads:

1. **Outcome + Without Pain (Objection Crusher):**
   *"[Desired Result] — Without [Most Hated Friction]."*
   *Example:* *"Launch High-Converting Landing Pages in 15 Minutes — Without Touching Code."*
2. **Who + What + Outcome (Clarity Value Prop):**
   *"The [Product Category] Built for [Specific Audience] Who Want [Clear Result]."*
3. **The "Even If" Formula (Doubt Buster):**
   *"How to [Achieve Result] in [Timeframe] — Even If [Biggest Obstacle]."*
4. **The "Finally" Formula (Relief for Frustrated Buyers):**
   *"Finally, a [Product] That Actually [Fixes Persistent Annoyance]."*
5. **Social Proof + Outcome:**
   *"Why [Number]+ [Audience] Switched from [Old Way] to [Your Product]."*
6. **Direct Question Hook (Great for Social Ads):**
   *"Still [Doing Frustrating Old Way] Every [Time Period]?"*

**Worked Example: Waterproof Commuter Backpack**
• **Before:** *"The Modern Everyday Backpack."*
• **Formula 1 (Outcome + Without Pain):** *"Keep Your Laptop Bone-Dry in Pouring Rain — Without Carrying a Bulky Hiking Pack."*
• **Formula 4 ("Finally"):** *"Finally, a Waterproof Work Backpack That Actually Fits Under an Airline Seat."*

In HTML or Shopify theme code, put your winning headline inside a single semantic \`<h1>\` tag and pair it with a short supporting subhead:`,
        code: `<!-- Hero section: H1 carries the main promise; subhead explains how -->
<section class="hero">
  <h1>Keep Your Laptop Bone-Dry in Pouring Rain — Without a Bulky Hiking Pack</h1>
  <p class="hero-subhead">
    Seam-sealed 22L commuter backpack with a padded 16" laptop sleeve. Fits under every major airline seat.
  </p>
  <a href="/products/commuter-pack" class="cta-button">Shop the 22L Pack — Free 30-Day Trial</a>
</section>`,
        language: 'html',
        callout: {
          type: 'shopify',
          text: 'On Shopify mobile storefronts, aim for 6–12 words in your hero H1 so it wraps to 2–3 clean lines. That keeps your subhead and primary Call to Action (CTA) button visible without scrolling.',
        },
        practice: {
          type: 'code',
          question: 'Which hero HTML snippet best applies the Outcome + Without Pain formula while keeping clean semantic structure?',
          options: [
            '<h2>Welcome to AeroPack</h2><p>We make bags for modern professionals.</p>',
            '<h1>Keep Your Laptop Dry in Heavy Rain — Without Carrying a Bulky Hiking Pack</h1><p>Slim 22L seam-sealed commuter backpack built for daily train and bike rides.</p>',
            '<h1>AeroPack Pro 2026: Best-in-Class Revolutionary Carry System</h1><p>Click below to learn more.</p>',
            '<div><h1>Shop Now!</h1><h1>Free Shipping Today!</h1></div>',
          ],
          correctIndex: 1,
          explanation: 'Option B uses a single semantic H1, leads with the concrete outcome ("Keep Your Laptop Dry in Heavy Rain"), removes the main objection ("Without Carrying a Bulky Hiking Pack"), and uses the subhead to clarify what the product is.',
          hint: 'Look for one <h1> tag that pairs a concrete outcome with an objection remover.',
        },
      },
      {
        heading: 'How the pros do it: The 25-Headline Method & common traps',
        body: `One of the biggest habits separating junior writers from senior conversion copywriters is the **25-Headline Method** (made famous by Upworthy and Copyhackers): **never stop at your first 3 headlines.**

Why? Because your first 10 ideas are almost always the same clichés every competitor writes. In 2026, this is doubly true when people ask an AI tool for "5 headlines"—AI naturally predicts the most average, overused phrasing first.

Here is how the 25-Headline curve works:
• **Headlines #1–10:** Obvious clichés (*"Better Joint Health for Your Dog"*).
• **Headlines #11–20:** Clearer benefits and audience callouts (*"Hip & Joint Chews for Senior Dogs"*).
• **Headlines #21–25:** Specific, emotional, scroll-stopping winners (*"Help Your Senior Dog Climb the Stairs Again in 30 Days — Even If They’re a Picky Eater"*).

**3 Common Traps to Avoid:**
1. **Cleverness over clarity:** Puns and riddles (*"Paws and Reflect on Wellness"*) force busy readers to guess what you sell. Confusion kills conversions.
2. **Testing tiny tweaks instead of angles:** A/B testing *"Get Fit Fast"* vs. *"Get Fit Quickly"* rarely moves the needle. Test two *different angles* (for example, speed vs. ease, or pain relief vs. social proof).
3. **Forgetting message match:** If your Meta or Google ad promises *"No-Code Landing Pages in 15 Minutes,"* your landing page headline must echo that exact promise so visitors know they are in the right place.`,
        callout: {
          type: 'tip',
          text: 'Using AI to brainstorm? Feed it 20 real customer reviews first, ask it to generate 25 headlines across 5 distinct angles (speed, ease, pain relief, social proof, objection removal), and then rewrite the top 3 yourself.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why do experienced copywriters still push to 15–25 headline variations even when using AI writing assistants?',
          options: [
            'Because search engines penalize pages that have fewer than 25 headings.',
            'Because the first 5–10 ideas—whether written by humans or AI—tend to be generic clichés, while sharper, differentiated angles emerge later.',
            'Because you must display all 25 headlines on the same landing page.',
            'Because longer headlines always convert better than shorter ones.',
          ],
          correctIndex: 1,
          explanation: 'Early drafts (and default AI outputs) cluster around average phrasing. Pushing to 15–25 variations forces you to explore fresher angles, customer objections, and specific proof.',
          hint: 'Think about what kind of phrasing shows up in drafts #1–10 compared to #21–25.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `**Quick Recap:**
• **Ogilvy’s 80-Cent Rule:** Roughly 5x more people read your headline than your body copy—treat it as your #1 conversion lever.
• **Specificity wins:** Replace vague hype (*"world-class"*) with concrete facts, numbers, and frontloaded keywords.
• **Audit with the 4 U’s:** Aim for at least 3/4 on **Useful, Urgent, Unique, and Ultra-Specific**.
• **Use formulas + 25 variations:** Plug real customer language into proven structures, and push past the first 10 clichés before picking a winner.

**Try It Yourself (10-Minute Drill):**
1. Pick one product sitting near you right now (your headphones, water bottle, or laptop stand).
2. Write **15 headline variations** using at least **3 different formulas** from Section 4 (for example: Outcome + Without Pain, "Finally," and "Even If").
3. Pick your top 3 and score each one out of 4 using the **4 U’s**.
4. Rewrite your #1 pick one more time to make the first 2–3 words carry the clearest benefit.`,
        callout: {
          type: 'note',
          text: 'Save your top 2 headlines from two different angles—they become your ready-made A/B test pair for a landing page or ad campaign.',
        },
        practice: {
          type: 'scenario',
          question: 'You are setting up a headline A/B test on a Shopify hero section. Which pair of variations gives you the cleanest, most useful learning?',
          options: [
            'Version A: "Get Better Sleep Tonight" vs. Version B: "Get Better Sleep Tonight!" (adding an exclamation mark)',
            'Version A (Speed angle): "Fall Asleep in 15 Minutes — Without Morning Grogginess" vs. Version B (Social Proof angle): "Why 42,000+ Light Sleepers Switched from Melatonin to Magnesium Calm"',
            'Version A: A 10-word headline with a red button vs. Version B: A completely redesigned page with new pricing and 3 new sections',
            'Version A: Your company name vs. Version B: Your company slogan',
          ],
          correctIndex: 1,
          explanation: 'Testing two genuinely different value angles (Speed/Objection Removal vs. Social Proof/Comparison) while keeping the rest of the page constant produces clear, meaningful conversion insights.',
          hint: 'Avoid tiny punctuation swaps and avoid changing ten things at once—test two distinct headline angles.',
        },
      },
    ],
    visualExample: {
      id: 'copy-m4-l1-visual',
      badge: 'Illustrative A/B Test',
      title: 'Transforming a Vague Shopify Hero Headline with the 4 U’s',
      brandScenario: 'Illustrative DTC Shopify store selling a compact burr coffee grinder ($189) to remote workers and young parents.',
      hypothesis: 'Replacing a vague lifestyle slogan with an Ultra-Specific "Outcome + Without Pain" headline will increase scroll depth and product-page Add-to-Cart rate.',
      visualType: 'copywriting',
      metrics: [
        { label: 'Scroll Past Hero (Illustrative)', before: '41%', after: '62%', lift: '+51%', isPositive: true },
        { label: 'Add-to-Cart Rate (Illustrative)', before: '3.1%', after: '4.4%', lift: '+42%', isPositive: true },
        { label: '4 U’s Audit Score', before: '0 / 4', after: '4 / 4', lift: '+4 pts', isPositive: true },
      ],
      baseline: {
        title: 'Baseline Hero (Vague Hype)',
        tag: '0/4 on the 4 U’s',
        description: 'Leads with generic luxury adjectives that any competitor could paste onto their site.',
        elements: [
          { label: 'ACME COFFEE CO.', type: 'badge', variant: 'neutral' },
          { label: 'Experience World-Class Coffee Every Morning', subtext: 'Crafted with passion for people who love great mornings.', type: 'text', variant: 'danger' },
          { label: 'Shop Now', type: 'button', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Fails to say what the product actually is (beans? machine? grinder?).',
          'Uses empty hype ("World-Class") instead of verifiable proof.',
          'Does not address the #1 buyer objection from reviews (loud morning noise).',
        ],
      },
      optimized: {
        title: 'Optimized Hero (4 U’s + Outcome Without Pain)',
        tag: '4/4 on the 4 U’s',
        description: 'Frontloads the concrete outcome, gives exact numbers, and removes the biggest buyer objection.',
        elements: [
          { label: '4.9 ★ from 2,800+ Home Baristas', type: 'badge', variant: 'success' },
          { label: 'Grind 40g of Espresso in 11 Seconds — Quiet Enough Not to Wake the Kids', subtext: 'Precision steel burr grinder engineered at 54 dB. Zero clumping, 30-day home trial.', type: 'text', variant: 'success', highlight: true },
          { label: 'Try It for 30 Days — Free Shipping', type: 'button', variant: 'primary', highlight: true },
        ],
        critiqueOrBenefits: [
          'Frontloads concrete action and numbers ("Grind 40g... in 11 Seconds").',
          'Neutralizes the #1 customer complaint ("Quiet Enough Not to Wake the Kids").',
          'Pairs the H1 with a specific subhead (54 dB, steel burrs) and low-friction CTA.',
        ],
      },
      keyTakeaways: [
        'Specificity ("40g in 11 seconds," "54 dB") beats empty adjectives ("world-class") every time.',
        'Pulling the #1 objection straight from customer reviews turns a normal headline into a scroll-stopper.',
        'A strong headline works best when paired with a clear subhead and a trust anchor above the fold.',
      ],
      developerNotes: 'Render the hero headline as a single <h1> element with responsive clamp() sizing so it stays within 2–3 lines on 375px mobile viewports and never pushes the CTA below the fold.',
      codeSnippet: {
        title: 'Responsive Hero H1 CSS (Mobile-First)',
        language: 'css',
        code: `.hero-headline {
  font-size: clamp(1.75rem, 4vw, 3rem);
  line-height: 1.15;
  max-width: 18ch; /* Keeps line length scannable */
  text-wrap: balance; /* Prevents awkward single-word last lines */
}`,
      },
    },
    deepDive: {
      title: 'Building a Repeatable Headline Testing System',
      overview: 'Top conversion teams do not rely on inspiration to write headlines. They run a structured pipeline: mine Voice of Customer (VoC) language, draft 25 variations across distinct psychological angles, filter with the 4 U’s, and validate the top 2 angles with controlled A/B tests.',
      realWorldScenario: 'A B2B SaaS accounting tool saw high paid-search traffic but a 74% bounce rate on its landing page. Their hero headline read "Modern Financial Intelligence for Growing Teams." After interviewing 15 recent signups, the team learned buyers searched for a way to close monthly books without spreadsheet errors. Switching the headline to "Close Your Monthly Books in 2 Days — Without Spreadsheet Formulas" cut bounce rate sharply and lifted demo requests (illustrative agency scenario).',
      technicalPlaybook: [
        'Export 50+ customer reviews, sales call notes, or support tickets and highlight exact phrases describing pain points, desired outcomes, and objections.',
        'Draft 25 headline variations split evenly across 5 angles: Outcome + Without Pain, Speed/Timeframe, Social Proof, "Even If" Skepticism Buster, and "Finally" Relief.',
        'Score every draft from 0–4 on the 4 U’s (Useful, Urgent, Unique, Ultra-Specific) and cut anything scoring below 3.',
        'Run the "First 2 Words" check and mobile preview test (375px width) to ensure the H1 fits in 2–3 lines above the fold.',
        'A/B test your top 2 *different angles* (not minor word tweaks), ensuring strict message match with the ad or email that sent the traffic.',
      ],
      clientPitchTip: 'When a client asks why you spent half the project budget researching and testing a single 10-word headline, quote Ogilvy’s 80-Cent Rule and show them a 5-second mobile preview: if visitors bounce at the H1, every dollar spent on design and paid ads below it is wasted.',
    },
    mistakes: [
      'Stopping after writing 2–3 headlines (or accepting the first generic AI draft) instead of pushing to 15–25 variations.',
      'Using vague hype words ("revolutionary," "world-class," "next-generation") instead of concrete, verifiable facts.',
      'Writing a clever pun that forces the visitor to read three paragraphs just to figure out what the product is.',
    ],
    checklist: [
      'Wrote at least 15–25 headline variations across multiple distinct angles before picking a winner.',
      'Scored the winning headline on the 4 U’s (at least 3/4 strong: Useful, Urgent, Unique, Ultra-Specific).',
      'Frontloaded the strongest benefit or keyword in the first 2–3 words (not the company name).',
      'Checked that the hero H1 wraps cleanly in 2–3 lines on mobile and matches the ad or link that sent the visitor.',
    ],
    furtherReading: [
      { title: 'Copyblogger: How to Write Magnetic Headlines', url: 'https://copyblogger.com/magnetic-headlines/' },
      { title: 'Nielsen Norman Group: Microcontent — How to Write Headlines, Page Titles, and Subject Lines', url: 'https://www.nngroup.com/articles/microcontent-how-to-write-headlines-page-titles-and-subject-lines/' },
      { title: 'Shopify Blog: Landing Page Copywriting Guide', url: 'https://www.shopify.com/blog/landing-page-copy' },
    ],
    simpleEnglish: {
      coreIdea: 'Your headline is the most important sentence on the whole page. Five times more people read it than read the rest of your text, so it must clearly and specifically promise a real benefit right away.',
      simplifiedTerms: [
        {
          term: '80-Cent Rule',
          simpleMeaning: 'David Ogilvy’s rule that your headline does 80% of the selling work on a page or ad.',
          analogy: 'Like the front window of a store—if it looks boring, nobody walks inside to see what you sell.',
        },
        {
          term: 'The 4 U’s',
          simpleMeaning: 'A 4-point checklist to grade any headline: Useful, Urgent, Unique, and Ultra-Specific.',
          analogy: 'Like a pre-flight safety check a pilot runs before takeoff to make sure nothing important is missing.',
        },
        {
          term: 'Voice of Customer (VoC)',
          simpleMeaning: 'The exact words real customers use when they talk about their problems and your product in reviews or chats.',
          analogy: 'Like borrowing a friend’s own words to explain something back to them—they immediately feel understood.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Most visitors only read your headline, so it decides whether they stay or leave.' },
        { heading: 'Specificity beats vague hype (Ogilvy’s Rolls-Royce lesson)', simpleSummary: 'Real numbers and concrete facts build trust much faster than empty words like "the best."' },
        { heading: 'The 4 U’s Headline Audit Framework', simpleSummary: 'Grade every headline on Useful, Urgent, Unique, and Ultra-Specific, aiming for at least 3 out of 4.' },
        { heading: '6 battle-tested headline formulas (using Voice of Customer)', simpleSummary: 'Plug real customer phrases into 6 proven templates so you never start from a blank page.' },
        { heading: 'How the pros do it: The 25-Headline Method & common traps', simpleSummary: 'Write 15–25 drafts to get past boring clichés and avoid clever puns that confuse shoppers.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Practice writing 15 headlines for an everyday product and scoring your top 3 with the 4 U’s.' },
      ],
      keyTakeaway: 'Clear, ultra-specific headlines written in your customer’s own words always beat vague, clever slogans.',
    },
  },
  {
    id: 'copy-m4-l2',
    moduleId: 'copy-module-4',
    slug: 'subheads-leads-and-fascination-bullets',
    title: 'Subheads, Leads & Fascination Bullets That Pull Readers Down the Page',
    estimatedMinutes: 50,
    objectives: [
      'Write benefit-driven subheads that pass the Skim Test and work with modern eye-tracking scanning patterns',
      'Choose the right opening Lead from the 6 Great Leads based on your reader’s Awareness Level',
      'Turn boring feature lists into high-curiosity Fascination bullets arranged with the Serial Position Effect',
      'Eliminate mobile walls of text and clickbait traps that cause visitors to bounce',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Think about how you actually read a new web page. You do not start at sentence one and read every word like a paperback novel. You flick your thumb, jump to the big bold headings, glance at a few bullet points, and only stop to read a paragraph if a heading catches your eye.

A sales page works like a **highway with big green exit signs**. Your headline gets drivers onto the highway. Your **subheads** (the section titles down the page, usually \`<h2>\` tags) are the exit signs telling them what is coming next. Your **bullet points** are the quick rest-stop previews that make them pull over and read closely.

Landmark usability research from **Nielsen Norman Group (NN/g)** found that **79% of web users scan** new pages instead of reading word-for-word (only 16% read every word). Their eye-tracking studies also mapped *how* people scan:
• **The F-Pattern:** On poorly formatted walls of text, eyes scan across the top, then down the left edge, skipping most of the right side.
• **The Layer-Cake Pattern:** On well-structured pages with clear subheads, eyes jump neatly from heading to heading (like layers of a cake) and only drop into the body text when a subhead looks relevant.
• **The Spotted Pattern:** Eyes bounce to visual standouts like **bold lead-ins**, numbers, and bullet lists.

Your job as a copywriter is to design for the **Layer-Cake** and **Spotted** patterns so scanners still absorb your entire argument.`,
        callout: {
          type: 'note',
          text: 'NN/g calls the Layer-Cake pattern one of the most efficient ways people read online. Strong subheads literally guide the reader’s eyes straight to the proof and offer.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'In Nielsen Norman Group’s eye-tracking research, what is the "Layer-Cake pattern"?',
          options: [
            'Reading every single word from top to bottom without skipping a line.',
            'Scanning primarily across headings and subheadings, and dropping into body paragraphs only when a heading looks relevant.',
            'Reading only the footer and privacy policy at the bottom of the page.',
            'Clicking randomly on images without looking at any text.',
          ],
          correctIndex: 1,
          explanation: 'On well-structured pages, readers’ eyes fixate on horizontal rows of headings and subheadings—creating stripes that look like a layer cake—and dive into body copy only under headings that hook them.',
          hint: 'Picture horizontal stripes of headings alternating with skipped body text.',
        },
      },
      {
        heading: 'The Skim Test: Turning dead labels into conversion subheads',
        body: `Most websites waste their subheads on **dead labels**—boring one-word titles like *"About Us," "Features," "Testimonials,"* or *"FAQ."* Dead labels give a scanner zero reason to care.

Instead, every page should pass the **Skim Test**: if a busy visitor reads **ONLY your H1 headline and your H2 subheads** from top to bottom, they should still understand your full sales pitch—problem, solution, proof, and risk-free offer.

**Worked Example: Ergonomic Office Chair Landing Page**
Compare what a scanner learns from dead labels vs. conversion subheads:

• **Fails the Skim Test (Dead Labels):**
  *H2:* *"The Problem"* → *H2:* *"Features"* → *H2:* *"Testimonials"* → *H2:* *"Guarantee"*
  *(A scanner learns nothing!)*

• **Passes the Skim Test (Conversion Subheads):**
  1. *H2:* **"Why Most ‘Ergonomic’ Chairs Still Leave Your Lower Back Aching by 3 PM"** *(Problem)*
  2. *H2:* **"Dynamic Lumbar Support That Adjusts Automatically Every Time You Lean"** *(Solution)*
  3. *H2:* **"Rated 4.9/5 by 11,400+ Remote Engineers, Designers & Writers"** *(Proof)*
  4. *H2:* **"Test It in Your Home Office for 60 Days — $0 Return Shipping"** *(Risk Reversal)*

Notice how those four \`<h2>\` lines tell a complete, persuasive story even if the reader skips every paragraph underneath:`,
        code: `<!-- Skim-Test friendly outline: H1 + H2s carry the full argument -->
<article class="landing-page">
  <h1>End 3 PM Lower-Back Stiffness — Without Buying a $1,500 Chair</h1>
  <h2>Why Most "Ergonomic" Chairs Fail After 90 Minutes of Sitting</h2>
  <h2>Dynamic Lumbar Support That Moves Automatically With Your Spine</h2>
  <h2>Trusted by 11,400+ Remote Engineers &amp; Designers (4.9 ★)</h2>
  <h2>Try It in Your Home Office for 60 Days — $0 Return Shipping</h2>
</article>`,
        language: 'html',
        callout: {
          type: 'tip',
          text: 'The 60-Second Skim Test Drill: Copy only your H1 and H2 lines into a blank doc and read them out loud. If they sound like a boring table of contents instead of a mini sales pitch, rewrite them.',
        },
        practice: {
          type: 'code',
          question: 'Which set of H2 subheads passes the Skim Test for a vitamin C skincare serum page?',
          options: [
            '<h2>Ingredients</h2><h2>How to Use</h2><h2>Reviews</h2><h2>Shipping</h2>',
            '<h2>Why Most Vitamin C Serums Turn Brown & Lose Potency in 30 Days</h2><h2>Airless Pump Packaging Keeps Every Drop Fresh to the Last Pump</h2><h2>Visibly Brighter Skin Reported by 91% of Testers in 4 Weeks</h2><h2>Love Your Glow in 60 Days or Get a Full Refund</h2>',
            '<h2>Welcome</h2><h2>Our Story</h2><h2>Our Mission</h2><h2>Contact Us</h2>',
            '<h2>Section 1</h2><h2>Section 2</h2><h2>Section 3</h2><h2>Section 4</h2>',
          ],
          correctIndex: 1,
          explanation: 'Option B turns every H2 into a complete persuasive beat (problem, unique mechanism, proof, and risk reversal), so even a fast scanner absorbs the entire value proposition.',
          hint: 'Ask yourself: if I ONLY read these four lines, do I know why I should buy this serum?',
        },
      },
      {
        heading: 'The 6 Great Leads: Match your opening to buyer awareness',
        body: `Right below your headline sits the **Lead**—your opening 1 to 3 short paragraphs. The Lead’s job is to bridge the promise in your headline into the rest of the page so the reader keeps scrolling.

In their classic book *Great Leads*, **Michael Masterson** (pen name of Mark Ford) and **John Forde** mapped **6 Lead Types** onto **Awareness Levels** (how much a reader already knows about their problem and your product):

**Direct Leads** *(for warm readers who already know you or want the product)*
1. **Offer Lead:** Open straight with the deal, price, or guarantee. Best for warm email lists and retargeting ads.
2. **Promise Lead:** Open with your boldest, most specific transformation claim.

**Middle Leads** *(for readers who feel the pain or are comparing solutions)*
3. **Problem-Solution Lead:** Describe the painful problem vividly, then introduce your fix.
4. **Big Secret Lead:** Tease a little-known mechanism or insider discovery (*"The 10-second checkout tweak top Shopify stores use..."*).

**Indirect Leads** *(for cold, skeptical, or Unaware readers)*
5. **Proclamation Lead:** Start with a bold, surprising claim (*"Everything you were told about stretching tight hamstrings is backward."*).
6. **Story Lead:** Drop the reader straight into a vivid, human moment before ever mentioning your product.

**Worked Example: One Magnesium Sleep Drink, 3 Different Leads**
• **Offer Lead (Warm email subscriber):** *"For the next 48 hours, get 25% off our bestselling Magnesium Calm starter kit—plus a free glass frother and our 60-night sleep guarantee."*
• **Problem-Solution Lead (Google Search visitor):** *"Exhausted all day, yet wide awake the second your head hits the pillow? Most melatonin gummies leave you groggy at 7 AM. Here is how bioavailable magnesium glycinate helps your nervous system wind down naturally."*
• **Story Lead (Cold social advertorial):** *"At 3:14 AM, I was staring at the ceiling again, doing the math on how many hours of sleep I’d get if I fell asleep right now..."*`,
        callout: {
          type: 'shopify',
          text: 'Always match your Lead to the traffic source. Cold Meta or TikTok traffic usually needs an Indirect or Problem-Solution Lead; branded Google Search or VIP email traffic prefers a Direct Offer or Promise Lead.',
        },
        practice: {
          type: 'scenario',
          question: 'You are writing an educational advertorial for a cold, Unaware social-media audience introducing a new magnesium sleep drink. Which Lead type fits best?',
          options: [
            'An Offer Lead ("Buy 2 Tubs, Get 1 Free Today Only!") because discounts work on everyone.',
            'A Story or Proclamation Lead that hooks readers around waking up exhausted at 3 AM before introducing the product.',
            'A technical chemistry chart of magnesium molecular weight.',
            'A direct checkout form with no introductory copy.',
          ],
          correctIndex: 1,
          explanation: 'Cold, Unaware readers resist an immediate sales pitch. An indirect Story or Proclamation Lead earns their attention through emotion and curiosity before pivoting to the product.',
          hint: 'Match indirect leads to low awareness, and direct leads to high awareness.',
        },
      },
      {
        heading: 'Fascination bullets: Benefit + curiosity gap',
        body: `Most websites write lifeless bullet points that just list features:
• *"Includes 12 video lessons"*
• *"Downloadable PDF checklist"*
• *"Email support"*

Direct-response masters like **Mel Martin** and **Gary Bencivenga** turned bullets into **Fascinations**—mini-headlines that combine a **specific benefit + a curiosity gap** (an open question the reader’s brain naturally wants to close).

**4 Proven Fascination Bullet Formulas:**
• **The "How to" Bullet:** *How to turn 3-star competitor reviews into high-converting hero headlines in under 20 minutes.*
• **The "Mistake" Bullet:** *The common checkout button word that quietly hurts mobile clicks—and the 3-word swap that fixes it.*
• **The "Number + Mechanism" Bullet:** *The 4-question post-purchase survey that hands you a full year of fresh Meta ad angles.*
• **The "Even If" Bullet:** *Why you can run a profitable product launch—even if your email list has fewer than 500 subscribers.*

**Worked Example: Before vs. After (Copywriting Course)**
• *Before:* *"Module 3 covers landing page subheads."*
• *After:* **The 60-Second Skim Test:** *How to spot—and fix—the "dead label" subheads that cause 4 out of 5 mobile visitors to bounce before seeing your price.*

**Where to Put Your Best Bullets (Serial Position Effect):**
Psychology research shows humans remember the **first item** (*Primacy Effect*) and the **last item** (*Recency Effect*) in a list far better than the middle. Always place your **two strongest bullets first and last**, and keep each list to **3–7 items** with **bold lead-in phrases** for spotted scanners.`,
        callout: {
          type: 'tip',
          text: 'Bold the first 3–5 words of each bullet point. That creates visual anchors for the Spotted scanning pattern so skimmers catch your biggest benefits in two seconds.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Based on the Serial Position Effect, where should you place your two strongest bullet points in a 5-bullet list?',
          options: [
            'In positions #2 and #3 so readers have to read through the list to find them.',
            'In position #1 (first) and position #5 (last).',
            'In positions #4 and #5 right at the bottom.',
            'In random order, since readers give equal attention to every bullet.',
          ],
          correctIndex: 1,
          explanation: 'Readers recall the first item (Primacy Effect) and the last item (Recency Effect) much better than items buried in the middle. Anchor your list with your two strongest bullets.',
          hint: 'Which two spots in a list naturally stand out most to the human eye and memory?',
        },
      },
      {
        heading: 'Common traps (and how to fix them on mobile)',
        body: `Even when you know the frameworks, four sneaky mistakes can quietly kill your page’s readability and conversions:

1. **Mobile "Walls of Text":** A 10-line paragraph looks fine in a Google Doc on a big monitor, but on a 375px phone screen it becomes a terrifying wall of gray text.
   *Fix:* Keep paragraphs to **1–3 short sentences** (roughly 35–45 words max). White space invites reading.
2. **Empty Clickbait Bullets:** Teasing with zero benefit (*"You won’t believe the secret in Chapter 4!"*) feels spammy and destroys trust.
   *Fix:* Every Fascination must name a **real, useful outcome** alongside the curiosity gap.
3. **Mismatched Lead Temperature:** Dropping a loud *"20% Off — Buy Now!"* Offer Lead on cold social-media visitors who do not even know what your brand does yet.
   *Fix:* Warm cold visitors with a Story, Proclamation, or Problem-Solution Lead first.
4. **Bullet Overload:** Stacking 15 or 20 bullets in one giant unbroken list turns bullets back into a wall of text.
   *Fix:* Group bullets into tight sets of **3–7 items**, separated by a clear H2 or H3 subhead.

**Worked Example: Mobile Paragraph Split**
If your opening Lead is **180 words** long, never publish it as one giant block. Break it into **4 to 5 short paragraphs** (about 35–45 words each) so every thumb scroll reveals clean, breathable text.`,
        callout: {
          type: 'warning',
          text: 'Always preview your copy on an actual phone screen before publishing. If a single paragraph fills more than half the phone screen, split it in two.',
        },
        practice: {
          type: 'calculation',
          question: 'To avoid mobile walls of text, you aim for about 35–45 words per short paragraph. Roughly how many short paragraphs should a 180-word opening Lead be split into?',
          options: [
            '1 single paragraph so the story stays connected',
            '2 paragraphs of 90 words each',
            '4 to 5 short paragraphs',
            '12 single-sentence paragraphs of 15 words each',
          ],
          correctIndex: 2,
          explanation: 'Dividing 180 words by 35–45 words per paragraph gives 4 to 5 short, scannable paragraphs—easy to read on mobile without feeling choppy.',
          hint: 'Divide 180 by 40 to find the target number of paragraphs.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `**Quick Recap:**
• **Write for scanners:** 79% of web visitors scan. Structure your page for NN/g’s **Layer-Cake** (clear subheads) and **Spotted** (bold lead-ins + bullets) patterns.
• **Pass the Skim Test:** Reading *only* your H1 and H2 subheads should deliver your full sales argument.
• **Match your Lead to Awareness:** Use Direct Leads (Offer, Promise) for warm traffic, Middle Leads (Problem-Solution, Secret) for search/problem-aware traffic, and Indirect Leads (Proclamation, Story) for cold traffic.
• **Upgrade bullets to Fascinations:** Combine a concrete benefit with a curiosity gap, keep lists to 3–7 items, and place your two strongest bullets **first and last**.

**Try It Yourself (10-Minute Drill):**
1. Open any live ecommerce product page you like.
2. Copy its H1 and all its H2 subheads into a blank note. Does it pass the **Skim Test**? Rewrite any 3 dead-label subheads (*"Features," "Specs," "Reviews"*) into benefit-driven subheads.
3. Find 3 flat feature bullets on that page and rewrite them as **Fascination bullets** with bold lead-ins, putting your strongest two first and last.`,
        callout: {
          type: 'tip',
          text: 'Build a personal "Swipe File" folder of great subheads, leads, and Fascination bullets you spot in the wild. Studying real examples trains your eye faster than theory alone.',
        },
        practice: {
          type: 'scenario',
          question: 'A Shopify store runs cold TikTok ads to a landing page that opens with an Offer Lead ("20% Off Sitewide — Shop Now!"), followed by dead-label subheads ("Features", "Reviews") and 12 flat spec bullets. Bounce rate is very high. What is the strongest first fix?',
          options: [
            'Increase the discount to 25% and keep the same copy structure.',
            'Switch the opening to a Problem-Solution or Story Lead that matches cold traffic, rewrite the H2s to pass the Skim Test, and trim the 12 specs into 5 benefit-driven Fascination bullets.',
            'Delete all subheads so visitors are forced to read from top to bottom.',
            'Move the product reviews to a separate page.',
          ],
          correctIndex: 1,
          explanation: 'Cold traffic needs relevance and empathy before an offer. Pairing a cold-appropriate Lead with Skim-Test subheads and tight Fascination bullets fixes both message-awareness mismatch and scannability.',
          hint: 'Look for the option that fixes the Lead-to-traffic match, the dead subheads, and the bullet overload together.',
        },
      },
    ],
    visualExample: {
      id: 'copy-m4-l2-visual',
      badge: 'Illustrative Page Audit',
      title: 'Passing the Skim Test & Upgrading Bullets on a Landing Page',
      brandScenario: 'Illustrative ergonomic office chair store sending cold Meta ad traffic to a long-form product landing page ($499).',
      hypothesis: 'Replacing dead-label subheads with Skim-Test H2s and upgrading spec bullets into Fascination bullets will increase scroll depth and time on page.',
      visualType: 'copywriting',
      metrics: [
        { label: '50% Scroll Depth (Illustrative)', before: '34%', after: '58%', lift: '+71%', isPositive: true },
        { label: 'CTA Click Rate (Illustrative)', before: '2.4%', after: '3.7%', lift: '+54%', isPositive: true },
        { label: 'Skim Test Pass', before: 'Fail', after: 'Pass', lift: '4/4 Beats', isPositive: true },
      ],
      baseline: {
        title: 'Baseline Page (Dead Labels & Spec Bullets)',
        tag: 'Fails Skim Test',
        description: 'Scanners see generic section labels and dry technical specs with no clear personal payoff.',
        elements: [
          { label: 'H2: Features', subtext: '• Mesh back • Nylon base • Adjustable lumbar • 5-year warranty', type: 'text', variant: 'danger' },
          { label: 'H2: Testimonials', subtext: 'See what people say about our chairs.', type: 'text', variant: 'neutral' },
          { label: 'H2: Guarantee', subtext: 'Standard 60-day return policy applies.', type: 'text', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'A scanner reading only the H2s learns nothing about why this chair is better.',
          'Spec-only bullets ("Nylon base") force the buyer to guess the benefit.',
          'Cold visitors bounce before understanding the unique lumbar mechanism.',
        ],
      },
      optimized: {
        title: 'Optimized Page (Layer-Cake Subheads + Fascinations)',
        tag: 'Passes Skim Test',
        description: 'Every H2 delivers a persuasive beat and bullets pair bold lead-ins with clear outcomes.',
        elements: [
          { label: 'H2: Dynamic Lumbar Support That Moves With Your Spine', subtext: '• Zero 3 PM back ache: auto-flex frame adjusts as you lean.\n• Breathable all day: tensioned mesh prevents heat buildup.', type: 'text', variant: 'success', highlight: true },
          { label: 'H2: Rated 4.9/5 by 11,400+ Remote Engineers & Designers', subtext: 'Verified buyer reviews filtered by height and desk setup.', type: 'badge', variant: 'success' },
          { label: 'H2: Test It at Home for 60 Days — $0 Return Shipping', subtext: 'If your back doesn’t feel better, we pick it up free.', type: 'alert', variant: 'info', highlight: true },
        ],
        critiqueOrBenefits: [
          'Reading just the H2s communicates Mechanism → Proof → Risk Reversal.',
          'Bold lead-ins support NN/g’s Spotted scanning pattern.',
          'Strongest bullets sit first and last (Serial Position Effect).',
        ],
      },
      keyTakeaways: [
        'Never waste an H2 on a one-word label like "Features" or "FAQ."',
        'Pair bold lead-ins with concrete benefits so scanners absorb key points in seconds.',
        'Always align the opening Lead with how aware the visitor is when they click.',
      ],
      developerNotes: 'Use a clean heading hierarchy (one H1, followed by semantic H2s and H3s) with generous top margin above H2s so the Layer-Cake visual rhythm is unmistakable on mobile.',
    },
    deepDive: {
      title: 'Engineering Scannable Long-Form Pages for Paid Traffic',
      overview: 'Long-form landing pages and advertorials convert cold traffic only when they respect how people actually read on mobile. Combining awareness-matched Leads, Layer-Cake subheads, and Fascination bullets lets both fast skimmers and careful researchers reach the buy button with confidence.',
      realWorldScenario: 'A supplement brand saw strong click-through rates from cold video ads, but visitors left the landing page within 12 seconds. Heatmaps showed users stopped scrolling at a 140-word intro paragraph and skipped past generic "Ingredients" and "Benefits" headings. Splitting the intro into a 4-paragraph Problem-Solution Lead, rewriting all five H2s to pass the Skim Test, and condensing 11 feature bullets into 5 bolded Fascinations lifted scroll depth and checkout starts (illustrative scenario).',
      technicalPlaybook: [
        'Identify the traffic temperature and Awareness Level of the primary ad or link sending visitors to the page.',
        'Select one of the 6 Great Leads (Offer/Promise for warm; Problem-Solution/Secret for search; Proclamation/Story for cold) and cap paragraphs at 1–3 sentences.',
        'Outline the page using ONLY H1 and H2 tags first, then run the Skim Test aloud to verify the full sales argument stands on its own.',
        'Rewrite every feature list into 3–7 Fascination bullets with bold lead-ins, placing your two highest-impact bullets in positions #1 and last.',
        'Verify with mobile session recordings or scroll-depth heatmaps (e.g., Microsoft Clarity or Hotjar) to spot where scanners drop off and tighten weak subheads.',
      ],
      clientPitchTip: 'Show clients a 10-second scroll recording of a real mobile user flying past their page. Point out that 79% of visitors scan—then show how rewriting just their 5 H2 subheads turns invisible text into a persuasive Layer-Cake story without changing a single pixel of design.',
    },
    mistakes: [
      'Using dead-label subheads ("About Us," "Features," "Pricing") that waste prime scanning attention.',
      'Writing flat, feature-only bullet points ("Includes PDF workbook," "24/7 support") with zero outcome or curiosity.',
      'Opening a cold-traffic landing page with a blunt Offer Lead or publishing 10-line paragraphs that look like walls of text on mobile.',
    ],
    checklist: [
      'Passed the Skim Test: reading only the H1 and H2 subheads tells a complete, persuasive story.',
      'Matched the opening Lead (Direct, Middle, or Indirect) to the visitor’s Awareness Level and traffic source.',
      'Upgraded feature lists into 3–7 Fascination bullets with bold lead-ins, placing the strongest two first and last.',
      'Checked on a mobile screen that paragraphs stay short (1–3 sentences) with clean white space.',
    ],
    furtherReading: [
      { title: 'Nielsen Norman Group: The Layer-Cake Pattern of Scanning Content on the Web', url: 'https://www.nngroup.com/articles/layer-cake-pattern-scanning/' },
      { title: 'Nielsen Norman Group: Text Scanning Patterns — Eyetracking Evidence', url: 'https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/' },
      { title: 'Nielsen Norman Group: How Users Read on the Web', url: 'https://www.nngroup.com/articles/how-users-read-on-the-web/' },
    ],
    simpleEnglish: {
      coreIdea: 'Most people scan web pages instead of reading every word. Strong subheads, awareness-matched openings, and curiosity-driven bullets guide scanners smoothly to the buy button.',
      simplifiedTerms: [
        {
          term: 'Skim Test',
          simpleMeaning: 'A quick check where you read only your main headline and section headings to see if they still tell your full sales story.',
          analogy: 'Like reading only the chapter titles of a book and still knowing the whole plot.',
        },
        {
          term: 'The Lead',
          simpleMeaning: 'The first 1 to 3 short paragraphs right under your headline that pull the reader into the page.',
          analogy: 'Like the opening scene of a movie—it hooks you so you don’t walk out of the theater.',
        },
        {
          term: 'Fascination Bullets',
          simpleMeaning: 'Bullet points written like mini-headlines that mix a clear benefit with a little curiosity.',
          analogy: 'Like movie trailers for your best product benefits—they make you want to know more right away.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: '79% of visitors scan pages, so design your copy for Layer-Cake and Spotted scanning.' },
        { heading: 'The Skim Test: Turning dead labels into conversion subheads', simpleSummary: 'Replace boring one-word labels like "Features" with clear, benefit-driven H2 subheads.' },
        { heading: 'The 6 Great Leads: Match your opening to buyer awareness', simpleSummary: 'Choose Direct leads for warm buyers and Indirect leads (Story/Proclamation) for cold audiences.' },
        { heading: 'Fascination bullets: Benefit + curiosity gap', simpleSummary: 'Turn dry specs into 3–7 curiosity-packed bullets, with your strongest two first and last.' },
        { heading: 'Common traps (and how to fix them on mobile)', simpleSummary: 'Avoid mobile walls of text, empty clickbait, mismatched leads, and giant 15-bullet lists.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Practice running the Skim Test and rewriting 3 bullets on a live ecommerce product page.' },
      ],
      keyTakeaway: 'When your subheads pass the Skim Test, your Lead matches the reader’s awareness, and your bullets spark curiosity, even fast scanners stay and convert.',
    },
  },
];

export default LESSONS;

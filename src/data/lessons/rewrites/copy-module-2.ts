import { Lesson } from '../../../types/curriculum';

const LESSONS: Lesson[] = [
  {
    id: 'copy-m2-l1',
    moduleId: 'copy-module-2',
    slug: 'momoko-price-message-mining-system',
    title: 'Momoko Price’s Message Mining System: Harvesting Customer Language',
    estimatedMinutes: 40,
    objectives: [
      'Explain Voice of Customer (VoC) research and why Message Mining removes blank-page syndrome',
      'Collect high-signal verbatim quotes from reviews, support tickets, and online communities',
      'Sort raw quotes into Motivation, Value, and Anxiety buckets with frequency counts',
      'Turn verbatim customer phrases into specific, high-converting headlines and objection-busters',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Most beginners think great copywriting means sitting alone with a blinking cursor and inventing clever slogans out of thin air. In reality, the best conversion copywriters rarely "invent" their best lines—they **find** them.

Think of yourself as a **gold miner**, not a novelist. The gold—the exact words that make a shopper nod and think *"Wow, this brand gets me"*—already exists on the internet. Your job is to dig it up, sort it, and polish it just enough to put it on your page.

This process is called **Voice of Customer (VoC)** research: studying the exact words, phrases, and emotions real buyers use when they talk about their problem and your product. Conversion copywriter Momoko Price turned this into a step-by-step system called **Message Mining**—scanning public reviews, forums, and customer messages to lift real buyer language directly into your copy.

Why does Message Mining beat guessing?
• **Zero translation friction:** When a visitor reads their own exact words on your page, their brain does not have to "translate" corporate jargon into plain English.
• **Real emotion instead of buzzwords:** A marketer writes *"Optimize daily workflow efficiency."* A real customer writes *"I finally stopped spending my Sunday nights fixing broken spreadsheets."*
• **Hidden objections surfaced early:** Reviews tell you what almost stopped people from buying, so you can answer those doubts before a shopper leaves your site.`,
        callout: {
          type: 'tip',
          text: 'Read 3-star and 4-star reviews first. 5-star reviews are often short and generic ("Love it, fast shipping!"), while 3- and 4-star reviews explain both why the person bought AND what almost annoyed or stopped them.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why are 3-star and 4-star reviews usually more valuable for Message Mining than 5-star reviews?',
          options: [
            'They are shorter and faster to copy into a spreadsheet.',
            'They reveal both what attracted the buyer and the exact doubts or friction they felt.',
            'They are usually written by professional product reviewers.',
            'They contain higher-volume SEO keywords for Google rankings.',
          ],
          correctIndex: 1,
          explanation: '3- and 4-star reviewers balance praise with honesty, giving you both Value (why they bought) and Anxiety (what nearly held them back).',
          hint: 'Think about what a balanced reviewer writes compared to someone who just types "5 stars, great product!"',
        },
      },
      {
        heading: 'Where to mine for high-signal customer language',
        body: `You do not need a giant budget or fancy software to start Message Mining. You just need to go where buyers speak honestly without trying to impress a brand.

Start with these three tiers of sources:
1. **Your own store data (best for existing brands):** Product reviews in Shopify apps like Judge.me, Okendo, or Yotpo; customer support tickets in Gorgias or Zendesk; and live chat transcripts.
2. **Competitor reviews (best for brand-new stores):** Amazon reviews, Trustpilot, G2 (for software), and Reddit threads about your top 3 competitors. Even if your store has zero customers today, your competitors' customers are already telling you what they hate and what they wish existed.
3. **Unfiltered communities:** Reddit subreddits, TikTok comment sections, and niche Facebook groups where shoppers ask peers for honest recommendations.

**Worked example — Generic 5-star vs. High-signal 3-star review (illustrative travel-pillow store "LumaRest"):**
• *5-star review (low signal):* "Super comfy pillow! Arrived in 2 days. Would buy again." (Gives you almost nothing specific to write.)
• *3-star review (high signal):* "I bought this because my neck always felt stiff after 6-hour flights. It actually kept my head upright so I slept 4 hours straight, which never happens. Almost returned it because the cover smelled a bit like new foam on day one, though airing it out overnight fixed it."

From that **single** 3-star review, you just mined three concrete copy angles: the real pain (*stiff neck after 6-hour flights*), the vivid payoff (*kept my head upright so I slept 4 hours straight*), and a hidden objection (*new-foam smell on day one*—which you can neutralize with a note about your washable, aired-out cover).`,
        callout: {
          type: 'note',
          text: 'Launching a brand-new product with zero reviews? Mine 50+ reviews from the top 3 competing products on Amazon or Reddit. Your future customers are already describing their exact pain points there.',
        },
        practice: {
          type: 'scenario',
          question: 'You are hired to write the product page for a brand-new Shopify brand selling electrolyte powder. They have zero sales and zero reviews so far. What is the smartest first Message Mining step?',
          options: [
            'Brainstorm 20 catchy slogans with the founder until one sounds exciting.',
            'Mine 3- and 4-star reviews of competing electrolyte powders on Amazon and Reddit threads to capture real buyer pains and doubts.',
            'Wait six months until the brand collects at least 100 of its own reviews before writing the page.',
            'Copy the exact headlines from the #1 competitor’s homepage.',
          ],
          correctIndex: 1,
          explanation: 'Mining competitor reviews and community discussions gives you real customer language and objections on day one without copying a competitor’s branding.',
          hint: 'Where are your future buyers already talking about products like yours?',
        },
      },
      {
        heading: 'The 3 Message-Mining buckets: Motivation, Value, and Anxiety',
        body: `Copying quotes into a messy document will overwhelm you. Momoko Price’s system organizes every quote into three clear **buckets** so you know where each phrase belongs on your sales page:

1. **Motivation (Why they looked):** The pain points, frustrating moments, or desired outcomes that pushed them to search for a solution. *Use these in your hero section and problem intro.*
2. **Value (Why they chose it):** The specific benefits, "Aha!" moments, and standout features they praise after using the product. *Use these in your subheadlines, benefit bullets, and feature blocks.*
3. **Anxiety (What almost stopped them):** Doubts, skepticism, fears about fit/price/setup, or bad past experiences. *Use these in your FAQ, guarantee box, and micro-copy right next to the "Add to Cart" button.*

**Worked example — A clean Message-Mining sheet (ergonomic lumbar brace):**
Notice how a single customer quote often contains **two** buckets at once (for example, an Anxiety followed by a Value). Tag both so you don't lose the contrast!`,
        code: `// Sample Message-Mining Table (Copy-paste into Sheets, Notion, or Airtable)
| Source  | Verbatim Quote (Do NOT rewrite yet)                                     | Bucket(s)           | Theme Tag       |
|---------|-------------------------------------------------------------------------|---------------------|-----------------|
| Reddit  | "My lower back used to scream by 3 PM every single workday."            | Motivation          | Afternoon pain  |
| Amazon  | "Worried it would make me sweat under a dress shirt, but mesh breathes."| Anxiety + Value     | Breathability   |
| Okendo  | "I genuinely forgot I was even wearing it during a 4-hour drive."       | Value               | Lightweight fit |
| Gorgias | "Will this fit a 44-inch waist without digging into my ribs?"           | Anxiety             | Sizing / fit    |
| Amazon  | "Tried two cheap braces that rolled up; this one actually stays put."   | Motivation + Value  | Stays in place  |`,
        language: 'markdown',
        callout: {
          type: 'tip',
          text: 'Keep the customer’s exact, slightly messy words in your spreadsheet. Words like "scream by 3 PM" or "rolled up" carry emotional punch that disappears if you summarize them as "pain relief" or "good quality."',
        },
        practice: {
          type: 'scenario',
          question: 'A shopper leaves this review: "I almost didn’t order because I thought the strap would look bulky under my shirt, but it’s totally invisible." Which Message-Mining buckets does this quote belong in?',
          options: [
            'Motivation only',
            'Anxiety and Value',
            'Motivation and Anxiety',
            'Value only',
          ],
          correctIndex: 1,
          explanation: '"Almost didn’t order because I thought the strap would look bulky" is an Anxiety (pre-purchase fear), and "it’s totally invisible" is a Value (the payoff that beat the fear).',
          hint: 'Split the sentence at the word "but" and check what each half describes.',
        },
      },
      {
        heading: 'Turning raw quotes into swipe-worthy copy',
        body: `Once you have 30 to 50+ quotes sorted into buckets, look for **swipe-worthy** phrases—quotes that are specific, visual, and emotional. Then assemble them like building blocks: pair a top **Motivation** with a top **Value** in your headline, and place the top **Anxiety** reducer right next to your Call to Action (CTA) button.

**Worked example — Before vs. After copy (lumbar brace product page):**

*Before (guessed by a marketer):*
• **Headline:** "Ergonomic Lumbar Support for Enhanced Workplace Productivity"
• **Subhead:** "Engineered with advanced materials for superior spinal alignment."
• **Button micro-copy:** "Order now"

*After (built directly from the 5 mined quotes above):*
• **Headline:** "Stop the 3 PM lower-back ache—without a bulky brace."
• **Subhead:** "Breathable, shirt-friendly lumbar support that stays put and feels so light you’ll forget you’re wearing it."
• **Button micro-copy:** "Fits waists 26"–48" • Breathable no-sweat mesh • 30-day wear-it-at-work guarantee"

Look at what changed:
1. *"Enhanced Workplace Productivity"* became *"Stop the 3 PM lower-back ache"* (specific time + real physical sensation).
2. *"Advanced materials"* became *"stays put"* and *"forget you’re wearing it"* (real-world benefits buyers actually care about).
3. The two biggest anxieties—sizing and sweating under a dress shirt—are answered right beside the buy button, removing friction at the exact moment of decision.`,
        callout: {
          type: 'warning',
          text: 'Never fabricate quotes or twist a customer’s words to make a medical or performance claim the product cannot back up. And if you display a customer’s name alongside a verbatim testimonial, always get their permission first.',
        },
        practice: {
          type: 'scenario',
          question: 'Your VoC sheet shows customers repeatedly say: "Other meal shakes taste chalky," "I needed breakfast in 30 seconds before my commute," and "Actually keeps me full until lunch." Which hero headline uses Message Mining best?',
          options: [
            'Next-Generation Nutritional Optimization for Busy Professionals',
            'A 30-second breakfast that tastes smooth—not chalky—and keeps you full until lunch.',
            'Premium Plant Protein Powder with 25 Vitamins and Minerals',
            'Fuel Your Hustle Every Single Morning With Science',
          ],
          correctIndex: 1,
          explanation: 'It lifts the exact Motivation (30-second breakfast), neutralizes the #1 Anxiety (chalky taste), and delivers the core Value (full until lunch) in plain human words.',
          hint: 'Pick the option that uses the customers’ exact concrete words instead of generic marketing slogans.',
        },
      },
      {
        heading: 'Common traps (and how the pros use AI safely)',
        body: `Even experienced marketers slip up during Message Mining. Watch out for these four traps:

• **Trap 1: Stopping after 5 reviews.** Five quotes can mislead you. One unusually picky shopper does not represent your whole audience. Aim for at least **30 to 50+ verbatim quotes** so real patterns rise to the top.
• **Trap 2: "Corporate-washing" vivid language.** Never replace sharp customer phrases (*"my feet throbbed after a 12-hour shift"*) with polite buzzwords (*"all-day footwear comfort"*). The sharp phrase is what grabs attention.
• **Trap 3: Guessing priority instead of counting.** Pros count how many times each theme appears so they put the #1 fear near the top of the page and rare edge-case questions in the FAQ.
• **Trap 4: Letting AI rewrite your quotes.** In 2026, it is tempting to paste 100 reviews into an AI tool and ask it to "write my landing page." That usually produces smooth, generic copy that sounds like every other store. **How the pros do it:** Use AI to *tag* and *count* themes across large review exports faster, then read the top raw quotes yourself and keep the authentic human wording.

**Worked calculation — Counting theme frequency across 50 mined reviews:**
Suppose you mine 50 reviews for a work-shoe brand and count the Anxiety mentions:
• Sizing / wide-feet fit worry: **19 mentions** → \`19 / 50 = 38%\` (Put a clear size-and-width guide right next to the size selector!)
• Slip resistance on wet floors: **14 mentions** → \`14 / 50 = 28%\` (Highlight outsole grip in the top 3 bullets.)
• Delivery box condition: **4 mentions** → \`4 / 50 = 8%\` (Not worth hero space; handle in fulfillment ops.)

Frequency turns copywriting from an opinion debate into an evidence-based decision.`,
        callout: {
          type: 'tip',
          text: 'Frequency beats cleverness. Answering an anxiety mentioned by 38% of buyers right beside the Add to Cart button almost always outperforms a witty headline pun.',
        },
        practice: {
          type: 'calculation',
          question: 'You mine 50 reviews for a waterproof backpack. 20 reviews mention "worried my 16-inch laptop won’t fit," 10 mention "zipper stiffness," and 3 mention "strap color." What percentage of reviews mention the #1 anxiety, and where should you address it?',
          options: [
            '20% — hide it at the bottom of the Shipping Policy page.',
            '40% — answer it prominently near the product specs and Add to Cart button.',
            '33% — mention it only in a post-purchase email.',
            '60% — remove the laptop pocket from the product.',
          ],
          correctIndex: 1,
          explanation: '20 divided by 50 equals 0.40 (40%). Because 4 out of 10 reviewers share this exact fit fear, you should clearly state "Fits up to 16-inch laptops (with padded sleeve dimensions)" right near the CTA.',
          hint: 'Divide the top anxiety count (20) by total reviews (50), then multiply by 100.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Let’s lock in what you learned:
• **Mine, don’t invent:** Customer reviews, support tickets, and Reddit threads already contain higher-converting phrases than most brainstorming sessions.
• **Prioritize 3- and 4-star reviews:** They reveal both why people buy and what almost stopped them.
• **Sort into 3 buckets:** Tag every raw quote as **Motivation** (pain/trigger), **Value** (payoff), or **Anxiety** (doubt/risk), and keep the exact customer wording.
• **Count frequency before writing:** Put the most common Motivations and Values in your hero section, and place your top Anxieties right beside your CTA button.

**Try it yourself (15-minute hands-on drill):**
1. Pick one product you own (or a client’s Shopify product) and open its Amazon or store reviews.
2. Filter to **3-star and 4-star reviews** and copy **10 verbatim quotes** into a simple 3-column sheet: \`Quote | Bucket (M/V/A) | Theme\`.
3. Highlight the 3 most vivid, specific phrases—the ones a corporate marketer would never think to write.
4. Draft one new **Hero Headline** (combining your top Motivation + Value) and one **CTA micro-copy line** (neutralizing your top Anxiety).`,
        practice: {
          type: 'multiple-choice',
          question: 'What is the correct end-to-end order for Momoko Price’s Message Mining workflow?',
          options: [
            'Write the hero headline first → Find reviews that agree with your headline → Publish.',
            'Collect raw verbatim quotes → Bucket into Motivation, Value, and Anxiety → Count top themes → Assemble swipe-worthy phrases into page copy.',
            'Ask AI to summarize 5-star reviews into buzzwords → Paste into the product page → Delete the raw quotes.',
            'Only read 1-star reviews → Add a bigger discount banner → Rewrite the FAQ.',
          ],
          correctIndex: 1,
          explanation: 'Great conversion copy always starts with raw customer evidence, organized into buckets and ranked by frequency before you write a single headline.',
          hint: 'Research and sorting always come before drafting.',
        },
      },
    ],
    visualExample: {
      id: 'vis-copy-m2-l1',
      badge: 'ILLUSTRATIVE EXAMPLE',
      title: 'Replacing Brand Guesswork with Mined VoC Copy on a Shopify PDP',
      brandScenario: 'CloudStep (illustrative Shopify store) sells cushioned work shoes for nurses and hospitality staff. Traffic was strong, but product page conversion stalled.',
      hypothesis: 'Replacing vague brand slogans with verbatim customer phrases mined from 60+ 3- and 4-star reviews—and answering wide-foot sizing anxiety right next to the Add to Cart button—will increase Add-to-Cart rate and purchases.',
      visualType: 'copywriting',
      metrics: [
        { label: 'Add-to-Cart Rate (Illustrative)', before: '5.2%', after: '7.4%', lift: '+42%', isPositive: true },
        { label: 'PDP Conversion Rate (Illustrative)', before: '2.1%', after: '2.9%', lift: '+38%', isPositive: true },
        { label: 'Sizing-Related Support Tickets (Illustrative)', before: '18/wk', after: '7/wk', lift: '-61%', isPositive: true },
      ],
      baseline: {
        title: 'Before: Brand-Written Guesswork',
        tag: 'Generic Copy',
        description: 'Written in a conference room with zero review mining. Sounds polished, but gives shoppers no concrete reason to trust the fit.',
        elements: [
          { label: 'Next-Level Footwear Engineering', subtext: 'Experience superior ergonomic comfort all day long.', type: 'text', variant: 'neutral' },
          { label: 'Select Size: 7 / 8 / 9 / 10', subtext: 'Standard sizing', type: 'variant', variant: 'neutral' },
          { label: 'Add to Cart — $129', type: 'button', variant: 'primary' },
          { label: 'Free shipping on orders over $100', type: 'badge', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Uses vague buzzwords ("superior ergonomic comfort") instead of real shift pain.',
          'Ignores the #1 mined anxiety (38% of reviewers worried about narrow toe boxes).',
          'No risk reversal for testing shoes on an actual work shift.',
        ],
      },
      optimized: {
        title: 'After: Message-Mined VoC Copy',
        tag: 'VoC Powered',
        description: 'Built directly from 60 mined reviews: addresses 12-hour shift pain, highlights slip-resistant grip, and removes wide-foot fit fear at the CTA.',
        elements: [
          { label: 'Your feet won’t throb after a 12-hour shift.', subtext: 'Cloud-soft heel cushion + hospital-grade wet-floor grip that wipes clean in 10 seconds.', type: 'text', variant: 'success', highlight: true },
          { label: 'Fit Note: Roomy toe box — true to size for wide feet', subtext: 'Between sizes? Size up half a size.', type: 'alert', variant: 'info', highlight: true },
          { label: 'Try Them on Your Next Shift — $129', type: 'button', variant: 'primary', highlight: true },
          { label: '60-Day Shift Test • Free Size Exchanges', type: 'badge', variant: 'success' },
        ],
        critiqueOrBenefits: [
          'Mirrors the customer’s exact daily reality ("12-hour shift", "wipes clean in 10 seconds").',
          'Neutralizes the top sizing anxiety right above the Add to Cart button.',
          'Reframes the guarantee in the buyer’s language ("60-Day Shift Test").',
        ],
      },
      keyTakeaways: [
        'Specific time frames ("12-hour shift", "10 seconds") feel instantly more believable than vague adjectives.',
        'Answering the #1 mined anxiety right next to the size picker reduces both cart hesitation and support tickets.',
        'Every line on the optimized page came straight from 3- and 4-star customer reviews.',
      ],
      developerNotes: 'In Shopify OS 2.0 themes, store the VoC fit note in a product metafield (e.g. custom.fit_guidance) and render it as a dynamic block directly above the variant picker so merchandisers can update per-product sizing guidance without editing Liquid.',
    },
    deepDive: {
      title: 'Running a Full-Scale Message Mining Audit for E-Commerce Clients',
      overview: 'When agencies audit a high-traffic Shopify store, they do not stop at 10 quotes. They run a structured Message Mining sprint across owned and third-party channels, quantify theme frequency, and map verbatim copy directly into a wireframe before opening Figma.',
      realWorldScenario: 'A DTC supplement brand spends $40,000/month on Meta ads, but their landing page converts at 1.4%. By mining 120 Amazon competitor reviews, 40 Gorgias support tickets, and 30 Reddit comments, the copywriter discovers that 45% of buyers fear "afternoon caffeine jitters" and "artificial stevia aftertaste"—neither of which the current landing page even mentions.',
      technicalPlaybook: [
        'Export the last 90 days of product reviews (from Judge.me, Okendo, or Yotpo) and top 50 pre-sale support tickets (from Gorgias or Zendesk) into a single CSV.',
        'Scrape or manually collect 50+ 3-star and 4-star reviews from top Amazon competitors and 3 relevant Reddit threads to capture unfiltered category language.',
        'Create a standardized spreadsheet with columns for Quote, Source, Bucket (Motivation / Value / Anxiety), Theme Tag, and Specificity Score (1–3).',
        'Use a pivot table (or AI-assisted tagging verified by hand) to calculate the exact percentage of mentions for each Anxiety and Motivation theme.',
        'Build a "Message Hierarchy" doc that assigns the #1 Motivation + Value to the hero section, top 3 Values to feature blocks, and top 3 Anxieties to CTA micro-copy and FAQ.',
      ],
      clientPitchTip: 'Clients often push back on casual, punchy copy because they want to sound "prestigious." Show them a screenshot of 15 real customers using the exact same phrase—it shifts the meeting from "my opinion vs. your opinion" to "what your paying customers actually say."',
    },
    mistakes: [
      'Skipping Message Mining and brainstorming headlines in a vacuum with internal team jargon.',
      'Only reading 5-star reviews and missing the nuanced doubts hidden in 3- and 4-star reviews.',
      'Editing vivid customer phrases into bland corporate buzzwords (or letting AI rewrite raw quotes).',
    ],
    checklist: [
      'Collected at least 30–50 verbatim quotes from reviews, support tickets, or communities.',
      'Tagged every quote as Motivation, Value, or Anxiety (allowing dual tags when needed).',
      'Counted theme frequencies to identify the top 3 desired outcomes and top 3 anxieties.',
      'Drafted a hero headline and CTA micro-copy using exact, unpolished buyer language.',
    ],
    furtherReading: [
      { title: 'CXL: How to Use Voice of Customer Research to Boost Conversions', url: 'https://cxl.com/blog/voice-of-customer/' },
      { title: 'CXL: Using Message-Mining to Pinpoint a High-Converting Value Proposition', url: 'https://cxl.com/blog/valuewriting/' },
      { title: 'CXL Institute: Product Messaging Course by Momoko Price', url: 'https://cxl.com/institute/online-course/product-messaging/' },
    ],
    simpleEnglish: {
      coreIdea: 'Stop guessing what to write. Find the exact words your customers already use in reviews and forums, sort them into three buckets, and use those real words on your sales page.',
      simplifiedTerms: [
        {
          term: 'Voice of Customer (VoC)',
          simpleMeaning: 'The exact words, feelings, and complaints customers use when they talk about a problem or product.',
          analogy: 'Like recording how your friend actually describes a great restaurant instead of reading the restaurant’s formal brochure.',
        },
        {
          term: 'Message Mining',
          simpleMeaning: 'Searching reviews, support chats, and forums to collect useful customer phrases for your website copy.',
          analogy: 'Like panning for gold in a river—you sift through lots of ordinary sand to pull out shiny nuggets of pure customer truth.',
        },
        {
          term: 'Zero Translation Friction',
          simpleMeaning: 'When a shopper immediately understands your message because it matches the exact words inside their own head.',
          analogy: 'Like hearing someone speak your native language in a foreign airport—you relax and pay attention right away.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Great copy is mined from real buyers, not invented from scratch—and 3- and 4-star reviews hold the richest clues.' },
        { heading: 'Where to mine for high-signal customer language', simpleSummary: 'Pull real quotes from your own reviews and support tickets, or from competitor Amazon reviews and Reddit if you are new.' },
        { heading: 'The 3 Message-Mining buckets: Motivation, Value, and Anxiety', simpleSummary: 'Sort every quote into why they looked (Motivation), what they loved (Value), and what scared them (Anxiety).' },
        { heading: 'Turning raw quotes into swipe-worthy copy', simpleSummary: 'Put top Motivations and Values in your headline, and answer the #1 Anxiety right next to your Buy button.' },
        { heading: 'Common traps (and how the pros use AI safely)', simpleSummary: 'Collect at least 30–50 quotes, count which themes show up most, and never let corporate edits or AI erase vivid human words.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Review the 4-step mining flow and practice pulling 10 real quotes from 3- and 4-star reviews.' },
      ],
      keyTakeaway: 'Your best headlines are already written inside 3- and 4-star customer reviews—your job is to mine them, count the top patterns, and put them where shoppers hesitate.',
    },
  },
  {
    id: 'copy-m2-l2',
    moduleId: 'copy-module-2',
    slug: 'customer-interviews-surveys-and-voc-swipe-files',
    title: 'Customer Interviews, Surveys & Building a High-Converting VoC Swipe File',
    estimatedMinutes: 45,
    objectives: [
      'Design high-response on-site polls and post-purchase surveys using open-ended questions',
      'Run a Jobs to Be Done (JTBD) Switch Interview to uncover the Four Forces of Progress',
      'Spot and fix leading or hypothetical questions that bias customer research',
      'Build a searchable VoC Swipe File that maps customer quotes directly to page sections',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Mining public reviews is like eavesdropping at a coffee shop—you hear honest stories, but you can never lean over and ask *"Wait, what made you finally buy that day?"* To get the full story, you need to ask customers directly.

Think of **surveys** as a wide fishing net: they quickly catch short, clear answers from dozens or hundreds of buyers. Think of **customer interviews** as a deep-sea submarine: you only talk to 5 to 10 people, but you see the full underwater story behind their decision.

Both tools feed into one master asset: your **VoC Swipe File**—an organized, searchable library of real customer quotes tagged by topic and page section. Instead of starting every landing page, email, or ad from scratch, you open your swipe file and pull proven customer language in seconds.

Two key terms to know up front:
• **Open-ended question:** A question with a blank text box where people answer in their own words (instead of clicking multiple-choice buttons you wrote).
• **Jobs to Be Done (JTBD):** A research framework pioneered by Clayton Christensen, Bob Moesta, and Chris Spiek. It treats every purchase as a customer "hiring" a product to make progress in a specific life moment.`,
        callout: {
          type: 'tip',
          text: 'Use open-ended text boxes whenever you want copywriting insights. Multiple-choice buttons only confirm your own guesses and hide the exact words customers naturally use.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why should copywriters prefer open-ended text boxes over multiple-choice buttons in VoC surveys?',
          options: [
            'Multiple-choice questions take longer for shoppers to click.',
            'Multiple-choice forces customers into your vocabulary and hides blind spots you never thought to list.',
            'Open-ended text boxes are required by Shopify’s privacy policy.',
            'Shoppers refuse to click radio buttons on mobile phones.',
          ],
          correctIndex: 1,
          explanation: 'Open-ended answers give you the customer’s exact phrasing and uncover unexpected objections that would never appear in pre-written options.',
          hint: 'Whose words do you want to collect—yours or the customer’s?',
        },
      },
      {
        heading: 'Designing high-insight surveys (Visitor vs. Post-Purchase)',
        body: `Not all surveys do the same job. Split your surveys into two clear moments:

1. **On-site visitor polls (for non-buyers):** Trigger a single, polite pop-up poll on high-exit product or cart pages using tools like Hotjar/Contentsquare or Zigpoll. Ask one focused question: *"What is the #1 question this page didn’t answer for you?"* or *"What almost stopped you from checking out today?"*
2. **Post-purchase surveys (for recent buyers):** Ask right after purchase while the buyer’s memory is still fresh. Use Momoko Price’s 5-question framework to capture the entire buying journey:
   • What was going on in your life that made you look for a solution? *(Motivation)*
   • What other options or workarounds did you try before us? *(Competitors / Alternatives)*
   • What was your biggest hesitation before buying? *(Anxiety)*
   • What convinced you to give us a try? *(Value)*
   • How would you describe our product to a friend? *(Natural Value Proposition)*

**Worked example — Copy-ready post-purchase email survey template (send 1–3 days after order):**`,
        code: `# Subject: Quick 2-minute favor? (Helps us improve [Brand])

Hi [First Name],

Thanks again for your order! We’re a small team and we read every reply personally.
If you have 2 minutes, hit reply (or click this quick link) and answer as many as you like:

1. What was happening in your day/life that made you start looking for a [product category]?
   <!-- Uncovers Motivation & Purchase Trigger -->
2. What other brands or DIY fixes did you consider before choosing us?
   <!-- Uncovers real competitors (often not who you think!) -->
3. What almost stopped you from ordering today?
   <!-- Uncovers top Anxiety / friction to fix on your PDP -->
4. What was the #1 thing that convinced you to click "Buy"?
   <!-- Uncovers your strongest Value / differentiator -->
5. If a friend asked what [Brand] does, how would you describe it in one sentence?
   <!-- Uncovers natural, jargon-free Hero subhead copy -->`,
        language: 'markdown',
        callout: {
          type: 'shopify',
          text: 'Shopify 2026 note: Legacy checkout.liquid and Additional Scripts on the Thank-You page are retired. Add a 1-question post-purchase survey directly to your Thank-You page using a Checkout UI Extension app (such as Fairing, KnoCommerce, or Zigpoll) inside Settings → Checkout → Customize → Thank You page, then send the deeper 5-question survey by email.',
        },
        practice: {
          type: 'scenario',
          question: 'A Shopify store has high product-page traffic, but many visitors leave right from the cart drawer without buying. Which survey setup will give the clearest copywriting insight?',
          options: [
            'A 15-question multiple-choice survey on the homepage asking about brand awareness.',
            'A 1-question open-ended on-site poll triggered on the cart/checkout exit asking: "What is the #1 thing making you hesitate to finish your order today?"',
            'A Net Promoter Score (0–10) popup shown 2 seconds after a visitor lands on the site.',
            'A legacy JavaScript snippet pasted into checkout.liquid.',
          ],
          correctIndex: 1,
          explanation: 'A single open-ended question right at the point of hesitation captures real buyer objections without adding friction, whereas legacy checkout.liquid scripts are retired on Shopify.',
          hint: 'Ask the shortest, most specific open-ended question right where the drop-off happens.',
        },
      },
      {
        heading: 'Running a Jobs to Be Done (JTBD) Switch Interview',
        body: `Surveys tell you *what* happened; **Switch Interviews** tell you *why* it happened. Developed by Bob Moesta and Chris Spiek, a Switch Interview is a 20-to-30-minute conversation with someone who bought your product within the last **30 to 90 days**.

Your goal is to act like a documentary filmmaker reconstructing their buying timeline to map the **Four Forces of Progress**:
1. **Push:** Frustrations with the old way pushing them to change.
2. **Pull:** The attractive promise of your product pulling them forward.
3. **Anxiety:** Fears about switching to something new.
4. **Habit:** Comfort with sticking to their old routine.

A shopper only buys when **(Push + Pull) > (Anxiety + Habit)**.

**Worked example — A 6-line Switch Interview transcript (illustrative meal-prep brand "FreshBowl"):**
• *Interviewer:* "Take me back to the exact day you signed up. Where were you, and what time was it?" *(Anchors real memory—stops generic answers.)*
• *Customer:* "It was a Sunday night around 8 PM. I was standing in my kitchen."
• *Interviewer:* "What happened right before you opened our site?"
• *Customer:* "I had just thrown away \$40 of wilted spinach and chicken I never cooked. I felt so guilty and tired." *(Real **Push**!)*
• *Interviewer:* "Was there a moment you almost didn’t sign up?"
• *Customer:* "Yeah—I’ve been burned by meal kits that still take 45 minutes to chop and clean. Once I saw yours heat up in 3 minutes with zero pans to wash, I signed up." *(Real **Anxiety** + **Pull**!)*

Notice how the interviewer never asked *"Do you like healthy food?"* Anchoring on Sunday night at 8 PM uncovered the exact emotional scene (*throwing away \$40 of wilted spinach*) that will make an ad or landing page stop shoppers mid-scroll.`,
        callout: {
          type: 'warning',
          text: 'Always ask for explicit permission before recording any customer call (required by privacy laws like GDPR and two-party consent jurisdictions). Tell the customer how their feedback will be used and anonymize their details in your internal notes.',
        },
        practice: {
          type: 'scenario',
          question: 'During a Switch Interview, a recent buyer says: "I knew my old running shoes were worn out, but I’d worn that same brand for 6 years and already knew my exact size." Which of the Four Forces of Progress is this quote mainly showing?',
          options: [
            'Push of the current situation',
            'Pull of the new solution',
            'Habit of the present',
            'Value proposition',
          ],
          correctIndex: 2,
          explanation: 'Comfort and familiarity with an old routine ("worn that same brand for 6 years and already knew my exact size") is Habit—the anchor that keeps shoppers from switching.',
          hint: 'Which force represents the comfort and inertia of sticking with what you already know?',
        },
      },
      {
        heading: 'Building a searchable VoC Swipe File (Your Message Matrix)',
        body: `Great research is wasted if it stays trapped in messy call recordings or unread CSV files. Turn your raw notes into a **VoC Swipe File** (also called a **Message Matrix**) in Google Sheets, Notion, or Airtable.

Give every quote seven simple columns:
1. \`Quote (Verbatim)\` — exact customer words, unedited.
2. \`Source\` — e.g., Post-Purchase Survey, Switch Interview, 3-Star Amazon Review.
3. \`Bucket\` — Motivation, Value, or Anxiety.
4. \`JTBD Force\` — Push, Pull, Anxiety, or Habit.
5. \`Theme Tag\` — 2–3 word label so you can filter and count (e.g., \`cleanup-time\`, \`food-waste\`).
6. \`Intensity (1–3)\` — \`3\` means vivid, emotional, swipe-worthy gold.
7. \`Target Page Section\` — Hero, Feature Bullets, CTA Micro-Copy, or FAQ.

**Worked example — Structured VoC Swipe File (FreshBowl meal-prep brand):**`,
        code: `// VoC Swipe File (JSON/Database Schema Example)
[
  {
    "quote": "I threw away $40 of wilted spinach on Sunday night and felt so guilty.",
    "source": "JTBD Interview #3",
    "bucket": "Motivation",
    "jtbdForce": "Push",
    "theme": "food-waste",
    "intensity": 3,
    "targetSection": "Hero / Problem Intro"
  },
  {
    "quote": "Heats up in 3 minutes with zero pans to wash.",
    "source": "Post-Purchase Survey",
    "bucket": "Value",
    "jtbdForce": "Pull",
    "theme": "cleanup-time",
    "intensity": 3,
    "targetSection": "Hero Subhead & Top Bullet"
  },
  {
    "quote": "I worried I'd get locked into a subscription I couldn't cancel.",
    "source": "Cart Exit Poll",
    "bucket": "Anxiety",
    "jtbdForce": "Anxiety",
    "theme": "subscription-trap",
    "intensity": 3,
    "targetSection": "CTA Micro-Copy & FAQ"
  }
]`,
        language: 'json',
        callout: {
          type: 'tip',
          text: 'Adding a "Target Page Section" column turns your research from a dusty report into a ready-to-write wireframe. When it’s time to write the CTA micro-copy, just filter by "CTA Micro-Copy" and "Intensity = 3."',
        },
        practice: {
          type: 'scenario',
          question: 'Your VoC Swipe File has 24 entries tagged with Theme: "subscription-trap" and Quote: "I worried I wouldn’t be able to skip a week or cancel without calling support." Which Target Page Section should you assign this to first?',
          options: [
            'The About Us founder story page',
            'CTA micro-copy directly under the Subscribe button (e.g., "Skip or cancel in 1 click anytime")',
            'The footer copyright notice',
            'The shipping confirmation email after they already paid',
          ],
          correctIndex: 1,
          explanation: 'Pre-purchase anxieties belong right next to the decision point (the Subscribe/Add to Cart button) so the doubt is resolved before the shopper clicks away.',
          hint: 'Where is the customer looking at the exact moment they fear getting locked into a subscription?',
        },
      },
      {
        heading: 'How the pros do it: 4 traps that quietly ruin VoC research',
        body: `Even well-meaning teams accidentally poison their own research data. Avoid these four classic traps:

1. **Asking leading questions:** Asking *"How much did you love our super-fast delivery?"* pushes polite customers to agree with you.
2. **Asking hypothetical questions:** Asking *"Would you pay \$49 for a deluxe version?"* gets flattering "Sure!" answers from people who will never actually open their wallet. Always ask about **past behavior**, never imaginary future behavior.
3. **Only interviewing power users:** Customers who have loved your brand for 2 years have completely forgotten what made them skeptical on day one. Interview **recent buyers (last 30–90 days)** and, when possible, **non-buyers** who abandoned checkout.
4. **Over-relying on AI summaries without listening:** Tools like Dovetail, Grain, or Fathom are fantastic in 2026 for instant transcripts and searchable clips—but always listen to the top 2-minute clips yourself. A customer’s sigh, laugh, or hesitation tells you where the real emotion lives.

**Worked example — Rewriting biased questions into neutral JTBD questions:**
• *Bad (leading):* "What made you fall in love with our sleek ergonomic design?"
• *Good (neutral):* "When you first saw the product page, what stood out to you—good or bad?"
• *Bad (hypothetical):* "Would you buy a refill pack if we launched one next month?"
• *Good (past behavior):* "Walk me through what you did the last time your bottle ran empty."`,
        callout: {
          type: 'note',
          text: 'Never rewrite your whole homepage because of one loud survey response. Look for patterns repeated by at least 5–10+ customers—or confirmed across two different channels (like interviews + reviews).',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Which of the following survey or interview questions is unbiased and follows JTBD best practices?',
          options: [
            'How awesome was our 1-click checkout experience?',
            'If we added a blue color next summer, would you definitely buy it?',
            'Take me back to the day you bought—what was the #1 thing that almost stopped you from ordering?',
            'Don’t you agree that our prices are fair compared to luxury brands?',
          ],
          correctIndex: 2,
          explanation: 'It anchors the customer in a real past event ("the day you bought") and asks a neutral, open-ended question without steering them toward praise.',
          hint: 'Avoid questions that flatter your own product or ask customers to predict the future.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Here is your VoC research toolkit in four bullets:
• **Combine breadth and depth:** Pair short open-ended surveys (wide net) with 5–10 JTBD Switch Interviews of recent buyers (deep story).
• **Match the survey to the moment:** Use 1-question polls on high-exit pages or the Shopify Thank-You page (via Checkout UI Extensions), and send Momoko Price’s 5-question open-ended survey by email 1–3 days after purchase.
• **Map the Four Forces:** Reconstruct real past timelines to uncover **Push**, **Pull**, **Anxiety**, and **Habit**—never ask hypothetical "would you buy?" questions.
• **Organize into a VoC Swipe File:** Tag verbatim quotes by Bucket, Theme, Intensity, and Target Page Section so your whole team can write faster, higher-converting copy.

**Try it yourself (20-minute hands-on drill):**
1. Create a blank spreadsheet or Notion table with the 7 VoC Swipe File columns (\`Quote | Source | Bucket | JTBD Force | Theme | Intensity | Target Section\`).
2. Write one 1-question Thank-You page poll and one 5-question post-purchase email survey for a Shopify store you admire.
3. Run a 10-minute practice Switch Interview with a friend about the **last thing they bought online**—anchor them on the exact day they bought it, and log 3 verbatim quotes into your swipe file.`,
        practice: {
          type: 'calculation',
          question: 'You send a 5-question post-purchase email survey to 1,200 recent buyers. 96 buyers complete it. Out of those 96 responses, 36 mention "I bought this because it came in gift-ready packaging." What is your survey response rate, and what percentage of respondents mentioned gift-ready packaging?',
          options: [
            '8% response rate; 37.5% mentioned gift-ready packaging',
            '12% response rate; 36% mentioned gift-ready packaging',
            '3% response rate; 25% mentioned gift-ready packaging',
            '8% response rate; 3% mentioned gift-ready packaging',
          ],
          correctIndex: 0,
          explanation: 'Response rate = 96 / 1,200 = 0.08 (8%). Theme share = 36 / 96 = 0.375 (37.5%). Nearly 4 in 10 buyers care about gift-ready packaging—a major Value angle to highlight on the product page!',
          hint: 'First divide 96 by 1,200 for the response rate, then divide 36 by 96 for the theme percentage.',
        },
      },
    ],
    visualExample: {
      id: 'vis-copy-m2-l2',
      badge: 'ILLUSTRATIVE EXAMPLE',
      title: 'Upgrading a Generic Feedback Form to a Checkout-Extensibility VoC System',
      brandScenario: 'BeanCraft (illustrative Shopify coffee subscription brand) ran a 12-question multiple-choice survey that got almost no replies and zero usable copy.',
      hypothesis: 'Replacing the long multiple-choice form with a 1-question Checkout UI Extension poll on the Thank-You page plus a 5-question open-ended email survey will multiply response rates and feed verbatim phrases straight into a VoC Swipe File.',
      visualType: 'copywriting',
      metrics: [
        { label: 'Post-Purchase Response Rate (Illustrative)', before: '3.5%', after: '28.0%', lift: '+700%', isPositive: true },
        { label: 'Usable Verbatim Quotes / Month (Illustrative)', before: '6', after: '115', lift: '+1,817%', isPositive: true },
        { label: 'Subscription Page CVR After VoC Rewrite (Illustrative)', before: '2.4%', after: '3.2%', lift: '+33%', isPositive: true },
      ],
      baseline: {
        title: 'Before: 12-Question Multiple-Choice Form',
        tag: 'Low Insight',
        description: 'Sent 30 days after purchase with radio buttons written by the marketing team. High drop-off and zero customer vocabulary.',
        elements: [
          { label: 'Rate our website experience (1 to 5 stars)', type: 'text', variant: 'neutral' },
          { label: 'Why did you buy? (A) Quality (B) Price (C) Brand', type: 'variant', variant: 'neutral' },
          { label: 'Would you recommend us? (0–10)', type: 'progress', variant: 'warning' },
          { label: 'Page 1 of 4 — Next →', type: 'button', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Forces buyers into vague company labels ("Quality", "Brand") instead of real stories.',
          'Sent 30 days late, after buyers forgot their pre-purchase anxieties.',
          '4 pages of questions cause 96%+ of shoppers to close the tab.',
        ],
      },
      optimized: {
        title: 'After: 1-Question Thank-You Block + 5-Question Open Email',
        tag: 'VoC Swipe Engine',
        description: 'Native Shopify Checkout UI Extension captures instant friction on the Thank-You page, followed by a personal 5-question open-ended email 48 hours later.',
        elements: [
          { label: 'Quick 1-Question Thank-You Block (Checkout UI Extension)', subtext: '"What almost stopped you from ordering today?" [Open text box]', type: 'alert', variant: 'info', highlight: true },
          { label: 'Submit Answer (1 Click)', type: 'button', variant: 'primary', highlight: true },
          { label: 'Day-2 Email: Momoko Price 5-Question Open Survey', subtext: 'Captures Motivation, Alternatives, Anxiety, Value & Friend Description', type: 'badge', variant: 'success', highlight: true },
          { label: 'Auto-Synced to Tagged VoC Swipe File', subtext: 'Mapped to Hero, Bullets, CTA Micro-Copy & FAQ', type: 'stat_card', variant: 'success' },
        ],
        critiqueOrBenefits: [
          'Zero-friction 1-question Thank-You block catches anxieties while memory is 100% fresh.',
          'Open text boxes deliver exact customer phrases ready for landing pages and ads.',
          'Structured Swipe File lets copywriters, designers, and ad buyers share one source of truth.',
        ],
      },
      keyTakeaways: [
        'Short, timely, open-ended questions beat long multiple-choice surveys every time.',
        'On Shopify in 2026, run Thank-You page surveys through native Checkout UI Extensions—never legacy scripts.',
        'Always connect survey responses into a tagged Swipe File so insights turn into live page edits.',
      ],
      developerNotes: 'On Shopify, mount post-purchase survey apps via Checkout Extensibility (target: purchase.thank-you.block.render) and sync responses to order metafields or Klaviyo custom properties so lifecycle emails can adapt to each customer’s stated Motivation.',
    },
    deepDive: {
      title: 'Building a Continuous VoC Research Engine for High-Growth Brands',
      overview: 'Top conversion teams do not treat customer interviews and surveys as a one-time project before a redesign. They build an always-on VoC pipeline where every new order, exit poll, and monthly interview feeds a living Swipe File used by CRO specialists, paid-social creatives, and product managers.',
      realWorldScenario: 'A Shopify home-fitness brand notices rising Customer Acquisition Costs (CAC) on Meta and TikTok. By running 8 JTBD Switch Interviews with recent buyers and analyzing 200 post-purchase survey replies, they discover buyers aren’t "hiring" the product to get six-pack abs—they’re hiring it to squeeze in a quiet 15-minute workout while their baby naps. Shifting ad hooks and hero copy to that exact job-to-be-done unlocks a major lift in both click-through rate and conversion.',
      technicalPlaybook: [
        'Install a Checkout-Extensibility-compatible survey app (Fairing, KnoCommerce, or Zigpoll) on the Shopify Thank-You page with 1 rotating open-ended question (e.g., "What almost stopped you from buying today?").',
        'Set up an automated Klaviyo or Shopify Flow email triggered 48 hours after a first-time purchase with Momoko Price’s 5 open-ended questions and a small thank-you incentive (e.g., 10% off next order or entry into a gift-card draw).',
        'Recruit 6–8 recent buyers (purchased within the last 30–60 days) per quarter for 25-minute JTBD Switch Interviews; obtain recorded consent and transcribe with Dovetail, Grain, or Fathom.',
        'Pipe survey responses and tagged interview highlights into a central Airtable or Notion VoC Swipe File with standardized fields: Quote, Source, Bucket, JTBD Force, Theme, Intensity, and Target Page Section.',
        'Run a 30-minute monthly "VoC Standup" where copywriters and CRO leads review the top 3 rising Anxieties and test new headline or CTA micro-copy hypotheses.',
      ],
      clientPitchTip: 'When a client says "We don’t have time to interview customers," remind them that just five 20-minute calls (under 2 hours total) usually uncover enough ad hooks, FAQ fixes, and hero headlines to fuel an entire quarter of A/B tests.',
    },
    mistakes: [
      'Asking leading or hypothetical questions ("Would you buy X?" or "How much did you love Y?").',
      'Interviewing only long-time power users who have forgotten their original pre-purchase doubts.',
      'Leaving survey exports and call transcripts buried in folders instead of organizing them into a tagged VoC Swipe File.',
    ],
    checklist: [
      'Configured a 1-question open-ended poll for high-exit pages or the Shopify Thank-You page.',
      'Drafted a 5-question open-ended post-purchase email survey covering Motivation, Alternatives, Anxiety, Value, and Description.',
      'Prepared a neutral, timeline-anchored JTBD Switch Interview script (with a recording-consent opener).',
      'Built a searchable VoC Swipe File with Bucket, JTBD Force, Theme, Intensity, and Target Page Section columns.',
    ],
    furtherReading: [
      { title: 'Jobs to be Done: Official Switch Interview & Four Forces Guides', url: 'https://jobstobedone.org/' },
      { title: 'Nielsen Norman Group: User Interviews 101', url: 'https://www.nngroup.com/articles/user-interviews/' },
      { title: 'Copyhackers: How to Marie Kondo Your Voice-of-Customer Data', url: 'https://copyhackers.com/2019/02/how-to-marie-kondo-your-voice-of-customer-data/' },
    ],
    simpleEnglish: {
      coreIdea: 'Use short open-ended surveys to gather lots of real customer words fast, use 20-minute Switch Interviews to learn the deep story behind why people bought, and store the best quotes in an organized VoC Swipe File.',
      simplifiedTerms: [
        {
          term: 'Jobs to Be Done (JTBD)',
          simpleMeaning: 'The idea that customers don’t just buy a product—they "hire" it to solve a specific problem in their life.',
          analogy: 'People don’t buy a quarter-inch drill because they love drills; they hire it because they need a quarter-inch hole in their wall.',
        },
        {
          term: 'Switch Interview',
          simpleMeaning: 'A friendly 20–30 minute chat with a recent buyer that walks step-by-step through the real day they decided to buy.',
          analogy: 'Like rewinding a movie scene by scene to see what actually happened, instead of asking someone to summarize the plot from memory.',
        },
        {
          term: 'VoC Swipe File',
          simpleMeaning: 'A neat, searchable spreadsheet or database of your best customer quotes sorted by topic and where to use them on your site.',
          analogy: 'Like a chef’s labeled spice rack—everything is sorted and ready to grab the moment you start cooking a new page.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Surveys cast a wide net, interviews dig deep, and a VoC Swipe File keeps all those real customer words ready to use.' },
        { heading: 'Designing high-insight surveys (Visitor vs. Post-Purchase)', simpleSummary: 'Use 1-question open polls on exit or Shopify Thank-You pages, and send a 5-question open email survey right after purchase.' },
        { heading: 'Running a Jobs to Be Done (JTBD) Switch Interview', simpleSummary: 'Walk recent buyers through their exact buying timeline to uncover Push, Pull, Anxiety, and Habit.' },
        { heading: 'Building a searchable VoC Swipe File (Your Message Matrix)', simpleSummary: 'Tag every verbatim quote with its bucket, theme, emotion score, and target page section so it turns straight into copy.' },
        { heading: 'How the pros do it: 4 traps that quietly ruin VoC research', simpleSummary: 'Avoid leading or hypothetical questions, talk to recent buyers (not just superfans), and listen to real audio tone.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Review the survey-interview-swipe-file loop and practice logging 3 real quotes from a 10-minute mock interview.' },
      ],
      keyTakeaway: 'Ask recent buyers neutral, open-ended questions about their real buying timeline—then organize their exact words in a VoC Swipe File so you never write from guesswork again.',
    },
  },
];

export default LESSONS;

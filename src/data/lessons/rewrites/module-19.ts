import { Lesson } from '../../../types/curriculum';

const LESSONS: Lesson[] = [
  // =========================================================================
  // LESSON 1: High-Ticket Funnel Dynamics & Multi-Stakeholder Buying Journeys
  // =========================================================================
  {
    id: 'm19-l1',
    moduleId: 'module-19',
    slug: 'high-ticket-funnel-dynamics-stakeholder-journeys',
    title: 'High-Ticket ($500+) Funnel Dynamics & Multi-Stakeholder Buying Journeys',
    estimatedMinutes: 25,
    objectives: [
      'Explain why high-ticket ($500+) and B2B (business-to-business) buyers behave differently from impulse shoppers.',
      'Map the roles inside a multi-stakeholder buying group and the proof each person needs.',
      'Structure a high-ticket Product Detail Page (PDP) with scannable technical specifications and shareable assets.',
      'Design a hybrid conversion funnel that pairs self-serve checkout with consultative specialist booking.',
    ],
    videoSource: {
      title: 'How To Sell High Ticket Products With Shopify Dropshipping ($500K/Month Store)',
      embedUrl: 'https://www.youtube-nocookie.com/embed/0NM0jXsFqos',
      channel: 'Ali Akbar | White-Label Ecommerce',
      duration: '18:25',
      description: 'Curated technical CRO masterclass from Ali Akbar | White-Label Ecommerce covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['How To Sell High Ticket Products With Shopify Dropshipping ($500K/Month Store)'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine buying a $25 phone case. You see a nice photo, check two reviews, and click "Buy Now" in under three minutes. If it breaks, you shrug and move on.

Now imagine buying a $4,800 commercial espresso machine for a busy café. If it breaks on a Saturday morning, you lose hundreds of dollars in sales and angry customers walk out. Nobody buys that machine on impulse.

**Think of low-ticket ecommerce like grabbing a snack at a convenience store, and high-ticket ecommerce like hiring a contractor to renovate your kitchen.** You do not want a flashy "Hurry, 2 left!" countdown timer when renovating your kitchen. You want measurements, licenses, warranties, references, and a calm expert who answers your questions.

In **high-ticket** (items priced at $500 to $15,000+) and **B2B** (business-to-business) ecommerce, your job as a Conversion Rate Optimization (CRO) specialist changes completely. Instead of removing every piece of text to speed up an impulse click, you remove **uncertainty** so careful buyers feel safe saying yes.`,
        callout: {
          type: 'note',
          text: 'Key jargon defined: **PDP** means Product Detail Page. **CRO** means Conversion Rate Optimization (improving the percentage of visitors who take a desired action). **B2B** means Business-to-Business selling.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'What is the primary goal of a high-ticket ($1,500+) Product Detail Page compared to a $25 impulse product page?',
          options: [
            'Eliminate uncertainty with deep proof, specifications, and expert support paths',
            'Shorten the page to three bullet points so buyers click Buy Now faster',
            'Add countdown timers and flashing stock alerts to trigger immediate urgency',
            'Hide the price until the visitor creates a customer account',
          ],
          correctIndex: 0,
          explanation: 'High-ticket buyers face high financial and professional risk. They do not buy on impulse; they need complete technical details, clear risk reduction, and easy access to human expertise.',
          hint: 'Think about the kitchen contractor analogy: what makes you feel safe spending thousands of dollars?',
        },
      },
      {
        heading: 'How multi-stakeholder buying groups actually make decisions',
        body: `When a business buys expensive equipment, one person rarely makes the decision alone. Gartner research shows that a typical complex B2B buying group includes **6 to 10 decision-makers**, and buyers spend **only about 17% of their total buying journey** talking directly to suppliers (roughly 5–6% per vendor when comparing three options).

Most of the journey happens behind closed doors inside the buyer's company. Your website must win over three common roles, even when you never meet two of them:

- **The Researcher (Champion):** Searches online, shortlists 3–4 vendors, and needs downloadable specs to build an internal comparison sheet.
- **The Technical Evaluator (Engineer or Operations Manager):** Checks dimensions, voltage, compatibility, certifications, and maintenance rules.
- **The Finance Approver (CFO or Procurement):** Looks at total cost of ownership, warranty coverage, return terms, and payment options (such as Net 30 invoices or monthly financing).

**Worked Example — Mapping a $6,500 Commercial Cold-Plunge Tub Purchase (Illustrative Example):**
A boutique gym wants to buy two cold-plunge units ($6,500 each = $13,000 total).
- *Day 1:* The gym manager (Researcher) visits your PDP on a laptop and downloads a 2-page PDF Spec & ROI Sheet.
- *Day 5:* The facilities lead (Technical Evaluator) checks the PDF for electrical requirements (110V vs 220V), floor weight load, and UL electrical certification.
- *Day 12:* The owner (Finance Approver) checks the 3-year commercial warranty and sees "From $580/mo with commercial financing" or Net 30 invoice options.
- *Day 16:* The manager returns and books a 15-minute video walkthrough to confirm delivery clearance through a 36-inch doorway, then places the order.

Notice that if your PDP lacked the PDF spec sheet on Day 1, the gym manager would have silently moved to a competitor—and you would never know why.`,
        callout: {
          type: 'tip',
          text: 'Give your internal champion "pass-along ammunition": a clean one-click PDF Spec Sheet, a dimensional drawing, and a clear Warranty Summary they can attach to an internal Slack message or email.',
        },
        practice: {
          type: 'scenario',
          question: 'An operations manager loves your $4,200 industrial air purifier, but her finance director rejects the purchase because it feels "too risky." Which PDP addition directly helps the champion win finance approval?',
          options: [
            'A downloadable PDF Spec, Warranty & Cost-of-Ownership sheet plus clear commercial financing terms',
            'A pop-up spin-the-wheel offering 5% off if she buys in the next 10 minutes',
            'Removing the price from the page so the finance director cannot see it early',
            'Replacing the technical specs with lifestyle photos of happy office workers',
          ],
          correctIndex: 0,
          explanation: 'Finance approvers evaluate financial risk, warranty protection, and cash flow. Giving the internal champion a shareable PDF and financing terms equips them to defend the purchase internally.',
          hint: 'Ask yourself: what document can the operations manager forward to the finance director?',
        },
      },
      {
        heading: 'Information architecture for high-ticket PDPs',
        body: `**Information architecture** simply means how you organize and label information on a page so people can find answers without frustration.

According to Baymard Institute's UX research, **64% of ecommerce sites have poor or mediocre product specification sheets**, and **44% fail to show or link to return and replacement policies** directly in the main product page content. On a $30 shirt, shoppers forgive missing details. On a $3,000 machine, missing details cause immediate abandonment.

Follow this proven high-ticket PDP layout:
1. **Above the fold (top screen):** Clear product title with model number, high-resolution gallery plus a 60-second demo video, price alongside monthly financing breakdown, clear stock/lead time (e.g., *"Ships in 3–5 business days via freight"*), and dual CTAs.
2. **Feature Highlights (scannable summary):** The 4–6 most critical specs right near the top (power, dimensions, capacity, certifications) before the full table.
3. **Grouped Spec Table:** Organize specs into clean single-column groups (*Dimensions & Weight*, *Electrical & Power*, *Certifications*, *Included in Box*) using consistent units across every product.
4. **Downloads & Risk Reversal:** Direct links to the PDF Spec Sheet, CAD/dimensional drawing, Installation Manual, and Commercial Warranty terms.

**Worked Example — Before vs. After High-Ticket Spec Copy:**
- **Before (weak consumer style):** *"Built tough with commercial-grade steel! Super fast heating and easy to clean. Great for cafes and offices."*
- **After (high-ticket B2B style):**
  - **Boiler Capacity:** 11L dual insulated stainless steel (AISI 316L)
  - **Power Requirement:** 220V / 60Hz / 30A (NEMA L6-30P plug)
  - **Dimensions (W × D × H):** 31.5" × 21.2" × 20.8" (800 × 538 × 528 mm)
  - **Certifications:** UL Listed, NSF-4 Commercial Food Equipment
  - **Warranty:** 2-Year Parts & Labor Commercial Warranty ([Download PDF])`,
        callout: {
          type: 'warning',
          text: 'Never hide technical acronyms without explanation. If you list "IP65 Rated" or "NSF-4 Certified", add a short plain-English tooltip so non-technical procurement buyers immediately understand what it means.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Based on Baymard Institute UX guidelines, what is the best way to present 30 technical specifications on a high-ticket PDP?',
          options: [
            'Highlight the 4–6 key specs at the top, then group the rest into labeled single-column sections with consistent units',
            'Write all 30 specifications inside two narrative paragraphs to keep the page looking clean',
            'Put all 30 specs in a dense, ungrouped 4-column grid to save vertical space',
            'Remove the specs from the web page and only send them after the customer emails support',
          ],
          correctIndex: 0,
          explanation: 'Semantic grouping with key highlights up top and consistent units makes technical data scannable for both engineers and procurement buyers.',
          hint: 'How do you prevent a "wall of specs" while still giving full technical depth?',
        },
      },
      {
        heading: 'The hybrid funnel: self-serve checkout + consultative specialist',
        body: `Gartner's research uncovers a fascinating paradox in modern B2B buying: **more than 61% of B2B buyers prefer a rep-free digital experience** while researching, yet buyers who complete complex purchases *strictly* through unguided self-service report **significantly higher purchase regret**.

Why? Because buyers want to research on their own terms, *without* being ambushed by pushy cold callers—but right before spending $5,000+, many want a 10-minute sanity check with a real specialist to confirm fit, delivery, or setup.

That is why top-performing Shopify high-ticket stores use a **Hybrid Funnel** with two clear paths on the PDP:

1. **Primary CTA (Self-Serve):** \`Add to Cart\` or \`Buy Now\` — for confident buyers or repeat commercial customers who already know what they need.
2. **Secondary CTA (Consultative):** \`Book a 15-Min Specialist Video Call\` (using an embedded calendar like Calendly, Chili Piper, or HubSpot Meetings) or \`Ask an Engineer\`.

**Worked Example — Hybrid Funnel Revenue Math (Illustrative Example):**
Suppose a commercial lighting store gets **2,000 PDP visitors/month** on a **$2,500** LED fixture bundle.
- **Self-serve only:** 0.6% buy directly = 12 orders × $2,500 = **$30,000/month**.
- **Hybrid funnel (adding a secondary "15-Min Lighting Layout Check" CTA):**
  - 0.6% still buy self-serve = 12 orders ($30,000).
  - 2.0% of visitors who were unsure book a 15-minute specialist call = 40 calls.
  - 25% of those warm calls convert into orders = 10 extra orders × $2,500 = **+$25,000/month**.
- Total monthly revenue jumps from **$30,000 to $55,000** without buying a single extra ad click!`,
        callout: {
          type: 'shopify',
          text: 'On Shopify, keep your secondary consultative CTA styled as an outline button right below the primary Add to Cart button. Never let a chat widget cover your Add to Cart button on mobile.',
        },
        practice: {
          type: 'calculation',
          question: 'Illustrative scenario: A $3,000 commercial freezer PDP gets 1,000 monthly visitors. Direct checkout converts at 0.5%. You add a secondary "Book 15-Min Spec Check" button: 2% of visitors book a call, and 20% of booked calls buy. How much extra monthly revenue does the consultative path generate?',
          options: [
            '$12,000 (4 extra orders × $3,000)',
            '$15,000 (5 extra orders × $3,000)',
            '$6,000 (2 extra orders × $3,000)',
            '$60,000 (20 extra orders × $3,000)',
          ],
          correctIndex: 0,
          explanation: '2% of 1,000 visitors = 20 booked calls. 20% of 20 calls = 4 extra orders. 4 orders × $3,000 = $12,000 in additional monthly revenue.',
          hint: 'Calculate booked calls first (1,000 × 0.02), then multiply by the 20% close rate, then multiply by $3,000.',
        },
      },
      {
        heading: 'Common traps that silently kill high-ticket conversions',
        body: `Even experienced DTC (Direct-to-Consumer) marketers accidentally sabotage high-ticket stores when they copy-paste tactics from $40 impulse brands. Watch out for these four traps:

1. **Fake urgency and scarcity:** Putting a fake *"Only 2 left! Offer ends in 04:59!"* banner on a $4,000 medical or industrial product destroys credibility. Enterprise buyers see right through it and assume the vendor is untrustworthy.
2. **Mystery shipping and delivery rules:** High-ticket items often ship via **LTL freight** (Less-Than-Truckload pallet delivery). If you do not explain liftgate delivery, curbside vs. white-glove inside placement, and lead times on the PDP, buyers abandon at checkout out of fear of a logistical nightmare.
3. **Sticker shock without payment flexibility:** Showing only \`$6,400.00\` without mentioning monthly financing (e.g., Shop Pay Installments, Affirm, or B2B Net-30 terms) forces small businesses to pay out of immediate cash flow.
4. **Forcing a sales call for simple orders:** Do not hide the price and remove the Add to Cart button on standard, configurable items. Let self-serve buyers buy immediately while offering specialists as an *option*.`,
        callout: {
          type: 'warning',
          text: 'Baymard research found that pricing (26%), product availability (23%), and website experience (21%) are the top three reasons B2B buyers switch away from an online supplier.',
        },
        practice: {
          type: 'scenario',
          question: 'You audit a Shopify store selling $3,800 commercial standing desks. They have a countdown timer reading "Flash Sale Ends in 12 Minutes!" and no mention of pallet delivery or assembly. What should you fix first?',
          options: [
            'Remove the fake countdown timer and add clear freight delivery, assembly, lead time, and warranty details',
            'Shorten the countdown timer to 5 minutes to increase urgency even further',
            'Remove the price from the PDP and require everyone to call a phone number',
            'Delete the desk dimensions table so the page loads faster on mobile',
          ],
          correctIndex: 0,
          explanation: 'Fake urgency undermines enterprise trust, while missing delivery and assembly logistics leave huge unanswered questions for a heavy $3,800 item.',
          hint: 'What causes a business buyer to hesitate most on a heavy, expensive item?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Let's lock in the core lessons before you move on:

- **High-ticket = risk reduction, not impulse:** Buyers take weeks, involve 6–10 stakeholders in complex B2B deals, and fear making a costly mistake.
- **Equip the internal champion:** Provide downloadable PDF spec sheets, dimensional schematics, certifications, and clear warranty terms so researchers can win internal approval.
- **Structure specs for scanning:** Highlight top specs first, group the rest semantically in a single-column table, and keep units consistent.
- **Use a Hybrid Funnel:** Pair a self-serve \`Add to Cart\` CTA with a secondary consultative CTA (\`Book a 15-Min Specialist Call\`) so buyers get help without pressure.
- **Be transparent about logistics and payment:** Explain freight delivery, lead times, and financing or Net terms right on the PDP.

**Try it yourself (10-minute audit task):**
Pick any real ecommerce product priced over **$1,500** (for example, a commercial espresso machine, an electric cargo bike, or an industrial laser engraver). Open its PDP and grade it on four items:
1. Can you download a PDF spec sheet in one click?
2. Are delivery/freight terms and warranty clearly stated on the page?
3. Is monthly financing or Net-30 invoicing shown near the price?
4. Is there a secondary CTA to speak with a specialist?

Write down the 2 biggest gaps you find—that is your first high-ticket CRO hypothesis!`,
        practice: {
          type: 'multiple-choice',
          question: 'Which combination best represents a complete, high-converting high-ticket PDP?',
          options: [
            'Scannable grouped specs + downloadable PDF datasheet + clear freight/warranty terms + self-serve & specialist dual CTAs',
            'Short emotional story + countdown timer + single Buy Now button + hidden shipping terms',
            'Gated pricing behind a login wall + 20-field contact form + no product specifications',
            'Auto-playing background video + pop-up discount wheel + generic 5-star reviews',
          ],
          correctIndex: 0,
          explanation: 'Combining structured technical specs, shareable proof, logistics clarity, and dual self-serve/consultative paths addresses every stakeholder in the buying group.',
          hint: 'Look for the option that serves researchers, technical evaluators, and finance approvers together.',
        },
      },
    ],
    visualExample: {
      id: 'm19-l1-vis',
      badge: 'HIGH-TICKET PDP',
      title: 'High-Ticket Commercial Equipment PDP: Impulse Layout vs. Hybrid Consultative Layout',
      brandScenario: 'A Shopify store selling $4,200 commercial espresso machines to independent cafés and offices.',
      hypothesis: 'Replacing a bare consumer-style PDP with grouped technical specs, a downloadable PDF spec sheet, financing breakdown, and a secondary specialist call CTA will capture hesitant multi-stakeholder buyers.',
      visualType: 'b2b',
      metrics: [
        { label: 'Qualified Leads / Demo Calls', before: '0.4%', after: '2.1%', lift: '+425% (Illustrative)', isPositive: true },
        { label: 'PDP Bounce Rate', before: '68%', after: '44%', lift: '-24 pts (Illustrative)', isPositive: true },
        { label: 'Assisted + Direct Order Rate', before: '0.5%', after: '1.1%', lift: '+120% (Illustrative)', isPositive: true },
      ],
      baseline: {
        title: 'Consumer Impulse Layout',
        tag: 'HIGH FRICTION',
        description: 'Treats a $4,200 machine like a $30 gadget with vague copy, fake urgency, and zero stakeholder resources.',
        elements: [
          { label: 'HURRY! Only 2 left in stock — Sale ends in 08:14', type: 'alert', variant: 'danger' },
          { label: '$4,200.00', subtext: 'No financing or Net-30 terms shown', type: 'price', variant: 'neutral' },
          { label: 'Buy Now', type: 'button', variant: 'primary' },
          { label: 'Description: "Makes amazing espresso fast. Durable steel body."', type: 'text', variant: 'warning' },
        ],
        critiqueOrBenefits: [
          'Fake urgency destroys credibility with commercial buyers',
          'Missing voltage, dimensions, and UL/NSF certifications force visitors to leave',
          'No way to book a quick specialist check before spending $4,200',
        ],
      },
      optimized: {
        title: 'Hybrid Consultative High-Ticket PDP',
        tag: 'STAKEHOLDER READY',
        description: 'Pairs self-serve buying with scannable technical specs, financing clarity, and specialist booking.',
        elements: [
          { label: '$4,200.00  |  Or $365/mo commercial financing • Net-30 available', type: 'price', variant: 'success', highlight: true },
          { label: 'Key Specs: 220V/30A • 11L Dual Boiler • UL & NSF-4 Certified • Ships in 3–5 Days (Liftgate)', type: 'stat_card', variant: 'info' },
          { label: 'Add to Cart — Direct Checkout', type: 'button', variant: 'primary', highlight: true },
          { label: 'Book 15-Min Specialist Video Check  |  Download PDF Spec & Warranty Sheet', type: 'button', variant: 'success' },
        ],
        critiqueOrBenefits: [
          'Answers technical evaluator questions (voltage, certifications, freight) immediately',
          'Downloadable PDF equips the researcher to get finance approval internally',
          'Dual CTA captures both ready-to-buy customers and careful evaluators',
        ],
      },
      keyTakeaways: [
        'High-ticket buyers need clarity and reassurance, never fake countdown timers.',
        'Dual CTAs (Self-Serve + Specialist Call) close the gap between rep-free research and purchase confidence.',
        'Always display freight delivery terms, lead times, and financing options near the price.',
      ],
      developerNotes: 'Store key specs in Shopify Product Metafields (e.g., custom.voltage, custom.certifications, custom.spec_sheet_pdf) so every product renders a uniform, consistent spec table automatically.',
    },
    deepDive: {
      title: 'Architecting a Multi-Stakeholder B2B Buying Experience on Shopify',
      overview: 'Enterprise and high-ticket purchases rarely convert in a single session. By aligning your Shopify theme data architecture with Gartner’s 6 non-linear buying jobs—Problem Identification, Solution Exploration, Requirements Building, Supplier Selection, Validation, and Consensus Creation—you turn your PDP into an asynchronous sales engineer that works for the buyer’s entire committee.',
      realWorldScenario: 'A commercial kitchen supplier migrating to Shopify Plus noticed strong organic traffic to their $6,000+ refrigeration units, yet a 0.3% conversion rate and high support email volume asking basic clearance and electrical questions. After structuring metafield-driven spec tables, adding one-click PDF spec packets, surfacing liftgate freight terms, and placing a Calendly "15-Min Kitchen Fit Check" button under Add to Cart, inbound repetitive support tickets dropped while assisted commercial orders more than doubled.',
      technicalPlaybook: [
        'Audit your top 20 high-ticket SKUs and list the top 10 questions sales reps hear before a buyer commits (dimensions, power, compliance, lead time, warranty).',
        'Define structured Shopify Product Metafields (and Metaobjects for certifications/warranties) so every PDP displays uniform labels and units.',
        'Build a scannable "Key Specs" highlight bar above the fold and a semantically grouped single-column spec table below, plus a one-click PDF Spec Sheet download.',
        'Implement a Hybrid CTA stack: primary Add to Cart button + secondary outline button triggering a lightweight modal with a calendar embed (Calendly/HubSpot) passing the current SKU via URL parameters.',
        'Track micro-conversions in GA4 (spec_pdf_download, financing_modal_open, specialist_call_booked) alongside revenue so you can measure multi-session stakeholder progress.',
      ],
      clientPitchTip: 'Tell the merchant: "Right now, 99% of your high-ticket visitors leave without buying or telling us why. Adding a structured spec packet and a 15-minute specialist booking option lets us capture the careful buyers your ads already paid for."',
    },
    mistakes: [
      'Treating a $3,000 commercial product like a $20 impulse t-shirt with a short, vague description and fake countdown timers.',
      'Omitting downloadable spec sheets, dimensional schematics, freight delivery details, and warranty terms from the PDP.',
      'Forcing buyers into only one extreme—either self-serve only with no expert access, or hiding all prices behind a sales gate.',
    ],
    checklist: [
      'Surface top 4–6 critical specifications and lead/freight terms clearly on the PDP.',
      'Provide a one-click downloadable PDF Spec Sheet & Commercial Warranty packet.',
      'Display monthly financing or Net payment terms directly next to the gross price.',
      'Add a secondary "Book a 15-Min Specialist Call" CTA below the primary Add to Cart button.',
    ],
    furtherReading: [
      { title: 'Gartner: Optimize Websites to Support B2B Buying Journeys', url: 'https://www.gartner.com/en/documents/4862590' },
      { title: 'Nielsen Norman Group: B2B Website Usability', url: 'https://www.nngroup.com/articles/b2b-usability/' },
      { title: 'Baymard Institute: Ecommerce UX Research & Spec Sheet Benchmarks', url: 'https://baymard.com/blog' },
    ],
    simpleEnglish: {
      coreIdea: 'Expensive ($500+) and business purchases are careful group decisions, not quick impulse clicks—so your product page must remove doubt with clear facts, shareable PDFs, and easy access to a human expert.',
      simplifiedTerms: [
        {
          term: 'Multi-Stakeholder Buying Group',
          simpleMeaning: 'A group of several people at a company (like a researcher, an engineer, and a finance manager) who all have to agree before buying.',
          analogy: 'Like a family choosing a new car—one person checks safety, one checks trunk space, and one checks the monthly payment.',
        },
        {
          term: 'Hybrid Funnel',
          simpleMeaning: 'Giving visitors two choices on the product page: buy online right now, or book a short call with an expert first.',
          analogy: 'Like a store where you can use self-checkout if you are ready, or wave over a helpful specialist if you have questions.',
        },
        {
          term: 'Information Architecture',
          simpleMeaning: 'How you organize, group, and label information on a page so visitors can find answers quickly.',
          analogy: 'Like clear aisle signs in a hardware store so you find bolts in seconds instead of wandering around.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'High-ticket buying is like hiring a contractor, not grabbing a snack—buyers need proof and safety, not rush.' },
        { heading: 'How multi-stakeholder buying groups actually make decisions', simpleSummary: 'Business purchases involve multiple roles behind the scenes, so give the researcher shareable PDFs to convince their team.' },
        { heading: 'Information architecture for high-ticket PDPs', simpleSummary: 'Put key specs up top, group full technical tables cleanly, and show freight and warranty rules clearly.' },
        { heading: 'The hybrid funnel: self-serve checkout + consultative specialist', simpleSummary: 'Keep direct checkout for ready buyers, and add a secondary specialist call button to convert hesitant buyers.' },
        { heading: 'Common traps that silently kill high-ticket conversions', simpleSummary: 'Avoid fake countdown timers, mystery freight delivery, missing financing info, and gating simple prices.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Audit any $1,500+ product page for PDF specs, freight/warranty clarity, financing, and a specialist CTA.' },
      ],
      keyTakeaway: 'Win high-ticket conversions by removing risk for every person in the buying group—not by pushing fake urgency.',
    },
  },

  // =========================================================================
  // LESSON 2: Tiered Volume Pricing Tables & Quantity Discount Architecture in Liquid
  // =========================================================================
  {
    id: 'm19-l2',
    moduleId: 'module-19',
    slug: 'tiered-volume-pricing-tables-liquid',
    title: 'Tiered Volume Pricing Tables & Quantity Discount Architecture in Liquid',
    estimatedMinutes: 30,
    objectives: [
      'Explain the margin psychology behind tiered volume pricing and why visible price breaks raise Average Order Value (AOV).',
      'Choose correctly between native Shopify B2B Catalogs (quantity_price_breaks and quantity_rule) and Shopify Discount Functions.',
      'Build an interactive, clickable volume pricing table in Shopify Liquid and JavaScript that syncs with the quantity input.',
      'Surface real-time tier progress nudges inside the cart drawer so buyers add extra units to unlock savings.',
    ],
    videoSource: {
      title: 'How to Add Quantity Discounts and Tiered Pricing on Shopify for Higher AOV',
      embedUrl: 'https://www.youtube-nocookie.com/embed/B-EOQdEqkKk',
      channel: 'Ecom Mastery',
      duration: '14:04',
      description: 'Curated technical CRO masterclass from Ecom Mastery covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['How to Add Quantity Discounts and Tiered Pricing on Shopify for Higher AOV'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Have you ever walked into a warehouse club intending to buy one pack of coffee, noticed the shelf sign saying *"Buy 3, save 20%"*, and walked out with three packs?

Wholesale and bulk buyers think the exact same way—except their bonus is **unit margin** (the profit they keep on every item they resell or use). When a buyer sees a clear **tiered volume pricing table** right on the Product Detail Page, they immediately do the math: *"I planned to order 16 units, but if I order 20, my cost per unit drops by 15%!"*

**Think of a volume pricing table like a staircase with rewards on every landing.** If the staircase is hidden inside a PDF price list or only revealed after emailing a sales rep, buyers stay on the ground floor and order the minimum. When you put the staircase right next to the \`Add to Cart\` button—and make every step clickable—buyers happily climb to the next tier.

This single UI pattern lifts **Average Order Value (AOV)**—the average dollar amount spent per order—while rewarding your best bulk customers.`,
        callout: {
          type: 'note',
          text: 'Key jargon defined: **AOV** means Average Order Value. **MOQ** means Minimum Order Quantity (the smallest number of units a buyer is allowed to order). **Price Break** means the quantity threshold where the per-unit price drops.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why does showing a clickable volume pricing table directly on the PDP increase Average Order Value (AOV)?',
          options: [
            'Buyers see how close they are to a lower per-unit cost and increase their quantity to unlock the next tier',
            'It hides the single-unit price so buyers are forced to order in bulk',
            'It prevents buyers from comparing prices with other suppliers',
            'It removes the need for a cart or checkout page',
          ],
          correctIndex: 0,
          explanation: 'Visible price breaks motivate buyers to round up their order size to lower their per-unit cost and expand their margin.',
          hint: 'Think of the staircase analogy—what happens when buyers can clearly see the next landing?',
        },
      },
      {
        heading: 'The math of tiered volume pricing (protecting your margins)',
        body: `Before writing a single line of code, make sure your volume tiers make financial sense. A common beginner mistake is giving away so much discount that you lose profit on big orders.

Start with your **COGS** (Cost of Goods Sold—what it costs you to make or buy one unit) and check your **gross margin** at every tier.

**Worked Example — Wholesale Ceramic Mug Tiers (Illustrative Example):**
Suppose your landed COGS is **$4.00 per mug** and your standard wholesale price is **$10.00 per mug** (60% gross margin).

| Tier | Quantity | Unit Price | Discount | Profit / Unit | Total Order Revenue | Total Gross Profit |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Standard | 1–9 units | $10.00 | 0% | $6.00 | $50 (at 5 units) | $30.00 |
| Tier 1 | 10–24 units | $8.50 | 15% | $4.50 | $85 (at 10 units) | $45.00 |
| Tier 2 | 25–49 units | $7.50 | 25% | $3.50 | $187.50 (at 25 units) | $87.50 |
| Tier 3 | 50+ units | $6.50 | 35% | $2.50 | $325.00 (at 50 units) | $125.00 |

Look at what happens when a buyer who planned to buy **8 mugs** ($80 total, $48 profit) notices Tier 1 starts at **10 mugs** ($85 total):
- For just **$5 more**, they get **2 extra mugs**.
- You move more inventory in a single box (saving picking, packing, and shipping costs per unit).

Always check the **"cliff"**: make sure a buyer never pays *less* total money for *more* units unless you intentionally want that promotion, and ensure every tier stays safely above your minimum profit margin.`,
        callout: {
          type: 'tip',
          text: 'Show both the **new unit price** ($7.50/ea) AND the **percentage saved** (Save 25%). Procurement buyers compare unit prices, while business owners love seeing the percentage discount.',
        },
        practice: {
          type: 'calculation',
          question: 'Using the mug table above (COGS = $4.00/mug), a buyer jumps from 10 units ($8.50/ea) to 25 units ($7.50/ea). How much total gross profit do you earn on the 25-unit order?',
          options: [
            '$87.50',
            '$187.50',
            '$100.00',
            '$45.00',
          ],
          correctIndex: 0,
          explanation: 'At 25 units, unit price is $7.50 and COGS is $4.00, leaving $3.50 profit per unit. 25 × $3.50 = $87.50 total gross profit.',
          hint: 'Subtract COGS ($4.00) from the Tier 2 unit price ($7.50), then multiply by 25 units.',
        },
      },
      {
        heading: 'Shopify B2B Catalogs vs. Discount Functions (2026 architecture)',
        body: `In late 2026, there are **two clean, official ways** to power tiered volume pricing on Shopify. Choosing the right one depends on who is buying:

### Option A: Native Shopify B2B Catalogs (for logged-in wholesale accounts)
Shopify B2B lets you attach **Catalogs** (custom price lists) to specific B2B markets or company locations. (Basic, Grow, and Advanced plans allow up to 3 active catalog assignments across B2B markets; **Shopify Plus** unlocks unlimited catalogs assigned directly to individual company locations.)

Native B2B Catalogs automatically expose two Liquid objects on every product variant:
- \`variant.quantity_rule\`: enforces **min** (MOQ), **max**, and **increment** (e.g., must buy in cases of 6).
- \`variant.quantity_price_breaks\`: an array of volume tiers, each with \`minimum_quantity\` and \`price\`.

### Option B: Shopify Discount Function API (for open DTC / non-logged-in bulk buyers)
What if you want *any* visitor (not just logged-in B2B accounts) to get automatic volume discounts?
- Store the tier display data in a **Product Metafield** (or theme block) so your PDP can render the table.
- Enforce the actual discount on the backend using the **Shopify Discount Function API** (\`cart.lines.discounts.generate.run\`), which runs as compiled WebAssembly in under 5 milliseconds directly inside Shopify's checkout.

> **Important 2026 update:** Legacy **Shopify Scripts** (Ruby) and the Script Editor app were permanently shut down on **June 30, 2026**. Never use or recommend Shopify Scripts for volume discounts—always use Native B2B Catalogs or Shopify Functions.`,
        callout: {
          type: 'shopify',
          text: 'Remember: `variant.quantity_price_breaks` only populates when a B2B customer is logged in and assigned to a company location with a volume catalog. For regular DTC shoppers, it returns empty.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'A merchant on Shopify wants ALL regular retail visitors (without logging into a B2B company account) to receive automatic "Buy 5+ save 10%, Buy 10+ save 20%" discounts at checkout in late 2026. Which backend mechanism should they use?',
          options: [
            'Shopify Discount Function API (cart.lines.discounts.generate.run)',
            'Legacy Shopify Scripts in the Ruby Script Editor app',
            'Native B2B variant.quantity_price_breaks without any login',
            'JavaScript price editing on the PDP that only changes the HTML text',
          ],
          correctIndex: 0,
          explanation: 'Shopify Scripts shut down permanently on June 30, 2026, and native B2B quantity_price_breaks require a logged-in B2B company context. For open retail volume discounts, the Shopify Discount Function API is the official server-side solution.',
          hint: 'Which official Shopify backend API replaced Shopify Scripts for custom checkout discount logic?',
        },
      },
      {
        heading: 'Worked example: interactive clickable volume table in Liquid + JS',
        body: `A static table makes buyers manually type numbers into a tiny quantity box. A **clickable** volume pricing table lets buyers click any tier row to instantly fill the quantity input, highlight the active tier, and calculate their total savings.

Here is a clean, production-ready Shopify Liquid snippet using native \`quantity_rule\` and \`quantity_price_breaks\`, complete with active-row highlighting:`,
        code: `{% comment %} snippets/volume-pricing-table.liquid {% endcomment %}
{% assign current_variant = product.selected_or_first_available_variant %}
{% assign min_qty = current_variant.quantity_rule.min | default: 1 %}
{% assign step_qty = current_variant.quantity_rule.increment | default: 1 %}

{% if current_variant.quantity_price_breaks.size > 0 %}
  <div class="volume-pricing" id="VolumePricing" data-base-price="{{ current_variant.price }}">
    <div class="volume-pricing__header">
      <span>Quantity</span>
      <span>Unit Price</span>
      <span>Savings</span>
    </div>

    <div class="volume-pricing__rows" role="list">
      {% comment %} Base tier row {% endcomment %}
      <button
        type="button"
        class="volume-pricing__row is-active"
        data-min-qty="{{ min_qty }}"
        aria-pressed="true"
      >
        <span>{{ min_qty }}+ units</span>
        <span>{{ current_variant.price | money }}/ea</span>
        <span class="badge badge-neutral">Standard</span>
      </button>

      {% comment %} Volume discount rows from B2B catalog {% endcomment %}
      {% for price_break in current_variant.quantity_price_breaks %}
        {% assign savings_pct = current_variant.price
          | minus: price_break.price
          | times: 100.0
          | divided_by: current_variant.price
          | round
        %}
        <button
          type="button"
          class="volume-pricing__row"
          data-min-qty="{{ price_break.minimum_quantity }}"
          aria-pressed="false"
        >
          <span>{{ price_break.minimum_quantity }}+ units</span>
          <span>{{ price_break.price | money }}/ea</span>
          <span class="badge badge-success">Save {{ savings_pct }}%</span>
        </button>
      {% endfor %}
    </div>

    {% if step_qty > 1 %}
      <p class="volume-pricing__rule">
        Sold in case increments of {{ step_qty }} (minimum {{ min_qty }} units).
      </p>
    {% endif %}
  </div>
{% endif %}

<script>
(() => {
  const rows = Array.from(document.querySelectorAll('.volume-pricing__row'));
  const qtyInput = document.querySelector('form[action*="/cart/add"] input[name="quantity"]');
  if (!rows.length || !qtyInput) return;

  // Highlight whichever tier matches the current quantity
  function syncActiveTier(currentQty) {
    let activeRow = rows[0];
    rows.forEach((row) => {
      const min = parseInt(row.dataset.minQty, 10);
      if (currentQty >= min) activeRow = row;
    });
    rows.forEach((row) => {
      const isActive = row === activeRow;
      row.classList.toggle('is-active', isActive);
      row.setAttribute('aria-pressed', String(isActive));
    });
  }

  // Clicking a tier row updates the quantity input immediately
  rows.forEach((row) => {
    row.addEventListener('click', () => {
      const targetQty = parseInt(row.dataset.minQty, 10);
      qtyInput.value = targetQty;
      qtyInput.dispatchEvent(new Event('change', { bubbles: true }));
      syncActiveTier(targetQty);
    });
  });

  // Typing a new quantity also updates the highlighted tier
  qtyInput.addEventListener('change', () => {
    syncActiveTier(parseInt(qtyInput.value, 10) || 1);
  });
})();
</script>`,
        language: 'liquid',
        callout: {
          type: 'tip',
          text: 'Use `<button type="button">` instead of `<div>` for clickable tier rows so keyboard users and screen readers can select tiers easily.',
        },
        practice: {
          type: 'code',
          question: 'In the Liquid + JavaScript snippet above, why do we call `qtyInput.dispatchEvent(new Event("change", { bubbles: true }))` after setting `qtyInput.value = targetQty`?',
          options: [
            'So the theme’s existing quantity listeners (subtotal calculators, variant validation, and cart forms) know the value changed',
            'Because HTML inputs cannot store numbers unless a change event is dispatched',
            'To immediately submit the form and redirect the buyer to checkout',
            'To reload the entire product page from Shopify servers',
          ],
          correctIndex: 0,
          explanation: 'Changing an input’s `.value` via JavaScript does not automatically fire a `change` event. Dispatching it ensures other theme scripts react cleanly.',
          hint: 'What happens in a browser when JavaScript modifies an input value programmatically?',
        },
      },
      {
        heading: 'How the pros do it: cart drawer nudges & variant-switch syncing',
        body: `Building the PDP table is only half the win. Senior CRO engineers add two details that separate amateur setups from high-converting B2B stores:

1. **The "Next-Tier Nudge" in the Cart Drawer:**
   Suppose a buyer adds **18 units** to their cart, and your 20% discount starts at **20 units**. Show a small progress bar right under that cart line item:
   *"Add 2 more units to drop your unit price from $8.50 to $7.50 (save $38 on this line)!"*
   Include a one-click \`+ Add 2\` button right next to the message.

2. **Dynamic Variant-Switch Syncing:**
   In Shopify themes, clicking a different color or size swatch changes the active variant via JavaScript *without* reloading the page. If different variants have different price breaks or MOQs, your Liquid snippet will show stale numbers unless you re-render the volume pricing block using Shopify's **Section Rendering API** (\`?variant=VARIANT_ID&section_id=main-product\`) whenever the variant changes.

3. **Respecting Case Increments:**
   If a wholesale product ships in master cartons of 6 (\`variant.quantity_rule.increment = 6\`), set \`min="{{ min_qty }}"\` and \`step="{{ step_qty }}"\` on the quantity input so buyers never accidentally type \`7\` and hit a frustrating checkout error.`,
        callout: {
          type: 'warning',
          text: 'Never let a buyer add an invalid quantity (like 7 units when the increment is 6) only to fail at checkout. Enforce `min`, `max`, and `step` directly on the PDP and cart drawer inputs.',
        },
        practice: {
          type: 'scenario',
          question: 'A wholesale buyer selects Variant A (MOQ 10), then clicks a swatch for Variant B (MOQ 25, different price breaks). The volume pricing table still shows Variant A’s prices. What is the cleanest Shopify fix?',
          options: [
            'Re-fetch and swap the volume pricing section via Shopify’s Section Rendering API on variant change',
            'Force a full browser alert telling the customer to refresh the page manually',
            'Make every variant in the store use the exact same price and MOQ',
            'Hide the volume pricing table on all multi-variant products',
          ],
          correctIndex: 0,
          explanation: 'Shopify’s Section Rendering API returns fresh server-rendered Liquid HTML for the newly selected variant, keeping B2B quantity rules and price breaks 100% accurate.',
          hint: 'How do modern Shopify themes like Dawn update server-rendered Liquid blocks when a variant changes?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Here is your quick checklist for tiered volume pricing:

- **Make price breaks visible and clickable:** Never bury wholesale tiers in a PDF—put them next to \`Add to Cart\` and highlight the active tier dynamically.
- **Protect your unit margin:** Always model COGS and gross profit at every tier before publishing discounts.
- **Use modern 2026 Shopify architecture:** Use **Native B2B Catalogs** (\`variant.quantity_price_breaks\` & \`variant.quantity_rule\`) for logged-in B2B buyers, and the **Discount Function API** (\`cart.lines.discounts.generate.run\`) for open retail volume discounts.
- **Sync variants and cart nudges:** Update the table on variant change via Section Rendering, enforce \`min\`/\`step\` rules on inputs, and show "Add X more to unlock the next tier" inside the cart drawer.

**Try it yourself (10-minute margin & UX exercise):**
Take a product with a **$12.00 COGS** and **$30.00 single-unit price**:
1. Design 3 volume tiers (for example: 5+, 15+, 30+ units) where your gross margin never drops below 40%.
2. Calculate the exact "Add X more" cart nudge message for a customer who currently has **13 units** in their cart.
3. Verify whether each tier gives the buyer a clear, easy-to-understand percentage savings (like 10%, 20%, 30%).`,
        practice: {
          type: 'multiple-choice',
          question: 'A buyer has 18 units in their cart, and Tier 2 (20% off) unlocks at 20 units. Which cart drawer feature best converts that buyer into a Tier 2 order?',
          options: [
            'A line-item nudge saying "Add 2 more units to unlock 20% off" with a one-click "+2" button',
            'A generic sitewide banner saying "We offer wholesale discounts—email us for details"',
            'Waiting until the Thank You page to mention that 20 units would have been cheaper',
            'Automatically changing their cart from 18 to 20 units without asking',
          ],
          correctIndex: 0,
          explanation: 'Showing exact proximity to the next price break with a one-click action removes math friction while keeping the buyer in control.',
          hint: 'Which option makes unlocking the discount effortless without surprising the customer?',
        },
      },
    ],
    visualExample: {
      id: 'm19-l2-vis',
      badge: 'VOLUME PRICING UI',
      title: 'Static PDF Price List vs. Interactive Clickable Volume Table',
      brandScenario: 'A Shopify Plus packaging supplier selling custom shipping boxes to ecommerce brands.',
      hypothesis: 'Replacing a static PDF wholesale sheet with an interactive Liquid volume pricing table and cart drawer tier nudge will lift units per order and AOV.',
      visualType: 'pricing',
      metrics: [
        { label: 'Average Units / Order', before: '14 units', after: '26 units', lift: '+86% (Illustrative)', isPositive: true },
        { label: 'Average Order Value (AOV)', before: '$168', after: '$273', lift: '+62% (Illustrative)', isPositive: true },
        { label: 'Tier-Unlock Conversion', before: '12%', after: '39%', lift: '+27 pts (Illustrative)', isPositive: true },
      ],
      baseline: {
        title: 'Hidden Wholesale Pricing',
        tag: 'LOW AOV',
        description: 'Single unit price shown with a vague text note to download a PDF for bulk rates.',
        elements: [
          { label: '$12.00 / unit', subtext: 'Need bulk pricing? Email sales@brand.com for our PDF', type: 'price', variant: 'neutral' },
          { label: 'Quantity: [ 1 ]', type: 'variant', variant: 'neutral' },
          { label: 'Add to Cart', type: 'button', variant: 'primary' },
        ],
        critiqueOrBenefits: [
          'Buyers do not know discounts exist until they leave the page',
          'Manual typing creates friction when testing different order sizes',
          'No feedback in the cart when a buyer is 2 units away from a discount',
        ],
      },
      optimized: {
        title: 'Interactive Clickable Volume Table',
        tag: 'HIGH AOV',
        description: 'Native Liquid quantity_price_breaks rendered as clickable buttons with live active-tier highlight.',
        elements: [
          { label: '1–9 units  |  $12.00/ea  |  Standard', type: 'pill', variant: 'neutral' },
          { label: '10–24 units  |  $10.50/ea  |  Save 13%', type: 'pill', variant: 'info' },
          { label: '25+ units  |  $9.00/ea  |  Save 25% (Active)', type: 'pill', variant: 'success', highlight: true },
          { label: 'Cart Nudge: Add 2 more units to save $37.50!', type: 'alert', variant: 'success' },
        ],
        critiqueOrBenefits: [
          'One click fills the quantity input and updates the active tier highlight',
          'Clear unit price + savings percentage makes bulk value obvious',
          'Cart drawer nudge captures buyers who stop just short of a price break',
        ],
      },
      keyTakeaways: [
        'Clickable volume tables turn passive readers into larger-basket buyers.',
        'Always pair unit price with percentage saved so both procurement and owners see the value.',
        'Back up frontend tables with native B2B Catalogs or the Discount Function API.',
      ],
      developerNotes: 'Use `variant.quantity_price_breaks` and `variant.quantity_rule` for B2B Catalogs; for open DTC stores, pair product metafields with a Shopify Discount Function (`cart.lines.discounts.generate.run`).',
    },
    deepDive: {
      title: 'Dual-Mode Volume Pricing Architecture (B2B Catalogs + Discount Functions)',
      overview: 'Many scaling Shopify Plus brands run a blended storefront—serving both logged-in wholesale accounts (with custom negotiated price lists and case-pack rules) and open retail/prosumer buyers (who still buy in bulk). Designing a single Liquid component that gracefully renders native B2B `quantity_price_breaks` when present and falls back to metafield-driven Discount Function tiers for DTC visitors eliminates duplicate theme code.',
      realWorldScenario: 'A commercial cleaning supply store ran separate retail and wholesale Shopify stores, causing inventory sync bugs and double maintenance. They consolidated onto one Shopify Plus storefront using B2B Catalogs for 400+ corporate accounts (with Net-30 terms and case increments of 12) and a unified Discount Function (`cart.lines.discounts.generate.run`) for non-logged-in small business buyers. Average units per order rose sharply while engineering maintenance was cut in half.',
      technicalPlaybook: [
        'Audit your catalog to map which SKUs require case-pack increments (`quantity_rule.increment`) and minimum order quantities (`quantity_rule.min`).',
        'Configure Shopify B2B Catalogs and Price Lists via Admin or the `quantityPricingByVariantUpdate` GraphQL mutation for logged-in company locations.',
        'For non-B2B bulk buyers, deploy a Shopify Discount Function targeting `cart.lines.discounts.generate.run` (replacing any legacy Shopify Scripts retired on June 30, 2026).',
        'Build an accessible `<button>`-based volume table snippet in Liquid that syncs bidirectionally with the quantity input and refreshes via the Section Rendering API on variant change.',
        'Add a cart-drawer threshold progress component that reads the active tier rules and renders a one-click "+ Add X units" upsell when a line item is within 20% of the next price break.',
      ],
      clientPitchTip: 'Show the client a 30-day order histogram: point out how many orders land at 8–9 units right below a 10-unit break, and explain how a clickable PDP table + cart nudge captures that easy AOV lift.',
    },
    mistakes: [
      'Hiding wholesale volume discounts inside a downloadable PDF catalog instead of displaying them interactively on the PDP.',
      'Relying on deprecated Shopify Scripts (shut down June 30, 2026) instead of native B2B Catalogs or the Discount Function API.',
      'Forgetting to refresh the volume pricing table via the Section Rendering API when a buyer switches product variants.',
    ],
    checklist: [
      'Render volume pricing tiers as accessible, clickable buttons that update the quantity input.',
      'Highlight the currently active tier dynamically as the buyer changes quantity.',
      'Enforce `min`, `max`, and `increment` rules on both PDP and cart quantity inputs.',
      'Validate backend pricing with native Shopify B2B Catalogs or the Discount Function API (`cart.lines.discounts.generate.run`).',
    ],
    furtherReading: [
      { title: 'Shopify Dev: Liquid quantity_price_break Object', url: 'https://shopify.dev/docs/api/liquid/objects/quantity_price_break' },
      { title: 'Shopify Dev: Liquid quantity_rule Object', url: 'https://shopify.dev/docs/api/liquid/objects/quantity_rule' },
      { title: 'Shopify Dev: Discount Function API', url: 'https://shopify.dev/docs/api/functions/latest/discount' },
    ],
    simpleEnglish: {
      coreIdea: 'Putting a clear, clickable bulk-discount table right next to the Add to Cart button encourages buyers to order more units to unlock a lower price per item.',
      simplifiedTerms: [
        {
          term: 'Quantity Price Break',
          simpleMeaning: 'The exact number of items a customer must buy to unlock a cheaper price per item.',
          analogy: 'Like a movie theater snack deal where one popcorn is $8, but buying two drops the price to $6 each.',
        },
        {
          term: 'Quantity Rule (MOQ & Increment)',
          simpleMeaning: 'Rules that set the smallest order allowed (MOQ) and the pack size you must order in (like multiples of 6).',
          analogy: 'Like buying eggs by the dozen—you can buy 12 or 24, not 13.',
        },
        {
          term: 'Shopify Discount Function',
          simpleMeaning: 'Fast, modern custom discount code that runs safely on Shopify’s servers during checkout (replacing old Shopify Scripts).',
          analogy: 'Like an automatic cash register rule that applies the exact bulk discount in a split second with zero human error.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Visible volume pricing acts like a reward staircase that lifts Average Order Value.' },
        { heading: 'The math of tiered volume pricing (protecting your margins)', simpleSummary: 'Always check your cost per item (COGS) so every bulk tier stays profitable.' },
        { heading: 'Shopify B2B Catalogs vs. Discount Functions (2026 architecture)', simpleSummary: 'Use native B2B Catalogs for logged-in wholesale accounts and Discount Functions for open retail bulk discounts.' },
        { heading: 'Worked example: interactive clickable volume table in Liquid + JS', simpleSummary: 'Use accessible buttons in Liquid and a small script so clicking a tier fills the quantity box automatically.' },
        { heading: 'How the pros do it: cart drawer nudges & variant-switch syncing', simpleSummary: 'Show "Add X more to save" in the cart drawer and refresh tiers when buyers switch variants.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Design a 3-tier margin table and write a cart nudge for a buyer close to unlocking a discount.' },
      ],
      keyTakeaway: 'Make volume discounts impossible to miss, effortless to click, and backed by native Shopify B2B Catalogs or Discount Functions.',
    },
  },

  // =========================================================================
  // LESSON 3: Request for Quote (RFQ) & Consultative Lead Funnels on Shopify
  // =========================================================================
  {
    id: 'm19-l3',
    moduleId: 'module-19',
    slug: 'request-for-quote-rfq-consultative-funnels',
    title: 'Request for Quote (RFQ) & Consultative Lead Funnels on Shopify',
    estimatedMinutes: 25,
    objectives: [
      'Identify when a Request for Quote (RFQ) workflow beats standard credit-card checkout—and when it hurts conversions.',
      'Design a 2-step progressive RFQ form that captures commercial qualification data without causing massive form drop-off.',
      'Connect RFQ submissions cleanly to Shopify B2B Draft Orders, Price Locking, and Net Payment Terms.',
      'Set clear SLA (Service Level Agreement) expectations and automated confirmations to maximize quote-to-close rates.',
    ],
    videoSource: {
      title: 'How to Set Up a Request a Quote Workflow on Shopify | SP Request a Quote (RFQ)',
      embedUrl: 'https://www.youtube-nocookie.com/embed/iTr1DLuj7os',
      channel: 'Shopplaza',
      duration: '3:39',
      description: 'Curated technical CRO masterclass from Shopplaza covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['How to Set Up a Request a Quote Workflow on Shopify', 'SP Request a Quote (RFQ)'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine a university lab manager wants to order **$18,000 worth of lab benches** from your Shopify store. She clicks Checkout—and hits a wall. Her corporate credit card has a $5,000 daily limit, and her university's purchasing office requires a formal **Purchase Order (PO)** and **Net 30** invoice (meaning they pay within 30 days of delivery).

If your store only accepts credit cards at checkout, you just lost an $18,000 order—even though the customer was ready to buy!

**Think of a Request for Quote (RFQ) funnel like the "Commercial Desk" at a building supply store.** Regular shoppers pay at the front register. Contractors buying a truckload of lumber walk to the Commercial Desk, hand over their project list, and get a formal written quote with locked-in pricing, freight costs, and payment terms.

An **RFQ** (Request for Quote) lets business buyers build a list of products, share basic project details, and receive an official, locked-price quote they can submit to their finance team for approval.`,
        callout: {
          type: 'note',
          text: 'Key jargon defined: **RFQ** means Request for Quote. **PO** means Purchase Order (an official buyer document authorizing a purchase). **Net 30** means payment is due 30 days after the invoice date. **SLA** means Service Level Agreement (your promised response time).',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why do many $10,000+ B2B orders fail on a standard credit-card-only Shopify checkout?',
          options: [
            'Corporate credit card limits and procurement rules often require a formal written quote, Purchase Order (PO), and Net payment terms',
            'Shopify checkout does not support order totals above $5,000',
            'Business buyers never browse products on websites',
            'B2B buyers prefer waiting weeks for paper catalogs instead of using carts',
          ],
          correctIndex: 0,
          explanation: 'Many companies cap corporate cards and require formal quotes, PO numbers, freight estimates, and Net-30/Net-60 invoicing before releasing funds.',
          hint: 'Think about the university lab manager trying to spend $18,000.',
        },
      },
      {
        heading: 'When to use RFQ vs. direct checkout (the decision matrix)',
        body: `One of the biggest CRO mistakes in B2B is turning *every* product into "Request a Quote." Nielsen Norman Group research shows that unnecessarily gating prices behind sales forms frustrates buyers who just want to evaluate costs or place a quick order.

Use this simple decision rule:

| Scenario | Recommended Flow | Why |
| :--- | :--- | :--- |
| Standard SKU, under $2,500, parcel shipping | **Direct Checkout** | Fast, self-serve, zero sales team bottleneck. |
| Standard SKU, $2,500–$10,000, or bulk qty | **Hybrid: Direct Checkout + "Request Official Quote"** | Buyers with corporate cards buy now; PO/Net-30 buyers request a quote in 30 seconds. |
| Custom branding, fabrication, or LTL pallet freight | **Primary RFQ ("Add to Quote List")** | Final price depends on artwork, dimensions, or freight zip code. |

**Worked Example — Hybrid Cart-to-Quote Button:**
Instead of forcing buyers to re-type SKU numbers into a generic "Contact Us" form, let them use the normal Shopify cart! Inside the cart drawer, show:
- Primary button: \`Proceed to Checkout\`
- Secondary button: \`Save Cart as Official Quote (PDF / Net-30)\`

When they click the secondary button, your site automatically sends every item, variant, and quantity already in their cart—saving them 5 minutes of tedious typing.`,
        callout: {
          type: 'tip',
          text: 'Shopify B2B natively supports a **Checkout-to-Draft ("Submit for approval")** flow for logged-in company locations! The buyer goes through normal checkout, and Shopify saves it as a **Draft Order** with locked pricing for your team to review and approve.',
        },
        practice: {
          type: 'scenario',
          question: 'A store sells $400 standard barcode scanners (shipped by UPS) AND $14,000 custom-configured warehouse conveyor belts (shipped by freight). How should they set up checkout vs. RFQ?',
          options: [
            'Direct checkout (plus optional Save as Quote in cart) for scanners; primary Add to Quote workflow for custom conveyor belts',
            'Hide prices on both products and force everyone into a 15-field RFQ form',
            'Use credit-card-only checkout for both and ignore PO requests',
            'Remove the conveyor belts from the website completely',
          ],
          correctIndex: 0,
          explanation: 'Standard, easily shipped products convert best with self-serve checkout, while expensive custom/freight products need an RFQ flow to calculate accurate shipping and configuration.',
          hint: 'Match the buying path to the complexity and shipping requirements of each product.',
        },
      },
      {
        heading: '2-step progressive disclosure: cutting RFQ form drop-off',
        body: `Traditional B2B quote forms ask for 15–18 mandatory fields on one terrifying page: company address, tax ID, annual revenue, phone number, billing contact, shipping dock height, and more. Busy buyers see that wall of fields and close the tab.

Modern CRO replaces the wall of fields with **2-Step Progressive Disclosure**—showing only the easiest, lowest-threat project questions first, and asking for contact info only in Step 2:

- **Step 1 — Project Details (Low threat, 3 fields):**
  1. Quantity (pre-filled from PDP or cart)
  2. Target Timeline (\`Immediate\`, \`Within 30 Days\`, \`Budgeting / Exploring\`)
  3. Optional Notes or File Upload (e.g., logo file or floorplan)
- **Step 2 — Where should we send your official quote? (3 fields):**
  1. Work Email
  2. Company Name
  3. Shipping Postal Code / Country (for accurate freight calculation)
  *(Optional: Phone number—never make phone mandatory on an initial quote!)*

**Why this works:** Once a buyer completes Step 1, they have already invested 15 seconds of effort (a psychological principle called the **commitment and consistency effect**), so they are far more likely to finish Step 2. And you can collect tax IDs or billing details *after* they approve the quote.`,
        callout: {
          type: 'warning',
          text: 'Nielsen Norman Group emphasizes setting clear expectations on every sales form. Always state your exact response SLA right under the Submit button—for example: *"Official PDF quote emailed within 4 business hours. No unsolicited cold calls."*',
        },
        practice: {
          type: 'multiple-choice',
          question: 'In a 2-step progressive RFQ form, which fields belong in Step 1 vs. Step 2?',
          options: [
            'Step 1: Quantity, timeline, and optional project notes; Step 2: Work email, company name, and shipping postal code',
            'Step 1: Phone number, tax ID, and credit card; Step 2: Product quantity',
            'Put all 18 procurement fields in Step 1 so the buyer gets it over with',
            'Ask only for a phone number in Step 1 and never ask for an email address',
          ],
          correctIndex: 0,
          explanation: 'Starting with low-threat project details builds momentum before asking for personal contact info, dramatically reducing form abandonment.',
          hint: 'Which questions feel easiest and least intrusive for a buyer to answer first?',
        },
      },
      {
        heading: 'Worked example: lightweight RFQ submission + Shopify Draft Order handoff',
        body: `When a buyer submits your 2-step RFQ modal, keep them right on the storefront (never dump them onto a blank error page) and preserve their cart state.

On the backend, your app proxy endpoint creates a **Shopify Draft Order** (via the GraphQL Admin API \`draftOrderCreate\` mutation) and logs the lead in your CRM (like HubSpot or Salesforce). Because Shopify B2B Draft Orders support **Price Locking**, the quoted price stays protected even if your catalog prices change next week. You can also attach **Net 30 / Net 60 payment terms** or an upfront **deposit requirement** (on Shopify Plus) and send a one-click invoice link straight from Shopify Admin!`,
        code: `// Frontend: Submitting a 2-step RFQ modal while preserving cart items
async function submitQuoteRequest(formEl) {
  const formData = new FormData(formEl);

  // Pull current Shopify cart so the buyer does not re-type SKUs
  const cartRes = await fetch('/cart.js');
  const cart = await cartRes.json();

  const payload = {
    email: formData.get('work_email'),
    company: formData.get('company_name'),
    postalCode: formData.get('postal_code'),
    timeline: formData.get('timeline'),
    notes: formData.get('notes') || '',
    lineItems: cart.items.map((item) => ({
      variantId: item.variant_id,
      quantity: item.quantity,
      title: item.title,
    })),
  };

  try {
    const res = await fetch('/apps/quote-handler/api/rfq', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error('Quote submission failed');
    const data = await res.json();

    // Clear expectation + instant confirmation reference number
    showQuoteConfirmation({
      referenceId: data.draftOrderName, // e.g. "#D1042"
      message:
        'Quote request received! We emailed your summary and will send your official locked-price quote within 4 business hours.',
    });
  } catch (err) {
    showQuoteError(
      'We could not submit your quote right now. Please email quotes@brand.com or call (800) 555-0199.'
    );
  }
}`,
        language: 'javascript',
        callout: {
          type: 'shopify',
          text: 'Always return a confirmation reference number (like Draft Order `#D1042`) AND send an instant automated receipt email summarizing the requested items. Buyers forward that email to their boss immediately.',
        },
        practice: {
          type: 'code',
          question: 'In the JavaScript snippet above, why does `submitQuoteRequest` call `fetch("/cart.js")` before posting to `/apps/quote-handler/api/rfq`?',
          options: [
            'To automatically attach every variant and quantity already in the buyer’s Shopify cart so they do not have to re-type SKUs',
            'To immediately charge the customer’s credit card before sending the quote',
            'To empty the customer’s cart so they cannot check out normally',
            'Because Shopify requires `/cart.js` to validate email addresses',
          ],
          correctIndex: 0,
          explanation: 'Fetching `/cart.js` pulls the live line items straight into the RFQ payload, removing tedious manual data entry and creating an accurate Draft Order.',
          hint: 'Look at what `cart.items.map(...)` puts into `payload.lineItems`.',
        },
      },
      {
        heading: 'Common traps in B2B quote workflows',
        body: `Even a beautifully designed RFQ modal will fail to convert if the follow-up workflow breaks down. Avoid these four common traps:

1. **The "Black Hole" confirmation:** Showing a vague *"Thanks, we'll be in touch!"* with no timeline, no reference number, and no email copy. Buyers assume their form broke and request a quote from two competitors.
2. **Making phone numbers mandatory:** Many procurement managers research quotes during meetings or prefer email documentation for audit trails. Requiring a phone number triggers fear of aggressive cold calls and spikes abandonment.
3. **Slow quote turnaround:** In B2B, speed wins deals. If your team takes 4 days to email a PDF quote while a competitor sends a Shopify Draft Order invoice link in 2 hours, the competitor wins—even at a slightly higher price.
4. **Losing the cart session:** Never wipe the user's Shopify cart just because they submitted a quote request. Some buyers still decide to place a smaller sample or urgent order right away.`,
        callout: {
          type: 'tip',
          text: 'Use Shopify Flow or your CRM to route high-value RFQs (e.g., cart subtotal > $10,000) directly to a Slack alert channel so an account executive responds within 30 minutes.',
        },
        practice: {
          type: 'scenario',
          question: 'Your store’s RFQ form gets 120 opens per month, but only 15 people submit it. You notice the form has 14 fields on one screen, requires a phone number, and says "We will contact you soon." What change will have the biggest immediate impact?',
          options: [
            'Split into a 2-step form (6 total fields), make phone optional, and promise an exact response SLA (e.g., "Within 4 business hours")',
            'Add 4 more required fields to filter out low-quality leads',
            'Remove the Add to Cart button so visitors are forced to use the RFQ form',
            'Change the submit button color from blue to red',
          ],
          correctIndex: 0,
          explanation: 'Reducing friction with 2-step progressive disclosure, removing the mandatory phone barrier, and setting a clear response SLA directly address the top causes of RFQ abandonment.',
          hint: 'Which three friction points are making visitors close the form?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Let's review the RFQ playbook:

- **Match the flow to the order:** Keep direct checkout for standard items, offer Hybrid "Save Cart as Quote" for mid-to-high orders, and use primary RFQ for custom or freight-heavy projects.
- **Use 2-step progressive disclosure:** Ask easy project questions first (quantity, timeline, notes), then work email, company, and postal code in Step 2. Keep phone optional.
- **Auto-pull cart items:** Read \`/cart.js\` so buyers never re-type SKU numbers.
- **Close the loop with Shopify Draft Orders:** Lock pricing, apply Net payment terms or deposits, send instant receipt emails, and display an exact response SLA.

**Try it yourself (10-minute design task):**
Sketch the exact fields and button copy for a 2-step RFQ modal for a company selling **custom-printed retail display stands ($1,200–$15,000/order)**:
1. List your 3 fields for Step 1 and 3 fields for Step 2.
2. Write the microcopy under the Submit button stating your response SLA and reassuring the buyer about privacy/no cold calls.
3. Write the confirmation message that appears after submission.`,
        practice: {
          type: 'multiple-choice',
          question: 'Which native Shopify B2B feature protects a quoted price on a Draft Order even if the merchant updates catalog prices before the buyer pays?',
          options: [
            'Draft Order Price Locking',
            'Theme CSS caching',
            'Standard retail discount codes',
            'Browser localStorage',
          ],
          correctIndex: 0,
          explanation: 'Shopify B2B Draft Orders lock product pricing when created or submitted, ensuring the customer’s quoted price does not unexpectedly change when catalog prices update.',
          hint: 'Think about the Shopify B2B feature designed specifically to honor negotiated quotes.',
        },
      },
    ],
    visualExample: {
      id: 'm19-l3-vis',
      badge: 'RFQ FUNNEL UX',
      title: '16-Field Static Contact Form vs. 2-Step Cart-to-Quote Modal',
      brandScenario: 'A Shopify Plus industrial shelving brand handling $3,000–$25,000 warehouse orders.',
      hypothesis: 'Replacing a 16-field generic quote page with a 2-step progressive modal triggered from the cart drawer will sharply increase quote completion rate.',
      visualType: 'b2b',
      metrics: [
        { label: 'RFQ Form Completion Rate', before: '14%', after: '41%', lift: '+27 pts (Illustrative)', isPositive: true },
        { label: 'Avg Time to Submit Quote', before: '4m 20s', after: '0m 48s', lift: '-82% (Illustrative)', isPositive: true },
        { label: 'Quote-to-Order Close Rate', before: '18%', after: '31%', lift: '+13 pts (Illustrative)', isPositive: true },
      ],
      baseline: {
        title: '16-Field Quote Wall',
        tag: 'HIGH DROP-OFF',
        description: 'Forces buyers to leave the cart, manually type SKU numbers, enter mandatory phone & tax ID, with no response timeline.',
        elements: [
          { label: 'Please enter all 16 required fields (SKU list, Tax ID, Phone, Billing Address...)', type: 'alert', variant: 'danger' },
          { label: 'Submit Inquiry', type: 'button', variant: 'neutral' },
          { label: 'Confirmation: "Thank you. Someone will reach out eventually."', type: 'text', variant: 'warning' },
        ],
        critiqueOrBenefits: [
          'Manual SKU entry wastes buyer time and causes typos',
          'Mandatory phone number triggers cold-call anxiety',
          'No SLA leaves buyers unsure when—or if—they will hear back',
        ],
      },
      optimized: {
        title: '2-Step Progressive Cart-to-Quote',
        tag: 'LOW FRICTION',
        description: 'Pre-fills cart line items automatically, uses 2 short steps, and creates a price-locked Shopify Draft Order.',
        elements: [
          { label: '3 Cart Items Pre-Loaded ($8,450 est.) — No re-typing required', type: 'stat_card', variant: 'info' },
          { label: 'Step 1 of 2: Timeline + Optional File Upload → Step 2: Work Email, Company & Zip', type: 'progress', variant: 'success', highlight: true },
          { label: 'Get My Official PDF Quote (4-Hour Response SLA • No Cold Calls)', type: 'button', variant: 'primary', highlight: true },
          { label: 'Instant Draft Order #D1042 Emailed + Net-30 Terms Ready', type: 'badge', variant: 'success' },
        ],
        critiqueOrBenefits: [
          'Pre-loading `/cart.js` cuts submission time under 1 minute',
          '2-step flow feels effortless and respects buyer privacy',
          'Shopify Draft Order locks pricing and enables one-click Net-30 invoicing',
        ],
      },
      keyTakeaways: [
        'Never make buyers re-type SKUs that are already sitting in their Shopify cart.',
        '2-step progressive disclosure beats single-page walls of fields every time.',
        'Always promise—and hit—a concrete quote turnaround SLA.',
      ],
      developerNotes: 'Use a Shopify App Proxy (`/apps/...`) to authenticate requests and call the Admin GraphQL `draftOrderCreate` mutation, attaching the company location and payment terms template automatically.',
    },
    deepDive: {
      title: 'End-to-End RFQ to Shopify B2B Draft Order & CRM Pipeline',
      overview: 'An RFQ button is only as profitable as the operational pipeline behind it. Connecting your storefront’s 2-step RFQ modal directly to Shopify B2B Draft Orders and your CRM eliminates manual copy-pasting, locks negotiated pricing, and lets buyers convert approved quotes into paid Net-30 or deposit-backed orders with one click.',
      realWorldScenario: 'A commercial audio equipment store received 60+ quote emails per week via a plain contact form. Reps spent 20 minutes per quote manually looking up SKUs and formatting Word documents, leading to a 48-hour average delay. After launching a Cart-to-Quote modal that auto-generated Shopify B2B Draft Orders via GraphQL and pushed instant Slack alerts to reps, average quote turnaround dropped to 90 minutes and monthly quoted revenue closed jumped significantly.',
      technicalPlaybook: [
        'Add a secondary "Request Official Quote" trigger inside both the PDP (for single-SKU bulk inquiries) and the Cart Drawer (pulling all line items via `/cart.js`).',
        'Build a 2-step modal capturing timeline/notes first, then work email, company name, and postal code—with phone strictly optional.',
        'Route the payload through a Shopify App Proxy to a backend service that calls `draftOrderCreate` (locking line-item prices) and tags the draft with the buyer’s timeline.',
        'Trigger an immediate transactional confirmation email containing the Draft Order reference number, itemized summary, and stated SLA (e.g., 4 business hours).',
        'Configure Shopify B2B payment terms (Net 15/30/60 or % deposit on Shopify Plus) on the Draft Order so the rep simply clicks "Send invoice" and the buyer pays or approves via a secure checkout link.',
      ],
      clientPitchTip: 'Ask the merchant: "How many hours does it currently take your team to send a formal quote, and how many quotes go cold waiting?" Framing RFQ optimization around speed-to-quote makes the ROI immediately obvious.',
    },
    mistakes: [
      'Requiring phone numbers and 15+ procurement fields on the very first quote inquiry step.',
      'Failing to send an instant automated confirmation email with a reference number and clear response SLA.',
      'Replacing direct checkout with an RFQ button on standard, low-complexity products that buyers prefer to purchase self-serve.',
    ],
    checklist: [
      'Use 2-step progressive disclosure on all RFQ modals (project details first, contact info second).',
      'Pre-load cart items automatically via `/cart.js` so buyers never re-type SKUs.',
      'State an exact quotation turnaround SLA (e.g., "Within 4 business hours") right next to the Submit button.',
      'Preserve the buyer’s active Shopify cart session after quote submission and route quotes to price-locked Draft Orders.',
    ],
    furtherReading: [
      { title: 'Shopify Help: Creating B2B Orders Using Draft Orders', url: 'https://help.shopify.com/en/manual/b2b' },
      { title: 'Shopify Help: B2B Payment Terms & Deposits', url: 'https://help.shopify.com/en/manual/b2b/payment-terms' },
      { title: 'Nielsen Norman Group: B2B Website Usability', url: 'https://www.nngroup.com/articles/b2b-usability/' },
    ],
    simpleEnglish: {
      coreIdea: 'A Request for Quote (RFQ) flow lets business buyers turn their cart into an official, locked-price quote in under a minute—without hitting credit card limits or facing a 16-field form.',
      simplifiedTerms: [
        {
          term: 'Progressive Disclosure',
          simpleMeaning: 'Showing only a few easy questions at a time instead of dumping every form field on the screen at once.',
          analogy: 'Like a friendly waiter asking "What would you like to drink?" first, instead of demanding your drink, starter, main, and dessert order in one breath.',
        },
        {
          term: 'Shopify Draft Order',
          simpleMeaning: 'An unpaid order saved in Shopify Admin where you can lock custom prices, attach Net-30 terms, and email a checkout invoice link.',
          analogy: 'Like an official written estimate from a mechanic that holds your price until you say "Go ahead."',
        },
        {
          term: 'Service Level Agreement (SLA)',
          simpleMeaning: 'A clear promise telling the customer exactly how fast you will respond (for example, within 4 business hours).',
          analogy: 'Like a pizza tracker telling you "Delivered in 30 minutes" instead of saying "It will arrive sometime."',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Big business orders often need written quotes, POs, and Net-30 terms—not just credit cards.' },
        { heading: 'When to use RFQ vs. direct checkout (the decision matrix)', simpleSummary: 'Keep direct checkout for simple items, hybrid Cart-to-Quote for mid/bulk orders, and RFQ for custom/freight orders.' },
        { heading: '2-step progressive disclosure: cutting RFQ form drop-off', simpleSummary: 'Ask 3 easy project questions first, then 3 contact fields in Step 2, and keep phone optional.' },
        { heading: 'Worked example: lightweight RFQ submission + Shopify Draft Order handoff', simpleSummary: 'Auto-load `/cart.js` into your quote payload and create a price-locked Shopify Draft Order.' },
        { heading: 'Common traps in B2B quote workflows', simpleSummary: 'Avoid vague confirmations, mandatory phone fields, slow follow-ups, and wiping the user’s cart.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Design a 2-step RFQ modal and SLA microcopy for a custom high-ticket product.' },
      ],
      keyTakeaway: 'Turn carts into locked-price quotes in two short steps, and always promise a fast, clear response time.',
    },
  },

  // =========================================================================
  // LESSON 4: Trust Seals, Social Proof & Risk Mitigation for Enterprise Buyers
  // =========================================================================
  {
    id: 'm19-l4',
    moduleId: 'module-19',
    slug: 'trust-seals-social-proof-high-ticket-buyers',
    title: 'Trust Seals, Social Proof & Risk Mitigation for Enterprise Buyers',
    estimatedMinutes: 25,
    objectives: [
      'Distinguish between amateur consumer clip-art badges and authoritative enterprise trust credentials.',
      'Apply Baymard’s "perceived security" and encapsulation principles to high-ticket forms and checkouts.',
      'Replace generic 5-star reviews with verifiable B2B case study cards and transparent negative-review responses.',
      'Surface corporate accountability signals (real address, direct phone, warranties, and compliance marks) where buyers look for them.',
    ],
    videoSource: {
      title: 'How to Use Social Proof to Increase Conversions on Shopify',
      embedUrl: 'https://www.youtube-nocookie.com/embed/Z8dpnF1fajg',
      channel: 'Growth Suite',
      duration: '56:50',
      description: 'Curated technical CRO masterclass from Growth Suite covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['How to Use Social Proof to Increase Conversions on Shopify'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Suppose you are hiring a pilot to fly your company team across the ocean. Would you feel safer if the pilot wore a shiny sticker that said *"100% Safe Flying Guaranteed!"*—or if you saw their official FAA commercial license, 12,000 logged flight hours, and maintenance inspection records?

That is the exact difference between **consumer trust badges** and **enterprise trust credentials**.

When a consumer buys a $25 gadget, a simple padlock icon might feel reassuring. When a purchasing manager spends **$8,000 of their company's budget**, their professional reputation is on the line. If they buy from a shady website, they do not just lose money—they could lose their job.

Low-resolution clip-art badges saying *"100% Safe Checkout!"* or fake *"Verified Secure"* ribbons actually **lower** trust with B2B buyers because they look amateurish. Enterprise buyers look for **verifiable, third-party proof**: real regulatory certifications, recognizable peer clients, crystal-clear warranties, and a real company they can call on the phone.`,
        callout: {
          type: 'note',
          text: 'Key jargon defined: **FUD** means Fear, Uncertainty, and Doubt—the mental barriers that stop a buyer from clicking purchase. **Social Proof** means evidence that other credible people or organizations trust and use your product.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why do generic homemade "100% Safe Checkout!" clip-art badges often hurt conversions on high-ticket B2B stores?',
          options: [
            'They lack third-party authority and look amateurish to professional buyers risking company budgets',
            'They violate Shopify’s Terms of Service and disable the Add to Cart button',
            'Enterprise buyers do not care about website security at all',
            'They automatically slow down checkout servers by 10 seconds',
          ],
          correctIndex: 0,
          explanation: 'Professional buyers evaluate vendor credibility carefully. Homemade clip-art badges signal a low-budget or untrustworthy operation, whereas third-party compliance marks and verified credentials build real confidence.',
          hint: 'Think of the pilot analogy: a homemade sticker vs. an official license.',
        },
      },
      {
        heading: 'The 4 pillars of enterprise trust (what actually moves the needle)',
        body: `Research from Baymard Institute and Nielsen Norman Group (NN/g) shows that high-value buyers look for four concrete pillars of proof:

1. **Third-Party Compliance & Industry Certifications:**
   Display crisp, high-resolution **SVG** (Scalable Vector Graphic) marks for real standards that apply to your industry—such as **UL Listed** (electrical safety), **CE Certified** (European conformity), **ISO 9001** (quality management), **NSF** (food safety), **FDA-Registered**, or **SOC 2** (data security for SaaS/connected hardware). Link them to downloadable certificate PDFs whenever possible!
2. **Perceived Security & Visual Encapsulation:**
   Baymard's checkout studies show that **roughly 19% of users abandon checkout** because they do not trust a site with their payment details. Users judge security *locally* based on visual cues: wrapping sensitive payment, PO, or billing fields inside a distinct bordered/shaded container with recognized security icons (like Shop Pay, Visa/Mastercard, or recognized SSL seals) measurably lowers anxiety.
3. **Structured Commercial Warranty & Return Clarity:**
   Remember Baymard's finding: **44% of sites fail to show or link to return/replacement policies** in the main PDP content. Put a clear *"2-Year Commercial Warranty • 30-Day Hassle-Free Replacement"* summary—with a link to the full warranty PDF—right near the price and CTA.
4. **Human & Corporate Accountability (NN/g Guideline):**
   Never hide behind an anonymous chatbot. Show a **real physical headquarters address**, a **direct phone number with business hours**, and an authentic **About Us** page showing your real team, warehouse, or factory.

**Worked Example — Trust Bar Audit (Before vs. After):**
- **Before:** Blurry PNG row: \`[100% Safe!] [Best Quality!] [Fast Shipping!] [Money Back!]\`
- **After:** Crisp SVG credential bar right below the CTA:
  - \`UL & NSF-4 Certified\` *(View Certificate)*
  - \`Authorized US Distributor • 3-Year Commercial Warranty\`
  - \`Questions? Call Our Engineers: (800) 555-0199 (Mon–Fri 8am–6pm EST)\``,
        callout: {
          type: 'warning',
          text: 'Never display a certification mark (like UL, ISO, or FDA) or a client logo unless you have verifiable compliance or written permission. False claims create serious legal liability and destroy brand reputation.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'According to Baymard Institute research on "perceived security," how should sensitive payment or PO billing inputs be designed?',
          options: [
            'Visually encapsulated inside a distinct bordered or shaded container with recognized security cues',
            'Styled identically to generic newsletter signup fields with no visual distinction',
            'Surrounded by five different homemade clip-art "100% Safe" ribbons',
            'Hidden inside a pop-up window with no HTTPS lock icon',
          ],
          correctIndex: 0,
          explanation: 'Users judge security locally on a page. Visual encapsulation (distinct border/background) paired with recognized security cues signals that sensitive fields are protected.',
          hint: 'What visual design pattern tells a user’s brain "this specific area is safe"?',
        },
      },
      {
        heading: 'Upgrading social proof: from "Great product!" to B2B Case Study Cards',
        body: `On a $20 candle store, a 5-star review from *"Sarah M. — Smells amazing!"* works great. On a $7,500 commercial centrifuge or industrial 3D printer, *"John D. — Great product, arrived fast!"* does almost nothing.

Why? Because enterprise buyers want **peer validation**—proof that *"an organization like mine solved a problem like mine and got measurable results."*

Replace generic reviews with **Case Study Proof Cards** right on the PDP:

**Worked Example — Before vs. After Social Proof:**
- **Before (generic consumer review):**
  > ★★★★★ *"Awesome machine, works really well and shipping was quick!" — Mike T.*
- **After (B2B Case Study Proof Card):**
  > **Apex Medical Laboratories (14 Testing Sites)**
  > *"We standardized on 14 of these centrifuge units across our regional labs. Calibration downtime dropped by 42% in the first 6 months, and the 2-year swap warranty eliminated our maintenance backlog."*
  > — **Dr. Elena Rostova**, Director of Lab Operations *(Verified Commercial Client)*

**Pro tip on negative reviews:** Baymard found that **89% of ecommerce sites fail to respond to negative reviews**. In B2B, a calm, technical vendor response to a 3-star review (*"Thanks for flagging the 220V adapter note—we now include the NEMA adapter free in every box and updated our spec sheet"*) actually **increases** buyer trust because it proves your support team stands behind the product.`,
        callout: {
          type: 'tip',
          text: 'Pair your client logo strip with short, verifiable context (e.g., *"Trusted by 140+ University Labs, Hospitals & Commercial Kitchens"*), and link logos to 1-page PDF case studies whenever possible.',
        },
        practice: {
          type: 'scenario',
          question: 'A 3-star review on your $2,800 commercial dehumidifier says: "Works great, but the drain hose was 2 feet too short for our basement setup." What is the highest-trust B2B response?',
          options: [
            'Post a transparent public reply thanking them, noting the exact included hose length (6 ft), and linking to the 15 ft extension kit',
            'Delete the 3-star review immediately so the product stays at 5.0 stars',
            'Ignore the review completely so you do not draw attention to it',
            'Reply defensively saying the buyer should have measured better',
          ],
          correctIndex: 0,
          explanation: 'A helpful, transparent response to constructive criticism proves responsive support and actually helps future buyers order the right accessory the first time. (And a perfect 5.0 rating with zero nuance can even look fake!)',
          hint: 'What does a purchasing manager want to see if something minor goes wrong after delivery?',
        },
      },
      {
        heading: 'Worked example: accessible enterprise trust & compliance snippet in Liquid',
        body: `Here is how to structure a clean, fast-loading **Enterprise Credentials & Warranty Strip** in Shopify Liquid using product metafields—so every SKU shows its exact, truthful certifications without bloated third-party badge apps:`,
        code: `{% comment %} snippets/enterprise-trust-bar.liquid {% endcomment %}
{% assign certs = product.metafields.custom.certifications.value %}
{% assign warranty_pdf = product.metafields.custom.warranty_pdf.value %}

<section class="enterprise-trust" aria-label="Certifications and commercial warranty">
  {% if certs != blank %}
    <ul class="enterprise-trust__certs">
      {% for cert in certs %}
        <li class="enterprise-trust__item">
          <span class="enterprise-trust__badge" aria-hidden="true">✓</span>
          <span>{{ cert }}</span>
        </li>
      {% endfor %}
    </ul>
  {% endif %}

  <div class="enterprise-trust__guarantees">
    <p>
      <strong>Commercial Warranty:</strong>
      {{ product.metafields.custom.warranty_summary | default: '2-Year Parts & Labor Coverage' }}
      {% if warranty_pdf != blank %}
        — <a href="{{ warranty_pdf.url }}" target="_blank" rel="noopener">Download Warranty PDF</a>
      {% endif %}
    </p>
    <p>
      <strong>Direct Engineering Support:</strong>
      <a href="tel:+18005550199">(800) 555-0199</a> (Mon–Fri, 8am–6pm EST) •
      <a href="mailto:engineering@brand.com">engineering@brand.com</a>
    </p>
  </div>
</section>`,
        language: 'liquid',
        callout: {
          type: 'shopify',
          text: 'Using Shopify Metafields (`product.metafields.custom.certifications`) ensures you never accidentally show "FDA Registered" or "UL Listed" on a product that does not actually hold that certification.',
        },
        practice: {
          type: 'code',
          question: 'Why is pulling certifications from `product.metafields.custom.certifications` safer than hardcoding a static row of UL/CE/ISO badges into `main-product.liquid`?',
          options: [
            'It ensures each SKU only displays the specific certifications it genuinely holds, preventing inaccurate compliance claims',
            'Shopify Liquid does not allow static HTML inside `main-product.liquid`',
            'Metafields automatically apply for UL certification on your behalf',
            'Hardcoded badges cannot be styled with CSS',
          ],
          correctIndex: 0,
          explanation: 'Different SKUs in a catalog often have different certifications and warranty lengths. Metafields keep every product page 100% accurate and compliant.',
          hint: 'What happens if you sell both UL-listed electrical units and non-electrical accessories in the same store?',
        },
      },
      {
        heading: 'Common traps that break enterprise credibility',
        body: `Watch out for these subtle trust-breakers when auditing high-ticket Shopify stores:

1. **The "Ghost Company" footer:** No physical street address, a generic \`@gmail.com\` contact address, and only a contact form with no phone number. Enterprise buyers immediately suspect a fly-by-night dropshipper.
2. **Unverifiable logo walls:** Slapping Amazon, NASA, or Google logos on your homepage because one employee once bought a $100 accessory on a personal card. If a buyer asks for a reference and you cannot back it up, trust evaporates.
3. **Password-gated warranties and return terms:** Hiding warranty coverage or RMA (Return Merchandise Authorization) rules behind a customer login forces buyers to assume the worst.
4. **Over-cluttering the Buy Box:** Pasting 12 badges around the Add to Cart button creates visual noise. Pick the **3 strongest credentials** (e.g., primary safety certification, warranty term, and direct support number) and place detailed case studies further down the page.`,
        callout: {
          type: 'note',
          text: 'Key jargon defined: **RMA** means Return Merchandise Authorization—the formal process businesses use to return or repair defective commercial equipment.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Which footer/header detail most strongly signals to a B2B buyer that a vendor is a legitimate, accountable company?',
          options: [
            'A real physical headquarters/warehouse address, branded domain email, and direct phone number with business hours',
            'A Gmail address and an automated chatbot with no phone number',
            'A pop-up claiming "1,402 people are viewing this item right now!"',
            'Hiding the About Us and Contact pages so visitors stay on the PDP',
          ],
          correctIndex: 0,
          explanation: 'Nielsen Norman Group research confirms that transparent corporate details (real address, direct phone, branded email, and authentic About Us info) are foundational trust signals for high-value buyers.',
          hint: 'What proves there is a real, reachable organization behind the website?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Let's recap how to build rock-solid enterprise trust:

- **Ditch amateur clip-art:** Replace generic "100% Safe" ribbons with verifiable third-party compliance marks (UL, CE, ISO, NSF, SOC 2) tied accurately to each SKU via metafields.
- **Encapsulate sensitive inputs:** Use clean visual borders and recognized security cues around payment and billing forms to boost perceived security.
- **Upgrade social proof:** Feature structured **B2B Case Study Proof Cards** with organization names, reviewer titles, and concrete operational outcomes—and respond professionally to negative reviews.
- **Be visibly accountable:** Display real physical addresses, direct phone numbers, business hours, and downloadable warranty PDFs without gating them.

**Try it yourself (10-minute rewrite task):**
Take this weak consumer review on a $3,500 commercial label printer:
*"★★★★★ Fast delivery and works great! — Dave"*
Rewrite it into a template for a **B2B Case Study Proof Card** by listing the 4 exact questions you would email a happy commercial customer to collect a powerful, verifiable quote (hint: company type/size, problem before buying, measurable result, and reviewer's real name + job title).`,
        practice: {
          type: 'multiple-choice',
          question: 'Which element makes a B2B Case Study Proof Card dramatically more persuasive than a standard 5-star review?',
          options: [
            'Specific company context, a measurable operational outcome, and the reviewer’s real name, title, and organization',
            'Using ALL CAPS and extra exclamation marks to sound excited',
            'Hiding the reviewer’s company name and industry to keep it mysterious',
            'Displaying 50 identical one-word "Great!" reviews in a row',
          ],
          correctIndex: 0,
          explanation: 'B2B buyers want peer validation from recognizable, similar organizations showing concrete business outcomes.',
          hint: 'What helps a buyer think, "A company just like mine solved the exact same problem"?',
        },
      },
    ],
    visualExample: {
      id: 'm19-l4-vis',
      badge: 'ENTERPRISE TRUST',
      title: 'Generic Consumer Trust Badges vs. Verifiable Enterprise Credentials',
      brandScenario: 'A Shopify store selling $6,800 laboratory centrifuges to hospitals and universities.',
      hypothesis: 'Replacing clip-art trust badges and generic 5-star reviews with SKU-specific compliance marks, a downloadable warranty PDF, and a verifiable B2B case study card will increase quote and order conversion.',
      visualType: 'social_proof',
      metrics: [
        { label: 'Checkout / RFQ Initiation', before: '1.8%', after: '3.2%', lift: '+78% (Illustrative)', isPositive: true },
        { label: 'Trust-Related Support Emails', before: '42/mo', after: '15/mo', lift: '-64% (Illustrative)', isPositive: true },
        { label: 'Time on PDP', before: '1m 10s', after: '2m 45s', lift: '+136% (Illustrative)', isPositive: true },
      ],
      baseline: {
        title: 'Amateur Consumer Trust Signals',
        tag: 'LOW CREDIBILITY',
        description: 'Clip-art security ribbons, anonymous reviews, and no phone number or warranty documentation.',
        elements: [
          { label: '100% SAFE CHECKOUT • BEST QUALITY • GUARANTEED!', type: 'badge', variant: 'danger' },
          { label: '★★★★★ "Great product, fast shipping!" — Mike T.', type: 'text', variant: 'warning' },
          { label: 'Contact: support@gmail.com (No phone or address listed)', type: 'alert', variant: 'danger' },
        ],
        critiqueOrBenefits: [
          'Homemade badges trigger skepticism from institutional buyers',
          'Generic reviews provide zero proof of technical reliability',
          'Missing phone, address, and warranty terms signal a high-risk vendor',
        ],
      },
      optimized: {
        title: 'Verifiable Enterprise Proof Stack',
        tag: 'INSTITUTIONAL TRUST',
        description: 'SKU-accurate compliance marks, downloadable warranty PDF, named peer case study, and direct engineering phone line.',
        elements: [
          { label: 'ISO 9001 • UL Listed • CE Certified (View Certificates)', type: 'badge', variant: 'success', highlight: true },
          { label: '2-Year Commercial Swap Warranty • Download Full Warranty PDF', type: 'pill', variant: 'info' },
          { label: 'Case Study: Apex Medical Labs cut calibration downtime 42% across 14 sites — Dr. E. Rostova, Lab Director', type: 'stat_card', variant: 'success', highlight: true },
          { label: 'Speak to Lab Engineering: (800) 555-0199 • Boston, MA HQ', type: 'text', variant: 'info' },
        ],
        critiqueOrBenefits: [
          'Third-party regulatory marks validate safety and compliance immediately',
          'Named peer case study gives procurement concrete ROI proof',
          'Direct phone + US HQ address prove institutional accountability',
        ],
      },
      keyTakeaways: [
        'Enterprise trust comes from verifiable third-party proof, not homemade clip-art.',
        'Bind compliance badges and warranty PDFs to Shopify Product Metafields for accuracy.',
        'Always display real contact details and respond transparently to negative reviews.',
      ],
      developerNotes: 'Render compliance icons as crisp inline SVGs (not blurry PNGs) and store certificate PDFs in Shopify Files linked via `file_reference` metafields.',
    },
    deepDive: {
      title: 'Designing an Enterprise Risk-Mitigation Layer Across Your Storefront',
      overview: 'In high-ticket and B2B ecommerce, trust is not a single badge—it is an architecture that spans the header (direct phone and support hours), the PDP (metafield-backed compliance certificates, warranty PDFs, and peer case studies), the review section (transparent technical vendor replies), and checkout (encapsulated payment/PO fields with recognized security signals).',
      realWorldScenario: 'An industrial air-filtration supplier had strong Google Ads traffic but lost buyers right before checkout. Session recordings showed users clicking "About Us" and "Warranty" and bouncing when they found a 2-sentence generic bio and no physical address. After publishing a detailed facility page with real team photos, adding UL/HEPA certification PDFs via Shopify metafields, and placing 3 named manufacturing case studies on top PDPs, overall conversion rate rose noticeably and average deal size increased.',
      technicalPlaybook: [
        'Audit every page to remove low-resolution clip-art trust badges and replace them with crisp SVG third-party compliance marks backed by Shopify metafields.',
        'Create a dedicated Shopify Metaobject for "B2B Case Studies" (company name, industry, metric achieved, quote, reviewer name/title, logo) and attach relevant studies to matching PDPs.',
        'Publish downloadable Commercial Warranty & RMA Policy PDFs directly in the PDP Buy Box area—never behind a login gate.',
        'Add transparent corporate accountability signals in the header/footer: direct phone number, business hours, branded domain email, and physical headquarters/warehouse address.',
        'Establish a weekly process to post calm, technically helpful public replies to any 1-to-3-star reviews, turning objections into proof of responsive support.',
      ],
      clientPitchTip: 'Tell the client: "Your product is built to commercial standards, but your website’s trust signals still look like a $20 dropshipping store. Upgrading to verifiable compliance marks and named case studies lets your brand command its true enterprise price."',
    },
    mistakes: [
      'Pasting low-resolution generic clip-art ("100% Safe Checkout") on high-ticket product pages.',
      'Listing client logos or regulatory certifications without permission or SKU-level verification.',
      'Hiding warranty coverage, RMA return policies, or human contact details behind logins or anonymous chatbots.',
    ],
    checklist: [
      'Render crisp SVG compliance marks backed by SKU-level Shopify Product Metafields.',
      'Place a clear warranty summary and downloadable warranty PDF directly on the PDP.',
      'Feature named B2B Case Study Proof Cards with measurable outcomes and reviewer titles.',
      'Display a direct phone number, business hours, branded email, and physical address in the header/footer.',
    ],
    furtherReading: [
      { title: 'Baymard Institute: Perceived Security & Trust UX Research', url: 'https://baymard.com/blog' },
      { title: 'Nielsen Norman Group: B2B Website Usability & Credibility', url: 'https://www.nngroup.com/articles/b2b-usability/' },
      { title: 'Shopify Help: Using Metafields for Custom Product Data', url: 'https://help.shopify.com/en/manual/custom-data/metafields' },
    ],
    simpleEnglish: {
      coreIdea: 'Business buyers spending thousands of dollars ignore fake "100% Safe" stickers—they trust real third-party certifications, clear warranties, named peer case studies, and a real company they can call.',
      simplifiedTerms: [
        {
          term: 'Perceived Security',
          simpleMeaning: 'How safe a specific part of a webpage feels to a user based on clean borders, shading, and recognized security logos.',
          analogy: 'Like a bank teller window with clean glass and an official bank logo—it immediately feels safer than handing cash to someone at a folding table.',
        },
        {
          term: 'Compliance Certification',
          simpleMeaning: 'Official approval from an independent testing organization (like UL, CE, or ISO) proving a product meets strict safety or quality rules.',
          analogy: 'Like a restaurant’s official health inspection grade in the front window—it means an outside expert checked it, not just the owner.',
        },
        {
          term: 'Case Study Proof Card',
          simpleMeaning: 'A short, real story on your product page naming a real business customer, their problem, and the exact result they got.',
          analogy: 'Like a neighbor showing you their lower electric bill after installing solar panels—much stronger than "Looks nice!"',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Enterprise buyers risk their reputation, so they need official credentials rather than clip-art badges.' },
        { heading: 'The 4 pillars of enterprise trust (what actually moves the needle)', simpleSummary: 'Focus on third-party certifications, visually encapsulated payment fields, clear warranties, and real corporate contact info.' },
        { heading: 'Upgrading social proof: from "Great product!" to B2B Case Study Cards', simpleSummary: 'Show named peer outcomes and reply helpfully to negative reviews to prove great support.' },
        { heading: 'Worked example: accessible enterprise trust & compliance snippet in Liquid', simpleSummary: 'Use Shopify Product Metafields so every SKU displays only its true certifications and warranty PDF.' },
        { heading: 'Common traps that break enterprise credibility', simpleSummary: 'Avoid ghost-company footers, unverified logos, hidden warranties, and cluttered buy boxes.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Design a 4-question outreach template to turn happy commercial buyers into powerful Case Study Proof Cards.' },
      ],
      keyTakeaway: 'Replace homemade trust stickers with verifiable third-party credentials, named peer case studies, and transparent human accountability.',
    },
  },

  // =========================================================================
  // LESSON 5: High-Ticket Sample & Demo Booking Workflows
  // =========================================================================
  {
    id: 'm19-l5',
    moduleId: 'module-19',
    slug: 'high-ticket-sample-demo-booking-workflows',
    title: 'High-Ticket Sample & Demo Booking Workflows',
    estimatedMinutes: 25,
    objectives: [
      'Design a paid or credited physical sample kit workflow that converts skeptical researchers into high-ticket buyers.',
      'Calculate sample-to-order unit economics and Customer Acquisition Cost (CAC) payback.',
      'Automate post-delivery sample follow-ups using Shopify Flow’s Order Delivered trigger and Klaviyo.',
      'Implement a low-friction live demo booking flow that passes product context directly to your sales specialist.',
    ],
    videoSource: {
      title: 'Conversion Rate Optimization for High-Ticket Dropshipping: The Complete CRO Guide',
      embedUrl: 'https://www.youtube-nocookie.com/embed/XIpKSDWwG1o',
      channel: 'Ecommerce Paradise | High Ticket Dropshipping',
      duration: '28:15',
      description: 'Curated technical CRO masterclass from Ecommerce Paradise | High Ticket Dropshipping covering real-world heuristics, implementation blueprints, and optimization frameworks.',
      topics: ['Conversion Rate Optimization for High', 'Ticket Dropshipping: The Complete CRO Guide'],
    },
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Would you order **$12,000 of custom architectural tile**, **500 branded corporate hoodies**, or **$8,000 of acoustic wall panels** just by looking at photos on a phone screen?

Almost nobody would! Screens distort colors, cannot show fabric weight, and cannot prove build quality. When a buyer cannot touch a physical product—or see a complex machine running live—their brain hits the brakes.

**Think of a sample kit or live video demo like a test drive at a car dealership.** Almost nobody buys a $40,000 car without sitting in the driver's seat first. The test drive is not a "cost"—it is the single strongest step in the sales funnel!

In high-ticket and wholesale ecommerce, **Micro-Commitments**—small, low-risk first steps like ordering a **$15 Credited Sample Box** or booking a **15-Minute Live Video Demo**—turn nervous window-shoppers into warm, committed buyers.`,
        callout: {
          type: 'note',
          text: 'Key jargon defined: **Micro-Commitment** means a small, easy "yes" (like ordering a $15 sample) that builds trust before a big "yes" (like a $5,000 order). **CAC** means Customer Acquisition Cost.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why do physical sample boxes and live video demos dramatically improve conversions for high-ticket materials and equipment?',
          options: [
            'They remove sensory and technical uncertainty with a low-risk first step before the buyer commits thousands of dollars',
            'They replace the need for product photos and descriptions on the website',
            'They generate enough profit on $15 sample boxes alone to replace full-size orders',
            'They stop buyers from ever asking questions about shipping or warranties',
          ],
          correctIndex: 0,
          explanation: 'Screens cannot convey texture, weight, true color, or real-world performance. A low-risk sample or demo lets buyers verify quality firsthand before placing a large order.',
          hint: 'Think about the car dealership test-drive analogy.',
        },
      },
      {
        heading: 'Sample-to-order economics: free vs. nominal fee with 100% credit',
        body: `Should your sample kit be **100% free** or cost a **nominal fee** (like $15–$25, credited back toward their first full order)?

For most Shopify stores, **"Paid Nominal Fee + 100% Credit"** beats "Completely Free" for two reasons:
1. **Filters out freebie hunters:** A $15 fee (with free shipping) stops casual browsers who have no real project, protecting your fulfillment budget.
2. **Creates a psychological loop:** Offering *"$15 Sample Kit — Includes a $15 Credit Toward Any Order Over $500"* gives buyers a built-in financial reason to come back and redeem their credit!

**Worked Example — Sample Box Unit Economics (Illustrative Example):**
Suppose you sell architectural acoustic panels (average full order = **$4,000**, gross margin = **50%** = **$2,000 profit**).
- You sell a **Sample Swatch Box** for **$20** (your cost for swatches + box + shipping = **$22**, so your net sample cost is only **$2**).
- **100 commercial buyers** order the Sample Box this month (net sample cost = 100 × $2 = **$200**).
- **20% of sample buyers** (20 buyers) convert into a full $4,000 order within 45 days (illustrative conversion rate).
- Full-order revenue: 20 × $4,000 = **$80,000**.
- Full-order gross profit: 20 × $2,000 = **$40,000** (minus $400 in redeemed $20 credits and $200 net sample cost = **$39,400 net gross profit**!).

Even if your sample-to-order conversion rate were half as high (10%), the math is still overwhelmingly profitable. Always track **Sample-to-Order Conversion Rate** as a core KPI!`,
        callout: {
          type: 'tip',
          text: 'Include a crisp printed card *inside* the physical sample box showing the buyer’s exact $15–$20 credit code, a QR code linking straight back to the collection, and your specialist’s direct phone/email.',
        },
        practice: {
          type: 'calculation',
          question: 'Illustrative scenario: A flooring store sells 80 Sample Boxes at $15 each (costing $20 each to produce and ship, so net cost is $5/box). If 15% of sample buyers place a $5,000 order (at 40% gross margin, before crediting the $15 fee), how many full orders are generated and what is the total full-order revenue?',
          options: [
            '12 orders and $60,000 in revenue',
            '15 orders and $75,000 in revenue',
            '8 orders and $40,000 in revenue',
            '12 orders and $24,000 in revenue',
          ],
          correctIndex: 0,
          explanation: '15% of 80 sample buyers = 12 full orders. 12 orders × $5,000 = $60,000 in full-order revenue (with $24,000 gross profit before the small sample cost and credit).',
          hint: 'Multiply 80 × 0.15 to get the number of orders, then multiply by $5,000 for revenue.',
        },
      },
      {
        heading: 'Automating post-delivery sample follow-up (Shopify Flow + Klaviyo)',
        body: `Here is where most stores leave half their money on the table: they ship a sample box and **never follow up**—or worse, they trigger a "How do you like your sample?" email 3 days after the order was *placed*, while the box is still sitting on a UPS truck!

Because standard Shopify-to-Klaviyo integrations natively sync \`Fulfilled Order\` (shipped) rather than actual carrier delivery, the pro setup uses **Shopify Flow** to bridge the gap:

1. **Shopify Flow Trigger:** Select **Order Delivered** (or *Fulfillment Event Delivered*) and add a condition checking that the order contains a product tagged \`sample-kit\`.
2. **Shopify Flow Action:** Call the **Klaviyo → Track an Event** action, sending a custom metric named \`Sample Kit Delivered\` along with \`{{ order.email }}\`, \`{{ order.name }}\`, and the sample product title.
3. **Klaviyo Follow-Up Sequence:**
   - **Wait 2 days** after \`Sample Kit Delivered\` (giving them time to open the box and show their team).
   - **Email 1 (Day 2 after delivery):** Plain-text check-in from a real specialist: *"Did your swatches arrive safely? Here is your $20 credit code (valid on orders $500+) + a link to book a quick 10-min project sizing check."*
   - **Email 2 (Day 7 after delivery):** Share a relevant B2B case study and remind them their $20 sample credit is ready to use.
   - **Conditional Split:** Exit the flow automatically as soon as the buyer places a full order!`,
        callout: {
          type: 'shopify',
          text: 'Create your sample kit as a dedicated Shopify product (or variant) tagged `sample-kit`. That makes it effortless to trigger Shopify Flow, issue an automatic credit code, and exclude sample orders from your regular AOV reporting!',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why should your automated sample follow-up sequence trigger off Shopify Flow’s "Order Delivered" event instead of "Order Placed" or "Order Fulfilled"?',
          options: [
            'So the check-in email arrives 2–3 days after the buyer physically holds the sample, rather than while it is still in transit',
            'Because Klaviyo cannot send emails unless Shopify Flow is installed',
            'Because "Order Placed" does not include the customer’s email address',
            'To delay the follow-up email by at least 30 days',
          ],
          correctIndex: 0,
          explanation: 'Shipping times vary by region. Triggering off actual delivery ensures your specialist’s email lands right when the physical sample is sitting on the buyer’s desk.',
          hint: 'Think about how awkward it feels to get a "How do you like your sample?" email before the box even arrives.',
        },
      },
      {
        heading: 'Worked example: context-aware demo & sample CTA in Liquid',
        body: `When a product is too big or complex to ship as a $15 swatch (like a $9,000 laser cutter or commercial oven), your micro-commitment is a **15-Minute Live Video Demo**.

The biggest friction point in demo booking is making the buyer explain *which product* they were just looking at. Pass the product title and SKU automatically into your booking URL using Liquid so your specialist walks into the call 100% prepared:`,
        code: `{% comment %} snippets/high-ticket-micro-commitments.liquid {% endcomment %}
{% assign sample_product = product.metafields.custom.sample_kit.value %}
{% assign current_variant = product.selected_or_first_available_variant %}

<div class="micro-commitments">
  {% comment %} Path 1: Paid, 100% Credited Sample Kit (if assigned to this SKU) {% endcomment %}
  {% if sample_product != blank %}
    <div class="micro-commitments__card">
      <p class="micro-commitments__title">Want to feel the quality first?</p>
      <p class="micro-commitments__desc">
        Order our {{ sample_product.price | money }} Sample Box (Free Shipping — credited 100% toward your first order over $500).
      </p>
      <form method="post" action="/cart/add">
        <input type="hidden" name="id" value="{{ sample_product.selected_or_first_available_variant.id }}">
        <button type="submit" class="btn btn--secondary">
          Add Sample Box — {{ sample_product.price | money }}
        </button>
      </form>
    </div>
  {% endif %}

  {% comment %} Path 2: Live Video Demo with SKU auto-passed via URL params {% endcomment %}
  {% assign encoded_title = product.title | url_encode %}
  {% assign encoded_sku = current_variant.sku | default: current_variant.id | url_encode %}
  <div class="micro-commitments__demo">
    <a
      href="https://calendly.com/your-brand/15min-product-demo?a1={{ encoded_title }}&a2={{ encoded_sku }}"
      target="_blank"
      rel="noopener"
      class="btn btn--outline"
    >
      Book a 15-Min Live Video Demo
    </a>
    <span class="micro-commitments__note">See it running live • Zero pressure</span>
  </div>
</div>`,
        language: 'liquid',
        callout: {
          type: 'tip',
          text: 'Never bury sample kits on a separate hidden page. Placing a one-click "Add Sample Box" button directly on the main product page captures buyers right at the moment they wonder about material quality.',
        },
        practice: {
          type: 'code',
          question: 'In the Liquid snippet above, why do we append `?a1={{ encoded_title }}&a2={{ encoded_sku }}` to the Calendly demo booking URL?',
          options: [
            'To automatically pre-fill the product name and SKU into the booking form so the buyer does not re-type it and the specialist arrives prepared',
            'To automatically charge the buyer for the product when they book a demo',
            'Because Shopify Liquid refuses to render external links without query parameters',
            'To hide the booking page from Google Search',
          ],
          correctIndex: 0,
          explanation: 'Passing URL parameters pre-populates the booking context, reducing form friction for the buyer and helping the specialist prepare the exact machine or spec sheet before the call.',
          hint: 'Look at the two variables passed in the query string: `encoded_title` and `encoded_sku`.',
        },
      },
      {
        heading: 'Common traps in sample & demo workflows',
        body: `Avoid these four mistakes that waste sample inventory and kill demo show-up rates:

1. **Treating sample orders like low-priority support tickets:** A buyer who just paid $15 for your swatches is one of your hottest sales leads! Ship samples via fast 2-day shipping—if a sample takes 12 days to arrive, the buyer has already chosen a faster competitor.
2. **Polluting your main AOV analytics:** If you mix hundreds of $15 sample orders into your main Shopify revenue reports, your store's Average Order Value will look artificially low. Always tag sample orders (\`sample-kit\`) and segment them separately in GA4 and Shopify Analytics.
3. **Long questionnaires before ordering a sample:** Do not force a buyer to fill out a 12-question survey just to buy a $15 sample box. Let them check out in 30 seconds, then learn about their project during your post-delivery follow-up.
4. **No reminder before a live demo:** Send an automated calendar invite plus a 2-hour email/SMS reminder with a 1-click video link and a 3-bullet agenda so busy commercial buyers actually show up.`,
        callout: {
          type: 'warning',
          text: 'Always set an expiration or minimum order threshold (e.g., *"Valid for 60 days on orders $500+"*) on your sample credit discount code so it creates gentle, honest momentum toward the full purchase.',
        },
        practice: {
          type: 'scenario',
          question: 'A luxury tile store launches a $15 Sample Box on Shopify. Sample sales boom, but the marketing director panics because the store’s overall AOV dropped from $2,400 to $950. What is the real issue?',
          options: [
            'Low-dollar sample orders are mixed into the main AOV report—they should be segmented out by product tag so full-order AOV and Sample-to-Order conversion are tracked separately',
            'The sample box is hurting full-size tile sales and should be deleted immediately',
            'They should raise the sample box price to $2,400 to fix AOV',
            'Shopify Analytics cannot track orders under $50 accurately',
          ],
          correctIndex: 0,
          explanation: 'Blending $15 micro-commitment orders with $2,400 full orders drags down the blended average. Segmenting sample orders lets you track true full-order AOV and Sample-to-Order conversion rate cleanly.',
          hint: 'What happens mathematically to an average when you add lots of $15 transactions to a list of $2,400 transactions?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Let's wrap up Module 19 with the key takeaways from Sample & Demo Workflows:

- **Offer a low-risk micro-commitment:** Paid nominal-fee sample boxes (100% credited toward a full order) filter out freebie hunters and give buyers physical confidence.
- **Trigger follow-ups on delivery, not purchase:** Connect **Shopify Flow's Order Delivered** trigger to **Klaviyo** so your specialist's check-in lands 2 days after the box arrives in the buyer's hands.
- **Pass product context into demos:** Pre-fill product title and SKU into your video demo booking link so buyers do not repeat themselves.
- **Track Sample-to-Order conversion separately:** Tag sample products so they never distort your main AOV, and ship samples fast!

**Try it yourself (10-minute workflow blueprint):**
Imagine you are advising a Shopify store selling **$3,500 commercial acoustic office booths**:
1. Decide which micro-commitment fits best: a **$20 Material Swatch Box** (fabric + wood finish samples), a **15-Min Live Video Tour**, or **both**—and explain why in 2 sentences.
2. Outline a 3-touch post-delivery Klaviyo follow-up sequence (timing + core message of each email) triggered by \`Sample Kit Delivered\`.`,
        practice: {
          type: 'multiple-choice',
          question: 'Which metric best measures whether your high-ticket Sample Box program is actually driving business growth?',
          options: [
            'Sample-to-Full-Order Conversion Rate and net gross profit from converted full orders',
            'Total number of free samples shipped regardless of whether anyone buys later',
            'Blended storewide AOV including $15 sample boxes',
            'Homepage bounce rate',
          ],
          correctIndex: 0,
          explanation: 'A sample program succeeds when sample recipients convert into profitable full-size orders—not just when lots of sample boxes ship out.',
          hint: 'What is the ultimate goal of giving someone a test drive?',
        },
      },
    ],
    visualExample: {
      id: 'm19-l5-vis',
      badge: 'MICRO-COMMITMENT FUNNEL',
      title: 'All-or-Nothing $4,000 Purchase vs. Credited Sample Box + Delivery Follow-Up',
      brandScenario: 'A Shopify store selling $4,000 commercial acoustic wall panels to offices and recording studios.',
      hypothesis: 'Adding a one-click "$20 Sample Box (100% Credited Toward Your Order)" directly on the PDP and triggering a post-delivery Klaviyo check-in will convert hesitant researchers into full-order customers.',
      visualType: 'pdp',
      metrics: [
        { label: 'Sample Kit Order Rate', before: '0%', after: '4.5%', lift: 'New Lead Pool (Illustrative)', isPositive: true },
        { label: 'Sample-to-Full-Order Rate', before: 'N/A', after: '22%', lift: 'High-Intent Close (Illustrative)', isPositive: true },
        { label: 'Total Full-Order Conversion', before: '0.4%', after: '1.1%', lift: '+175% (Illustrative)', isPositive: true },
      ],
      baseline: {
        title: 'All-or-Nothing Checkout',
        tag: 'HIGH ANXIETY',
        description: 'Forces visitors to spend $4,000 sight-unseen with no way to feel material quality or see a live demo.',
        elements: [
          { label: 'Acoustic Wall System — $4,000.00', type: 'price', variant: 'neutral' },
          { label: 'Add to Cart ($4,000)', type: 'button', variant: 'primary' },
          { label: 'No sample option • No live demo booking', type: 'alert', variant: 'danger' },
        ],
        critiqueOrBenefits: [
          'Buyers hesitate to risk $4,000 without checking true fabric color and density',
          'Researchers leave the site with zero way for the brand to follow up',
          'Competitors who mail swatches win the project',
        ],
      },
      optimized: {
        title: 'Credited Sample + Context-Aware Demo',
        tag: 'MICRO-COMMITMENT',
        description: 'Offers a one-click $20 credited swatch box plus a SKU-linked 15-minute live demo, backed by post-delivery automation.',
        elements: [
          { label: 'Add to Cart — Full System ($4,000)', type: 'button', variant: 'primary' },
          { label: 'Order $20 Material Swatch Box (Free 2-Day Shipping • 100% Credited on Orders $500+)', type: 'button', variant: 'success', highlight: true },
          { label: 'Book 15-Min Live Studio Demo (SKU Pre-Filled)', type: 'pill', variant: 'info' },
          { label: 'Auto-Trigger: Shopify Flow "Order Delivered" → Day 2 Specialist Check-in + $20 Credit Code', type: 'stat_card', variant: 'success', highlight: true },
        ],
        critiqueOrBenefits: [
          'Nominal $20 fee filters out non-buyers while 100% credit pulls buyers back',
          'Post-delivery trigger ensures follow-up arrives right when swatches are on the buyer’s desk',
          'Sample buyers tagged separately for clean AOV and ROI tracking',
        ],
      },
      keyTakeaways: [
        'Paid + 100% credited sample boxes beat all-or-nothing checkout on tactile high-ticket goods.',
        'Trigger follow-ups via Shopify Flow "Order Delivered", never "Order Placed".',
        'Pass SKU context into live demo booking links so specialists arrive ready to close.',
      ],
      developerNotes: 'Link each main product to its corresponding sample kit using a Shopify `product_reference` metafield (`custom.sample_kit`) and tag sample SKUs `sample-kit` for Flow automation and analytics segmentation.',
    },
    deepDive: {
      title: 'Building a Closed-Loop Sample-to-Order Attribution Engine on Shopify',
      overview: 'Most merchants treat physical samples as a marketing expense they cannot measure. By structuring sample kits as tagged Shopify products, automating post-delivery follow-ups through Shopify Flow + Klaviyo, and issuing unique credit discount codes tied to a minimum order threshold, you turn samples into a measurable, high-ROI acquisition channel.',
      realWorldScenario: 'An architectural hardware brand selling $6,000+ custom brass door sets struggled with a 0.35% direct conversion rate. They introduced a $25 Finish & Weight Sample Box (credited 100% on orders over $750) directly on every PDP, shipped via 2-day air, and wired Shopify Flow’s Order Delivered trigger to a 3-email Klaviyo sequence signed by a real project specialist. Within 90 days, the sample pipeline became their single highest-converting revenue source.',
      technicalPlaybook: [
        'Create dedicated Sample Kit SKUs tagged `sample-kit`, priced at a nominal fee ($15–$25) with fast 2-day shipping, and link them to parent PDPs via a `custom.sample_kit` product reference metafield.',
        'Configure a Shopify Flow workflow on `Order Created` (where product tag = `sample-kit`) to tag the customer `sample-buyer` and email/print a single-use credit code equal to the sample fee (valid on orders $500+).',
        'Build a second Shopify Flow workflow triggered by `Order Delivered` (filtered by `sample-kit`) that sends a custom `Sample Kit Delivered` event to Klaviyo with the customer email and SKU metadata.',
        'Launch a 3-email Klaviyo flow triggered by `Sample Kit Delivered` (Day 2 plain-text check-in, Day 7 peer case study + credit reminder, Day 14 specialist sizing offer) with a conditional exit as soon as a non-sample order is placed.',
        'Track `sample_kit_purchased`, `demo_booked`, and 45-day `Sample-to-Full-Order Conversion Rate` in a dedicated dashboard, excluding `sample-kit` orders from your primary AOV metric.',
      ],
      clientPitchTip: 'Ask the merchant: "If we could get your physical product into the hands of 100 qualified commercial buyers this month for almost zero net cost—and automatically follow up 48 hours after it lands on their desk—how many would turn into $4,000 orders?"',
    },
    mistakes: [
      'Treating sample requests as low-priority support tickets and shipping them via slow ground mail instead of fast 2-day delivery.',
      'Triggering follow-up emails on "Order Placed" instead of actual carrier delivery via Shopify Flow, causing emails to arrive before the box does.',
      'Mixing $15 sample orders into main store AOV reports without tagging and segmenting them separately.',
    ],
    checklist: [
      'Create dedicated, tagged sample kit SKUs linked to parent PDPs via Shopify metafields.',
      'Offer a 100% credit toward full orders over a minimum threshold (e.g., $500+) to close the psychological loop.',
      'Connect Shopify Flow’s Order Delivered trigger to Klaviyo for timed post-delivery follow-up.',
      'Pass product title and SKU into live video demo booking links and measure Sample-to-Order conversion separately from blended AOV.',
    ],
    furtherReading: [
      { title: 'Shopify Help: Shopify Flow Automation Overview', url: 'https://help.shopify.com/en/manual/shopify-flow' },
      { title: 'Shopify Help: Creating Discount Codes & Minimum Purchase Rules', url: 'https://help.shopify.com/en/manual/discounts' },
      { title: 'Shopify Help: B2B on Shopify Overview', url: 'https://help.shopify.com/en/manual/b2b' },
    ],
    simpleEnglish: {
      coreIdea: 'Letting nervous high-ticket buyers take a small first step—like a $15 credited sample box or a 15-minute live video demo—builds the confidence they need to place a $5,000+ order.',
      simplifiedTerms: [
        {
          term: 'Micro-Commitment',
          simpleMeaning: 'A small, low-risk action (like ordering a swatch box) that makes it much easier for a buyer to take a big action later.',
          analogy: 'Like tasting a free spoonful of ice cream at a shop before buying the whole pint.',
        },
        {
          term: 'Sample Credit Loop',
          simpleMeaning: 'Charging a small fee for a sample box and giving that exact amount back as a coupon toward their first full order.',
          analogy: 'Like a $10 parking fee that a store validates for free when you buy something inside.',
        },
        {
          term: 'Post-Delivery Trigger',
          simpleMeaning: 'An automated email that waits until the shipping carrier marks the package as delivered before starting the countdown to follow up.',
          analogy: 'Like waiting until your friend actually receives the gift in the mail before texting "Did you open it yet?"',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Samples and live demos act like test drives that remove doubt on expensive purchases.' },
        { heading: 'Sample-to-order economics: free vs. nominal fee with 100% credit', simpleSummary: 'A small sample fee filters out freebie hunters, and crediting it 100% pulls buyers back for the full order.' },
        { heading: 'Automating post-delivery sample follow-up (Shopify Flow + Klaviyo)', simpleSummary: 'Use Shopify Flow’s Order Delivered trigger so Klaviyo emails arrive right after the sample lands on the buyer’s desk.' },
        { heading: 'Worked example: context-aware demo & sample CTA in Liquid', simpleSummary: 'Put the Sample Box button right on the PDP and pass SKU info into your live demo booking link.' },
        { heading: 'Common traps in sample & demo workflows', simpleSummary: 'Ship samples fast, segment them out of blended AOV reports, and keep sample checkout short.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Design a micro-commitment and 3-email post-delivery follow-up for a $3,500 commercial product.' },
      ],
      keyTakeaway: 'Turn window-shoppers into high-ticket buyers with credited samples, fast shipping, and delivery-triggered follow-ups.',
    },
  },
];

export default LESSONS;

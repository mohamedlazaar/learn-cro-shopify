import { Lesson } from '../../../types/curriculum';

const LESSONS: Lesson[] = [
  // =========================================================================
  // MODULE 9: UX Microcopy, CTAs & Friction Elimination (copy-module-9)
  // =========================================================================
  {
    id: 'copy-m9-l1',
    moduleId: 'copy-module-9',
    slug: 'high-converting-cta-buttons-and-click-triggers',
    title: 'High-Converting CTA Buttons: Value-First Micro-Commitments & Click Triggers',
    estimatedMinutes: 45,
    objectives: [
      'Apply Joanna Wiebe’s "I Want To..." test to turn generic friction labels into clear, value-first button copy',
      'Match Call-to-Action (CTA) commitment levels to cold, warm, and ready-to-buy visitors',
      'Write objection-busting click triggers directly beside primary buttons to remove last-second hesitation',
      'Implement accessible, thumb-friendly CTA buttons that meet WCAG 2.2 minimum target size guidelines',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `You can spend weeks perfecting a headline, shooting crisp product photos, and writing glowing customer reviews. Then one tiny rectangle at the bottom of the page decides whether all that work pays off: your **Call-to-Action (CTA)** — the button or link that asks the visitor to take the next step.

Think of a CTA button like **a door handle with a sign on it**. If the sign says *"Push to Submit Paperwork,"* nobody wants to touch it. It sounds like a chore. If the sign says *"Open to Claim Your Free Coffee,"* people reach for the handle right away.

Every word on and around a button is **microcopy** (short interface text that guides a user through an action). Good CTA microcopy reduces **friction** — anything that makes a visitor pause, worry, or work harder than they expected. When your button clearly names the reward and calms the visitor's #1 fear, clicking feels safe and effortless.`,
        callout: {
          type: 'note',
          text: 'Conversion copywriter Joanna Wiebe (Copyhackers) reminds teams that there is nothing "micro" about button copy: it sits on the exact spot where a visitor chooses to convert or leave.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why does changing a button from "Submit" to a specific reward often increase clicks?',
          options: [
            '"Submit" is too short for modern screens and fails accessibility checks.',
            '"Submit" describes a chore the user must give up, whereas reward-focused copy tells them what they get next.',
            'Search engines penalize websites that use the word "Submit" inside buttons.',
            'Users only click buttons that contain at least six words.',
          ],
          correctIndex: 1,
          explanation: 'Psychologically, "Submit" signals work or giving up control. Naming the specific outcome tells the visitor the exact value waiting behind the click.',
          hint: 'Think about the door-handle analogy: what makes someone want to open the door?',
        },
      },
      {
        heading: 'Value words vs. friction words (the "I Want To..." test)',
        body: `Many websites still label their most important buttons with **friction words** like *"Submit," "Register," "Buy,"* or *"Order."* These words spotlight the effort or cost the visitor has to pay.

Instead, shift from a **Call-to-Action** to a **Call-to-Value (CTV)** — button text that highlights what the visitor *receives*. Use Joanna Wiebe's **"I Want To..." test** on every button you write. Simply finish the sentence:

> *"I want to **[Button Text]**."*

If the sentence sounds awkward or unrewarding, rewrite the button. Also follow Nielsen Norman Group's rule **"A Link Is a Promise"**: your button must honestly match what happens on the next screen. NN/g usability research found that vague labels like *"Get Started"* frequently frustrate visitors who expect to read basic info and instead get dropped into a signup form.

**Worked example — Before & After CTA rewrites:**
- **Lead magnet form**
  - *Before:* \`Submit\` ("I want to submit" → feels like a chore)
  - *After:* \`Send Me the Free SEO Checklist\` ("I want to send me..." / clear reward)
- **SaaS homepage**
  - *Before:* \`Get Started\` (vague — starts a trial? a quiz? a payment?)
  - *After:* \`Start My 14-Day Free Trial\` (exact expectation, clear benefit)
- **Pricing section**
  - *Before:* \`Learn More\` (tells the visitor nothing about the next screen)
  - *After:* \`See Plans & Pricing\` (honest promise, zero surprise)
- **Apparel product page**
  - *Before:* \`Buy Now\` (high pressure for someone still browsing sizes)
  - *After:* \`Add to Bag\` (low-pressure, familiar shopping step)

**First-person ("My") vs. second-person ("Your"):** In well-known split tests by Copyhackers and Unbounce, switching from *"Start Your Free Trial"* to *"Start My Free Trial"* often lifted clicks because first-person phrasing lets the reader picture owning the benefit. However, results vary by audience and industry, so always A/B test it on your own traffic.`,
        callout: {
          type: 'tip',
          text: 'Keep primary button copy to 2–5 clear words and lead with a reward verb such as "Get," "Start," "See," "Claim," or "Send Me."',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Which CTA button best passes the "I Want To..." test and NN/g’s "A Link Is a Promise" rule for a landing page offering a free ecommerce SEO checklist?',
          options: [
            'Submit Form',
            'Send Me the Free SEO Checklist',
            'Get Started',
            'Register Account',
          ],
          correctIndex: 1,
          explanation: '"Send Me the Free SEO Checklist" states the exact reward the user receives and sets a clear expectation for what happens after clicking.',
          hint: 'Which label tells the user the exact reward instead of a vague action or chore?',
        },
      },
      {
        heading: 'Matching CTA commitment to visitor temperature',
        body: `Not every visitor arrives ready to pull out a credit card. In conversion work, **funnel temperature** describes how familiar and ready to buy a visitor is:
- **Cold visitors** just discovered you (for example, from a social ad or blog post).
- **Warm visitors** understand their problem and are comparing solutions.
- **Hot visitors** already trust you and are ready to purchase or sign up.

Asking a cold visitor to *"Book a 45-Minute Sales Call"* feels like proposing marriage on a first date. Instead, offer a **micro-commitment** — a small, low-risk step that feels easy to say yes to, such as *"Watch the 2-Minute Product Tour"* or *"Try the Interactive Demo."*

**Worked example (illustrative scenario) — Cold traffic on a B2B Shopify app page:**
Suppose **1,000 cold visitors** land on your homepage from a search ad:
- **High-commitment CTA ("Book a Sales Demo"):** 1.5% click and book → **15 demos**.
- **Micro-commitment CTA ("Watch the 2-Minute Tour"):** 8% click and watch (80 engaged visitors). At the end of the tour, 30% click *"Book My Custom Demo"* → **24 demos**.

By lowering the first step's risk, you earn more qualified conversations *without* increasing ad spend. Meanwhile, on a hot product page where a shopper is already choosing a size, do not hide the purchase step — a clear *"Add to Cart"* or express checkout button matches their high intent.`,
        callout: {
          type: 'note',
          text: 'A micro-commitment is never a trick. The small step (tour, calculator, sample) must deliver real value on its own so the visitor naturally wants the next step.',
        },
        practice: {
          type: 'calculation',
          question: 'Illustrative example: 2,000 cold visitors land on a SaaS page. Option A ("Book a Sales Call") converts 1% directly into calls. Option B ("Try the 2-Minute Interactive Demo") gets 10% of visitors to try the demo, and 20% of demo users then book a call. How many more calls does Option B generate?',
          options: [
            '10 more calls (30 vs. 20)',
            '20 more calls (40 vs. 20)',
            '30 more calls (50 vs. 20)',
            'They generate the exact same number (20 calls each)',
          ],
          correctIndex: 1,
          explanation: 'Option A yields 2,000 × 1% = 20 calls. Option B yields 2,000 × 10% = 200 demo users, and 200 × 20% = 40 calls. 40 − 20 = 20 more calls.',
          hint: 'Calculate Option A first (1% of 2,000), then calculate Option B in two steps (10% of 2,000, then 20% of that).',
        },
      },
      {
        heading: 'Click triggers: calming last-second cold feet',
        body: `Even when your button text is sharp, hesitation hits at the exact millisecond a visitor's mouse or thumb hovers over it. A **click trigger** is a crisp, 1-line piece of microcopy placed directly underneath or beside your CTA button to dissolve the visitor's #1 unspoken fear.

Match your click trigger to the exact worry at that moment:
- **Fear of surprise billing (SaaS trial):** *"No credit card required • Cancel in 1 click."*
- **Fear of inbox spam (Newsletter opt-in):** *"1 practical teardown every Tuesday. Unsubscribe anytime."*
- **Fear of wrong fit (Ecommerce PDP):** *"Free 2-day shipping • 60-day free returns."*
- **Fear of a pushy sales pitch (B2B demo):** *"15-minute live walkthrough • Zero sales pressure."*

**Worked example — Accessible CTA + Click Trigger in HTML & CSS:**
Notice how \`aria-describedby\` connects the click trigger to the button for screen readers, and how the button height is **48px** (clearing the WCAG 2.2 AA minimum of 24×24 CSS px and matching Apple/Google ergonomic thumb targets of 44–48px):`,
        code: `<div class="cta-group">
  <!-- Primary value-first CTA linked to its click trigger -->
  <button
    type="button"
    class="btn-primary"
    aria-describedby="trial-trigger"
  >
    Start My 14-Day Free Trial
  </button>

  <!-- 1-line click trigger directly under the button -->
  <p id="trial-trigger" class="click-trigger">
    No credit card required &bull; Setup takes 2 minutes &bull; Cancel anytime
  </p>
</div>

<style>
  .btn-primary {
    min-height: 48px;        /* Thumb-friendly (exceeds WCAG 2.2 24px minimum) */
    padding: 12px 24px;      /* Padding expands the clickable hit area */
    font-size: 16px;
    font-weight: 700;
    border-radius: 8px;
    cursor: pointer;
  }
  .click-trigger {
    margin-top: 8px;         /* Tight proximity so eye reads it with the button */
    font-size: 13px;
    color: #475569;          /* High enough contrast to stay readable */
  }
</style>`,
        language: 'html',
        callout: {
          type: 'shopify',
          text: 'In Shopify Online Store 2.0 themes, add a short "Text" block directly beneath the "Buy buttons" block on your Product template to display a click trigger (like free returns or delivery dates) without touching theme code.',
        },
        practice: {
          type: 'scenario',
          question: 'A SaaS signup page has a clear CTA ("Start My 14-Day Free Trial"), but session recordings show many visitors hovering over the button and then leaving. What is the fastest microcopy fix to test first?',
          options: [
            'Change the button color to flashing neon red so it grabs more attention.',
            'Add a 1-line click trigger directly below the button: "No credit card required • Cancel anytime."',
            'Rename the button to "Submit Registration" to sound more official.',
            'Add a 3-paragraph FAQ section above the button explaining every pricing tier.',
          ],
          correctIndex: 1,
          explanation: 'Visitors hovering on a free-trial button usually worry about being asked for a credit card or trapped in auto-billing. Answering that exact fear right under the button unlocks the click.',
          hint: 'What single hidden worry stops people right before clicking a "Free Trial" button?',
        },
      },
      {
        heading: 'Common traps (and how the pros do it)',
        body: `Even experienced teams fall into four predictable CTA traps. Here is how senior practitioners avoid them:

1. **Competing primary buttons:** Placing two bright, solid buttons side by side (like *"Buy Now"* and *"Learn More"*) forces visitors to hesitate. Pros use **one clear primary button** and make any secondary option a quieter outline button or text link.
2. **Dead or missing button states:** Nielsen Norman Group highlights five states every button needs to communicate clearly: *Enabled, Hover, Focus, Pressed,* and *Disabled*. When a shopper clicks *"Add to Cart,"* pros immediately update the label to *"Adding..."* and then *"Added ✓"* so the user never wonders if the tap registered.
3. **Tiny mobile hit areas:** Under **WCAG 2.2 Success Criterion 2.5.8 (Target Size Minimum)**, interactive targets must be at least **24 × 24 CSS pixels** (or properly spaced), while Apple iOS recommends **44 × 44 pt** and Android Material Design recommends **48 × 48 dp**. Pros use CSS \`padding\` (not \`margin\`) to enlarge the actual clickable area, because \`margin\` creates dead space outside the button.
4. **Overstuffed click triggers:** Cramming four trust badges, a countdown timer, and three sentences beneath a button creates visual clutter that looks spammy. Pros read live-chat logs or post-purchase surveys, pick the **#1 real objection**, and answer it in one calm line.`,
        callout: {
          type: 'warning',
          text: 'Never use dark patterns in click triggers — such as claiming "Cancel anytime" when cancellation actually requires calling a phone hotline. Breaking trust drives chargebacks and refund requests.',
        },
        practice: {
          type: 'code',
          question: 'A mobile icon CTA button is visually 20px × 20px. Which CSS change properly expands its clickable touch area to 48px × 48px so it is easy to tap and passes WCAG 2.2 Target Size?',
          options: [
            'margin: 14px;',
            'padding: 14px; box-sizing: content-box;',
            'letter-spacing: 14px;',
            'z-index: 48;',
          ],
          correctIndex: 1,
          explanation: 'Padding expands the clickable hit area of the button itself (20px + 14px + 14px = 48px). Margin only adds unclickable empty space outside the button.',
          hint: 'Which CSS property grows the clickable box inside the button border rather than pushing neighbors away?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `**Quick recap:**
- **Pass the "I Want To..." test:** Replace chore words (*"Submit," "Register"*) with clear, specific value words (*"Get My Free Guide," "See Instant Pricing"*).
- **Keep your promise:** Follow NN/g's *"A Link Is a Promise"* rule so the next screen matches the button label with zero surprises.
- **Match visitor temperature:** Use low-risk micro-commitments for cold traffic and direct purchase CTAs for hot shoppers.
- **Pair with one calm click trigger:** Place a 1-line reassurance directly under the button to answer the #1 objection at the moment of hesitation.
- **Design for thumbs and screen readers:** Aim for 44–48px height on mobile, clear loading states, and \`aria-describedby\` linking the click trigger.

**Try it yourself (5-minute drill):**
Open any landing page or Shopify product page you visit often. Write down its main CTA button text and run the *"I Want To..."* test. Then write **two improved button options** (one for a cold visitor, one for a ready-to-buy visitor) and **one 1-line click trigger** that answers the biggest fear a first-time buyer would have on that page.`,
        practice: {
          type: 'scenario',
          question: 'You are auditing a direct-to-consumer skincare product page. The current button says "Order" with blank white space underneath, and customer reviews mention people worry about sensitive skin reactions. What is the strongest upgrade?',
          options: [
            'Change the button to "Submit Order" and add a second bright button saying "Read All Ingredients."',
            'Change the button to "Add to Bag — $38" and place a 1-line click trigger underneath: "Dermatologist-tested • 60-day sensitive-skin guarantee."',
            'Change the button to "Get Started" so visitors feel less pressure.',
            'Keep "Order" and put the guarantee in the website footer.',
          ],
          correctIndex: 1,
          explanation: '"Add to Bag — $38" sets a clear, low-pressure shopping expectation, and the click trigger directly neutralizes the #1 customer fear (skin irritation) right where the shopper decides.',
          hint: 'Combine a clear, honest shopping CTA with a click trigger that answers the exact fear found in reviews.',
        },
      },
    ],
    visualExample: {
      id: 'vis-copy-m9-l1',
      badge: 'CTA & Click Trigger Makeover',
      title: 'Replacing a Friction CTA with a Value-First Button + Click Trigger',
      brandScenario: 'Illustrative example: A SaaS email-analytics tool ("PulseMail") running cold search ads to a free-trial landing page.',
      hypothesis: 'If we replace the generic "Submit" button with a specific, first-person value CTA ("Start My 14-Day Free Trial") and add a 1-line click trigger removing credit-card anxiety, more visitors will complete the signup.',
      visualType: 'copywriting',
      metrics: [
        { label: 'CTA Click-Through Rate (illustrative)', before: '2.4%', after: '3.6%', lift: '+50%', isPositive: true },
        { label: 'Hover-to-Bounce Rate (illustrative)', before: '41%', after: '26%', lift: '-37%', isPositive: true },
        { label: 'Mobile Tap Target Height', before: '32px', after: '48px', lift: 'WCAG AA+', isPositive: true },
      ],
      baseline: {
        title: 'Before: Generic Friction CTA',
        tag: 'High Hesitation',
        description: 'A vague, chore-focused button with zero reassurance underneath and a cramped mobile tap target.',
        elements: [
          { label: 'Work Email', subtext: 'Enter email...', type: 'text', variant: 'neutral' },
          { label: 'Submit', subtext: '32px height • No reassurance below', type: 'button', variant: 'danger', highlight: true },
          { label: 'Get Started Now', subtext: 'Competing second primary button', type: 'button', variant: 'warning' },
        ],
        critiqueOrBenefits: [
          '"Submit" tells the user what they must give, not what they get.',
          'No click trigger answers the #1 fear: "Will I need to enter a credit card?"',
          'Two competing primary buttons split attention and create hesitation.',
        ],
      },
      optimized: {
        title: 'After: Value-First CTA + Click Trigger',
        tag: 'Low Friction',
        description: 'A single clear primary button passing the "I Want To..." test, paired with an objection-matched click trigger.',
        elements: [
          { label: 'Work Email', subtext: 'Visible persistent label above input', type: 'text', variant: 'info' },
          { label: 'Start My 14-Day Free Trial', subtext: '48px thumb-friendly height', type: 'button', variant: 'success', highlight: true },
          { label: 'No credit card required • Setup in 2 minutes • Cancel in 1 click', type: 'pill', variant: 'info' },
        ],
        critiqueOrBenefits: [
          'Passes the "I Want To..." test with a concrete, rewarding outcome.',
          'Click trigger sits right where the eye pauses and eliminates billing fear.',
          '48px height satisfies WCAG 2.2 AA and mobile thumb ergonomics.',
        ],
      },
      keyTakeaways: [
        'Treat button copy like headline copy — it is the literal gate to conversion.',
        'Pair every primary CTA with one calm, truthful click trigger addressing the top objection.',
        'Keep one clear visual winner (one primary CTA) per viewport.',
      ],
      developerNotes: 'Use a native <button> element, link the click trigger with aria-describedby, and ensure min-height: 48px with padding rather than margin.',
    },
    deepDive: {
      title: 'How Senior CRO Teams Engineer High-Converting CTAs',
      overview: 'Top conversion teams do not guess button copy in a brainstorm. They pull exact phrases from customer interviews, session recordings, and support tickets, then pair the CTA with an evidence-backed click trigger and test it cleanly.',
      realWorldScenario: 'A B2B inventory platform had strong traffic from Google Ads, but its homepage hero button ("Request a Demo") converted poorly on mobile. Heatmaps showed visitors scrolling past the hero to hunt for pricing and screenshots. Changing the hero CTA to a micro-commitment ("See 2-Minute Product Tour") with the click trigger "No signup required • Watch instantly" lifted engagement and increased downstream demo bookings.',
      technicalPlaybook: [
        'Audit every primary CTA on key landing pages, PDPs, and cart drawers using the "I Want To..." test and NN/g’s "A Link Is a Promise" check.',
        'Mine 20–30 recent live-chat transcripts, sales objections, or 3-star reviews to identify the single biggest hesitation right before clicking.',
        'Draft 2 value-first CTA variants and 1 concise click trigger (<12 words) that directly neutralizes that top objection.',
        'Verify accessibility and mobile ergonomics in DevTools: 44–48px touch target height, high text contrast, visible focus ring, aria-describedby, and clear loading feedback ("Adding...").',
        'Run a clean A/B test measuring downstream conversions (completed signups or orders), not just raw button clicks, to confirm the button promise held true.',
      ],
      clientPitchTip: 'Show the client a mobile screenshot of their current primary button next to a 2-minute mockup with value-first copy and a review-backed click trigger. Because it requires almost zero engineering hours, it is one of the fastest, lowest-risk CRO experiments to approve.',
    },
    mistakes: [
      'Using generic friction labels ("Submit," "Sign Up," "Get Started," "Learn More") on primary conversion buttons.',
      'Leaving the space directly underneath a CTA empty instead of placing a concise, objection-matched click trigger.',
      'Asking cold, first-time visitors for a high-commitment action ("Book a Sales Call" / "Buy Now") instead of a low-risk micro-commitment.',
    ],
    checklist: [
      'Every primary CTA passes the "I Want To..." value test and honestly matches the next screen.',
      'CTA commitment level matches visitor temperature (cold, warm, or ready to buy).',
      'One concise, truthful click trigger sits directly beneath each primary CTA.',
      'Mobile buttons are at least 44–48px tall with clear hover, focus, and loading states.',
    ],
    furtherReading: [
      { title: 'Nielsen Norman Group: "Get Started" Stops Users', url: 'https://www.nngroup.com/articles/get-started/' },
      { title: 'Nielsen Norman Group: A Link Is a Promise', url: 'https://www.nngroup.com/articles/link-promise/' },
      { title: 'W3C WCAG 2.2: Understanding Target Size (Minimum) 2.5.8', url: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html' },
    ],
    simpleEnglish: {
      coreIdea: 'A button should tell people the reward they will get — not the chore they must do — and include one short line underneath that removes their biggest worry.',
      simplifiedTerms: [
        {
          term: 'Call-to-Action (CTA)',
          simpleMeaning: 'The main button or link that asks a visitor to take the next step.',
          analogy: 'Like a sign on a door handle telling you what is waiting inside.',
        },
        {
          term: 'Click Trigger',
          simpleMeaning: 'A short 1-line reassurance right next to a button that calms last-second fear.',
          analogy: 'Like a friend whispering "It’s free to try and you can walk out anytime" right before you enter a gym.',
        },
        {
          term: 'Micro-Commitment',
          simpleMeaning: 'A small, easy, low-risk first step for new visitors who are not ready to buy yet.',
          analogy: 'Like offering a free taste spoon at an ice cream shop before asking someone to buy a whole tub.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Buttons act like door signs — naming the reward instead of the chore makes people want to click.' },
        { heading: 'Value words vs. friction words (the "I Want To..." test)', simpleSummary: 'Finish the sentence "I want to [button text]" and make sure the next screen keeps the button’s promise.' },
        { heading: 'Matching CTA commitment to visitor temperature', simpleSummary: 'Give new visitors small, easy steps (like a short tour) and ready buyers direct purchase buttons.' },
        { heading: 'Click triggers: calming last-second cold feet', simpleSummary: 'Put one short, honest line under the button to answer the visitor’s #1 fear right before they click.' },
        { heading: 'Common traps (and how the pros do it)', simpleSummary: 'Use one primary button, clear loading states, 44–48px mobile height, and avoid cluttering the button area.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Review the core rules and practice rewriting one real CTA and click trigger in 5 minutes.' },
      ],
      keyTakeaway: 'Great CTA copy names the reward clearly, matches the visitor’s readiness, and puts one honest reassurance right where hesitation happens.',
    },
  },
  {
    id: 'copy-m9-l2',
    moduleId: 'copy-module-9',
    slug: 'ux-microcopy-forms-checkout-and-error-states',
    title: 'UX Microcopy: Forms, Checkout Reassurance & Human Error States',
    estimatedMinutes: 45,
    objectives: [
      'Apply Kinneret Yifrah’s UX microcopy principles and Baymard Institute checkout research to reduce form abandonment',
      'Write persistent labels and concise "why we ask" helper text that meet WCAG 2.2 SC 3.3.2 guidelines',
      'Turn robotic, blaming error messages into clear, helpful recovery moments following NN/g and WCAG 2.2 SC 3.3.3',
      'Transform empty states and order confirmation screens into trust-building next steps',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `According to Baymard Institute's benchmark across 50 e-commerce studies, the average online shopping cart abandonment rate is **70.22%** — roughly 7 out of 10 shoppers who add an item to their cart leave without buying. Many of them leave right inside the form or checkout because tiny bits of text confuse them, scare them, or scold them.

**UX microcopy** — popularized by UX writing pioneer **Kinneret Yifrah** (*Microcopy: The Complete Guide*) — is the small interface text inside form labels, helper hints, tooltips, error messages, and empty screens.

Think of UX microcopy like **a friendly store clerk standing next to a self-checkout machine**. When the scanner beeps red, a bad machine flashes *"ERROR 422: INVALID INPUT."* You feel frustrated and embarrassed. A friendly clerk smiles and says, *"No problem — flip the barcode over and scan again."* Same technical issue, completely different outcome. Clear, warm microcopy prevents **form abandonment** (when a user gives up partway through a form) and turns stressful moments into trust.`,
        callout: {
          type: 'note',
          text: 'Baymard’s checkout research shows that 17% of shoppers abandon because checkout feels too long or complicated, 18% abandon when forced to create an account, and 19% abandon because they don’t trust the site with their card details — all areas where better UX microcopy helps.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Which of the following is the best example of UX microcopy doing its job well?',
          options: [
            'A 600-word "About Us" story on the homepage.',
            'A short hint under a phone field explaining "Used only for delivery SMS updates — never marketing."',
            'A pop-up ad announcing a seasonal flash sale.',
            'A technical server log code shown to a shopper when checkout fails.',
          ],
          correctIndex: 1,
          explanation: 'UX microcopy is the short, functional interface text inside flows like forms and checkouts that removes doubt and guides the user smoothly to completion.',
          hint: 'Think of the tiny words inside a form or checkout that act like a helpful clerk.',
        },
      },
      {
        heading: 'Form fields, visible labels, and explaining "why we ask"',
        body: `Baymard's usability testing found that the average US/EU checkout displays **23.48 form elements** (about **14.88 form fields**), while an optimized flow only needs **12 to 14 elements** (about **7 to 8 fields**). Removing unnecessary fields is step one. Step two is writing crystal-clear microcopy for every field that stays:

1. **Always use persistent visible labels above fields:** Nielsen Norman Group's landmark research (*"Placeholders in Form Fields Are Harmful"*) and **WCAG 2.2 SC 3.3.2 (Labels or Instructions)** warn against putting labels *only* inside placeholder text. The second a user starts typing, the placeholder vanishes — straining short-term memory, hurting low-vision contrast, and confusing screen readers.
2. **Explain sensitive fields in 5–10 words:** Whenever you ask for a phone number, birthday, or company size, tell the user *why* right underneath.
   - *Before:* \`Phone Number *\` (Shopper thinks: *"They're going to spam-call me."*)
   - *After:* \`Phone Number (optional — for courier delivery updates only)\`
3. **Collapse promo code fields:** Baymard's research shows that a wide-open *"Promo Code"* box triggers FOMO ("fear of missing out"): shoppers who had no coupon leave checkout to search Google for one and often never return. Use a quiet collapsed link like *"Have a gift card or promo code?"* and auto-apply codes from email links whenever possible.
4. **State the exact next step before payment:** Right above the checkout button, add a calming line such as *"You'll review your full order before you are charged"* or *"Instant download link sent to your email right after checkout."*`,
        callout: {
          type: 'warning',
          text: 'Never split a phone number into three separate tiny boxes (area code + prefix + line). Use one single input with type="tel" and inputmode="numeric" so mobile shoppers immediately get the number pad.',
        },
        practice: {
          type: 'scenario',
          question: 'Your checkout requires a customer’s phone number because the local courier needs it for apartment gate codes, but analytics show high drop-off on that exact field. What is the best microcopy fix?',
          options: [
            'Make the red required asterisk larger and bold.',
            'Add concise helper text directly under the field: "Used only by the delivery courier at drop-off — zero marketing texts."',
            'Move the "Phone Number" label inside the input as gray placeholder text to make the form look cleaner.',
            'Show a warning saying "Phone number is mandatory by company policy."',
          ],
          correctIndex: 1,
          explanation: 'Explaining the exact customer-benefiting reason for a sensitive field removes privacy anxiety right away without removing a field the courier genuinely needs.',
          hint: 'People are happy to share a phone number when they trust how it helps their delivery.',
        },
      },
      {
        heading: 'Human error messages that recover lost sales',
        body: `Robotic error messages like *"Invalid input"* or *"Error 422"* make users feel blamed and stuck. Nielsen Norman Group organizes great error messages into three pillars — **Visibility** (right next to the broken field, using color + an icon, never color alone), **Communication** (plain language, zero blame, actionable fix), and **Efficiency** (never wipe what the user already typed, and don't show errors mid-typing, which NN/g compares to "grading a test before the student has finished").

**WCAG 2.2 SC 3.3.3 (Error Suggestion)** also requires giving a specific correction suggestion whenever the system knows how to fix the error. Use this **3-part human error formula**:
1. **Explain simply what happened** (no developer jargon).
2. **Never blame the user** (avoid *"You entered wrong," "Illegal,"* or *"Invalid"*).
3. **Tell them exactly how to fix it.**

**Worked example — Before & After Error States:**
- **Email typo**
  - *Before:* \`Invalid email.\`
  - *After:* \`That doesn't look like a full email address (example: sam@company.com). Check for a missing "@" or domain.\`
- **Wrong password**
  - *Before:* \`Authentication failed.\`
  - *After:* \`That password doesn't match our records. Try again, or reset it in 10 seconds.\`
- **Declined card**
  - *Before:* \`Card declined (Code 05).\`
  - *After:* \`Your bank didn't approve this card. Double-check the expiration date, or try Apple Pay or another card.\`

**Worked example — Accessible inline validation (HTML + JS):**
Notice how this validates **on blur** (after the user leaves the field, not mid-word), **preserves their text**, and links the error message with \`aria-describedby\`:`,
        code: `<div class="field">
  <!-- Persistent visible label outside the box (WCAG 3.3.2) -->
  <label for="checkout-email">Email address</label>
  <input
    id="checkout-email"
    type="email"
    autocomplete="email"
    aria-describedby="email-hint email-error"
  />
  <p id="email-hint" class="hint">We’ll send your receipt and tracking link here.</p>
  <!-- Error container announced politely to screen readers -->
  <p id="email-error" class="error" role="alert" hidden></p>
</div>

<script>
  const input = document.getElementById('checkout-email');
  const errorEl = document.getElementById('email-error');

  // Validate on blur (when user finishes typing), never mid-keystroke
  input.addEventListener('blur', () => {
    const val = input.value.trim();
    const looksValid = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(val);

    if (val && !looksValid) {
      input.setAttribute('aria-invalid', 'true');
      // Never clear input.value — preserve the user's typing!
      errorEl.textContent =
        'Check this email address — it needs an "@" and a domain (like sam@store.com).';
      errorEl.hidden = false;
    } else {
      input.removeAttribute('aria-invalid');
      errorEl.hidden = true;
    }
  });
</script>`,
        language: 'html',
        callout: {
          type: 'tip',
          text: 'Never rely on red color alone to signal an error. Pair red text with an exclamation icon and clear words right below the field so color-blind users and screen readers spot it immediately.',
        },
        practice: {
          type: 'code',
          question: 'Which JavaScript validation behavior best follows NN/g error-message guidelines and WCAG 2.2 SC 3.3.3?',
          options: [
            'Validate on every single keystroke and clear the input box whenever the format is incomplete.',
            'Validate after the user leaves the field (on blur), preserve their typed text, set aria-invalid="true", and show a plain-language fix suggestion.',
            'Show a single red banner at the very top of the page saying "Form error: check fields below."',
            'Disable the Submit button silently without explaining which field has a problem.',
          ],
          correctIndex: 1,
          explanation: 'Validating on blur avoids scolding users mid-word, preserving input respects their effort, and an inline plain-language suggestion makes recovery fast and accessible.',
          hint: 'Remember NN/g’s three pillars: Visibility (inline), Communication (helpful fix), and Efficiency (preserve input, no premature errors).',
        },
      },
      {
        heading: 'Empty states and confirmation screens',
        body: `An **empty state** is what a user sees when there is no content yet — like an empty shopping bag, a zero-results search page, or a brand-new dashboard. Leaving it blank with *"Nothing here"* is a dead end. Great microcopy turns empty states into helpful guides:

- **Empty Cart:**
  - *Before:* \`Your cart is empty.\`
  - *After:* \`Your bag is empty — explore our 3 most-loved bestsellers (free 2-day shipping on orders over \$50).\`
- **Zero Search Results:**
  - *Before:* \`0 results for "runing shos".\`
  - *After:* \`We couldn't find "runing shos." Did you mean "running shoes"? Or browse Men's & Women's Footwear below.\`

**Order Confirmation (Thank-You) Screens:**
The moment after a customer pays is when **buyer's remorse** (second-guessing a purchase) can creep in — and when trust is at its peak. Use confirmation microcopy to:
1. **Confirm the win clearly:** *"You're all set! Order #4821 is confirmed."*
2. **Set exact delivery expectations:** *"We've emailed your receipt to sam@store.com. Watch for your tracking link within 24 hours."*
3. **Offer optional account creation *after* checkout:** Remember Baymard's finding that **18% of shoppers** abandon when forced to create an account *before* paying. On the thank-you screen, all their details are already entered — a simple *"Save your details with a password for 1-click reorders?"* converts happily with zero checkout friction.`,
        callout: {
          type: 'shopify',
          text: 'On Shopify, keep guest checkout enabled and use the Thank You page (or Shop Pay) to let buyers track orders and save details effortlessly after paying.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'A shopper opens their cart drawer before adding any products and sees only "Cart is empty." Which empty-state rewrite is most helpful?',
          options: [
            'Error: No items detected in cart_session.',
            'Your bag is empty right now — check out our top-rated bestsellers below, all backed by free 30-day returns.',
            'Please add at least one item before checking out.',
            'Leave the drawer completely blank so it looks minimal.',
          ],
          correctIndex: 1,
          explanation: 'A great empty state stays warm, removes dead-end friction, and offers a clear next step plus a trust-building shipping or returns reminder.',
          hint: 'Turn a dead end into a friendly next step.',
        },
      },
      {
        heading: 'How the pros audit and measure microcopy',
        body: `Senior UX writers and CRO specialists don't rewrite forms by gut feel. They follow a fast, repeatable audit loop:

1. **Find the exact drop-off field:** Use checkout funnel reports, form-analytics tools, or session recordings to see which field causes the most exits, re-typing, or rage clicks.
2. **Trigger every error on purpose:** Walk through your own form on a real phone and deliberately enter a bad email, leave a required field blank, and type an expired promo code. Screenshot every error message.
3. **Run the "Plain-English & Zero-Blame" test:** Aim for simple, everyday words (roughly a 6th-to-8th-grade reading level) so tired mobile shoppers and non-native English speakers understand in one glance.
4. **Check autofill and accessibility:** Confirm every field has a real \`<label>\`, proper HTML \`autocomplete\` attributes (like \`autocomplete="shipping postal-code"\`), and clear error-to-field links (\`aria-describedby\`).

**Worked example (illustrative scenario) — Measuring a single field fix:**
Suppose an online store has **5,000 checkout starts per month**, and **10% (500 shoppers)** drop off at an unexplained required phone field. Adding clear helper text (*"For courier delivery alerts only"*) and marking it optional where possible cuts drop-off at that field from **10% to 4%** (200 drop-offs instead of 500). That saves **300 checkout sessions**; if **60%** of those saved sessions finish paying, that single line of microcopy recovers **180 extra orders per month**.`,
        callout: {
          type: 'tip',
          text: 'Always test your checkout microcopy on a small phone screen with one thumb. Long helper paragraphs that look fine on a 27-inch monitor often push the submit button off-screen on mobile.',
        },
        practice: {
          type: 'calculation',
          question: 'Illustrative example: A store has 4,000 monthly checkout starts. A confusing promo-code box and unexplained phone field cause 20% of starters to abandon early. After collapsing the promo box and adding helper text, early abandonment drops to 15%. If 50% of those saved sessions complete their order, how many extra orders per month are recovered?',
          options: [
            '50 extra orders',
            '100 extra orders',
            '200 extra orders',
            '400 extra orders',
          ],
          correctIndex: 1,
          explanation: 'Reducing abandonment from 20% to 15% saves 5% of 4,000 sessions = 200 saved sessions. At a 50% completion rate, 200 × 50% = 100 extra orders per month.',
          hint: 'First find 5% of 4,000 (the saved checkout sessions), then multiply by the 50% completion rate.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `**Quick recap:**
- **Keep labels visible:** Never rely on disappearing placeholder text as the only field label (NN/g & WCAG 3.3.2).
- **Explain "why we ask":** Add 5–10 words of reassuring helper text beneath sensitive fields like phone numbers, and collapse promo-code boxes behind a quiet link.
- **Write human errors:** Follow the 3-part formula — explain simply what happened, never blame the user, and show exactly how to fix it — while preserving their typed input.
- **Make empty and thank-you screens work harder:** Turn empty carts into helpful discovery moments and offer optional account creation *after* checkout, not before.

**Try it yourself (10-minute audit):**
Open any online store checkout on your phone (stop before entering real payment info). Deliberately trigger **three errors**: a mistyped email, a blank required field, and a fake promo code. Screenshot each message, grade it against the 3-part formula (*Clear? No blame? Actionable fix?*), and rewrite any message that fails.`,
        practice: {
          type: 'multiple-choice',
          question: 'Which error message best follows UX microcopy best practices for a mistyped email field?',
          options: [
            'FATAL ERROR: Input validation failed on field email_addr.',
            'You entered a wrong email address!',
            'Hmm, that doesn’t look like a complete email address (like alex@company.com). Could there be a missing "@" or ".com"?',
            'Invalid.',
          ],
          correctIndex: 2,
          explanation: 'It uses a friendly, non-blaming tone, explains what looks wrong in plain English, and gives a concrete example so the user can fix it in two seconds.',
          hint: 'Look for warmth, zero blame, plain language, and a clear fix example.',
        },
      },
    ],
    visualExample: {
      id: 'vis-copy-m9-l2',
      badge: 'Checkout Microcopy Audit',
      title: 'Fixing Sensitive Form Fields, Coupon Distraction & Robotic Errors',
      brandScenario: 'Illustrative example: A home-goods Shopify store ("Loom & Clay") noticing heavy mobile checkout drop-off at shipping and payment.',
      hypothesis: 'If we replace disappearing placeholders with visible labels, explain why the phone number is optional, collapse the promo-code box, and rewrite robotic errors into helpful suggestions, checkout completion will rise.',
      visualType: 'checkout',
      metrics: [
        { label: 'Checkout Completion (illustrative)', before: '48%', after: '56%', lift: '+16.7%', isPositive: true },
        { label: 'Phone Field Drop-Off (illustrative)', before: '14%', after: '4%', lift: '-71%', isPositive: true },
        { label: 'Form Accessibility', before: 'Placeholder-only', after: 'WCAG 2.2 AA', lift: 'Compliant', isPositive: true },
      ],
      baseline: {
        title: 'Before: High-Friction Checkout Form',
        tag: 'Blaming & Unclear',
        description: 'Placeholder-only inputs, an unexplained required phone field, a wide-open promo box, and cryptic red errors.',
        elements: [
          { label: 'Email (placeholder only)', subtext: 'ERROR: Invalid input', type: 'alert', variant: 'danger', highlight: true },
          { label: 'Phone Number *', subtext: 'No explanation of why it is required', type: 'text', variant: 'warning' },
          { label: 'ENTER PROMO CODE [          ]', subtext: 'Sends shoppers off-site to hunt coupons', type: 'pill', variant: 'danger' },
          { label: 'Submit Payment', type: 'button', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Placeholder labels vanish while typing and fail accessibility checks.',
          'Unexplained required phone field triggers spam anxiety.',
          'Robotic "Invalid input" gives zero guidance on how to fix the mistake.',
        ],
      },
      optimized: {
        title: 'After: Reassuring Human Checkout',
        tag: 'Clear & Helpful',
        description: 'Persistent labels, privacy-respecting helper text, collapsed promo link, and constructive inline recovery.',
        elements: [
          { label: 'Email address', subtext: 'Check for a missing "@" or domain (example: sam@store.com)', type: 'alert', variant: 'info', highlight: true },
          { label: 'Phone number (optional)', subtext: 'Used only for SMS delivery updates — zero marketing texts', type: 'text', variant: 'success' },
          { label: 'Have a gift card or promo code?', subtext: 'Collapsed link — zero distraction', type: 'pill', variant: 'info' },
          { label: 'Pay $64.00 Safely', subtext: 'Encrypted checkout • 60-day free returns', type: 'button', variant: 'success' },
        ],
        critiqueOrBenefits: [
          'Persistent labels and aria-describedby errors meet WCAG 2.2 AA.',
          'Helper text removes phone-spam worry in 8 words.',
          'Collapsed promo link keeps ready buyers inside checkout.',
        ],
      },
      keyTakeaways: [
        'Every unexplained sensitive field is a quiet conversion leak.',
        'Great error messages preserve typed input and give an instant, blame-free fix.',
        'Collapsing the promo-code field stops shoppers from leaving checkout to search Google.',
      ],
      developerNotes: 'Use semantic <label for>, HTML autocomplete attributes, inputmode="numeric" for phone/ZIP, and on-blur validation with role="alert" and aria-invalid.',
    },
    deepDive: {
      title: 'Running a Full-Funnel UX Microcopy & Error-State Audit',
      overview: 'Most teams only inspect the "happy path" where every form input succeeds on the first try. In reality, mobile shoppers constantly mistype emails, enter expired coupons, or trigger bank declines. Auditing the "unhappy path" often unlocks the easiest revenue gains in CRO.',
      realWorldScenario: 'A mid-market apparel brand saw strong Add-to-Cart rates on mobile but lagged behind benchmarks in checkout completion. Session recordings revealed two hidden leaks: shoppers abandoned when an expired welcome coupon displayed "Code invalid" without letting them proceed cleanly, and international buyers hit cryptic ZIP-code errors. Rewriting 12 checkout error states and adding format examples lifted mobile checkout completion without changing prices or discounts.',
      technicalPlaybook: [
        'Export every user-facing validation string, checkout label, and empty-state message from your theme or codebase into a single audit spreadsheet.',
        'Test the entire mobile checkout flow on both iOS and Android, deliberately triggering every error state (bad email, declined card, out-of-stock item, invalid coupon).',
        'Rewrite every error using the 3-part formula (plain cause, zero blame, actionable fix) and verify that failed submits never clear the user’s typed values.',
        'Replace any placeholder-only fields with persistent <label> elements, add 5–10 word "why we ask" hints under sensitive fields, and collapse open promo-code inputs behind a discreet link.',
        'Track form-field error frequency in GA4 (e.g., custom form_error events by field name) so you can verify that error rates drop and checkout completion rises after shipping.',
      ],
      clientPitchTip: 'Record a 60-second screen capture on your phone showing three real, robotic errors in the client’s live checkout. Seeing "ERROR: Invalid input" on their own store makes the business case for a UX microcopy sprint unmistakable.',
    },
    mistakes: [
      'Asking for phone numbers, birthdays, or personal details without explaining how it benefits the user.',
      'Using placeholder text as the only field label (hurts short-term memory, contrast, and screen readers).',
      'Writing robotic, blaming error messages ("Invalid input!") or wiping the user’s form data after a single mistake.',
    ],
    checklist: [
      'Every form field has a persistent visible label above it and proper HTML autocomplete attributes.',
      'Sensitive fields include concise "why we ask" helper text directly beneath the input.',
      'All error messages pass the 3-part human formula (plain language, zero blame, actionable fix) and preserve typed input.',
      'Promo-code fields are collapsed by default, and empty states/confirmation screens offer clear next steps.',
    ],
    furtherReading: [
      { title: 'Baymard Institute: Cart & Checkout Abandonment Rate Statistics', url: 'https://baymard.com/lists/cart-abandonment-rate' },
      { title: 'Nielsen Norman Group: Error-Message Guidelines', url: 'https://www.nngroup.com/articles/error-message-guidelines/' },
      { title: 'Nielsen Norman Group: Placeholders in Form Fields Are Harmful', url: 'https://www.nngroup.com/articles/form-design-placeholders/' },
    ],
    simpleEnglish: {
      coreIdea: 'Small interface words in forms, checkouts, and error messages should act like a friendly helper — explaining why you ask, never blaming the user, and showing the exact fix.',
      simplifiedTerms: [
        {
          term: 'UX Microcopy',
          simpleMeaning: 'The tiny words inside buttons, form labels, hints, and error messages that guide users.',
          analogy: 'Like the small signs inside an airport that point you to your gate without making you stop and ask.',
        },
        {
          term: 'Inline Validation',
          simpleMeaning: 'Checking a form box right after the user finishes typing in it, and showing any fix right beside that box.',
          analogy: 'Like a friendly tutor pointing to one math line right away instead of waiting until you finish the whole test.',
        },
        {
          term: 'Empty State',
          simpleMeaning: 'What a screen shows when there are no items or results yet, like an empty shopping cart.',
          analogy: 'Like a clean shop table with a helpful "Start with our bestsellers" sign instead of an empty dark room.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'About 7 in 10 carts are abandoned, and friendly microcopy removes the confusion and fear that make shoppers leave.' },
        { heading: 'Form fields, visible labels, and explaining "why we ask"', simpleSummary: 'Keep labels visible outside the box, explain sensitive fields in a few words, and hide promo boxes behind a quiet link.' },
        { heading: 'Human error messages that recover lost sales', simpleSummary: 'Show errors next to the field after typing finishes, never blame the user, keep their text, and explain how to fix it.' },
        { heading: 'Empty states and confirmation screens', simpleSummary: 'Turn empty carts into helpful recommendations and offer optional account signup after checkout, not before.' },
        { heading: 'How the pros audit and measure microcopy', simpleSummary: 'Find drop-off fields in data, trigger every error on a real phone, simplify the wording, and measure recovered orders.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Review the core rules and audit 3 real checkout error messages on your phone in 10 minutes.' },
      ],
      keyTakeaway: 'When forms explain why they ask and errors guide without blame, frustrated visitors stay calm and finish checking out.',
    },
  },
];

export default LESSONS;

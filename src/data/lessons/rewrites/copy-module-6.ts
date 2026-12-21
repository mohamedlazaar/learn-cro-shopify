import { Lesson } from '../../../types/curriculum';

const LESSONS: Lesson[] = [
  {
    id: 'copy-m6-l1',
    moduleId: 'copy-module-6',
    slug: 'ecommerce-pdp-copy-and-sensory-descriptions',
    title: 'High-Converting Ecommerce Product Descriptions & Sensory Benefit Copy',
    estimatedMinutes: 50,
    objectives: [
      'Write clear, scannable Product Detail Page (PDP) copy that works on mobile screens first',
      'Use sensory language to close the "tactile gap" when shoppers cannot touch, smell, or try an item',
      'Structure product titles, feature highlights, anti-anxiety microcopy, and collapsible accordions for both skimmers and researchers',
      'Connect Shopify product metafields in Liquid so every SKU shows tailored benefit bullets without messy code',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `When you buy a jacket in a physical store, your body does half the research for you. You feel the weight of the cloth, test the zipper, and picture yourself wearing it on a cold morning. Online, shoppers only see flat pixels behind glass. That missing physical experience is called the **tactile gap** (the gap between looking at a photo and touching a real object).

Think of your **Product Detail Page (PDP)** — the individual page where a shopper decides to click "Add to Cart" — like a helpful friend standing next to the shelf in a store. A bad friend reads the barcode label out loud: *"100% cotton, 280 grams, zipper closure."* A great friend hands you the jacket and says: *"Feel how thick this collar is — wind won't cut through it on your walk to the train, and the zipper glides smoothly with one hand."*

Your job as an ecommerce copywriter is to be that great friend. Every word on the page should help the buyer **feel, hear, smell, or picture** owning the product — while answering the quiet doubts that stop them from clicking buy.`,
        callout: {
          type: 'note',
          text: 'Baymard Institute UX research shows that most major ecommerce sites still score mediocre or poor on Product Page UX, largely because descriptions read like bland factory spec sheets instead of helpful buying guides.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'What is the "tactile gap" in ecommerce copywriting?',
          options: [
            'The loading delay between tapping a product image and seeing the checkout page.',
            'The missing physical experience online because shoppers cannot touch, smell, taste, or try on a product before buying.',
            'The price difference between a brand’s direct website and a third-party marketplace.',
            'The empty white space placed between a product title and the Add-to-Cart button.',
          ],
          correctIndex: 1,
          explanation: 'Online shoppers cannot physically inspect products. Sensory copy bridges this tactile gap by translating materials and specs into vivid physical experiences.',
          hint: 'Think of the word "tactile" — it relates to the sense of touch.',
        },
      },
      {
        heading: 'Turning boring specs into sensory benefits',
        body: `Most stores copy and paste **manufacturer specs** (raw factory details like dimensions, weight, and material names). Specs tell a shopper *what the product is made of*, not *what it feels like to use*. Worse, pasting supplier text creates duplicate copy across dozens of competing shops, giving buyers zero reason to pay your price.

Use the **Spec -> Sense -> Outcome** formula to rewrite every dry fact:
1. **Spec:** Start with the real physical detail (do not make things up).
2. **Sense:** Translate that detail into touch, sound, sight, smell, or taste.
3. **Outcome:** Show the everyday win or problem it removes.

**Worked example (10-inch Cast-Iron Skillet):**
- **Before (Factory Spec):** *"10-inch pre-seasoned cast iron skillet. Heavy-duty construction. Oven safe to 500°F."*
- **After (Sensory Conversion Copy):** *"Hear the restaurant-grade sizzle the second your steak hits the pan. Hand-polished to a glass-smooth finish and triple-seasoned with grapeseed oil, this 10-inch skillet builds a crispy, golden crust — and wipes clean in 30 seconds without sticking."*

Look at what changed:
- **Sound:** *restaurant-grade sizzle*
- **Touch:** *glass-smooth finish*
- **Sight & Taste:** *crispy, golden crust*
- **Friction removed:** *wipes clean in 30 seconds without sticking*

You kept the real facts (10-inch, seasoned cast iron), but now the shopper can practically smell dinner cooking.`,
        callout: {
          type: 'tip',
          text: 'Mine your own 4- and 5-star customer reviews for sensory words. Real buyers naturally say things like "cloud-soft," "zero tinny taste," or "fits like a second skin." Using their exact words is called Voice-of-Customer (VoC) copywriting.',
        },
        practice: {
          type: 'scenario',
          question: 'Which product description best bridges the tactile gap for a $95 merino wool hoodie?',
          options: [
            '100% Merino Wool. Available in S, M, L, XL. Machine washable.',
            'Cloud-soft 220gsm merino wool that feels weightless against bare skin, breathes on brisk morning walks, and stays odor-free for 5 days of travel — zero itch, guaranteed.',
            'High-quality premium wool sweater crafted for modern everyday lifestyles.',
            'Our best-selling hoodie! Limited stock available — order yours today.',
          ],
          correctIndex: 1,
          explanation: 'It pairs a real material spec (220gsm merino wool) with vivid physical sensation ("cloud-soft", "weightless", "zero itch") and concrete daily outcomes (breathes, stays odor-free for 5 days).',
          hint: 'Look for specific sensory words paired with a real-life benefit rather than vague praise like "premium."',
        },
      },
      {
        heading: 'The mobile PDP copy hierarchy',
        body: `Most ecommerce shoppers browse on phones. On a small screen, nobody reads a 300-word wall of text inside the **buy box** (the top area of the page holding the price, variant picker, and Add-to-Cart button).

Instead, structure your PDP in five clear layers so both fast skimmers and careful researchers get what they need:

1. **Product Title + 1-Line Benefit Subtitle:** Say what it is and why it matters in one breath.
   *Example:* **AeroBrew Travel Press** — *Barista-grade espresso anywhere in 90 seconds.*
2. **Feature Highlights (3–4 Scannable Bullets Above the Button):** Baymard Institute testing shows shoppers explore products far more thoroughly when key points use short **feature highlights** (a bold micro-heading plus 1 short sentence) rather than plain paragraphs.
   - **Zero grit in your cup** — Micro-etched steel filter traps fine grounds cleanly.
   - **Hot for 6 hours** — Double-wall vacuum body keeps coffee steaming on long drives.
   - **Rinses clean in 10 seconds** — No paper filters or messy pods to buy.
3. **Anti-Anxiety Microcopy (Directly Under the Button):** **Microcopy** means tiny, helpful phrases placed right where users hesitate. Answer shipping, return, and trust worries in one line:
   *"Free 2-day shipping • 60-day taste trial • Lifetime leakproof warranty"*
4. **Collapsible Accordions (Expandable Drop-Downs):** Tuck deep secondary details (*Dimensions & Weight*, *Care Instructions*, *Shipping & Returns*) into neat accordions so the page stays clean.
5. **Us vs. Them Comparison Table (Below the Fold):** Show 4–5 honest rows comparing your product against a typical generic option so a higher price makes instant sense.`,
        callout: {
          type: 'warning',
          text: 'Never hide deal-breaker details (like apparel sizing, key allergens, or device compatibility) inside a closed accordion. Also make sure accordion text is rendered in the initial HTML DOM so search engines and screen readers can read it.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'According to ecommerce UX best practices, which information belongs inside a collapsed accordion rather than visible above the Add-to-Cart button?',
          options: [
            'The product price and core size selector.',
            'Secondary technical details such as full dimensions, care instructions, and detailed warranty terms.',
            'The main value proposition and product title.',
            'Critical compatibility warnings that prevent shoppers from buying the wrong model.',
          ],
          correctIndex: 1,
          explanation: 'Accordions work best for secondary details that researchers want on demand, while core decision criteria (price, sizing, key compatibility, primary benefits) should stay immediately visible.',
          hint: 'Keep must-know buying facts visible; fold deep reference details.',
        },
      },
      {
        heading: 'Worked code example: dynamic benefit bullets in Shopify Liquid',
        body: `If you manage a Shopify store with 50 products, you should never hardcode benefit bullets into your theme template — otherwise every product would show the same bullets!

Instead, store each product's 3–4 feature highlights in a **Shopify Metafield** (a custom data field attached to each product in Shopify Admin, such as \`custom.benefit_highlights\`, set to "List of single-line text"). Then render them right above the Add-to-Cart button using **Liquid** (Shopify's templating language).

Below is a clean, production-ready Liquid snippet you can drop into a Shopify Online Store 2.0 product section. Notice how it splits each bullet on a pipe character (\`|\`) so the bold micro-heading and plain benefit stay neatly formatted for mobile scanners.`,
        code: `{%- comment -%}
  Render up to 4 scannable PDP feature highlights from a Shopify product metafield.
  Metafield definition: custom.benefit_highlights (Type: List of single-line text)
  Example item format: "Zero Metallic Taste | Ceramic inner lining preserves pure coffee aroma."
{%- endcomment -%}

{% assign highlights = product.metafields.custom.benefit_highlights.value %}

{% if highlights != blank %}
  <ul class="pdp-highlights" aria-label="Key product benefits">
    {% for item in highlights limit: 4 %}
      {% assign parts = item | split: '|' %}
      <li class="pdp-highlights__item">
        {% if parts.size > 1 %}
          <strong>{{ parts[0] | strip }}</strong> — {{ parts[1] | strip }}
        {% else %}
          {{ item | strip }}
        {% endif %}
      </li>
    {% endfor %}
  </ul>
{% endif %}`,
        language: 'liquid',
        callout: {
          type: 'shopify',
          text: 'Always guard metafield blocks with {% if highlights != blank %} so products without custom bullets never render an empty <ul> box on the storefront.',
        },
        practice: {
          type: 'code',
          question: 'In the Liquid snippet above, what happens if a product has no value saved in `custom.benefit_highlights`?',
          options: [
            'Shopify throws a Liquid syntax error and breaks the product page.',
            'An empty bulleted list renders with four blank dashes.',
            'The `{% if highlights != blank %}` check skips the entire `<ul>` block cleanly.',
            'Shopify automatically falls back to the raw product description HTML.',
          ],
          correctIndex: 2,
          explanation: 'Checking `!= blank` prevents empty markup from rendering when a product does not yet have metafield highlights filled in.',
          hint: 'Look at the conditional wrapper right before the `<ul>` tag.',
        },
      },
      {
        heading: 'Common traps (and 2026 compliance rules)',
        body: `Even experienced ecommerce teams lose sales — or run into legal trouble — by falling into these four traps:

1. **Empty "luxury" adjectives:** Words like *premium*, *revolutionary*, *best-in-class*, and *high-quality* mean nothing on their own. Replace every empty adjective with proof. Instead of *"premium leather,"* write *"full-grain vegetable-tanned leather that softens and builds a rich patina over 5+ years."*
2. **Burying the "why it costs more" story:** If your mug is $78 and Amazon sells a similar-looking mug for $14, shoppers will bounce unless your copy explains the gap in the first 5 seconds (for example, ceramic inner lining, leakproof lock, lifetime warranty).
3. **Fake urgency and fake reviews:** Under the **FTC Rule on the Use of Consumer Reviews and Testimonials (16 CFR Part 465, in effect since October 2024)**, AI-generated fake reviews, buying fake social proof, suppressing genuine negative reviews, or offering discounts *in exchange for a 5-star review* are illegal in the US and carry heavy civil penalties. Only display real, verified customer reviews — and disclose any insider or paid relationships clearly.
4. **Writing for desktop only:** Always preview your PDP on a 375px-wide mobile screen. If the shopper has to scroll past three screens of copy before seeing the price and Add-to-Cart button, tighten your bullets.`,
        callout: {
          type: 'warning',
          text: 'You can invite customers to leave an honest review after purchase, but never condition a coupon or gift on the review being positive.',
        },
        practice: {
          type: 'scenario',
          question: 'A store owner wants to add "Get 20% off your next order when you leave a 5-star review!" right under their PDP review section. What should you advise?',
          options: [
            'Approve it — it is the fastest way to boost conversion rate.',
            'Reject it — conditioning a discount on a positive review violates the FTC Consumer Reviews and Testimonials Rule (16 CFR Part 465).',
            'Approve it, as long as the discount is under 25%.',
            'Move it inside a collapsed accordion so regulators will not see it.',
          ],
          correctIndex: 1,
          explanation: 'The FTC rule explicitly prohibits offering incentives conditioned on expressing a specific sentiment (such as leaving a positive or 5-star review).',
          hint: 'Think about the difference between asking for an honest review versus paying for a positive one.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Let's lock in the core rules of high-converting PDP copy:
- **Close the tactile gap:** Use the *Spec -> Sense -> Outcome* formula so shoppers can feel, hear, smell, or picture using the product.
- **Layer for mobile skimmers:** Lead with a title + 1-line benefit subtitle, 3–4 bold feature highlights, and anti-anxiety microcopy under the Add-to-Cart button.
- **Use accordions wisely:** Fold secondary reference specs into accessible HTML accordions, but keep sizing, price, and deal-breaker details visible.
- **Stay honest and specific:** Swap vague hype words for real proof, and keep all reviews and claims compliant with FTC rules.

**Try it yourself (10-minute drill):**
Pick any product page from a store you shop at often. Rewrite its top section using three pieces:
1. A **1-line benefit subtitle** under the product name.
2. **Three feature highlights** in \`Bold Micro-Heading — Short sensory outcome\` format.
3. **One line of anti-anxiety microcopy** to sit directly under the Add-to-Cart button.

Read your rewrite out loud on your phone. If you stumble over a sentence or spot a vague word like "premium," cut it and replace it with a concrete detail.`,
        practice: {
          type: 'calculation',
          question: 'Illustrative scenario: A PDP gets 10,000 monthly visits. After rewriting dry specs into sensory feature highlights and adding anti-anxiety microcopy, its conversion rate rises from 1.6% to 2.4% at a $75 Average Order Value (AOV). How much extra monthly revenue does that lift generate?',
          options: [
            '$3,000',
            '$6,000',
            '$12,000',
            '$18,000',
          ],
          correctIndex: 1,
          explanation: 'At 1.6%, 10,000 visits produce 160 orders ($12,000). At 2.4%, 10,000 visits produce 240 orders ($18,000). The difference is 80 extra orders × $75 = $6,000 in extra monthly revenue.',
          hint: 'Calculate the extra orders first: (2.4% - 1.6%) × 10,000 visits, then multiply by $75.',
        },
      },
    ],
    visualExample: {
      badge: 'PDP COPY TRANSFORMATION',
      title: 'Manufacturer Spec Sheet vs. Sensory Conversion PDP',
      brandScenario: 'Illustrative example: A Shopify DTC coffee gear brand selling a $78 insulated travel mug had strong ad traffic but low Add-to-Cart rates because the page read like a factory sheet.',
      hypothesis: 'Replacing dry factory specs with a benefit subtitle, sensory feature highlights, and risk-reversal microcopy beneath the Add-to-Cart button will help justify the $78 price and lift Add-to-Cart rate.',
      visualType: 'copywriting',
      metrics: [
        { label: 'Add-to-Cart Rate (Illustrative)', before: '3.2%', after: '5.8%', lift: '+81.2%', isPositive: true },
        { label: 'Product Page CVR (Illustrative)', before: '1.6%', after: '2.7%', lift: '+68.8%', isPositive: true },
        { label: 'Return Rate (Illustrative)', before: '6.4%', after: '4.1%', lift: '-35.9%', isPositive: true },
      ],
      baseline: {
        title: 'Factory Spec Copy (Before)',
        tag: 'DRY & GENERIC',
        description: 'Lists raw materials with zero sensory imagery, price justification, or objection handling.',
        elements: [
          { label: 'ThermoMug 16oz — Matte Black', type: 'text', variant: 'neutral' },
          { label: 'Double-wall stainless steel. BPA-free lid. 16oz capacity. Hand wash recommended.', type: 'text', variant: 'danger' },
          { label: 'Add to Cart — $78', type: 'button', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Sounds identical to a $14 generic mug — fails to justify the $78 price tag.',
          'Zero sensory appeal or daily-life transformation.',
          'No shipping, warranty, or return reassurance near the button.',
        ],
      },
      optimized: {
        title: 'Sensory Benefit PDP (After)',
        tag: 'SENSORY + PROOF',
        description: 'Justifies the $78 price through ceramic-lined taste protection, leakproof commute confidence, and clear risk reversal.',
        elements: [
          { label: 'ThermoMug 16oz — Zero Metallic Taste, Piping Hot for 12 Hours', type: 'text', variant: 'primary', highlight: true },
          { label: '✓ True-Taste Ceramic Lining — savor pure coffee aroma, never tinny steel', type: 'pill', variant: 'success' },
          { label: '✓ 100% Bag-Safe Twist Lock — toss it in your laptop bag with zero leaks', type: 'pill', variant: 'success' },
          { label: 'Add to Cart — $78 (Free Express Shipping)', type: 'button', variant: 'success', highlight: true },
          { label: '60-Day Commute Trial • Lifetime Leakproof Warranty', type: 'badge', variant: 'info' },
        ],
        critiqueOrBenefits: [
          'Directly solves the top customer complaints about steel mugs (metallic taste and bag leaks).',
          'Justifies the $78 price through tangible daily-use value.',
          'Anti-anxiety microcopy below the CTA removes shipping and quality doubts.',
        ],
      },
      keyTakeaways: [
        'Higher prices require clear storytelling — raw specs make your product feel like a commodity.',
        'Sensory words ("piping hot", "pure aroma", "never tinny steel") trigger taste and touch.',
        'Pair the Add-to-Cart button with concise shipping and warranty reassurance.',
      ],
      developerNotes: 'Store the 3–4 feature highlights in a Shopify product metafield (list of single-line text) so merchants can edit per-SKU benefits in Shopify Admin without touching Liquid code.',
    },
    deepDive: {
      title: 'Building a Scalable PDP Copy System Across 100+ SKUs',
      overview: 'Writing one great product description is easy. Maintaining high-converting, sensory PDP copy across a large Shopify catalog requires a repeatable Voice-of-Customer (VoC) workflow, structured metafields, and disciplined A/B testing.',
      realWorldScenario: 'A DTC apparel and travel-gear brand with 120 SKUs migrates from pasted supplier descriptions to a layered PDP architecture. Instead of rewriting all 120 pages at once, the CRO team prioritizes the top 15 products driving 80% of traffic, builds a metafield schema for feature highlights, and tests the new buy-box hierarchy against the control.',
      technicalPlaybook: [
        'Export the top 15–20 products by traffic and revenue from GA4 or Shopify Analytics so you focus copywriting hours where revenue impact is highest.',
        'Mine 100+ real customer reviews, support tickets, and return reasons for each hero product to collect sensory phrases and top buying objections.',
        'Create structured Shopify product metafields (`custom.benefit_subtitle`, `custom.benefit_highlights`, `custom.shipping_microcopy`) in Shopify Admin.',
        'Render the feature highlights and microcopy cleanly in your Online Store 2.0 product template, keeping accordion content in the initial HTML DOM for SEO and accessibility.',
        'Run a clean split test (or sequential before/after cohort check on high-volume SKUs) measuring Add-to-Cart rate, Product Page CVR, and 30-day return rate.',
      ],
      clientPitchTip: 'When pitching a PDP copy overhaul to a store owner, never call it "rewriting descriptions." Position it as "closing the price-justification gap on your top 15 revenue-driving SKUs using real customer voice data."',
    },
    mistakes: [
      'Copy-pasting dull manufacturer spec sheets as your product description, creating duplicate content with zero emotional pull.',
      'Placing giant unbroken paragraphs above the Add-to-Cart button on mobile screens instead of scannable feature highlights.',
      'Using vague hype words ("premium", "best-in-class") or non-compliant review incentives instead of concrete sensory proof.',
    ],
    checklist: [
      'Added a clear 1-line benefit subtitle directly beneath the product title.',
      'Translated raw specs into 3–4 scannable sensory feature highlights using Spec -> Sense -> Outcome.',
      'Placed concise anti-anxiety microcopy (shipping, trial, warranty) right beneath the Add-to-Cart button.',
      'Moved secondary specs into accessible HTML accordions while keeping sizing and deal-breaker details visible.',
    ],
    furtherReading: [
      { title: 'Baymard Institute: Structuring Product Page Descriptions by Highlights', url: 'https://baymard.com/blog/structuring-product-page-descriptions-by-highlights' },
      { title: 'Shopify: How To Write a Product Description That Sells', url: 'https://www.shopify.com/blog/lower-bounce-rate-product-descriptions' },
      { title: 'Shopify Dev: Liquid Metafield Object Reference', url: 'https://shopify.dev/docs/api/liquid/objects/metafield' },
    ],
    simpleEnglish: {
      coreIdea: 'Online shoppers cannot touch or try your product, so your words must act like their senses and answer their doubts right beside the buy button.',
      simplifiedTerms: [
        {
          term: 'Tactile Gap',
          simpleMeaning: 'The missing feeling of holding, touching, or testing a product when you shop online.',
          analogy: 'Like trying to pick a ripe peach from a photograph instead of squeezing it in the grocery aisle.',
        },
        {
          term: 'Feature Highlights',
          simpleMeaning: 'Short, scannable bullet points with a bold title and one clear benefit sentence.',
          analogy: 'Like highway road signs you can read at 60 mph instead of a dense book page.',
        },
        {
          term: 'Anti-Anxiety Microcopy',
          simpleMeaning: 'Tiny reassuring notes (like free returns or warranty info) placed right next to the buy button.',
          analogy: 'Like a friendly cashier saying "Keep the receipt — you can bring it back anytime within 60 days."',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Your product page copy replaces the five senses shoppers lose when buying behind a screen.' },
        { heading: 'Turning boring specs into sensory benefits', simpleSummary: 'Use Spec -> Sense -> Outcome to turn dry factory facts into vivid everyday benefits.' },
        { heading: 'The mobile PDP copy hierarchy', simpleSummary: 'Layer your page with a subtitle, 3–4 feature highlights, button microcopy, accordions, and a comparison table.' },
        { heading: 'Worked code example: dynamic benefit bullets in Shopify Liquid', simpleSummary: 'Store per-product bullets in Shopify metafields and render them safely with a Liquid loop.' },
        { heading: 'Common traps (and 2026 compliance rules)', simpleSummary: 'Avoid vague hype words, hide nothing critical, and follow FTC rules banning fake or paid-positive reviews.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Practice rewriting one real product page into a subtitle, three sensory highlights, and one line of microcopy.' },
      ],
      keyTakeaway: 'Never sell raw factory specs — translate every real feature into a sensory feeling and place trust reassurance right beside the Add-to-Cart button.',
    },
  },
  {
    id: 'copy-m6-l2',
    moduleId: 'copy-module-6',
    slug: 'long-form-sales-pages-mechanism-value-stack-and-guarantees',
    title: 'Long-Form Sales Pages: The Unique Mechanism, Value Stack & Risk-Reversal',
    estimatedMinutes: 55,
    objectives: [
      'Explain when a product needs a long-form sales page instead of a short product card',
      'Write a two-part Unique Mechanism (Problem + Solution) so skeptical buyers believe "this time is different"',
      'Build an honest, compliant Value Stack with price anchoring that makes the offer feel like a clear win',
      'Craft specific Risk-Reversal guarantees that lower buyer anxiety without inviting abuse',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `You do not need a 2,000-word sales page to sell a $12 phone cable. People already know what a cable does, and the risk of a bad purchase is tiny.

Now imagine asking a stranger to spend $500 on a posture trainer, $900 on an online course, or $2,500 on a B2B audit. Suddenly, their brain raises ten shields at once: *"Will this actually work for me? I tried something like this last year and wasted my money. What if I hate it?"*

A **long-form sales page** is a structured, step-by-step persuasion page designed for higher-priced, unfamiliar, or high-consideration offers. Think of it like a **courtroom closing argument**, not a billboard. A billboard only flashes a slogan. A courtroom lawyer walks the jury through the story calmly: what really caused the problem, why old fixes failed, what new method solves it, real proof from witnesses, and why saying yes carries zero risk.

People do not hate long copy — they hate **boring** copy. When someone is considering a big purchase, they will happily read every word that helps them feel safe making the right choice.`,
        callout: {
          type: 'note',
          text: 'Copywriting research from Copyhackers and CXL consistently shows that page length should match buyer awareness and purchase risk: higher price or higher skepticism requires more explanation and proof.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'When is a long-form sales page most appropriate?',
          options: [
            'For every single low-cost commodity item like socks or charging cables.',
            'For higher-ticket, unfamiliar, or skeptical markets where buyers need deeper explanation, proof, and risk reduction before buying.',
            'Only when you want to stuff extra keywords for search engines.',
            'Whenever you do not have good product photos.',
          ],
          correctIndex: 1,
          explanation: 'Long-form sales pages earn their length when purchase price, complexity, or past buyer skepticism is high enough that a short product card cannot answer all objections.',
          hint: 'Match the length of the argument to the size of the buyer’s risk and skepticism.',
        },
      },
      {
        heading: 'The Unique Mechanism: why "this time is different"',
        body: `If your prospect has already tried two or three competing products and failed, promising *"better results!"* will bounce right off them. To earn belief, you need a **Unique Mechanism** (a direct-response concept popularized by copywriting legend Eugene Schwartz and modernized by marketers like Todd Brown).

A strong Unique Mechanism has two halves:
1. **Unique Mechanism of the Problem (UMP):** Reveal the *hidden root cause* why their past attempts failed. This removes guilt — the buyer realizes, *"It wasn't my fault; the old method was flawed."*
2. **Unique Mechanism of the Solution (UMS):** Give a clear, concrete name to the specific part of your product or method that fixes that root cause.

**Worked example ($240 Posture Trainer):**
- **Weak Promise (No Mechanism):** *"Fix your slouching and get rid of back pain fast with our ergonomic posture strap!"* (Sounds like every $15 strap online.)
- **UMP (Why old straps fail):** *"Rigid elastic braces actually weaken your upper-back muscles over time because they hold you up FOR you — the moment you take the brace off, you slouch even worse."*
- **UMS (Why ours works):** *"Our **Micro-Pulse Bio-Feedback Sensor** uses zero stiff straps. It rests lightly between your shoulder blades and sends a gentle tap only when you slouch past 15 degrees — training your own core muscles to hold good posture automatically in 14 days."*

Notice how the UMP + UMS turns a skeptical *"I already tried a posture brace"* into *"Aha, that makes total sense!"*`,
        callout: {
          type: 'tip',
          text: 'Your Unique Mechanism must be real and truthful — never invent fake science. Often your mechanism is simply a real engineering detail, ingredient pairing, or workflow step that your competitors forget to explain.',
        },
        practice: {
          type: 'scenario',
          question: 'You are writing a sales page for a $490 sleep-coaching program aimed at busy founders who have already tried melatonin and sleep apps. Which opening best establishes a Unique Mechanism of the Problem (UMP)?',
          options: [
            'Get 8 hours of deep, restful sleep starting tonight with our proven program!',
            'Melatonin and white-noise apps only mask bedtime symptoms — they never reset your daytime cortisol spike, which is why you still wake up wired at 3:00 AM.',
            'Join 500+ founders who love our simple, easy-to-follow sleep videos.',
            'Buy today and save 40% off our regular enrollment fee.',
          ],
          correctIndex: 1,
          explanation: 'It explains a clear root cause (daytime cortisol spikes) for why past solutions (melatonin and apps) failed, removing self-blame and setting up the new solution.',
          hint: 'Look for the option that explains WHY past tools did not solve the root problem.',
        },
      },
      {
        heading: 'Price anchoring & the honest Value Stack',
        body: `Humans never judge a price in isolation — we always compare it to a reference point called a **Price Anchor**. If you drop "$497" in the first paragraph, it feels expensive. If you frame what the buyer gets and what the alternative costs first, the exact same $497 feels like a bargain.

Build your price presentation in two steps:
1. **Anchor against real alternatives or inaction:** Compare your offer to a realistic alternative they already understand.
   *Example:* *"Hiring a senior conversion copywriter for one sales page typically costs $4,000–$8,000. Leaving a low-converting page unfixed drains thousands in wasted ad spend every quarter."*
2. **Present the Value Stack:** A **Value Stack** breaks your offer into clear, named pieces (core product + tools + support + bonuses) so the buyer sees everything included before seeing the price.

**Worked example (Copywriting System — $297):**
- **Core Program:** 6-Module Conversion Copywriting System (step-by-step video lessons + live teardown walkthroughs)
- **Bonus 1 (Solves the "blank page" problem):** 25 Annotated Landing Page & Email Templates (sold separately for $99)
- **Bonus 2 (Solves the "client onboarding" problem):** Client Discovery Interview Script & VoC Research Sheet (sold separately for $49)
- **Total standalone price:** $445 — **Included together today for $297.**

Notice the **Golden Rule of Bonuses**: every bonus must solve the *next logical obstacle* the buyer will hit right after buying your core offer.`,
        callout: {
          type: 'warning',
          text: 'Keep Value Stack numbers 100% real. Under the FTC Guides Against Deceptive Pricing (16 CFR Part 233), inventing fake "$2,997 Value!" price tags for free PDFs that were never sold at that price is deceptive advertising — and modern buyers spot it immediately.',
        },
        practice: {
          type: 'scenario',
          question: 'You are selling a $297 Conversion Copywriting Course. Which bonus adds the strongest real conversion lift to your Value Stack?',
          options: [
            'A 5-page motivational quote wallpaper pack labeled "$497 Value!"',
            'A practical "Swipe & Deploy" Library of 25 Annotated Page Templates plus a Client Discovery Script that solves the blank-page problem right after finishing the course.',
            'A 10% discount code for an unrelated coffee roaster.',
            'An extra 25 hours of unedited, rambling livestream recordings.',
          ],
          correctIndex: 1,
          explanation: 'High-converting bonuses speed up time-to-result and solve the immediate next hurdle (turning lessons into finished pages) without fake inflated valuations.',
          hint: 'Ask: What is the very next obstacle the buyer faces right after saying yes?',
        },
      },
      {
        heading: 'Risk-reversal guarantees that erase buying fear',
        body: `In the well-known MECLABS conversion formula, **anxiety** is one of the biggest conversion killers. Every purchase involves risk: *"What if I pay and this doesn't work?"*

**Risk Reversal** means shifting that risk off the customer's shoulders and onto yours. When a seller offers a bold, specific guarantee, it sends a powerful psychological signal: *"This product works so well that we are happy to stand behind it."*

Choose the guarantee type that fits your offer:
- **Unconditional Guarantee (Best for ecommerce & self-paced courses):**
  *"Try it for 60 days. If you don't love the results — even if the bottle is empty — send one quick email and we'll refund 100% of your purchase."*
- **Conditional / Action-Based Guarantee (Best for coaching, B2B, & cohorts):**
  *"Complete the 4 sprints and publish your new sales page. If it doesn't beat your old page or pay back your tuition within 60 days, show us your work and we'll refund every penny."*
- **Anti-Hassle Micro-Guarantee (Removes hidden return effort):**
  *"Free prepaid return label inside every box — zero restocking fees, no phone calls required."*

**Worked before/after guarantee rewrite:**
- **Before (Cold & Legalistic):** *"Refunds accepted within 7 days on unopened merchandise only. Subject to a 15% restocking fee."*
- **After (Warm & Human):** *"60-Day Home Trial: Sleep on it for two full months. Not the best sleep of your year? Click one link in your receipt email for a free prepaid return label and a 100% refund."*`,
        callout: {
          type: 'tip',
          text: 'Place your guarantee box right beside or directly under your main pricing and checkout CTA — the exact moment when buying fear peaks.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why does upgrading from a strict "7-day unopened return policy" to a warm "60-day trial guarantee" often improve overall profitability?',
          options: [
            'Because buyers forget where they bought the item after 60 days.',
            'Because lowering buying anxiety lifts conversion rates significantly, while buyers who feel unhurried and supported often refund less, not more.',
            'Because guarantees legally prevent customers from requesting refunds.',
            'Because it allows you to remove all customer testimonials from the page.',
          ],
          correctIndex: 1,
          explanation: 'Strong, clear risk reversal lowers purchase friction and buyer’s remorse. The lift in new conversions typically far outweighs any small change in refunds.',
          hint: 'Compare how a generous guarantee affects both conversion rate and buyer confidence.',
        },
      },
      {
        heading: 'How the pros do it: putting the page together without traps',
        body: `Great long-form sales pages follow a clear emotional and logical flow from top to bottom:
1. **Above-the-Fold Hero:** Clear promise + who it is for + primary CTA (for warm buyers already ready to act).
2. **Problem & Empathy:** Mirror the reader's daily frustration in their own words.
3. **Unique Mechanism (UMP -> UMS):** Explain why old solutions failed and introduce your named method.
4. **Proof Stack:** Place real case studies, verified reviews, and before/after examples right next to big claims.
5. **Offer, Price Anchor & Honest Value Stack:** Show everything included, anchor against real alternatives, then reveal the price.
6. **Risk-Reversal Guarantee + FAQ:** Erase final doubts and repeat the CTA.

**Three pro rules to stay credible (and legal) in 2026:**
- **Never fake scarcity:** Avoid fake evergreen countdown timers that reset when you refresh the page. Use real cohort start dates or real inventory limits.
- **Substantiate every claim and review:** Under the FTC Consumer Reviews and Testimonials Rule (16 CFR Part 465), never invent testimonials, cherry-pick atypical earnings results without clear typical-results disclaimers, or hide paid relationships.
- **Make long pages skimmable:** Even on a 2,500-word sales page, busy readers skim headings first. Your subheadings alone should tell the entire story from problem to offer.`,
        callout: {
          type: 'note',
          text: 'Test your sales page with the "Subheading Scan": read ONLY the headings and bold callouts from top to bottom. If a reader still understands your mechanism, proof, offer, and guarantee, your structure is rock-solid.',
        },
        practice: {
          type: 'calculation',
          question: 'Illustrative scenario: A $400 course sales page gets 2,000 visits/month. Upgrading the offer with a Unique Mechanism, honest Value Stack, and 60-day guarantee lifts conversion rate from 1.5% to 2.5%, while refunds rise slightly from 4% to 5%. What is the net monthly revenue after refunds BEFORE vs. AFTER?',
          options: [
            'Before: $11,520 | After: $19,000 (+$7,480 net/month)',
            'Before: $12,000 | After: $20,000 (+$8,000 net/month)',
            'Before: $10,000 | After: $14,000 (+$4,000 net/month)',
            'Before: $11,520 | After: $15,200 (+$3,680 net/month)',
          ],
          correctIndex: 0,
          explanation: 'Before: 2,000 × 1.5% = 30 sales × $400 = $12,000 gross; minus 4% refunds ($480) = $11,520 net. After: 2,000 × 2.5% = 50 sales × $400 = $20,000 gross; minus 5% refunds ($1,000) = $19,000 net. Net gain = +$7,480/month.',
          hint: 'Compute gross revenue (visits × CVR × $400), then multiply by (1 - refund rate) for each case.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Here is your long-form sales page blueprint in four bullets:
- **Match length to risk:** Use long-form sales pages when price, complexity, or skepticism is high.
- **Lead with a Unique Mechanism:** Explain why past fixes failed (UMP) before naming your real method (UMS).
- **Anchor and stack honestly:** Compare against real alternatives and include bonuses that solve the next logical obstacle — never fake "$9,997 value!" tags.
- **Reverse the risk:** Write a warm, human, specific guarantee and place it right beside your checkout CTA.

**Try it yourself (15-minute drill):**
Pick one high-ticket product or service ($200+) — either your own or a real brand you admire. Write a 4-part mini-brief:
1. **UMP (2 sentences):** Why do common competing solutions fail?
2. **UMS (2 sentences):** What named part of this offer fixes that root cause?
3. **2 Practical Bonuses:** What are the first two obstacles a buyer hits after purchasing, and what real tool solves each?
4. **Risk-Reversal Box (3 sentences):** Write a warm, specific guarantee with zero legalese.`,
        practice: {
          type: 'multiple-choice',
          question: 'Which sequence represents the strongest persuasive order for a high-ticket long-form sales page?',
          options: [
            'Price Reveal -> Random Bonuses -> Company History -> Problem Description',
            'Hero Promise -> Problem & Empathy -> Unique Mechanism (UMP + UMS) -> Proof Stack -> Price Anchor & Value Stack -> Risk-Reversal Guarantee & CTA',
            'Refund Legal Terms -> Price Reveal -> Feature List -> Hero Headline',
            'FAQ Section -> Fake Countdown Timer -> Price Reveal -> Mechanism',
          ],
          correctIndex: 1,
          explanation: 'Building empathy, mechanism, proof, and value BEFORE revealing the price — and closing with clear risk reversal — aligns with how skeptical buyers evaluate high-ticket decisions.',
          hint: 'Value, mechanism, and proof must come before the price reveal.',
        },
      },
    ],
    visualExample: {
      badge: 'SALES PAGE OFFER BLOCK',
      title: 'Cold Price Drop vs. Mechanism + Honest Value Stack + Risk Reversal',
      brandScenario: 'Illustrative example: A B2B SaaS training brand selling a $497 Conversion Copywriting Program saw readers drop off right at the pricing box because the offer looked like a generic video bundle with a strict refund rule.',
      hypothesis: 'Framing the named Unique Mechanism, anchoring against agency costs, presenting an honest Value Stack with obstacle-solving bonuses, and upgrading to a 60-day guarantee will lift checkout starts and net revenue.',
      visualType: 'pricing',
      metrics: [
        { label: 'Sales Page CVR (Illustrative)', before: '1.4%', after: '2.6%', lift: '+85.7%', isPositive: true },
        { label: 'Checkout Start Rate (Illustrative)', before: '3.1%', after: '5.4%', lift: '+74.2%', isPositive: true },
        { label: 'Refund Rate (Illustrative)', before: '4.2%', after: '3.8%', lift: '-9.5%', isPositive: true },
      ],
      baseline: {
        title: 'Cold Price Box (Before)',
        tag: 'HIGH FRICTION',
        description: 'Drops the price with no anchor, generic deliverables, and a harsh legalistic refund disclaimer.',
        elements: [
          { label: 'Copywriting Video Course — $497', type: 'price', variant: 'neutral' },
          { label: 'Includes 12 video lessons and PDF slides.', type: 'text', variant: 'neutral' },
          { label: 'Buy Now — $497', type: 'button', variant: 'neutral' },
          { label: 'All digital sales are final. No refunds after login.', type: 'alert', variant: 'danger' },
        ],
        critiqueOrBenefits: [
          'Zero price anchoring — $497 feels steep compared to cheap generic video courses.',
          'No Unique Mechanism explaining why this system works when others fail.',
          'Harsh "all sales final" text spikes buyer anxiety right at the CTA.',
        ],
      },
      optimized: {
        title: 'Anchored Value Stack + Risk Reversal (After)',
        tag: 'MECHANISM + SAFE YES',
        description: 'Anchors against hiring an agency, names the mechanism, includes practical bonuses, and removes risk with a clear 60-day guarantee.',
        elements: [
          { label: 'The 7-Sweep Conversion Copy System — $497 (vs. $4,000+ for one agency page)', type: 'price', variant: 'primary', highlight: true },
          { label: '✓ Core 6-Module System + Live Page Teardowns', type: 'pill', variant: 'success' },
          { label: '✓ Bonus: 25 Annotated Page & Email Templates (solves blank-page friction)', type: 'pill', variant: 'success' },
          { label: '✓ Bonus: Client VoC Interview Script & Research Tracker', type: 'pill', variant: 'success' },
          { label: 'Enroll Risk-Free — $497', type: 'button', variant: 'success', highlight: true },
          { label: '60-Day Action Guarantee: Launch 1 rewritten page. If it does not beat your control, email us for a 100% refund.', type: 'badge', variant: 'info' },
        ],
        critiqueOrBenefits: [
          'Anchors $497 against the real cost of hiring an outside agency.',
          'Every bonus solves an immediate next-step obstacle with zero fake inflated valuations.',
          'Clear 60-day action guarantee reverses risk right beneath the checkout button.',
        ],
      },
      keyTakeaways: [
        'Never reveal a high-ticket price before establishing the Unique Mechanism and a real Price Anchor.',
        'Build Value Stacks around practical, obstacle-solving bonuses rather than inflated fake dollar figures.',
        'Warm, specific Risk-Reversal copy beside the CTA directly lowers buying anxiety.',
      ],
      developerNotes: 'Keep the pricing box, Value Stack bullets, and guarantee badge inside a single cohesive semantic `<section>` with a sticky mobile CTA bar that scrolls smoothly to the offer block.',
    },
    deepDive: {
      title: 'Architecting High-Ticket Long-Form Sales Pages with Real Proof',
      overview: 'When selling $300–$3,000+ products, courses, or services, your sales page must do the work of a skilled consultative salesperson. Combining a truthful Unique Mechanism, real-world proof, ethical price anchoring, and clear risk reversal turns cold skepticism into confident purchases.',
      realWorldScenario: 'A Shopify agency launching a $1,200 CRO & Copywriting Accelerator struggles with a 0.9% conversion rate on a short landing page. After interviewing 15 prospects who did not buy, they discover two blockers: buyers had already bought generic courses that collected dust, and they feared the program would not fit their store. Rebuilding the page around a named "VoC-to-Wireframe Sprint" mechanism, 3 real student case studies, a practical template bonus stack, and a 60-day action guarantee doubles conversions.',
      technicalPlaybook: [
        'Interview 10–15 past buyers and non-buyers to uncover what solutions they tried before and why those solutions failed (your UMP raw material).',
        'Name your real differentiator cleanly (your UMS) and write a 1-paragraph plain-English explanation a beginner can repeat to a friend.',
        'Draft a "Subheading Skeleton" first — ensure every section heading flows logically from Problem -> Mechanism -> Proof -> Offer -> Guarantee.',
        'Audit every bonus, price comparison, and testimonial against FTC guidelines (16 CFR Part 233 & Part 465) to eliminate fake valuations or unverified claims.',
        'Instrument scroll depth (25%, 50%, 75%, 100%) and CTA click events in GA4 plus session recordings so you can spot exact drop-off sections and iterate.',
      ],
      clientPitchTip: 'When a client worries "nobody reads long pages anymore," show them their own scroll-map or sales-call transcript: high-ticket buyers ask 10+ questions before paying, and a well-structured long-form page answers all 10 on autopilot 24/7.',
    },
    mistakes: [
      'Dropping the price at the top of a long-form sales page before establishing the Unique Mechanism, proof, and a clear price anchor.',
      'Padding the Value Stack with fake, inflated "$2,997 value!" filler PDFs that violate deceptive pricing rules and destroy reader trust.',
      'Using cold, legalistic refund disclaimers ("15% restocking fee, all sales final") instead of warm, human Risk-Reversal language.',
    ],
    checklist: [
      'Clearly articulated both the Unique Mechanism of the Problem (UMP) and Unique Mechanism of the Solution (UMS).',
      'Anchored the offer against a realistic alternative or cost of inaction before revealing the price.',
      'Built an honest Value Stack where every bonus solves the buyer’s next logical obstacle.',
      'Placed a bold, human, specific Risk-Reversal guarantee directly beside the primary checkout CTA.',
    ],
    furtherReading: [
      { title: 'Copyhackers: How to Write a Sales Page', url: 'https://copyhackers.com/2018/12/how-to-write-a-sales-page/' },
      { title: 'CXL: How to Write a Sales Page That Converts', url: 'https://cxl.com/blog/sales-page-examples/' },
      { title: 'FTC: Rule on the Use of Consumer Reviews and Testimonials (16 CFR Part 465)', url: 'https://www.ftc.gov/legal-library/browse/rules/rulemaking-use-of-consumer-reviews-testimonials' },
    ],
    simpleEnglish: {
      coreIdea: 'When a product costs more or feels risky, buyers need a clear story explaining why old fixes failed, how your method is different, why the price is fair, and why trying it is safe.',
      simplifiedTerms: [
        {
          term: 'Unique Mechanism',
          simpleMeaning: 'The real reason old solutions failed and the specific named part of your product that fixes it.',
          analogy: 'Like a doctor explaining that your headache comes from tight neck muscles (not dehydration), so targeted stretching works where extra water failed.',
        },
        {
          term: 'Price Anchor',
          simpleMeaning: 'A realistic comparison number you show before your price so the buyer has context for its value.',
          analogy: 'Like seeing a $120 restaurant steak on the menu right before noticing the $38 burger — suddenly $38 feels very reasonable.',
        },
        {
          term: 'Risk Reversal',
          simpleMeaning: 'A clear, friendly guarantee that moves the risk of a bad purchase from the buyer onto the seller.',
          analogy: 'Like a test drive at a car dealership — you get to feel how it handles before committing for good.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Long-form sales pages work like a calm courtroom argument for higher-priced or skeptical purchases.' },
        { heading: 'The Unique Mechanism: why "this time is different"', simpleSummary: 'Pair the Mechanism of the Problem (why old fixes failed) with the Mechanism of the Solution (your named method).' },
        { heading: 'Price anchoring & the honest Value Stack', simpleSummary: 'Anchor against real alternatives and stack practical bonuses with honest, verifiable values.' },
        { heading: 'Risk-reversal guarantees that erase buying fear', simpleSummary: 'Replace cold legal refund rules with a warm, specific guarantee placed right beside the buy button.' },
        { heading: 'How the pros do it: putting the page together without traps', simpleSummary: 'Follow a scannable persuasion order and avoid fake scarcity or non-compliant reviews.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Draft a 4-part mini-brief (UMP, UMS, 2 bonuses, and a guarantee) for a real high-ticket offer.' },
      ],
      keyTakeaway: 'Earn the sale before showing the price: explain the real mechanism, stack honest obstacle-solving value, and remove buying fear with a human guarantee.',
    },
  },
];

export default LESSONS;

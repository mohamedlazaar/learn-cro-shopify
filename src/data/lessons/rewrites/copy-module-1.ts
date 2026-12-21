import { Lesson } from '../../../types/curriculum';

const LESSONS: Lesson[] = [
  {
    id: 'copy-m1-l1',
    moduleId: 'copy-module-1',
    slug: 'what-conversion-copywriting-actually-is',
    title: 'What Conversion Copywriting Actually Is: Clarity, Rule of One & MECLABS',
    estimatedMinutes: 40,
    objectives: [
      'Tell the difference between conversion copywriting, brand writing, and content marketing',
      'Run a 5-second clarity check so visitors instantly understand your offer',
      'Apply the Rule of One to sharpen landing pages, product pages, and emails',
      'Use the MECLABS Conversion Sequence Heuristic to spot why a page is losing sales',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine walking into a shoe store because your heels hurt after long shifts. One salesperson greets you with a poem: *"Step into the horizon of your unbound spirit."* Another salesperson asks, *"On your feet all day? Try these cushioned insoles—they take the pressure off your heels in five minutes, and you can wear them for 30 days risk-free."*

Which salesperson gets the sale? The second one, every time.

That is the difference between creative writing and **conversion copywriting**. Conversion copywriting—a discipline popularized by Joanna Wiebe of Copyhackers—means using real customer research and buyer psychology to write words that guide a reader to take one clear, measurable action. That action is called a **conversion** (for example: clicking "Add to Cart," starting a free trial, or joining an email list).

Beginners often mix up three different types of marketing writing:
• **Content Marketing:** Teaches or entertains to build long-term trust (blog posts, how-to guides, YouTube scripts).
• **Brand Copywriting:** Shapes how people feel about a famous brand (like Nike's *"Just Do It"*—which works because Nike spent decades and billions of dollars building recognition).
• **Conversion Copywriting:** Uses **Voice-of-Customer (VoC)** data—the exact words real buyers use in reviews, surveys, and support chats—to move a reader to act *right now* on a landing page, **PDP (Product Detail Page)**, email, or ad.

Research from the **Nielsen Norman Group (NN/g)** shows that roughly 79% of web visitors scan a new page instead of reading word-for-word. People are busy, skeptical, and one tap away from closing the tab. That is why the #1 rule of conversion copywriting is simple: **clarity always beats cleverness.** A confused visitor never buys.`,
        callout: {
          type: 'tip',
          text: 'Joanna Wiebe’s 80/20 Rule: Great conversion copywriters spend about 80% of their time on research (reading customer reviews, support tickets, and survey answers) and only 20% writing. Good copy is assembled from customer truth, not invented out of thin air.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'A small Shopify brand selling ergonomic office chairs wants to lift its Product Detail Page (PDP) conversion rate. Which approach best fits conversion copywriting?',
          options: [
            'Write a poetic slogan about "redefining modern workspace art" so the brand feels luxurious.',
            'Mine customer reviews for exact pain points (like lower-back stiffness) and write clear, benefit-led copy that guides visitors to click Add to Cart.',
            'Publish a 3,000-word history of Scandinavian furniture design on the product page.',
            'Copy Nike’s minimalist two-word headline style to build mystery around the chair.',
          ],
          correctIndex: 1,
          explanation: 'Conversion copywriting relies on Voice-of-Customer (VoC) research and clear, action-oriented language to drive a measurable step like clicking Add to Cart. Poetic mystery and long educational essays belong to brand or content writing, not a high-intent PDP.',
          hint: 'Think about which option uses real customer language to make the buying decision easy right now.',
        },
      },
      {
        heading: 'The 5-Second Clarity Test (and how to run one today)',
        body: `When a shopper lands on your website, they look at the **above-the-fold** area first—the part of the screen visible before scrolling. You have about **5 seconds** to answer three questions in plain English:

1. **What is this?** (The exact product or service)
2. **Who is it for?** (The specific person or situation)
3. **Why should I care right now?** (The clear outcome or problem solved)

If a stranger cannot answer those three questions after a 5-second glance, your **bounce rate** (the percentage of visitors who leave immediately without taking action) shoots up.

**Worked Example — Side-Sleeper Earbuds Hero Headline**
Suppose a Shopify store sells ultra-thin noise-canceling earbuds built for people who sleep on their side.

• **Before (Clever but blurry):**
  Headline (H1): *"Silence the Chaos. Awaken Your Dreamscape."*
  Subheadline: *"Engineered for nocturnal harmony."*
  *Why it fails:* In 5 seconds, a visitor cannot tell if this brand sells mattresses, sleep tea, blackout curtains, or earbuds.

• **After (Clear and specific):**
  Headline (H1): *"Side-Sleeper Earbuds That Block Snoring—Without Hurting Your Ears."*
  Subheadline: *"Ultra-thin soft silicone fits flat against your pillow so you sleep through the night. Try risk-free for 60 nights."*
  *Why it wins:* In 3 seconds, the reader knows the exact product (earbuds), who it is for (side sleepers), the pain it solves (snoring + ear pain), and the safety net (60-night trial).

You do not need to guess whether your hero passes this test. Modern CRO teams use tools like **Lyssna** (formerly UsabilityHub) to run a real **Five-Second Test**: you upload a screenshot of your hero section (desktop and mobile), show it to 15–25 testers for 5 seconds, hide the image, and ask *"What does this company sell, and who is it for?"* If fewer than 8 out of 10 people answer accurately, rewrite the headline before spending another dollar on ads.`,
        callout: {
          type: 'shopify',
          text: 'Always run your 5-second test on a mobile screenshot too. On most Shopify stores, the majority of paid social traffic arrives on a phone—where a bloated headline or oversized banner can push your main button below the fold.',
        },
        practice: {
          type: 'scenario',
          question: 'You run a 5-second test on Lyssna for a cold-brew coffee concentrate brand. After seeing the hero headline "Elevate Your Morning Ritual," 14 out of 20 testers guess the site sells tea, yoga mats, or candles. What is your best next move?',
          options: [
            'Keep the headline because "ritual" sounds warm and emotional, and just make the Buy button brighter.',
            'Rewrite the H1 to explicitly name cold-brew coffee concentrate, who it is for, and the main benefit (e.g., "Cafe-Smooth Iced Coffee in 10 Seconds—Zero Bitterness").',
            'Increase the Lyssna timer from 5 seconds to 20 seconds so testers have more time to figure it out.',
            'Add a 60-second autoplay background video to explain the brand story.',
          ],
          correctIndex: 1,
          explanation: 'If 70% of testers cannot even identify the product category in 5 seconds, you have a severe clarity problem. Naming the product and outcome directly in the H1 fixes the root cause.',
          hint: 'Real visitors will not give you 20 seconds to decode a mystery. Fix the words first.',
        },
      },
      {
        heading: 'The Rule of One: Why trying to say everything says nothing',
        body: `When founders write their own landing pages, they want to list every feature, every audience, and every possible link. The result is a noisy page that converts nobody.

Direct-response veterans like Michael Masterson and Joanna Wiebe popularized **The Rule of One** to cure cluttered copy. Every single landing page, email, or ad should commit to:

1. **One Reader:** Write to one vivid person using *"you"*—never *"our customers"* or *"businesses of all sizes."*
2. **One Big Idea:** Build the page around one central angle or insight, not five competing arguments.
3. **One Core Promise:** Highlight one unmistakable transformation the buyer will feel.
4. **One Clear Offer & CTA (Call-to-Action):** Ask the reader to take one primary next step.

Why does one CTA beat four CTAs? Because of **Hick’s Law**—a psychology principle showing that the more choices you give someone, the longer they take to decide (and online, delay usually means closing the tab).

**Worked Example — Freelance Invoicing App (Illustrative)**
• **Before (Breaks the Rule of One):**
  *"The all-in-one finance, HR, invoicing, time-tracking, and team collaboration suite for freelancers, agencies, startups, and global enterprises. [Start Free Trial] [Book a Demo] [Read Our Blog] [Watch Tour]"*
  *What goes wrong:* Four audiences, five products, and four competing buttons. A solo freelancer assumes the software is bloated and expensive; an enterprise buyer assumes it is too basic.

• **After (Follows the Rule of One):**
  *"Send Branded Invoices and Get Paid 2x Faster—Built for Solo Freelance Designers."*
  Subheadline: *"Create an invoice in 60 seconds, automate polite late-payment reminders, and accept card or bank transfers with one link."*
  Single primary CTA: *"Create My First Invoice Free →"*
  *Why it works:* One reader (solo freelance designers), one big promise (get paid faster without awkward chasing), one clear button. Notice that even freelance writers or developers will still lean in—because sharp specificity signals real expertise.`,
        callout: {
          type: 'note',
          text: 'The Rule of One does NOT mean your page has to be short. A high-ticket product may need a long page with proof and FAQs—as long as every section supports the same single reader, promise, and offer.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Which statement about the Rule of One is FALSE?',
          options: [
            'Writing to one specific reader makes the copy feel more relevant than writing to "everyone."',
            'Limiting a landing page to one primary CTA reduces decision paralysis (Hick’s Law).',
            'The Rule of One means your entire landing page must be kept under 100 words.',
            'Every section on the page should reinforce one core Big Idea and promise.',
          ],
          correctIndex: 2,
          explanation: 'The Rule of One is about strategic focus (one reader, one idea, one promise, one offer), not word count. A complex or expensive offer can have a long page while still obeying the Rule of One.',
          hint: 'Look for the option that confuses focus with length.',
        },
      },
      {
        heading: 'The MECLABS Conversion Sequence Heuristic: Decision math for copywriters',
        body: `Copywriting is not magic—it follows predictable human decision-making. Flint McGlaughlin at **MECLABS Institute** created a patented thought tool called the **Conversion Sequence Heuristic** (US Patent #8,155,995) to help marketers diagnose *why* a page converts or fails:

\`C = 4m + 3v + 2(i - f) - 2a\`

Important: this is **not** a literal math formula where you plug in numbers to predict an exact percentage. It is a priority map showing which forces carry the biggest weight in a buyer's mind:

• **C (Conversion Probability):** How likely the visitor is to say "yes."
• **4m — Motivation (Weight: 4, highest):** The desire the visitor *already* brings from the ad, search query, or email. You cannot invent motivation from scratch—you must match it immediately.
• **3v — Clarity of Value Proposition (Weight: 3):** How clearly you explain *why* they should buy from you instead of a competitor or doing nothing.
• **2i — Incentive (Weight: 2):** A helpful nudge to act now (free shipping, a bonus guide, a launch discount).
• **-2f — Friction (Weight: 2, subtracted):** Anything that feels hard, slow, or confusing (long forms, tiny mobile text, hidden shipping costs).
• **-2a — Anxiety (Weight: 2, subtracted):** Fear or doubt ("Will this fit? Is this site legit? What if it breaks?").

**Worked Example — Diagnosing a Failing Shopify Landing Page (Illustrative)**
Suppose a store runs a Meta ad promising *"Stop Waking Up With Neck Pain"* for a \$95 memory-foam pillow. Clicks are cheap, but the landing page **CVR (Conversion Rate)** is a weak 0.7%. Look at how the MECLABS audit exposes the leak:`,
        code: `// MECLABS Copy Audit Diagnostic (Illustrative Score: 1 = Poor, 5 = Strong)
const pageAudit = {
  motivationMatch: 2, // Ad promised neck-pain relief; H1 says "Welcome to CloudRest"
  valueClarity: 2,    // Lists foam density specs, never explains why it beats a $30 pillow
  incentive: 4,       // Offers "15% off today" popup immediately
  friction: 4,        // Size chart is a tiny PDF; 6 fields before seeing shipping cost
  anxiety: 4,         // No reviews above the fold; return policy hidden in footer
};

// Priority score (for comparing drafts, NOT a literal conversion %):
const score =
  4 * pageAudit.motivationMatch +
  3 * pageAudit.valueClarity +
  2 * (pageAudit.incentive - pageAudit.friction) -
  2 * pageAudit.anxiety;

console.log('Diagnostic index:', score); // Output: 6 (Very weak!)
// Fix order: 1) Match ad headline (4m), 2) Clarify value (3v), 3) Add 100-night trial (-2a)`,
        callout: {
          type: 'warning',
          text: 'Notice the trap in the worked example: the store threw a 15% discount (Incentive = 2x) at the page while ignoring Motivation (4x) and Value Clarity (3x). Discounts cannot rescue a confusing page!',
        },
        practice: {
          type: 'calculation',
          question: 'Using the MECLABS heuristic weights C = 4m + 3v + 2(i - f) - 2a as a diagnostic comparison, if you raise Motivation Match (m) by +2 points and Value Clarity (v) by +2 points while everything else stays the same, how many total diagnostic points does your page gain?',
          options: [
            '+4 points',
            '+10 points',
            '+14 points',
            '+20 points',
          ],
          correctIndex: 2,
          explanation: 'Motivation has a weight of 4 (+2 × 4 = +8) and Value Clarity has a weight of 3 (+2 × 3 = +6). Together: 8 + 6 = +14 diagnostic points—far more impact than tweaking an incentive (+2 weight) alone.',
          hint: 'Multiply each +2 improvement by its weight in 4m + 3v.',
        },
      },
      {
        heading: 'Common traps (and how the pros avoid them)',
        body: `Even experienced marketers fall into predictable traps—especially now that AI writing tools make it effortless to fill a page with smooth-sounding fluff. Here are four traps to catch early:

1. **The "AI Slop" Trap (Smooth but Empty):** In 2026, anyone can ask an LLM to *"write a landing page for my skincare serum."* Without real Voice-of-Customer research, AI defaults to hollow clichés like *"Unlock your radiant glow"* and *"Elevate your daily routine."* Shoppers have developed instant blindness to these phrases. **Pro fix:** Feed real customer reviews, objections, and product facts into your outline first—or write directly from customer quotes.
2. **The "We-We" Trap:** Count how many times your draft says *"we," "our,"* or your brand name compared to *"you"* and *"your."* Buyers do not care that *"We are passionate about sustainable innovation."* They care that *"Your coffee stays piping hot for 12 hours."*
3. **The Discount Band-Aid:** When sales dip, teams slap a *"20% OFF!"* banner on top of a broken page. As MECLABS shows, Incentive (2x) is weaker than Motivation (4x) and Value Clarity (3x). Fix the message before shrinking your profit margins.
4. **Hiding Anxiety Reducers in the Footer:** Putting your warranty, shipping time, and return policy on a separate legal page leaves buyers nervous right next to the Buy button. **Pro fix:** Place a short **microcopy** reassurance line directly under the CTA—for example: *"Free 2-day shipping • 60-day no-questions returns."*`,
        callout: {
          type: 'tip',
          text: 'Quick self-edit hack: Highlight every "we/our" in your draft in red and every "you/your" in green. On a strong conversion page, green should outnumber red by at least 2 to 1.',
        },
        practice: {
          type: 'scenario',
          question: 'A skincare founder shows you her draft hero: "At Lumina Labs, we are passionate about crafting next-generation botanical serums that elevate your skincare journey." What is the biggest flaw to fix first?',
          options: [
            'The sentence is too short and needs at least three more adjectives.',
            'It is brand-centric ("we are passionate") and vague ("elevate your journey") instead of naming a concrete customer outcome.',
            'It mentions the brand name, which is forbidden on landing pages.',
            'It fails to offer a 50% discount in the first sentence.',
          ],
          correctIndex: 1,
          explanation: 'The draft commits both the "We-We" trap and the generic fluff trap. A conversion rewrite would focus on "you" and a specific skin concern (e.g., "Fade Dark Spots and Calm Redness in 14 Days—Even on Sensitive Skin").',
          hint: 'Ask yourself: who is the hero of this sentence—the company or the customer?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Let’s lock in the core lessons from this session:

• **Clarity beats cleverness:** Visitors scan web pages (roughly 79% scan rather than read word-for-word, per NN/g). Your hero must answer *What is this? Who is it for? Why care now?* in 5 seconds.
• **Research before writing:** Great conversion copy comes from Voice-of-Customer (VoC) language, not staring at a blank screen or generating generic AI clichés.
• **Obey the Rule of One:** Every page, email, or ad should target one vivid reader, one Big Idea, one core promise, and one primary CTA.
• **Diagnose with MECLABS (\`C = 4m + 3v + 2(i - f) - 2a\`):** Fix Motivation Match and Value Clarity first, then remove Friction and Anxiety near the CTA before reaching for discounts.

**Try it yourself (10-minute hands-on drill):**
1. Open any ecommerce store you bought from recently (or a random Shopify brand from Meta Ad Library).
2. Look at the mobile hero section for exactly **5 seconds**, then close the tab.
3. Write down: (a) what they sell, (b) who it is for, and (c) one reason to buy from them instead of Amazon.
4. If any answer felt fuzzy, rewrite their H1, subheadline, and CTA button using the Rule of One and add one anxiety-busting microcopy line under the button.`,
        practice: {
          type: 'code',
          question: 'Review this HTML hero block for a Shopify store selling waterproof dog beds. Which single change delivers the biggest MECLABS improvement?',
          options: [
            'Change the button color from green to purple to boost Incentive (i).',
            'Replace the vague H1 "Built for Life’s Adventures" with "The Chew-Proof, Waterproof Dog Bed That Wipes Clean in 10 Seconds" and add "365-Day Chew Replacement Guarantee" below the CTA.',
            'Add three more navigation buttons ("Blog", "Careers", "Press") next to the CTA.',
            'Remove the product image so the page loads 50 milliseconds faster.',
          ],
          correctIndex: 1,
          explanation: 'Replacing a vague slogan with a specific product + outcome H1 dramatically lifts Value Clarity (3v), and adding a chew-replacement guarantee directly below the CTA cuts buyer Anxiety (-2a).',
          hint: 'Which option tackles the highest-weight MECLABS levers (Value Clarity and Anxiety)?',
        },
      },
    ],
    visualExample: {
      badge: 'BEFORE / AFTER COPY TEARDOWN',
      title: 'Clarity vs. Cleverness on a DTC Sleep Brand Hero',
      brandScenario: 'Illustrative example: A Shopify sleep brand selling cooling bamboo sheets ($189) from Meta ads struggles with high bounce rates and a 1.10% landing page conversion rate.',
      hypothesis: 'Replacing vague lifestyle poetry with a specific, VoC-backed value proposition and anxiety-reducing microcopy will lift 5-second clarity, scroll depth, and conversion rate.',
      visualType: 'copywriting',
      metrics: [
        { label: 'Landing Page CVR (Illustrative)', before: '1.10%', after: '2.35%', lift: '+113.6%', isPositive: true },
        { label: 'Hero Scroll Depth (Illustrative)', before: '41%', after: '72%', lift: '+31 pts', isPositive: true },
        { label: '5-Second Clarity Score (Illustrative)', before: '28%', after: '91%', lift: '+63 pts', isPositive: true },
      ],
      baseline: {
        title: 'Vague Brand Poetry (Control)',
        tag: 'CLEVER & CONFUSING',
        description: 'Sounds poetic, but fails the 5-second test: a new visitor cannot tell what is being sold, who it helps, or why it beats regular cotton sheets.',
        elements: [
          { label: 'Reimagine Your Nightly Sanctuary', type: 'text', variant: 'danger' },
          { label: 'Crafted with passion for those who dream beyond the ordinary.', type: 'text', variant: 'neutral' },
          { label: 'Explore Collection', type: 'button', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Fails the 5-second test: could be mattresses, candles, sleep tea, or sheets.',
          'Company-focused fluff ("crafted with passion") instead of a concrete buyer outcome.',
          'Generic CTA ("Explore Collection") with zero social proof or risk reversal nearby.',
        ],
      },
      optimized: {
        title: 'Clear Conversion Copy (Winner)',
        tag: 'CLARITY + RULE OF ONE',
        description: 'Speaks directly to hot sleepers using concrete sensory outcomes, social proof, and an anxiety-busting CTA.',
        elements: [
          { label: '★★★★★ 4.9/5 from 8,400+ Hot Sleepers', type: 'badge', variant: 'success' },
          { label: 'Stay 7° Cooler All Night — Without Waking Up in Sweat', type: 'text', variant: 'primary', highlight: true },
          { label: '100% organic bamboo-lyocell sheets built for hot sleepers and night sweats.', type: 'text', variant: 'info' },
          { label: 'Try Risk-Free for 100 Nights →', type: 'button', variant: 'success', highlight: true },
        ],
        critiqueOrBenefits: [
          'Passes the 5-second test immediately: product (bamboo sheets) + reader (hot sleepers) + outcome (stay cooler).',
          'Follows the Rule of One with one reader, one promise, and one clear primary button.',
          'Neutralizes MECLABS anxiety (-2a) right at the point of click with a 100-night trial.',
        ],
      },
      keyTakeaways: [
        'Never force visitors to guess what you sell in the hero headline.',
        'Replace abstract adjectives ("crafted with passion") with concrete outcomes.',
        'Pair your core value proposition with social proof and risk-reversal microcopy.',
      ],
      developerNotes: 'Keep hero H1 concise (under ~12–14 words) so the headline, subheadline, and primary CTA all remain visible above the fold on mobile viewports.',
    },
    deepDive: {
      title: 'Running a 30-Minute MECLABS + Clarity Audit for Any Ecommerce Store',
      overview: 'Senior conversion copywriters never start by rewriting words randomly. They run a structured diagnostic across traffic intent, 5-second clarity, and MECLABS friction/anxiety points so every edit targets the biggest revenue leak first.',
      realWorldScenario: 'A DTC Shopify store spends $25,000/month on Meta ads driving cold traffic to a $140 ergonomic backpack. Click-through rate (CTR) on the ads is healthy, but landing page conversion rate sits below 1%. Stakeholders want to launch a sitewide 25% discount. Before slashing margins, you audit the hero and discover the ad highlights "fits under any budget airline seat," while the landing page H1 says "Designed for Modern Nomads" with no airline dimensions shown until halfway down the page.',
      technicalPlaybook: [
        'Capture full above-the-fold screenshots (390px mobile and 1440px desktop) of the top 3 paid-traffic landing pages.',
        'Run a 20-participant Five-Second Test on Lyssna asking: "What does this page sell?", "Who is it for?", and "What is the main benefit?"',
        'Score the page against MECLABS (4m Motivation Match with the top ad, 3v Value Clarity, 2i Incentive, -2f Friction, -2a Anxiety).',
        'Rewrite the hero strictly using the Rule of One: mirror the winning ad’s exact promise in the H1, state the product category in the subheadline, and keep one primary CTA.',
        'Add high-trust anxiety reducers (star rating, shipping speed, guarantee) within 100px of the primary CTA button, then A/B test against the control.',
      ],
      clientPitchTip: 'When a client asks for "sexier, more creative copy," show them a 5-second test word cloud from real strangers failing to identify their product. Data ends subjective taste debates in 60 seconds.',
    },
    simpleEnglish: {
      coreIdea: 'Conversion copywriting is not about sounding poetic or clever. It is about using clear, customer-focused words so a visitor immediately understands what you sell, why it helps them, and what button to click next.',
      simplifiedTerms: [
        {
          term: 'Voice of Customer (VoC)',
          simpleMeaning: 'The exact words and phrases real buyers use when describing their problems and what they love about a product.',
          analogy: 'Like borrowing a friend’s exact recipe instead of guessing the ingredients.',
        },
        {
          term: 'Rule of One',
          simpleMeaning: 'Focusing one page or email on one specific reader, one big idea, one main promise, and one button.',
          analogy: 'Like throwing one tennis ball to a friend—if you throw five balls at once, they drop all of them.',
        },
        {
          term: 'MECLABS Heuristic',
          simpleMeaning: 'A mental checklist showing that matching buyer motivation and being crystal clear matter more than offering discounts.',
          analogy: 'Like checking if a car has gas and a clear road before trying to push it faster.',
        },
      ],
      sectionSummaries: [
        {
          heading: 'The big idea in plain English',
          simpleSummary: 'Conversion copywriting aims to get a clear action (like a purchase), and clear words always beat clever jokes.',
        },
        {
          heading: 'The 5-Second Clarity Test (and how to run one today)',
          simpleSummary: 'A stranger should know what you sell, who it is for, and why it matters within 5 seconds—test it with Lyssna.',
        },
        {
          heading: 'The Rule of One: Why trying to say everything says nothing',
          simpleSummary: 'Write to one person with one promise and one main CTA so visitors do not freeze from too many choices.',
        },
        {
          heading: 'The MECLABS Conversion Sequence Heuristic: Decision math for copywriters',
          simpleSummary: 'Match buyer motivation (4x) and clarify value (3x) first, then cut friction and anxiety before offering discounts.',
        },
        {
          heading: 'Common traps (and how the pros avoid them)',
          simpleSummary: 'Avoid generic AI fluff, company-focused "we/our" language, discount band-aids, and hidden return policies.',
        },
        {
          heading: 'Recap and try it yourself',
          simpleSummary: 'Review the four pillars and practice a 10-minute 5-second clarity rewrite on a real store.',
        },
      ],
      keyTakeaway: 'Clear always beats clever: match what the visitor already wants, speak to one reader, and remove doubt right next to the button.',
    },
    mistakes: [
      'Using clever puns or vague AI clichés as the main headline (H1) instead of stating the product and outcome.',
      'Writing "we/our company" copy instead of speaking directly to "you" and your reader’s problem.',
      'Slapping a discount popup on a confusing page instead of fixing Motivation Match and Value Clarity.',
    ],
    checklist: [
      'Can a stranger pass the 5-second test on both mobile and desktop?',
      'Does the page obey the Rule of One (one reader, one idea, one promise, one primary CTA)?',
      'Does the H1 mirror the exact promise of the ad, search query, or email that sent the visitor?',
      'Are anxiety reducers (reviews, shipping info, guarantee) visible right next to the CTA?',
    ],
    furtherReading: [
      { title: 'MECLABS Institute: The Patented Conversion Sequence Heuristic', url: 'https://meclabs.com/patented-heuristic' },
      { title: 'Lyssna: The Complete Guide to Five-Second Testing', url: 'https://www.lyssna.com/guides/five-second-testing/' },
      { title: 'Nielsen Norman Group: How Users Read on the Web', url: 'https://www.nngroup.com/articles/how-users-read-on-the-web/' },
    ],
  },
  {
    id: 'copy-m1-l2',
    moduleId: 'copy-module-1',
    slug: 'eugene-schwartz-awareness-and-market-sophistication',
    title: 'Eugene Schwartz’s 5 Levels of Awareness & Market Sophistication',
    estimatedMinutes: 45,
    objectives: [
      'Identify which of the 5 Levels of Awareness your audience sits in before writing a single word',
      'Match landing page headlines and traffic sources (cold ads vs. search vs. email) to buyer awareness',
      'Diagnose a market’s Stage of Sophistication (1–5) by auditing competitor headlines',
      'Craft a credible Unique Mechanism to stand out in crowded, skeptical markets',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Imagine walking up to a total stranger at a coffee shop and saying, *"Marry me today—I’ll pay for the honeymoon!"* Even if you are a great person, they will run away. Why? You jumped straight to the final offer before they even knew your name.

In marketing, that mistake happens millions of times a day. Brands run ads saying *"25% OFF OUR NEW PRO SERIES!"* to people who have never heard of the brand—and do not even know why they need the product.

In his 1966 classic *Breakthrough Advertising*, legendary copywriter **Eugene Schwartz** taught that you cannot write the same headline for every reader. Before writing, you must diagnose **two separate scales**:

1. **Levels of Awareness** (Inside the *buyer’s* head): How much does this person already know about their problem, available solutions, and your specific product?
2. **Market Sophistication** (Inside the *market*): How many competing ads and promises has this audience already seen and grown tired of?

Think of **Awareness** as *where the reader is standing right now*, and **Sophistication** as *how thick their shield of skepticism is*. When your copy matches both scales, readers feel like you are reading their mind. When it misses, even gorgeous design cannot save the page.`,
        callout: {
          type: 'warning',
          text: 'The #1 killer of paid social campaigns (Meta, TikTok, YouTube) is Awareness Mismatch: showing a "Most Aware" discount headline to a cold "Problem-Aware" shopper who does not trust you yet.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'What is the core difference between Eugene Schwartz’s "Levels of Awareness" and "Market Sophistication"?',
          options: [
            'Awareness measures a buyer’s education level; Sophistication measures their household income.',
            'Awareness is about what an individual buyer currently knows; Sophistication is about how many competing claims the market has already heard.',
            'Awareness only applies to B2C ecommerce; Sophistication only applies to B2B software.',
            'They are two names for the exact same 5-step funnel.',
          ],
          correctIndex: 1,
          explanation: 'Schwartz created two distinct scales: Levels of Awareness map the individual prospect’s knowledge state, while Market Sophistication maps the maturity and skepticism of the competitive market.',
          hint: 'One scale looks inside the individual buyer’s mind; the other looks at all the competitors shouting at them.',
        },
      },
      {
        heading: 'The 5 Levels of Prospect Awareness (step by step)',
        body: `Schwartz divided every audience into five stages, from coldest (Unaware) to hottest (Most Aware). As awareness goes **up**, your copy gets **shorter and more direct**. As awareness goes **down**, you need more empathy and education before pitching.

1. **Unaware:** They do not realize they have a problem yet. *Do not pitch your product.* Lead with a relatable story, symptom, or surprising fact.
2. **Problem-Aware:** They feel the pain, but do not know good solutions exist. *Lead with empathy*—name their exact frustration so they nod and say, "That’s me."
3. **Solution-Aware:** They know the result or type of solution they want, but have not heard of your brand. *Lead with why your approach works better.*
4. **Product-Aware:** They know your product and competitors, but are still deciding. *Lead with proof, comparisons, and objection handling.*
5. **Most Aware:** They already know and want your product—they just need a nudge to buy now. *Lead with the offer, price, bonus, or urgency.*

**Worked Example — 5 Headlines for the SAME Ergonomic Laptop Stand**
Watch how the headline transforms for the exact same \$69 aluminum stand depending on who is reading:

• **Unaware:** *"Why 3 PM Headaches Might Have Nothing to Do With Your Screen Brightness"* (hooks with a hidden symptom)
• **Problem-Aware:** *"Tired of Stiff Necks and Slouched Shoulders After Working on Your Laptop?"* (names the pain)
• **Solution-Aware:** *"Raise Your Laptop to Eye Level in 2 Seconds—Without Carrying a Bulky Desk Setup"* (shows a better solution)
• **Product-Aware:** *"Why 42,000 Remote Workers Chose LiftPad Pro Over Plastic Folding Stands"* (differentiation + proof)
• **Most Aware:** *"LiftPad Pro Is Back in Stock — Save \$15 + Free Carrying Sleeve Through Sunday"* (direct offer)`,
        callout: {
          type: 'tip',
          text: 'Notice how the "Most Aware" headline would completely flop on a cold TikTok ad—nobody knows what "LiftPad Pro" is yet! Meanwhile, the "Unaware" headline would bore an email subscriber who already abandoned LiftPad Pro in their cart.',
        },
        practice: {
          type: 'scenario',
          question: 'A remote worker searches Google for "best portable laptop stand for travel." Which Level of Awareness are they in, and what should your landing page hero emphasize?',
          options: [
            'Unaware — tell a long story about the history of posture science.',
            'Solution-Aware — they know they want a portable laptop stand, so highlight why your stand’s design and benefits beat generic options.',
            'Most Aware — skip all benefits and show only a coupon code.',
            'Problem-Aware — spend the entire hero convincing them that neck pain is bad.',
          ],
          correctIndex: 1,
          explanation: 'Searching for a specific product category ("portable laptop stand for travel") is classic Solution-Aware intent. They already know the problem and the solution type; now you must show why your solution is the smartest choice.',
          hint: 'Look at the search query: they named the solution category, not your brand name.',
        },
      },
      {
        heading: 'Matching traffic sources to awareness levels',
        body: `In real ecommerce and SaaS work, you rarely have to guess awareness from scratch—your **traffic source** gives you a massive clue. A visitor clicking a broad Instagram Reel is in a completely different mental state than someone clicking an abandoned-cart email.

A common mistake is sending **all** traffic—cold social ads, Google search, and email subscribers—to the exact same homepage or standard PDP. Instead, high-converting teams map each traffic channel to the right landing page angle.

**Worked Example — Traffic-to-Awareness Routing Map**
Here is how a copywriter plans headlines and landing pages for a single Shopify store selling electrolyte hydration packets:`,
        code: `// Traffic Source -> Awareness Level -> Landing Page Playbook
const trafficMap = [
  {
    channel: 'Cold Meta / TikTok Video Ad (Broad targeting)',
    awareness: 'Problem-Aware',
    heroAngle: 'Call out the 2 PM energy crash & afternoon headaches from plain water.',
    pageType: 'Advertorial or Problem-First Landing Page (educate before Buy Box)',
  },
  {
    channel: 'Google Search ("sugar free electrolytes for runners")',
    awareness: 'Solution-Aware',
    heroAngle: 'Zero-sugar electrolyte mix with 1,000mg sodium—built for long runs.',
    pageType: 'Dedicated Comparison / Collection Landing Page',
  },
  {
    channel: 'Retargeting Ad (Viewed PDP 3 days ago)',
    awareness: 'Product-Aware',
    heroAngle: 'Compare ingredients vs. sugary sports drinks + 4.9-star runner reviews.',
    pageType: 'PDP with Proof & Objection-Handling Section',
  },
  {
    channel: 'Abandoned Cart Email / SMS',
    awareness: 'Most Aware',
    heroAngle: 'Your Starter Pack is waiting—complete your order for free shipping.',
    pageType: 'Direct Checkout Link (zero extra friction)',
  },
];`,
        callout: {
          type: 'shopify',
          text: 'On Shopify, you can build a dedicated cold-traffic landing page (or advertorial) that warms up Problem-Aware visitors before clicking through to the Buy Box, while sending warm retargeting and email traffic straight to the PDP or checkout.',
        },
        practice: {
          type: 'scenario',
          question: 'Your client’s Meta retargeting campaign targets people who visited the product page in the last 7 days but did not buy. Which ad + landing page angle fits best?',
          options: [
            'Unaware angle: explain why drinking water is important for human survival.',
            'Product-Aware angle: address the #1 hesitation (like taste or price), show a side-by-side comparison, and highlight a money-back guarantee.',
            'Hide the product name to create mystery and curiosity.',
            'Send them to the company’s "About Us" blog post.',
          ],
          correctIndex: 1,
          explanation: 'Visitors who already viewed the PDP know your product (Product-Aware), so something stopped them from buying. Overcoming objections with proof, comparisons, and risk reversal is the highest-leverage move.',
          hint: 'They already saw your product page—what do they still need in order to say yes?',
        },
      },
      {
        heading: 'The 5 Stages of Market Sophistication (and your Unique Mechanism)',
        body: `Even if you nail your reader’s awareness level, your headline will still flop if it sounds like 50 other ads they ignored this week. That is where **Market Sophistication** comes in.

Schwartz mapped five stages of how markets mature:

• **Stage 1 — First to Market:** Nobody else makes this claim. Just state the promise simply.
• **Stage 2 — Enlarge the Claim:** Copycats arrive, so brands shout bigger, faster numbers.
• **Stage 3 — Introduce a Unique Mechanism:** Buyers stop believing giant claims. Now you must explain **HOW** your product delivers the result using a specific, credible method, ingredient, or process (your **Unique Mechanism**).
• **Stage 4 — Expand the Mechanism:** Competitors copy your mechanism, so you prove *why* yours is faster, purer, easier, or more thoroughly tested.
• **Stage 5 — Market Exhaustion (Identity & Experience):** Buyers are completely jaded by claims and mechanisms. Now you sell **identity, belonging, and shared values** (who the buyer becomes).

**Worked Example — Evolving a Sleep Supplement Headline (Stages 1 to 5)**
Watch how a magnesium sleep drink must adapt as competitors flood the market:

• **Stage 1 (Be first):** *"Fall Asleep Faster Tonight."* (Works only if sleep aids are brand new—never works in 2026.)
• **Stage 2 (Bigger claim):** *"Fall Asleep in 15 Minutes—Guaranteed!"* (Today’s buyers roll their eyes.)
• **Stage 3 (Unique Mechanism):** *"How Chelated Magnesium Glycinate Calms Racing Midnight Thoughts—Without Morning Grogginess."* (Explains *how* it works differently from melatonin.)
• **Stage 4 (Expanded Mechanism):** *"Triple-Chelated Magnesium + L-Theanine in a Micro-Dissolve Powder That Absorbs 2x Faster Than Capsules."* (Makes the mechanism sharper and easier.)
• **Stage 5 (Identity):** *"For Night-Shift Nurses Who Refuse to Lose Their Off-Days to Exhaustion."* (Leads with who the buyer *is*.)

In late 2026, almost every ecommerce category—skincare, supplements, apparel, SaaS—is **Stage 3, 4, or 5**. If your headline only makes a Stage 1 promise (*"Get Better Sleep"* or *"Save Time"*), skeptical shoppers will scroll right past.`,
        callout: {
          type: 'note',
          text: 'A Unique Mechanism does NOT have to be a secret patent. Sometimes it is simply explaining a real step in your manufacturing, formula, or process that competitors never bothered to explain clearly (classic example: Schlitz Beer famously won market share just by explaining the standard steam-cleaning process every brewery used, because no one else had told customers!).',
        },
        practice: {
          type: 'multiple-choice',
          question: 'You are launching a new teeth-whitening kit in a crowded market where buyers have seen dozens of "Whiter Teeth in 7 Days!" ads and no longer believe generic promises. Which Market Sophistication strategy should you use?',
          options: [
            'Stage 1: Keep it ultra-simple ("Whiten Your Teeth Today").',
            'Stage 2: Make an even wilder claim ("100x Whiter Teeth in 30 Seconds!").',
            'Stage 3: Introduce a clear, credible Unique Mechanism explaining HOW it whitens without causing sensitivity (e.g., nano-hydroxyapatite enamel-safe gel).',
            'Remove all claims from the page and only show photos of the box.',
          ],
          correctIndex: 2,
          explanation: 'When a market is skeptical of big promises, shouting louder (Stage 2) triggers disbelief. Moving to Stage 3 and explaining a credible Unique Mechanism restores trust.',
          hint: 'When buyers stop believing "what" you promise, shift to explaining "how" it works.',
        },
      },
      {
        heading: 'How the pros combine both scales (and common traps to dodge)',
        body: `Great copywriters do not treat Awareness and Sophistication as textbook trivia—they combine them into a fast 2-minute pre-writing check:

1. **Step 1 — Check the Traffic (Awareness 1–5):** Where is this reader clicking from? What do they already know?
2. **Step 2 — Check the Competitors (Sophistication 1–5):** Open **Meta Ad Library** or Google Shopping and read the top 10 competitor headlines. Are they all making the same Stage 2 promise? Are they all naming the same Stage 3 ingredient? Move one step ahead of the crowd.

**Three Traps That Trip Up Beginners:**
• **Trap 1: Copying Stage 5 Giants Too Early.** A new \$50k/year sneaker brand copies Nike’s *"Just Do It"* vibe. Stage 5 identity-only copy fails when nobody knows what you sell yet. Smaller brands usually win fastest by combining **Stage 3/4 Unique Mechanism** clarity with strong identity cues.
• **Trap 2: Inventing Fake Science.** Calling ordinary polyester *"Quantum Aero-Weave™"* with zero real explanation backfires with modern, skeptical buyers. Your Unique Mechanism must be grounded in a real feature, material, or process you can actually prove.
• **Trap 3: Cutting Proof for High-Ticket Offers.** Even a **Most Aware** buyer spending \$1,500 on a mattress or B2B software still needs reassurance. "Shorter copy for Most Aware" means skipping basic problem education—*not* deleting your guarantee, reviews, or specs.`,
        callout: {
          type: 'tip',
          text: 'Before writing any new landing page, spend 10 minutes in the free Meta Ad Library searching 3–5 competitors. Paste their top headlines into a doc—you will spot the market’s Sophistication Stage immediately.',
        },
        practice: {
          type: 'scenario',
          question: 'A brand-new \$85 running-sock startup wants its homepage hero to say only "Run Your Story" (like Nike). Why is this risky for a new brand?',
          options: [
            'Because runners dislike emotional stories.',
            'Because Stage 5 identity-only copy works for iconic brands people already know; an unknown brand still needs clear product value and a Unique Mechanism to earn trust.',
            'Because Google penalizes 3-word headlines in search rankings.',
            'Because socks are a Stage 1 virgin market where nobody has ever heard of running socks.',
          ],
          correctIndex: 1,
          explanation: 'New brands lack Nike’s decades of awareness. Leading with vague Stage 5 poetry leaves visitors confused about what makes the $85 socks worth buying over a $12 pack.',
          hint: 'Think about what Nike already has in the buyer’s head that a brand-new startup does not.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Here is your quick-reference summary for Eugene Schwartz’s twin frameworks:

• **Awareness = What the buyer knows (1–5):** Unaware → Problem-Aware → Solution-Aware → Product-Aware → Most Aware. Match your opening hook to where the traffic starts, not where you wish they were.
• **Avoid Awareness Mismatch:** Do not blast cold Problem-Aware social traffic with Most-Aware discount headlines.
• **Sophistication = How jaded the market is (1–5):** First to Market → Bigger Claim → Unique Mechanism → Expanded Mechanism → Identity.
• **Win crowded markets with a real Unique Mechanism:** When everyone shouts the same promise, explain *how* your product delivers the result better, safer, or faster—backed by real proof.

**Try it yourself (10-minute hands-on drill):**
1. Pick one crowded product category (for example: collagen powder, teeth whitening, or project-management software).
2. Search the **Meta Ad Library** for 3 brands in that niche and copy their main ad headlines.
3. Label each headline’s **Awareness Level (1–5)** and **Market Sophistication Stage (1–5)**.
4. Write one new **Problem-Aware + Stage 3 (Unique Mechanism)** headline that would stand out from those 3 competitors.`,
        practice: {
          type: 'multiple-choice',
          question: 'You audit 5 competing skincare brands in Meta Ad Library. Every single one says "Erase Fine Lines in 14 Days!" Which headline uses the right Awareness + Sophistication combo to win cold Problem-Aware buyers?',
          options: [
            '"Erase Fine Lines in 7 Days — Guaranteed!"',
            '"50% Off Our Anti-Aging Cream — Shop Now!"',
            '"Why Retinol Irritates Sensitive Skin—And How Encapsulated Bakuchiol Smooths Fine Lines Without Redness"',
            '"Beauty Redefined. Timeless Confidence."',
          ],
          correctIndex: 2,
          explanation: 'This headline meets cold Problem-Aware buyers with a relatable frustration (retinol irritation) and introduces a credible Stage 3 Unique Mechanism (encapsulated bakuchiol) that stands out from generic Stage 2 claims.',
          hint: 'Look for the headline that calls out a specific pain AND explains HOW the solution works differently.',
        },
      },
    ],
    visualExample: {
      badge: 'AWARENESS MISMATCH TEARDOWN',
      title: 'Fixing a Cold-Traffic Landing Page for an Ergonomic Pillow Brand',
      brandScenario: 'Illustrative example: A Shopify sleep brand runs cold Meta video ads targeting people with morning neck stiffness, sending clicks directly to a "Most Aware" discount-led hero.',
      hypothesis: 'Shifting the hero from a Most-Aware discount pitch to a Problem-Aware pain hook + Stage 3 Unique Mechanism will reduce bounce rate and lift Add-to-Cart rate.',
      visualType: 'copywriting',
      metrics: [
        { label: 'Cold Traffic Bounce Rate (Illustrative)', before: '68%', after: '42%', lift: '-26 pts', isPositive: true },
        { label: 'Add-to-Cart Rate (Illustrative)', before: '2.4%', after: '5.1%', lift: '+112.5%', isPositive: true },
        { label: 'Landing Page CVR (Illustrative)', before: '0.85%', after: '1.90%', lift: '+123.5%', isPositive: true },
      ],
      baseline: {
        title: 'Most-Aware Pitch to Cold Traffic (Control)',
        tag: 'AWARENESS MISMATCH',
        description: 'Assumes visitors already know the brand and just want a coupon—causing cold shoppers to bounce immediately.',
        elements: [
          { label: 'FLASH SALE: 25% OFF TODAY ONLY', type: 'badge', variant: 'danger' },
          { label: 'Meet the AeroCloud Pro 2.0', type: 'text', variant: 'danger' },
          { label: 'Our best-selling pillow is finally back in stock. Use code SLEEP25.', type: 'text', variant: 'neutral' },
          { label: 'Shop Now — $95', type: 'button', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Cold visitors have no idea what "AeroCloud Pro 2.0" is or why it costs $95.',
          'Leads with a Most-Aware discount instead of matching the Problem-Aware ad.',
          'Zero Unique Mechanism explaining why it works better than a $25 store pillow.',
        ],
      },
      optimized: {
        title: 'Problem-Aware + Stage 3 Mechanism (Winner)',
        tag: 'MATCHED AWARENESS + MECHANISM',
        description: 'Mirrors the cold visitor’s morning neck pain and explains the exact physical mechanism that fixes it.',
        elements: [
          { label: 'FOR SIDE & BACK SLEEPERS WITH NECK STIFFNESS', type: 'badge', variant: 'info' },
          { label: 'Wake Up Without Neck Stiffness—Thanks to Dual-Zone Cervical Alignment', type: 'text', variant: 'primary', highlight: true },
          { label: 'Unlike flat foam pillows that collapse by 2 AM, our contoured 15° neck cradle keeps your spine neutral all night.', type: 'text', variant: 'info' },
          { label: 'Try Risk-Free for 100 Nights →', type: 'button', variant: 'success', highlight: true },
        ],
        critiqueOrBenefits: [
          'Matches Problem-Aware cold traffic immediately by naming neck stiffness.',
          'Introduces a clear Stage 3 Unique Mechanism (Dual-Zone 15° Cervical Cradle).',
          'Replaces desperate discount energy with a confidence-building 100-night trial.',
        ],
      },
      keyTakeaways: [
        'Never send cold social traffic to a "Most Aware" brand-name + coupon hero.',
        'Name the exact pain first, then introduce your Unique Mechanism to explain why other options failed.',
        'Save direct discount headlines for retargeting and abandoned-cart flows.',
      ],
      developerNotes: 'Use URL parameters or dedicated Shopify landing page templates so cold Meta ads land on the Problem-Aware hero while email/retargeting links go straight to the standard PDP.',
    },
    deepDive: {
      title: 'Building an Awareness × Sophistication Messaging Matrix for Paid Acquisition',
      overview: 'Top CRO agencies never write one generic landing page for an entire ad account. They map every campaign’s traffic temperature (Awareness 1–5) against competitor ad saturation (Sophistication 1–5) so ad hooks and landing page heroes flow seamlessly.',
      realWorldScenario: 'A Shopify supplement brand selling magnesium sleep powder sees its Meta Cost Per Acquisition (CPA) double over six months. Everyone in the niche is running the same Stage 2 claim ("Fall Asleep Fast!"). By auditing Meta Ad Library, you realize the market has shifted to Stage 3/4, and cold audiences are Problem-Aware ("I wake up at 3 AM with racing thoughts and hate melatonin grogginess").',
      technicalPlaybook: [
        'Audit 10–15 active competitor ads in Meta Ad Library and top Google Shopping titles to classify the market’s Sophistication Stage (1–5).',
        'Segment incoming traffic into three buckets: Cold Social (Unaware/Problem-Aware), Non-Brand Search (Solution-Aware), and Retargeting/Email (Product-Aware/Most Aware).',
        'Interview the product formulator or founder to uncover one real, provable Unique Mechanism (ingredient form, delivery method, or engineering detail).',
        'Write tailored hero blocks for each traffic bucket—matching the ad’s exact awareness level so Motivation Match (MECLABS 4m) stays high.',
        'Route each ad set to its matching landing page template via clean UTM-tagged URLs and compare Bounce Rate, Add-to-Cart rate, and CPA.',
      ],
      clientPitchTip: 'Show clients two side-by-side screenshots: their current cold ad ("Tired of 3 AM wake-ups?") next to their homepage ("Welcome to Brand X — 15% Off!"). Pointing out Awareness Mismatch visually makes the ROI of dedicated landing pages obvious.',
    },
    simpleEnglish: {
      coreIdea: 'You cannot talk to a stranger the same way you talk to a loyal fan. Match your opening message to what the buyer already knows (Awareness) and explain HOW your product works differently when the market is tired of generic promises (Sophistication).',
      simplifiedTerms: [
        {
          term: 'Levels of Awareness',
          simpleMeaning: 'A 5-step scale showing how much a shopper knows about their problem, possible fixes, and your product.',
          analogy: 'Like dating—you start with a friendly hello before asking someone to marry you.',
        },
        {
          term: 'Market Sophistication',
          simpleMeaning: 'How many similar ads and promises shoppers in your niche have already seen and stopped believing.',
          analogy: 'Like hearing the same joke ten times—by the tenth time, nobody laughs unless you tell it in a fresh way.',
        },
        {
          term: 'Unique Mechanism',
          simpleMeaning: 'The specific method, ingredient, or design detail that explains HOW your product actually delivers its promise.',
          analogy: 'Instead of saying "my car is faster," showing the turbo engine under the hood that makes it faster.',
        },
      ],
      sectionSummaries: [
        {
          heading: 'The big idea in plain English',
          simpleSummary: 'Before writing, check two scales: what the buyer knows (Awareness) and how skeptical the market is (Sophistication).',
        },
        {
          heading: 'The 5 Levels of Prospect Awareness (step by step)',
          simpleSummary: 'Cold buyers need empathy and education (Unaware/Problem-Aware); warm buyers need proof and a clear offer (Product/Most Aware).',
        },
        {
          heading: 'Matching traffic sources to awareness levels',
          simpleSummary: 'Route cold social ads, Google search, retargeting, and abandoned-cart emails to headlines that fit each channel’s mindset.',
        },
        {
          heading: 'The 5 Stages of Market Sophistication (and your Unique Mechanism)',
          simpleSummary: 'Most modern niches are Stage 3–5, so stop shouting generic promises and explain your credible Unique Mechanism.',
        },
        {
          heading: 'How the pros combine both scales (and common traps to dodge)',
          simpleSummary: 'Audit competitor ads in Meta Ad Library, avoid copying Nike’s vague copy too early, and never invent fake science.',
        },
        {
          heading: 'Recap and try it yourself',
          simpleSummary: 'Review both scales and audit 3 competitor ads in Meta Ad Library to write a sharper Stage 3 headline.',
        },
      ],
      keyTakeaway: 'Match your opening hook to your buyer’s awareness level, and use a real Unique Mechanism to earn trust in crowded markets.',
    },
    mistakes: [
      'Running "Most Aware" discount and brand-name headlines to cold "Problem-Aware" social media audiences.',
      'Using Stage 1 generic promises ("Get Better Sleep!") in a crowded Stage 3–5 market with zero Unique Mechanism.',
      'Copying Stage 5 identity-only copy (like Nike) before your brand has built mainstream recognition.',
    ],
    checklist: [
      'Did you identify your traffic’s exact Awareness Level (1–5) before writing the headline?',
      'Did you audit at least 3–5 competitor ads in Meta Ad Library to diagnose Market Sophistication?',
      'Have you named a real, provable Unique Mechanism that explains HOW your product works?',
      'Are cold traffic and warm retargeting/email visitors landing on awareness-matched pages?',
    ],
    furtherReading: [
      { title: 'Copyhackers: Stages of Awareness & Choosing the Right Copywriting Formula', url: 'https://copyhackers.com/2015/10/copywriting-formula/' },
      { title: 'Shopify: The Complete Guide to Ecommerce Copywriting', url: 'https://www.shopify.com/blog/copywriting' },
      { title: 'MarketingExperiments: Conversion Research & Buyer Psychology Library', url: 'https://www.marketingexperiments.com/' },
    ],
  },
];

export default LESSONS;

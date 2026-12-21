import { Lesson } from '../../../types/curriculum';

const LESSONS: Lesson[] = [
  {
    id: 'copy-m10-l1',
    moduleId: 'copy-module-10',
    slug: 'joanna-wiebe-7-sweep-editing-system',
    title: 'The 7-Sweep Editing System: Cutting Fluff, Rhythm & Readability',
    estimatedMinutes: 45,
    objectives: [
      'Apply Joanna Wiebe’s 7-Sweep Editing System to turn a messy first draft into clear, persuasive web copy',
      'Cut 30–40% of fluff by spotting throat-clearing intros, weak adverbs, passive voice, and nominalizations',
      'Test your copy with the Read-Aloud Test and Grade 6–8 readability checks so busy mobile readers scan effortlessly',
      'Separate drafting from editing so your inner critic sharpens your copy instead of blocking it',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Great **conversion copy** (words designed to move a reader to take one clear action, like buying or signing up) is rarely written in one shot. It is sculpted during editing.

Think of editing like **washing a dirty car**. You do not splash soapy water, scrub the tires, wax the hood, and vacuum the seats all at the exact same second. You do one job at a time: rinse first, soap second, dry third, vacuum fourth. Trying to do everything at once leaves streaks everywhere.

Most beginners make that exact mistake when they edit a landing page. They read a paragraph once and try to check grammar, tone, proof, emotion, and word count at the same time. Their brain gets overloaded, and weak claims or confusing sentences slip straight onto the live website.

In this lesson, you will learn **Joanna Wiebe’s 7-Sweep Editing System** (created by the founder of Copyhackers) plus the **Red-Ink Diet** and **Readability Checks**. By checking one single thing per pass, you can turn a clunky draft into crisp, fast-reading copy that even a distracted shopper on a phone understands in seconds.`,
        callout: {
          type: 'tip',
          text: 'Never edit while writing your first draft. Writing uses your creative brain; editing uses your analytical brain. Draft fast and messy, step away for at least 20 minutes, and come back with fresh eyes.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why does Joanna Wiebe’s 7-Sweep Editing System inspect only ONE dimension per reading pass?',
          options: [
            'Because checking clarity, tone, proof, and specificity all at once overloads working memory and lets subtle flaws slip through.',
            'Because search engines penalize pages that are edited in fewer than seven rounds.',
            'Because each sweep corresponds to one mandatory paragraph on a landing page.',
            'Because grammar tools like Hemingway can only scan one sentence at a time.',
          ],
          correctIndex: 0,
          explanation: 'Single-focus passes protect your attention. When you read only for unsupported claims, you catch weak sentences you completely missed while fixing tone or spelling.',
          hint: 'Think about the car-wash analogy: one focused job per pass beats multitasking.',
        },
      },
      {
        heading: 'Sweeps 1 to 4: Clarity, Voice, "So What?" & "Prove It"',
        body: `The first four sweeps fix the **foundation** of your message. Read your entire draft from top to bottom four separate times, wearing a different "hat" on each pass:

1. **Sweep 1 — Clarity:** Ask, *"Could a tired 12-year-old understand this sentence on the first try?"* Cut **jargon** (insider words only your team uses), clever puns, and vague pronouns like *"it"* or *"this"* when the noun is far away.
2. **Sweep 2 — Voice & Tone:** Ask, *"Does this sound like one helpful human talking to one friend, or like a stiff corporate memo?"* Match the natural words your customers use in reviews and support chats (**Voice of Customer**, or VoC).
3. **Sweep 3 — "So What?":** Point at every feature and ask, *"So what? Why does my reader care?"* Connect every technical feature to a real-life **benefit** (the outcome the buyer actually wants).
4. **Sweep 4 — "Prove It":** Circle every promise (*"fast"*, *"reliable"*, *"trusted"*). If a skeptical stranger would say *"Yeah, right!"*, add evidence right next to the claim.

**Worked Example (SaaS Invoice Tool — Sweeps 1–4):**
- *Rough draft:* "Our cloud-native receivables engine leverages automated cadence workflows to optimize enterprise cash-flow velocity."
- *After Sweep 1 (Clarity) & Sweep 2 (Voice):* "Our invoicing app sends automatic payment reminders so you get paid on time."
- *After Sweep 3 ("So What?"):* "Stop chasing late invoices on Friday nights. Our app sends polite automatic reminders so clients pay on time."
- *After Sweep 4 ("Prove It"):* "Stop chasing late invoices on Friday nights. Our app sends polite automatic reminders — helping 4,800+ freelancers cut overdue invoices in half (illustrative example)."`,
        callout: {
          type: 'note',
          text: 'If you have to re-read your own sentence twice to understand it, a cold visitor will bounce in two seconds. Clarity always beats cleverness.',
        },
        practice: {
          type: 'scenario',
          question: 'You are reviewing a skincare product page that says: "Contains 2% encapsulated hyaluronic acid." Which sweep immediately flags that this line is missing a customer benefit?',
          options: [
            'Sweep 1 — Clarity, because the number 2% is too vague.',
            'Sweep 3 — "So What?", because it lists an ingredient without explaining what it does for the buyer’s skin.',
            'Sweep 6 — Heightened Emotion, because skincare copy must always use exclamation marks.',
            'Sweep 7 — Zero Risk, because it does not mention the refund policy.',
          ],
          correctIndex: 1,
          explanation: 'The "So What?" sweep turns raw features ("2% encapsulated hyaluronic acid") into tangible outcomes ("locks in moisture for 24 hours without feeling greasy").',
          hint: 'Which sweep forces you to translate a feature into why the customer actually cares?',
        },
      },
      {
        heading: 'Sweeps 5 to 7: Specificity, Heightened Emotion & Zero Risk',
        body: `Once your draft is clear, human, benefit-driven, and backed by proof, run the final three sweeps to give it **persuasive punch**:

5. **Sweep 5 — Specificity:** Hunt down vague adjectives (*"many"*, *"fast"*, *"affordable"*) and swap them for exact numbers, real timeframes, or concrete scenes. Specific facts feel measured; vague words feel like hype.
6. **Sweep 6 — Heightened Emotion:** Check your verbs and imagery. Replace flat, sleepy verbs (*"helps you improve"*, *"provides"*) with active, sensory verbs (*"cuts"*, *"locks in"*, *"wipes out"*). Tap into the real frustration or desire your buyer feels without sounding fake or manipulative.
7. **Sweep 7 — Zero Risk:** Look right beside every **CTA** (Call to Action — the button or link asking the user to act). Ask, *"What fear stops a ready buyer from clicking right now?"* Add **risk reducers** such as a clear guarantee, shipping timeline, *"No credit card required"*, or *"Cancel in two clicks."*

**Worked Example (Finishing our Invoice Tool Hero — Sweeps 5–7):**
- *After Sweep 4:* "Stop chasing late invoices on Friday nights. Our app sends polite automatic reminders — helping 4,800+ freelancers cut overdue invoices in half."
- *After Sweep 5 (Specificity) & Sweep 6 (Emotion):* "Reclaim your Friday nights. Auto-reminders nudge late clients at Day 1, Day 7, and Day 14 — so 4,812 freelancers get paid in an average of 48 hours (illustrative example)."
- *After Sweep 7 (Zero Risk — CTA + microcopy):* Button: **"Send Your First Invoice Free"** | Microcopy under button: *"No credit card needed • Takes 90 seconds • Cancel anytime."*`,
        callout: {
          type: 'tip',
          text: 'Keep a small 7-row checklist beside your editor (Notion, Google Docs, or sticky note) and physically check off each sweep. Skipping Sweep 7 is one of the fastest ways to lose ready buyers at the button.',
        },
        practice: {
          type: 'scenario',
          question: 'Your landing page hero has a clear benefit and strong testimonials, but visitors hesitate to click "Start Trial" because they worry about surprise charges. Which sweep fixes this?',
          options: [
            'Sweep 2 — Voice & Tone, by adding humor to the headline.',
            'Sweep 5 — Specificity, by listing the exact server uptime percentage.',
            'Sweep 7 — Zero Risk, by placing clear friction-reducers like "No credit card required — free for 14 days" right beside the CTA.',
            'Sweep 1 — Clarity, by shortening the brand name.',
          ],
          correctIndex: 2,
          explanation: 'Sweep 7 (Zero Risk) targets the final hesitation right next to the call to action by removing financial and commitment fears.',
          hint: 'Look for the final sweep that removes anxiety right next to the button.',
        },
      },
      {
        heading: 'The Red-Ink Diet: Cutting 30–40% of Fluff',
        body: `Even after the 7 Sweeps, most drafts still carry extra weight. Online readers do not read every word — Nielsen Norman Group (NN/g) eye-tracking research shows web visitors **scan** pages and typically read only a small fraction (around 20–28%) of the words on a page. Every extra word slows them down.

Put your copy on the **Red-Ink Diet** by hunting these four fluff traps:

1. **Throat-clearing intros:** Warm-up sentences writers type while finding their rhythm (*"In today’s fast-paced digital world, businesses are always looking for..."*). Delete sentences 1 and 2, and start at sentence 3.
2. **Weak adverbs and filler words:** Delete *"very"*, *"really"*, *"actually"*, *"basically"*, *"just"*, and replace *"in order to"* with *"to"*.
3. **Passive voice** (when the action happens *to* the subject instead of the subject *doing* the action):
   - *Passive:* "Your skin will be hydrated by our serum." (8 words, weak)
   - *Active:* "Our serum hydrates your skin for 24 hours." (8 words, direct and punchy)
4. **Nominalizations** (turning strong verbs into clunky nouns ending in *-tion*, *-ment*, or *-ance*):
   - *Clunky:* "Make an improvement to your checkout conversion rate." (8 words)
   - *Sharp:* "Lift your checkout conversion rate." (5 words)

**Worked Before/After Cut (42% fewer words):**
- *Before (31 words):* "In today’s modern e-commerce landscape, our innovative analytics platform is specifically designed in order to help busy store owners make an improvement to their email open rates very quickly."
- *After (13 words):* "Our analytics platform helps store owners lift email open rates in 10 minutes."`,
        callout: {
          type: 'warning',
          text: 'Never cut concrete proof or helpful details just to make a page "short." Cut fluff (empty filler words), not substance (specific benefits and evidence).',
        },
        practice: {
          type: 'calculation',
          question: 'Your draft paragraph has 120 words. After deleting a 22-word throat-clearing intro and trimming 14 filler words and nominalizations, how many words remain and roughly what percentage did you cut?',
          options: [
            '84 words remaining — a 30% cut.',
            '98 words remaining — an 18% cut.',
            '72 words remaining — a 40% cut.',
            '106 words remaining — a 12% cut.',
          ],
          correctIndex: 0,
          explanation: '22 + 14 = 36 words cut. 120 - 36 = 84 words remaining. 36 / 120 = 0.30, which is a clean 30% reduction in fluff.',
          hint: 'Add the two cuts together first, subtract from 120, then divide the cut amount by 120.',
        },
      },
      {
        heading: 'How the pros do it: Readability, rhythm & the Read-Aloud Test',
        body: `Senior conversion copywriters never ship copy based on how it looks in silence. They run three fast finishing checks:

**1. Target a Grade 6–8 reading level (Plain Language):**
Both **Nielsen Norman Group** and **PlainLanguage.gov** recommend aiming for roughly a **6th to 8th-grade reading level** for web copy (Flesch-Kincaid Grade Level 8.0 or lower). Many beginners worry that simple English sounds "unprofessional" for CEOs, doctors, or engineers. NN/g usability studies proved the opposite: **even experts prefer plain language** online because they are busy, often reading on phones, and want answers fast. Tools like **Hemingway Editor** (which defaults to Grade 9 and lets you target lower "Accessible" levels) highlight hard sentences, passive voice, and adverbs in seconds.

**2. Vary your sentence length for rhythm:**
If every sentence is 18 words long, your copy sounds like a robot drone. Mix short punchy lines (3–6 words) with medium explanatory lines (12–18 words). Short sentences create momentum. Medium sentences explain the *"how."*

**3. The Read-Aloud Test (non-negotiable):**
Read every single word out loud — or use your computer’s text-to-speech voice to read it back to you. Anywhere you run out of breath, stumble over a word, or hear a phrase you would never say to a friend across a coffee table, rewrite it immediately.

**Common traps to avoid:**
- **Editing by committee too early:** Sending a rough draft to five stakeholders before you run your 7 Sweeps invites chaotic rewrites.
- **Over-editing the personality out:** Cutting fluff does not mean sounding robotic. Keep warm, natural customer phrases.`,
        callout: {
          type: 'tip',
          text: 'Pro trick: Paste your copy into a free text-to-speech reader or read it on your phone screen before publishing. A 3-line paragraph on a desktop monitor becomes a scary 8-line wall of text on mobile.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'A B2B SaaS founder insists their landing page must stay at a Grade 14 academic reading level because their buyers are CFOs and engineers. What does Nielsen Norman Group research show?',
          options: [
            'Experts prefer Grade 14 copy because simple sentences hurt brand authority.',
            'Even highly educated experts prefer plain language (around Grade 6–8) on the web because it speeds up scanning and lowers mental effort.',
            'Readability only matters for consumer retail, not B2B software.',
            'CFOs read 100% of every landing page word-for-word regardless of sentence length.',
          ],
          correctIndex: 1,
          explanation: 'NN/g research shows that domain experts are busy and scan web pages just like everyone else — plain language respects their time and increases comprehension without "dumbing down" the ideas.',
          hint: 'Does plain language insult smart readers, or does it help busy people understand faster?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `You now have a repeatable, step-by-step editing system used by top conversion copywriters worldwide:

- **Separate drafting from editing:** Write messy first, step away, then edit with a cool head.
- **Run Joanna Wiebe’s 7 Sweeps one pass at a time:** Clarity → Voice & Tone → "So What?" → "Prove It" → Specificity → Heightened Emotion → Zero Risk.
- **Apply the Red-Ink Diet:** Cut 30–40% of bloat by deleting throat-clearing intros, weak adverbs, passive voice, and nominalizations.
- **Check readability and rhythm:** Aim for Grade 6–8 plain language (Hemingway / Flesch-Kincaid), vary sentence length, and keep paragraphs to 1–3 short lines on mobile.
- **Always run the Read-Aloud Test:** If you stumble saying it, your customer will stumble reading it.

**Try it yourself (10-minute drill):**
Pick the hero section of a website you visit often (or your own project). Copy the headline, subheadline, and button text into a blank doc. Run all 7 Sweeps one by one, paste the result into **Hemingway Editor** (hemingwayapp.com), trim the word count by at least 25%, and read the final version out loud. Notice how much faster and clearer the value lands.`,
        practice: {
          type: 'scenario',
          question: 'Apply the Red-Ink Diet and 7 Sweeps to this draft: "In today’s competitive market, our software is utilized by growing teams in order to make an improvement to their customer support speeds very effectively." Which rewrite is best?',
          options: [
            'In today’s fast-paced market, our software is used by teams to effectively improve customer support speeds.',
            'Answer customer support tickets 2x faster — without hiring extra agents.',
            'Our innovative platform facilitates the optimization of support ticket resolution velocity.',
            'Make an improvement to your customer support speeds very quickly with our software.',
          ],
          correctIndex: 1,
          explanation: 'It deletes the throat-clearing intro, replaces passive voice ("is utilized by") and nominalizations ("make an improvement to"), cuts weak adverbs ("very effectively"), and delivers a concrete, active benefit.',
          hint: 'Look for active voice, zero throat-clearing, zero nominalizations, and a crisp benefit.',
        },
      },
    ],
    visualExample: {
      id: 'copy-m10-l1-visual',
      badge: 'Before / After 7-Sweep Edit',
      title: 'Editing a Bloated SaaS Hero Section into Crisp Conversion Copy',
      brandScenario: 'FlowDesk — a helpdesk app for small Shopify stores (illustrative example)',
      hypothesis: 'Running all 7 Sweeps and cutting 45% of fluff while adding a specific outcome and zero-risk microcopy will make the hero instantly clear on mobile and lift free-trial signups.',
      visualType: 'copywriting',
      metrics: [
        { label: 'Hero Word Count', before: '46 words', after: '23 words', lift: '-50% fluff (illustrative)', isPositive: true },
        { label: 'Readability Grade', before: 'Grade 13', after: 'Grade 6', lift: 'Easy mobile scan', isPositive: true },
        { label: 'Trial Click Rate', before: '2.1%', after: '3.4%', lift: '+62% (illustrative)', isPositive: true },
      ],
      baseline: {
        title: 'Before: Unedited First Draft',
        tag: 'Grade 13 • Fluff-Heavy',
        description: 'Throat-clearing intro, corporate jargon, passive voice, zero proof, and a high-friction button.',
        elements: [
          { label: 'In today’s fast-paced e-commerce landscape, our omnichannel platform is designed to facilitate support optimization.', type: 'text', variant: 'danger' },
          { label: 'Make an improvement to customer satisfaction very quickly with our innovative solution.', type: 'text', variant: 'warning' },
          { label: 'Submit Registration', type: 'button', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Opens with a 7-word throat-clearing cliché ("In today’s fast-paced...").',
          'Uses nominalizations ("facilitate support optimization", "make an improvement") and passive voice.',
          'Button says "Submit Registration" with zero risk-reversal reassurance.',
        ],
      },
      optimized: {
        title: 'After: 7-Sweep + Red-Ink Edit',
        tag: 'Grade 6 • Clear & Active',
        description: 'Direct outcome, active verb, specific proof, and zero-risk microcopy right below the CTA.',
        elements: [
          { label: 'Answer Shopify support tickets in half the time.', type: 'text', variant: 'success', highlight: true },
          { label: 'See order history beside every email and reply in one click. Trusted by 1,420+ store owners (illustrative).', type: 'text', variant: 'info' },
          { label: 'Start Your 14-Day Free Trial', type: 'button', variant: 'primary', highlight: true },
          { label: 'No credit card required • Connects to Shopify in 60 seconds', type: 'pill', variant: 'success' },
        ],
        critiqueOrBenefits: [
          'Passes Sweep 1 (Clarity) and Sweep 3 ("So What?") in 8 punchy words.',
          'Active verbs ("Answer", "See", "Connects") replace all passive phrasing.',
          'Sweep 7 (Zero Risk) microcopy removes credit-card and setup anxiety right next to the button.',
        ],
      },
      keyTakeaways: [
        'Cutting word count in half actually increased concrete meaning by replacing empty jargon with a real workflow.',
        'Dropping from Grade 13 to Grade 6 makes the hero scannable in under 5 seconds on a phone screen.',
        'Adding zero-risk microcopy beside the CTA removes the #1 objection before the user clicks.',
      ],
      developerNotes: 'Keep hero H1 under 60 characters so it stays within 2–3 lines on 375px mobile screens, and place risk-reversal microcopy directly inside the CTA wrapper container so it never wraps away from the button.',
    },
    mistakes: [
      'Trying to edit grammar, tone, proof, and structure in one single pass instead of running separate focused sweeps.',
      'Writing at a Grade 12–14 academic reading level to "sound smart," which slows down mobile readers and lowers comprehension.',
      'Skipping the Read-Aloud Test and shipping stiff, breathless sentences that nobody would say in real life.',
    ],
    checklist: [
      'Let the first draft sit for at least 20 minutes before starting your edit.',
      'Completed all 7 focused sweeps in order: Clarity, Voice, So-What, Prove-It, Specificity, Emotion, Zero-Risk.',
      'Ran the Red-Ink Diet to remove throat-clearing intros, weak adverbs, passive voice, and nominalizations.',
      'Checked readability (target Grade 6–8) and passed the Read-Aloud Test on every section.',
    ],
    furtherReading: [
      { title: 'Hemingway Editor (Readability & Concise Writing Tool)', url: 'https://hemingwayapp.com/' },
      { title: 'Nielsen Norman Group: Plain Language Is for Everyone, Even Experts', url: 'https://www.nngroup.com/articles/plain-language-experts/' },
      { title: 'PlainLanguage.gov: Federal Plain Language Guidelines', url: 'https://www.plainlanguage.gov/guidelines/' },
    ],
    simpleEnglish: {
      coreIdea: 'Great copy comes from editing one thing at a time — cutting empty filler words, using plain everyday language, and testing how it sounds out loud.',
      simplifiedTerms: [
        {
          term: '7-Sweep Editing System',
          simpleMeaning: 'Reading your draft seven separate times, checking just one quality (like clarity or proof) on each pass.',
          analogy: 'Like washing a car in steps — rinse, soap, dry, vacuum — instead of trying to do all four at once.',
        },
        {
          term: 'Nominalization',
          simpleMeaning: 'Turning a short, active action word (verb) into a heavy noun phrase, like saying "make an improvement" instead of "improve."',
          analogy: 'Like putting a backpack full of bricks on a runner — it makes a simple sentence slow and heavy.',
        },
        {
          term: 'Readability Grade Level',
          simpleMeaning: 'A score (like Grade 6 or Grade 8) showing how easy a piece of writing is to read quickly, based on sentence length and word length.',
          analogy: 'Like road signs on a highway: drivers can read "Exit 4 — Airport" at 65 mph, not a three-paragraph essay.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Good copy is built during editing by checking one focused thing per pass instead of multitasking.' },
        { heading: 'Sweeps 1 to 4: Clarity, Voice, "So What?" & "Prove It"', simpleSummary: 'The first four passes make your message easy to understand, human-sounding, benefit-focused, and backed by proof.' },
        { heading: 'Sweeps 5 to 7: Specificity, Heightened Emotion & Zero Risk', simpleSummary: 'The last three passes sharpen vague words into exact facts, strengthen verbs, and remove fear right beside the button.' },
        { heading: 'The Red-Ink Diet: Cutting 30–40% of Fluff', simpleSummary: 'Delete warm-up sentences, filler adverbs, passive voice, and clunky nouns so scanners get the point fast.' },
        { heading: 'How the pros do it: Readability, rhythm & the Read-Aloud Test', simpleSummary: 'Aim for Grade 6–8 plain language, mix short and medium sentences, and read every word out loud to catch awkward spots.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Practice the 7 Sweeps and Hemingway Editor on one real hero section to see how much sharper it becomes.' },
      ],
      keyTakeaway: 'Never publish a first draft — edit in 7 focused passes, cut 30% of fluff, and read every word out loud.',
    },
    deepDive: {
      title: 'Building a Repeatable Agency Copy-Editing QA Pipeline',
      overview: 'In high-performing CRO agencies and in-house growth teams, editing is not an informal "proofread." It is a documented quality-assurance gate that turns raw drafts into test-ready assets before design or engineering touches them.',
      realWorldScenario: 'A DTC wellness brand had a 1,800-word landing page written by founders and reviewed by legal. Scroll depth dropped off steeply after section 2, and 5-second clarity tests showed visitors could not explain what the product did. Running a structured 7-Sweep edit cut 38% of wordiness, moved clinical proof next to the main claims, and dropped readability from Grade 12 to Grade 7 before entering A/B testing.',
      technicalPlaybook: [
        'Lock the draft in a versioned Google Doc or Notion page and duplicate it so stakeholders can see exact before/after diffs.',
        'Run Sweeps 1–4 using color-coded comments (blue for Clarity, purple for Voice, green for So-What, red for missing Proof) so subject-matter experts can fill proof gaps quickly.',
        'Run Sweeps 5–7 and the Red-Ink Diet, then check Flesch-Kincaid Grade Level (target <= 8.0) in Hemingway Editor or Word Editor.',
        'Paste the copy into a mobile-width Figma wireframe (375px) to verify that no paragraph exceeds 3–4 lines on a phone screen.',
        'Record a 60-second Loom reading the page aloud — any sentence where your voice flattens or stumbles gets rewritten before dev handoff.',
      ],
      clientPitchTip: 'When a client asks why copy editing takes half the project timeline, explain: "Anyone can write a rough draft in two hours; what you are paying for is the 7-Sweep conversion edit that cuts 35% of friction and makes every claim provable before we spend ad dollars driving traffic to it."',
    },
  },
  {
    id: 'copy-m10-l2',
    moduleId: 'copy-module-10',
    slug: 'proof-stacking-and-specificity-upgrades',
    title: 'Proof Stacking, Specificity Upgrades & Turning Weak Claims into Evidence',
    estimatedMinutes: 50,
    objectives: [
      'Upgrade vague marketing adjectives into concrete, verifiable specifics buyers can picture in real life',
      'Stack 6 distinct types of conversion proof so both emotional and analytical buyers trust your offer',
      'Structure persuasive paragraphs with the Claim → Proof → Implication micro-framework',
      'Follow modern legal compliance rules for reviews and testimonials, including the FTC Final Rule (16 CFR Part 465)',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Modern shoppers are skeptical. Every day they see dozens of ads shouting *"Best quality!"*, *"Fast shipping!"*, and *"Loved by thousands!"* Because every brand says those exact same words, shoppers’ brains automatically filter them out as background noise.

Think of your landing page like a **courtroom**. Your headline and product claims are your opening argument. You can shout *"My client is innocent!"* ten times, and the jury still will not believe you. What changes their mind? **Evidence** — receipts, photos, expert witnesses, and real measurements stacked one after another until doubt disappears.

In copywriting, this is called **Proof Stacking**: placing multiple, different kinds of real evidence right beside your promises so a skeptical reader thinks, *"Okay, this is genuinely legit."* Combined with **specificity** (exact, concrete details instead of fuzzy claims), proof stacking turns polite curiosity into confident buying.`,
        callout: {
          type: 'note',
          text: 'According to Baymard Institute’s large-scale e-commerce UX research, up to 95% of shoppers rely on user reviews when evaluating a product — often trusting real buyer proof far more than the brand’s own product description.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why does Proof Stacking work better than repeating a bold marketing claim three times on a landing page?',
          options: [
            'Because repeating a claim without evidence triggers skepticism, whereas stacking varied, verifiable proof gives skeptical buyers objective reasons to believe.',
            'Because search engines ban pages that use adjectives like "fast" or "best."',
            'Because shoppers only read numbers and ignore headlines completely.',
            'Because longer pages always rank higher in paid social ads.',
          ],
          correctIndex: 0,
          explanation: 'Claims are assertions; proof is evidence. Different buyers trust different evidence (data, peer reviews, visual demos), so stacking proof removes doubt across buyer types.',
          hint: 'Think of the courtroom analogy: saying you are right vs. showing receipts and witnesses.',
        },
      },
      {
        heading: 'The Rule of Specificity: Why Exact Facts Beat Round Claims',
        body: `In his classic book *Scientific Advertising*, pioneering copywriter **Claude Hopkins** noted a timeless truth of human psychology: vague generalities slide off the mind like water off a duck’s back, while **specific facts stick like glue**.

Why? When a brand says *"thousands of happy customers"* or *"long battery life,"* your brain assumes it is a rough guess or marketing exaggeration. When a brand gives a precise, verifiable detail, your brain reads it as **real measurement** — and starts picturing the product in everyday life.

**Worked Example — Specificity Upgrade Table (Illustrative Examples):**
- *Vague:* "Thousands of happy customers"
  → *Specific:* **"14,382 verified 5-star reviews from repeat buyers"**
- *Vague:* "Fast shipping"
  → *Specific:* **"Order by 2 PM EST — ships the same day from our Ohio warehouse"**
- *Vague:* "Long battery life"
  → *Specific:* **"42 hours of playback — 3 full cross-country flights on one charge"**
- *Vague:* "Save a lot of money"
  → *Specific:* **"Replaces your \$420/month agency retainer with a \$49/month toolkit"**

Notice the secret trick in example #3: **dimensionalizing**. Do not just drop a raw number (*"42 hours"*). Translate it into a mental picture the buyer instantly feels (*"3 full cross-country flights on one charge"*).`,
        callout: {
          type: 'warning',
          text: 'Never invent or "make up" an odd number like 14,382 just to sound specific! Fake precision destroys trust and violates advertising laws. Pull real, verifiable numbers from your store analytics, lab tests, or shipping logs.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why does "42 hours of continuous playback — 3 full cross-country flights on one charge" outperform "Long-lasting battery life"?',
          options: [
            'Because 42 is an even number, and buyers prefer even numbers.',
            'Because it gives a measurable fact AND translates that number into a real-life mental picture the buyer can instantly feel.',
            'Because it is shorter than "Long-lasting battery life."',
            'Because it hides the battery capacity from competitors.',
          ],
          correctIndex: 1,
          explanation: 'Specific numbers signal real measurement, and dimensionalizing ("3 full cross-country flights") turns an abstract spec into a vivid everyday benefit.',
          hint: 'Look at both the exact number and the real-world comparison right after the dash.',
        },
      },
      {
        heading: 'The 6 Types of Proof You Can Stack on Any Page',
        body: `Not every buyer is convinced by the same evidence. An engineer wants data and mechanics; a busy parent wants real customer photos and a rock-solid guarantee. Stack at least **3 to 4 distinct proof types** across your page:

1. **Data & Testing Proof:** Real study results, benchmarks, or customer survey metrics (*"In an 8-week user trial of 110 sleepers, 84% reported waking up less often — illustrative example"*).
2. **Verbatim Customer Proof (Formatted Testimonials):** Real words from verified buyers. Never dump a 200-word wall of text. Pull out the **single punchiest sentence as a bold headline** above the quote, and include **real context** (Name + Photo + Buyer Type, like *"Maya R., Verified Buyer — Side Sleeper"*).
3. **Visual / Demonstration Proof:** Before-and-after photos, 10-second product-in-action GIFs, or **UGC** (User-Generated Content — unfiltered photos and videos taken by real customers). Baymard research highlights that shoppers rely heavily on real customer photos because studio shots feel staged.
4. **Third-Party Authority Proof:** Independent lab certifications, dermatologist or engineer endorsements, awards, or credible press quotes.
5. **Logical Mechanism Proof:** Explaining *how* the product achieves the result in plain English. When the "how" makes logical sense, the promise stops sounding like magic.
6. **Skin-in-the-Game Proof (Risk Reversal):** A clear, bold guarantee (*"Try it for 60 nights — full refund if you don’t love it"*). Putting your own money on the line proves you believe your own claims.`,
        callout: {
          type: 'tip',
          text: 'Match your proof to the exact objection on that section of the page. Put sizing/fit customer photos next to the size selector, and put your guarantee right beside the "Add to Cart" button.',
        },
        practice: {
          type: 'scenario',
          question: 'Which customer testimonial is formatted for the highest conversion impact on a landing page?',
          options: [
            '"Great product, fast delivery! 5 stars!" — User123',
            'Bold pull-quote: "Cut my weekly invoicing from 4 hours to 12 minutes." Quote: "I used to dread Friday afternoons chasing late clients. Since switching in March, every invoice gets paid within 48 hours." — Daniel K., Freelance Brand Designer (with photo)',
            '"Highly recommended!! A+++" — Anonymous',
            'A 450-word unformatted paragraph with no headline, no name, and no photo.',
          ],
          correctIndex: 1,
          explanation: 'It combines a scannable bold pull-quote with a specific before/after result, a relatable story, and authentic human context (name, role, and photo).',
          hint: 'Check for scannability, a concrete before/after metric, and real buyer attribution.',
        },
      },
      {
        heading: 'The Claim → Proof → Implication Micro-Structure',
        body: `Even great proof fails if you bury all your reviews in a lonely carousel at the bottom of the page. Instead, weave proof directly into your copy using a 3-beat rhythm called **Claim → Proof → Implication**:

1. **Claim:** State one clear, specific benefit.
2. **Proof:** Immediately back it up with one concrete piece of evidence (number, mechanism, quote, or test).
3. **Implication:** Translate what that proof means for the reader’s daily life.

**Worked Example (Ergonomic Standing Desk Mat):**
- *Weak (Claim only):* "Our standing mat is super comfortable and built to last."
- *Strong (Claim → Proof → Implication):*
  - **Claim:** "Stand comfortably through an 8-hour workday without sore heels."
  - **Proof:** "Its 1-inch high-density polyurethane core was compression-tested through 50,000 weight cycles without flattening (illustrative example)."
  - **Implication:** "That means you get the same cushioned support in Year 5 as you did on Day 1 — no flat pancake mat to replace every six months."

Notice how smooth and logical that feels. You make a promise, prove it immediately before skepticism can grow, and show the reader why it matters to their wallet or comfort.`,
        callout: {
          type: 'tip',
          text: 'Audit your current landing page with two highlighters: yellow for Claims, green for Proof. If you see three yellow paragraphs in a row with zero green, you have a trust leak.',
        },
        practice: {
          type: 'scenario',
          question: 'Read this block: (1) "Keeps coffee hot until lunch." (2) "Double-wall vacuum-sealed 18/8 stainless steel blocks heat transfer for up to 6 hours." (3) "So your 8 AM brew is still steaming at your 1 PM meeting." What part is sentence (3)?',
          options: [
            'The Claim — it introduces a brand-new product feature.',
            'The Proof — it provides a lab certification.',
            'The Implication — it translates the technical proof into a concrete moment in the buyer’s real day.',
            'The Risk Reversal — it explains the return policy.',
          ],
          correctIndex: 2,
          explanation: 'Sentence 1 is the Claim, sentence 2 is the Mechanism Proof, and sentence 3 is the Implication showing what that proof means in everyday life.',
          hint: 'Notice how sentence 3 starts with "So..." and paints a picture of the buyer’s actual day.',
        },
      },
      {
        heading: 'Common traps & FTC Review Compliance Rules (16 CFR Part 465)',
        body: `Proof stacking only works when your evidence is **100% real and legally compliant**. In October 2024, the U.S. Federal Trade Commission’s **Final Rule on the Use of Consumer Reviews and Testimonials (16 CFR Part 465)** took effect as binding federal law — with steep civil penalties (over \$50,000 per violation, adjusted annually) for knowing violations.

Every copywriter and CRO practitioner must know these non-negotiable rules:

- **No fake or AI-generated reviews (§ 465.2):** Never write, buy, or generate fake testimonials, or publish reviews from people who never actually used the product.
- **No repurposing reviews across different products (§ 465.3):** You cannot copy glowing reviews from an old product onto a substantially different new product to make it look popular.
- **No conditioning incentives on positive sentiment (§ 465.4):** You may offer a discount or sweepstakes entry for leaving *any honest review*, but you can **never** require a 5-star or positive review to earn the reward.
- **Disclose insider connections (§ 465.5):** Employees, officers, or their family members cannot post stealthy reviews without a clear, upfront disclosure of their relationship.
- **No illegal review suppression (§ 465.7):** You cannot hide or scrub honest 1- and 2-star reviews just to inflate your star rating, or intimidate reviewers into deleting negative posts.

**Bonus UX truth from Baymard:** A perfect 5.0 rating often looks suspicious! Responding calmly and helpfully to real 2- or 3-star reviews actually *increases* buyer trust because it proves your reviews are authentic and your support team cares.`,
        callout: {
          type: 'warning',
          text: 'Never use "review gating" (sending happy customers to public review sites while routing unhappy customers to a private form) or edit a customer’s quote to change its meaning. Fix typos lightly only with permission, and keep negative reviews visible.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Under the FTC Final Rule on Consumer Reviews and Testimonials (16 CFR Part 465), which post-purchase review email practice is compliant?',
          options: [
            'Offering a 15% discount code only to customers who leave a 5-star review.',
            'Asking company employees to leave unmarked 5-star reviews on launch week.',
            'Offering a 10% discount code for leaving any honest review (positive or negative) and publishing all genuine reviews neutrally.',
            'Deleting all 1-star and 2-star reviews so the product page stays at 4.9 stars.',
          ],
          correctIndex: 2,
          explanation: 'Under 16 CFR Part 465, incentives cannot be conditioned on positive sentiment, insiders must disclose their relationship, and brands cannot suppress genuine negative reviews.',
          hint: 'Which option treats positive and negative honest feedback equally?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `You now know how to replace empty hype with trustworthy, compliant conversion proof:

- **Replace platitudes with verifiable specifics:** Swap *"fast"*, *"many"*, and *"long-lasting"* for real numbers and dimensionalized real-life comparisons.
- **Stack multiple proof types:** Combine Data, Verbatim Customer Quotes (with bold pull-quote headlines), Visual/UGC Demos, Authority, Logical Mechanism, and Risk Reversal.
- **Use Claim → Proof → Implication:** Pair every major promise with immediate proof and explain what it means in the buyer’s real life.
- **Stay 100% compliant (FTC 16 CFR Part 465):** Never fake reviews, never tie rewards to positive ratings, disclose insider ties, and never hide honest negative reviews.

**Try it yourself (10-minute drill):**
Open any product page or landing page you are working on. Find **three vague claims** (like *"high quality"*, *"trusted by thousands"*, or *"easy to use"*). Rewrite each one using the **Claim → Proof → Implication** formula using only real, verifiable facts from the business — and format one real customer review with a bold 1-line pull-quote headline plus buyer context.`,
        practice: {
          type: 'scenario',
          question: 'A coffee roaster’s product page says: "Our beans are super fresh and loved by everyone." Which upgrade best applies Specificity + Proof Stacking?',
          options: [
            '"Our beans are the freshest, highest-quality coffee on the internet — guaranteed!"',
            '"Roasted to order in Portland and shipped within 24 hours of roasting — backed by 1,840 verified reviews (4.8★) and a 30-day Love-It-or-It’s-Free refund." (using real verified numbers)',
            '"Loved by over a million coffee drinkers worldwide!" (estimated without verification)',
            '"Fresh coffee beans delivered fast to your door."',
          ],
          correctIndex: 1,
          explanation: 'It replaces "super fresh" with a specific mechanism ("roasted to order... shipped within 24 hours"), stacks verified review volume and rating, and adds a clear risk-reversal guarantee.',
          hint: 'Look for verifiable specifics, mechanism, social proof, and a guarantee — with zero hype.',
        },
      },
    ],
    visualExample: {
      id: 'copy-m10-l2-visual',
      badge: 'Proof-Stacked PDP Section',
      title: 'Upgrading Vague Claims into Stacked, Compliant Conversion Proof',
      brandScenario: 'CloudStep — ergonomic running insoles sold on Shopify (illustrative example)',
      hypothesis: 'Replacing generic claims with Claim → Proof → Implication blocks, a bold pull-quote testimonial, customer photos, and a visible 60-day wear guarantee will increase Add-to-Cart rate.',
      visualType: 'social_proof',
      metrics: [
        { label: 'Add-to-Cart Rate', before: '4.2%', after: '6.1%', lift: '+45% (illustrative)', isPositive: true },
        { label: 'Review Section Engagement', before: '18%', after: '41%', lift: '+23 pts (illustrative)', isPositive: true },
        { label: 'Support Pre-Sale Questions', before: '6.8%', after: '4.1%', lift: '-40% hesitation (illustrative)', isPositive: true },
      ],
      baseline: {
        title: 'Before: Unsupported Claims & Weak Social Proof',
        tag: 'High Skepticism',
        description: 'Vague adjectives, anonymous 4-word review, and no risk reversal near the buy button.',
        elements: [
          { label: 'The #1 Most Comfortable Insoles for Everyone!', type: 'text', variant: 'danger' },
          { label: 'Made with premium materials for amazing all-day comfort and long durability.', type: 'text', variant: 'warning' },
          { label: '★★★★★ "Love these! Fast shipping!" — J.S.', type: 'alert', variant: 'neutral' },
          { label: 'Add to Cart — \$48', type: 'button', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Unverified "#1" claim triggers immediate buyer skepticism.',
          'Anonymous "J.S." review mentions shipping, not whether the insoles actually help foot pain.',
          'No mechanism proof, no real customer photos, and no guarantee beside the price.',
        ],
      },
      optimized: {
        title: 'After: Specific Claims + 4 Stacked Proof Types',
        tag: 'High Trust & Compliant',
        description: 'Mechanism proof, formatted pull-quote with buyer context, honest 4.8★ rating, and a 60-day trial guarantee.',
        elements: [
          { label: '4.8★ from 2,314 Verified Buyers • Includes real customer photos', type: 'badge', variant: 'success', highlight: true },
          { label: 'Run 10+ miles without heel sting: Dual-density EVA foam absorbs impact at the heel strike so your feet feel fresh after work.', type: 'text', variant: 'info' },
          { label: '"Zero plantar heel ache after 12-hour hospital shifts." — Priya M., Verified Buyer • ER Nurse (Size 8)', type: 'alert', variant: 'success', highlight: true },
          { label: 'Add to Cart — \$48', type: 'button', variant: 'primary', highlight: true },
          { label: '60-Day Wear-Test Guarantee • Trim to fit, still refundable', type: 'pill', variant: 'success' },
        ],
        critiqueOrBenefits: [
          'Stacks 4 distinct proof types: verified rating volume, logical mechanism, contextual pull-quote, and wear-test guarantee.',
          'Shows a realistic 4.8★ rating (not a suspicious 5.0★) with honest negative reviews kept visible.',
          'Buyer context ("ER Nurse • Size 8") helps shoppers with similar feet immediately picture the fit.',
        ],
      },
      keyTakeaways: [
        'Pairing a bold pull-quote with buyer context (job, use case, size) makes testimonials far more persuasive than generic 5-star praise.',
        'Showing a realistic 4.7–4.9★ average with real customer photos builds more trust than a polished 5.0★ wall.',
        'Every number and review on the page must be genuinely verified and compliant with FTC 16 CFR Part 465.',
      ],
      developerNotes: 'Render the pull-quote headline in a semantic <blockquote> or styled <p> with verified-buyer badge metadata from your review app (e.g., Judge.me, Okendo, Yotpo) and enable swipeable customer photo galleries directly above the review list.',
    },
    mistakes: [
      'Making bold, unverified claims ("#1 best", "loved by millions") with zero adjacent proof or real data.',
      'Using anonymous, generic testimonials ("Great! — A.B.") or unformatted walls of text that mobile scanners skip.',
      'Violating FTC 16 CFR Part 465 by hiding honest 1–2 star reviews, using AI-generated reviews, or tying discounts to positive ratings.',
    ],
    checklist: [
      'Upgraded every vague adjective ("fast", "many", "durable") into a real, verifiable number or dimensionalized comparison.',
      'Stacked at least 3–4 distinct proof types across the page (Data, Customer Voice, Visual/UGC, Authority, Mechanism, Guarantee).',
      'Applied the Claim → Proof → Implication structure to every core benefit section.',
      'Verified all testimonials, star ratings, and review-collection emails comply with FTC 16 CFR Part 465.',
    ],
    furtherReading: [
      { title: 'FTC Final Rule on Consumer Reviews & Testimonials (16 CFR Part 465)', url: 'https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-465' },
      { title: 'Baymard Institute: E-Commerce User Reviews Research', url: 'https://baymard.com/blog/user-reviews-ecommerce' },
      { title: 'Scientific Advertising by Claude Hopkins (Classic Copywriting Reference)', url: 'https://www.scientificadvertising.com/' },
    ],
    simpleEnglish: {
      coreIdea: 'Shoppers do not trust empty marketing hype — they trust specific, real facts and multiple types of honest proof placed right beside every promise.',
      simplifiedTerms: [
        {
          term: 'Proof Stacking',
          simpleMeaning: 'Placing several different kinds of real evidence (like numbers, customer quotes, photos, and guarantees) together so doubt disappears.',
          analogy: 'Like a lawyer in court showing photos, receipts, and witnesses instead of just saying "Trust me!"',
        },
        {
          term: 'Dimensionalizing',
          simpleMeaning: 'Turning a dry number or product spec into a clear picture from everyday life, like "42 hours = 3 cross-country flights."',
          analogy: 'Like saying "fits a 16-inch laptop plus gym shoes" instead of just saying "24-liter capacity."',
        },
        {
          term: 'Pull-Quote',
          simpleMeaning: 'The single strongest sentence from a customer review, pulled out and placed in bold at the top so fast scanners read it first.',
          analogy: 'Like a newspaper headline that gives you the best part of the story in one second.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Skeptical shoppers ignore hype, so you must back up promises with stacked, real evidence.' },
        { heading: 'The Rule of Specificity: Why Exact Facts Beat Round Claims', simpleSummary: 'Real, exact numbers and everyday comparisons feel measured and believable, while vague words sound fake.' },
        { heading: 'The 6 Types of Proof You Can Stack on Any Page', simpleSummary: 'Mix data, formatted customer quotes, real photos, authority badges, clear explanations, and guarantees to convince every buyer type.' },
        { heading: 'The Claim → Proof → Implication Micro-Structure', simpleSummary: 'State a benefit, immediately prove it, and explain what that proof means in the customer’s daily life.' },
        { heading: 'Common traps & FTC Review Compliance Rules (16 CFR Part 465)', simpleSummary: 'Never fake reviews, never hide honest low ratings, and never require a positive review for a discount.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Practice rewriting three vague product claims into specific, compliant Claim → Proof → Implication blocks.' },
      ],
      keyTakeaway: 'Never leave a bold claim standing alone — pair it with specific, honest, FTC-compliant proof and show what it means for the buyer’s real life.',
    },
    deepDive: {
      title: 'Building a Verified Proof Library & FTC-Safe Review Architecture',
      overview: 'High-converting brands do not hunt for proof at the last minute while writing a landing page. They maintain a centralized "Proof Vault" — a tagged database of verified customer quotes, UGC media, support metrics, and compliance records that copywriters can pull from on demand.',
      realWorldScenario: 'A Shopify home-goods brand had 3,400 reviews sitting inside its review app, yet its product pages still converted below benchmark because the top of the page relied on generic brand claims and hid all reviews at the bottom. By mining reviews for specific objections, tagging quotes by customer persona, placing a bold pull-quote + UGC strip above the fold, and auditing post-purchase emails for FTC 16 CFR Part 465 compliance, the team built a scalable proof system across 40 SKUs.',
      technicalPlaybook: [
        'Audit existing post-purchase review request flows (Klaviyo, Judge.me, Okendo, Yotpo) to confirm incentives are never tied to positive ratings and negative reviews are never suppressed.',
        'Create a tagged Proof Vault (Airtable or Notion) categorizing real evidence into the 6 proof types: Data, Verbatim Quotes, Visual/UGC, Authority, Mechanism, and Guarantee.',
        'Map the top 5 buyer objections from support tickets and 2–3 star reviews, then assign at least one specific Claim → Proof → Implication block to neutralize each objection.',
        'Configure product page review widgets to surface buyer attributes (size, use case, role) and enable a continuous swipeable gallery of customer-submitted photos.',
        'Run a quarterly compliance check so discontinued or redesigned SKUs do not carry over misleading reviews from older product versions (§ 465.3).',
      ],
      clientPitchTip: 'Tell clients: "You don’t have a traffic problem — you have a belief gap. You already earned thousands of verified customer insights sitting in your review app; we are going to structure and legally proof-stack them right where buyers hesitate."',
    },
  },
];

export default LESSONS;

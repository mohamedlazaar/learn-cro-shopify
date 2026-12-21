import { Lesson } from '../../types/curriculum';

export const COPYWRITING_PHASE_3_LESSONS: Lesson[] = [
  // =========================================================================
  // MODULE 7: Email Copywriting & Lifecycle Sequences (copy-module-7)
  // =========================================================================
  {
    id: 'copy-m7-l1',
    moduleId: 'copy-module-7',
    slug: 'email-subject-lines-preview-text-and-story-emails',
    title: 'Subject Lines, Preview Text & Storytelling Emails That Earn Clicks',
    estimatedMinutes: 50,
    objectives: [
      'Write high-open subject lines and preview text pairs that stand out in crowded mobile inboxes',
      'Structure engaging story-to-CTA emails using the Hook → Story → Lesson → Pivot → CTA arc',
      'Apply the 1-Email = 1-Goal rule and maximize P.S. section conversions',
    ],
    sections: [
      {
        heading: 'The Inbox Envelope: From Name + Subject Line + Preview Text',
        body: `Your email doesn't compete against other marketers — it competes against texts from friends, calendar invites, and urgent Slack notifications. On mobile (where 60%+ of opens happen), you get **35–45 characters** in the subject line to earn a tap.

Treat **Subject Line + Preview Text** as a 1–2 punch (never let preview text say *"View this email in your browser"*!):
• **Curiosity + Specificity:**
  - *Subject:* "The $14 tweak that fixed our checkout"
  - *Preview:* "Most founders overlook step #2..."
• **Direct Benefit:**
  - *Subject:* "Sleep 7° cooler tonight (100-night trial)"
  - *Preview:* "Zero night sweats — or every penny back."
• **Conversational / Plain-Text Style (Often beats slick promos):**
  - *Subject:* "quick question about your cart"
  - *Preview:* "Did the shipping rate surprise you?"
• **Pattern Interrupt / Contrarian:**
  - *Subject:* "Stop writing 'Learn More' buttons"
  - *Preview:* "Here is what converts 27% higher instead."`,
        callout: {
          type: 'warning',
          text: 'Never write clickbait subject lines that disconnect from the email body ("Re: Your Invoice" when there is no invoice). You might spike open rate once, but spam complaints and unsubscribes will destroy your sender deliverability.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why should you ALWAYS write custom Preview Text (preheader) alongside your email subject line?',
          options: [
            'Because email clients refuse to send emails without preview text.',
            'Because preview text acts as a second headline right next to the subject line in mobile inboxes — preventing ugly defaults like "View in browser" and boosting open rates.',
            'Because preview text is only visible to spam filters.',
            'Because it replaces the need for a call to action.',
          ],
          correctIndex: 1,
          explanation: 'In Gmail and Apple Mail, preview text occupies nearly half the visible inbox real estate. Using it to extend curiosity or state a clear benefit dramatically lifts opens.',
          hint: 'Think about what you see on your phone screen before you tap an email.',
        },
      },
      {
        heading: 'The Story → Lesson → Pivot → CTA Email Architecture',
        body: `Promotional "BUY NOW 20% OFF" blasts train subscribers to ignore you. The highest-earning email copywriters (like Ben Settle, Joanna Wiebe, and Laura Belgray) use the **Micro-Story Email** format:

1. **Line 1 Hook (Under 10 words):** Drop right into the action (*"Yesterday I watched a founder delete $18,000 in one click."*).
2. **Micro-Story (3–6 short lines):** A vivid, relatable moment, customer win, or embarrassing mistake.
3. **The Lesson / Insight:** Connect the story to one sharp takeaway the reader cares about.
4. **The Smooth Pivot:** Bridge naturally from the insight into your product (*"That exact mistake is why we engineered..."*).
5. **One Clear CTA + P.S.:** Give one unmistakable link/button. And **ALWAYS write a P.S.** — eye-tracking shows the P.S. is the second most-read part of an email right after the opening line! Summarize the offer + deadline or guarantee in the P.S.`,
        practice: {
          type: 'scenario',
          question: 'Why do direct-response email copywriters almost always include a "P.S." at the bottom of promotional and launch emails?',
          options: [
            'Because they forgot to write an important sentence earlier.',
            'Because skimmers jump straight to the bottom of an email — making the P.S. prime real estate to restate the core benefit, guarantee, or deadline with a second CTA link.',
            'Because it makes the email look like a legal contract.',
            'Because email providers prioritize emails with a P.S. in the Primary tab.',
          ],
          correctIndex: 1,
          explanation: 'Skimmers naturally scroll to the signature and P.S. first. Putting your offer summary, urgency, and CTA link in the P.S. captures readers who skipped the middle.',
          hint: 'Think about where your eyes naturally jump when you skim a long email.',
        },
      },
    ],
    mistakes: [
      'Leaving default "View this email in your browser" text in the inbox preview slot.',
      'Cramming 5 different links and 3 unrelated offers into a single email (violating the Rule of One).',
      'Writing dense 6-line paragraphs that look intimidating on a 390px iPhone screen.',
    ],
    checklist: [
      'Subject line is under 45 characters and paired with complementary custom preview text.',
      'Email follows the 1-Email = 1-Goal rule with short 1–3 line mobile-friendly paragraphs.',
      'Included a high-leverage P.S. restating the core benefit, risk reversal, and CTA link.',
    ],
    furtherReading: [
      { title: 'Really Good Emails (Curated Swipe Library)', url: 'https://reallygoodemails.com/' },
    ],
  },
  {
    id: 'copy-m7-l2',
    moduleId: 'copy-module-7',
    slug: 'automated-email-flows-welcome-abandoned-cart-launch',
    title: 'Revenue-Driving Automated Flows: Welcome, Abandoned Cart & Launch Sequences',
    estimatedMinutes: 50,
    objectives: [
      'Architect a 3–5 part Welcome Sequence that turns new subscribers into first-time buyers',
      'Write a 3-email Abandoned Cart recovery sequence that addresses friction before discounting',
      'Structure a high-converting 4-day Launch / Promotional sequence without burning out your list',
    ],
    sections: [
      {
        heading: 'The High-Converting 4-Part Welcome Sequence',
        body: `Your **Welcome Sequence** earns the highest open rates of any email you will ever send (often 50–70%) because subscriber curiosity is at its peak right after signing up. Don't waste it on a boring *"Thanks for subscribing!"*

• **Email 1 (Immediate): Deliver + Set Expectations + Quick Win**
  Deliver the promised lead magnet or welcome code immediately. Share your core UVP in 3 lines and invite a reply (replies boost inbox deliverability!).
• **Email 2 (Day 2): Origin Story & Unique Mechanism**
  Share *why* you created this product (the "Old Way vs. New Way" problem) so they connect emotionally with your brand.
• **Email 3 (Day 4): Social Proof & #1 Objection Crusher**
  Tackle the top hesitation from your VoC research (e.g., *"Is specialty coffee too complicated to brew at home?"*) backed by a vivid customer review.
• **Email 4 (Day 6): Soft-to-Direct Offer + Guarantee**
  Remind them of their first-order incentive (if applicable), highlight your risk-reversal guarantee, and present one clear CTA to shop or start a trial.`,
        practice: {
          type: 'multiple-choice',
          question: 'What is the primary job of Email #1 in a Welcome Sequence?',
          options: [
            'To send a 2,000-word company history timeline.',
            'To immediately deliver the promised lead magnet or welcome offer, reinforce the core UVP, and earn an easy early engagement (click or reply).',
            'To announce that the welcome offer expired yesterday.',
            'To pitch 12 different product categories at once.',
          ],
          correctIndex: 1,
          explanation: 'Email #1 fulfills the exact promise that caused them to subscribe while excitement is highest, building instant trust and setting up the rest of the sequence.',
          hint: 'What is the subscriber actively waiting for 30 seconds after entering their email?',
        },
      },
      {
        heading: 'The 3-Email Abandoned Cart Recovery Sequence (Without Margin Destruction)',
        body: `Most ecommerce brands make a costly mistake: they immediately blast *"HERE'S 15% OFF!"* 30 minutes after cart abandonment — training savvy shoppers to abandon carts on purpose for coupons!

Instead, sequence your cart recovery by **psychology first, incentive last**:
• **Email 1 (1–2 Hours After Abandonment): Helpful Reminder (NO Discount)**
  - *Angle:* Life gets busy; we saved your bag.
  - *Copy:* Plain, warm, zero pressure. Show the exact item + direct return-to-cart link + *"Need help picking a size? Hit reply!"*
• **Email 2 (24 Hours): Objection Crusher + Social Proof (Still NO Discount)**
  - *Angle:* Address the top 2 VoC anxieties (shipping speed, quality, returns) + 2 glowing 5-star customer quotes + your guarantee.
• **Email 3 (48–72 Hours): Final Nudge / Optional Incentive**
  - *Angle:* Only now — for price-sensitive holdouts — introduce a time-bound free shipping perk or small 10% first-time buyer code with a clear 24-hour expiration.`,
        callout: {
          type: 'tip',
          text: 'Test a plain-text "Founder Check-In" email for Email #2 ("Hey, saw you left the Merino Hoodie in your cart — did you have a quick question about sizing? Just hit reply!"). It routinely outperforms glossy HTML promo templates.',
        },
        practice: {
          type: 'scenario',
          question: 'Why should Email #1 of an Abandoned Cart flow (sent 1–2 hours after abandonment) usually NOT include a discount code?',
          options: [
            'Because email software cannot insert coupon codes in the first email.',
            'Because many shoppers simply got distracted and will buy at full price with a helpful reminder — offering an instant discount erodes profit margin and trains customers to abandon carts for coupons.',
            'Because discounts are illegal in abandoned cart emails.',
            'Because shoppers never open the first cart email.',
          ],
          correctIndex: 1,
          explanation: 'Capturing distracted full-price buyers in Email 1 and overcoming objections with proof in Email 2 protects profit margins, reserving incentives only for true holdouts in Email 3.',
          hint: 'Think about profit margins and customer conditioning.',
        },
      },
    ],
    mistakes: [
      'Sending a discount in the very first abandoned cart email and destroying full-price margins.',
      'Writing only a single "Welcome!" email instead of a structured 3–4 email onboarding arc.',
      'Forgetting to segment out customers who already purchased so they stop receiving cart/launch emails.',
    ],
    checklist: [
      'Mapped a 4-email Welcome Sequence covering Delivery, Story/Mechanism, Objection/Proof, and Offer.',
      'Built a 3-email Abandoned Cart flow (Reminder → Proof/Objection → Final Nudge).',
      'Verified every email has a single primary CTA and authentic, non-pushy tone.',
    ],
    furtherReading: [
      { title: 'Klaviyo: High-Converting Email Flow Benchmarks & Templates', url: 'https://www.klaviyo.com/blog/abandoned-cart-email-examples' },
    ],
  },

  // =========================================================================
  // MODULE 8: Paid Social & Search Ad Copy (copy-module-8)
  // =========================================================================
  {
    id: 'copy-m8-l1',
    moduleId: 'copy-module-8',
    slug: 'meta-and-tiktok-direct-response-ad-copy-and-ugc-scripts',
    title: 'Meta & TikTok Direct-Response Ad Copy: Pattern Interrupts, Angles & UGC Scripts',
    estimatedMinutes: 45,
    objectives: [
      'Write thumb-stopping first 3-second hooks for Meta (Facebook/Instagram) and TikTok feeds',
      'Structure short-form UGC video ad scripts using the Hook → Problem → Demo/Mechanism → Proof → CTA arc',
      'Generate 5 distinct ad angles (Pain, Contrarian, Founder Story, Us vs. Them, Social Proof) for systematic creative testing',
    ],
    sections: [
      {
        heading: 'Winning the First 3 Seconds (The "See More" & Scroll-Stop Battle)',
        body: `On Meta and TikTok, nobody logged in looking to buy your product — they came to be entertained or see friends. That means your **first 2 lines of primary text** (before the *"See More"* truncation) and the **first 3 seconds of video audio/caption** do 80% of the heavy lifting.

High-Performing Scroll-Stop Hook Templates:
• **The Callout + Pain Hook:** *"If you wake up with a stiff neck every morning, read this before buying another $100 pillow."*
• **The Contrarian / Myth-Buster Hook:** *"Stop icing your sore knees — physical therapists say it might be slowing recovery."*
• **The Specific Discovery Hook:** *"I tested 7 'leakproof' travel mugs in my backpack on a 4-hour flight. Only 1 survived."*
• **The VoC Confession Hook:** *"I honestly thought a $39 posture strap was a scam... until day 5."*

Never start a cold social ad with *"Introducing [Brand Name]!"* Nobody cares about your brand name until they care about the problem you solve.`,
        callout: {
          type: 'tip',
          text: 'Keep Meta Primary Text mobile-first: put your strongest hook in lines 1–2 (under 125 characters) so it displays completely above the "...See More" fold on iPhone and Android.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why do the first 125 characters of a Meta ad’s Primary Text matter more than the rest of the caption?',
          options: [
            'Meta deletes everything after 125 characters.',
            'Mobile feeds truncate copy behind "...See More" after ~2–3 lines, so only a compelling hook in the first 125 characters earns the tap to read further.',
            'Only the first 125 characters are indexed by Google.',
            'Longer captions are banned on Instagram.',
          ],
          correctIndex: 1,
          explanation: 'If your opening two lines don’t stop the thumb with a vivid pain, curiosity gap, or callout, almost nobody will tap "See More" or click your CTA.',
          hint: 'Picture how an Instagram or Facebook post looks in your mobile feed.',
        },
      },
      {
        heading: 'The 30-Second UGC Video Ad Script Blueprint',
        body: `User-Generated Content (UGC) style ads dominate paid social because they look native to the feed rather than like polished TV commercials. Every winning 25–35 second UGC script follows a crisp 5-beat structure:

• **0:00–0:03 — Visual + Verbal Hook:** Pattern interrupt + callout (*"POV: You finally find leggings that don't roll down during squats."*).
• **0:03–0:10 — Relatable Problem / Agitation:** Show the annoying old way (*"I spent $300 on 'premium' leggings that constantly slipped every 10 seconds..."*).
• **0:10–0:20 — Product Intro + Visual Proof/Demo:** Show the Unique Mechanism in action (*"Look at this double-ribbed silicone-free waistband — zero rolling, zero pinching"*).
• **0:20–0:26 — Outcome + Social Proof:** Paint the result (*"I've worn them 4 days straight and 19,000+ women gave them 5 stars."*).
• **0:26–0:30 — Clear CTA + Risk Reversal:** (*"Tap 'Shop Now' and try them risk-free for 60 days — free exchanges if you want another size!"*)`,
        code: `// 5-Angle Ad Testing Matrix (Write 1 Ad Per Angle)
1. Pain / PAS Angle:       Lead with the #1 frustrating daily symptom from VoC
2. Contrarian Angle:       Challenge a widely held myth in the category
3. Us vs. Them Angle:      Side-by-side comparison vs. the frustrating old alternative
4. Founder / Behind-Scenes: Why we spent 18 months fixing a broken industry standard
5. 3-Reasons-Why Listicle: "3 reasons 14,000+ coffee lovers ditched their pod machines"`,
        language: 'markdown',
        practice: {
          type: 'scenario',
          question: 'When testing paid social ad copy on Meta, what gives you the biggest creative insights?',
          options: [
            'Changing one comma in the same paragraph 5 times.',
            'Testing 4–5 genuinely different psychological angles (e.g., Pain/PAS, Contrarian Myth-Buster, Us vs. Them, Social Proof) and multiple 3-second hooks.',
            'Only running your company logo with "Shop Now."',
            'Copying a competitor’s exact video script word for word.',
          ],
          correctIndex: 1,
          explanation: 'Distinct psychological angles unlock entirely different pockets of your target audience. Once a winning angle emerges, you iterate on its hooks to scale.',
          hint: 'Think big swings (angles and hooks) before tiny word tweaks.',
        },
      },
    ],
    mistakes: [
      'Opening a cold social ad with "Introducing [Brand Name]!" instead of a reader-focused hook.',
      'Writing UGC scripts in stiff corporate language ("utilize our innovative solution") that sounds fake when spoken aloud.',
      'Testing tiny synonym swaps instead of distinct psychological angles.',
    ],
    checklist: [
      'Opening hook fits cleanly in the first 125 characters before "...See More".',
      'Read UGC scripts out loud to ensure natural, conversational spoken cadence.',
      'Drafted at least 3 distinct angles (e.g., Pain/PAS, Contrarian, Us vs. Them) for testing.',
    ],
    furtherReading: [
      { title: 'Meta Ad Library (Free Competitor Ad Research Tool)', url: 'https://www.facebook.com/ads/library/' },
    ],
  },
  {
    id: 'copy-m8-l2',
    moduleId: 'copy-module-8',
    slug: 'google-search-ads-and-message-match',
    title: 'Google Search Ads & Message Match: Connecting Search Intent to Landing Pages',
    estimatedMinutes: 50,
    objectives: [
      'Write high-CTR Google Responsive Search Ads (RSAs) within strict 30-character headline and 90-character description limits',
      'Match ad copy precisely to Search Intent (Commercial vs. Transactional vs. Competitor Comparison)',
      'Engineer airtight Ad-to-Landing-Page Message Match to slash bounce rates and lift Quality Score',
    ],
    sections: [
      {
        heading: 'Writing Inside Constraints: Google Responsive Search Ads (RSAs)',
        body: `Unlike Meta (interruption marketing), Google Search is **high-intent pull marketing** — the prospect is literally typing their problem or desired product into the search bar right now.

Google RSAs enforce tight character budgets:
• **Headlines:** Up to 30 characters each (provide 10–15 varied headlines so Google can combine the best 3).
• **Descriptions:** Up to 90 characters each (provide 4 distinct descriptions).

To maximize CTR and Quality Score, divide your 15 RSA headlines into 4 balanced buckets:
1. **Keyword / Intent Match (4 headlines):** Mirror the exact query (*"Ergonomic Standing Desk"*).
2. **Core Benefit & Differentiator (4 headlines):** *"Zero Wobble at Full Height"*, *"Assembles in 10 Minutes"*.
3. **Proof & Trust (4 headlines):** *"4.9★ From 9,200+ Buyers"*, *"10-Year Frame Warranty"*.
4. **Offer & Action (3 headlines):** *"Free 2-Day Shipping"*, *"Try Risk-Free for 60 Days"*.`,
        practice: {
          type: 'multiple-choice',
          question: 'When writing Google Responsive Search Ad (RSA) headlines (max 30 characters), what is the smartest way to organize your headline assets?',
          options: [
            'Repeat the exact same keyword 15 times with different punctuation.',
            'Balance distinct buckets: exact Keyword/Intent Match, Core Benefits, Social Proof/Trust, and Offer/CTA so any 3-headline combination reads powerfully.',
            'Leave 12 headline slots blank.',
            'Write vague brand slogans that never mention the searched product.',
          ],
          correctIndex: 1,
          explanation: 'Google mixes and matches your RSA headlines dynamically. Supplying balanced, non-repetitive buckets ensures every combination delivers relevance, value, proof, and action.',
          hint: 'Remember that Google displays 2–3 of your headlines side-by-side dynamically.',
        },
      },
      {
        heading: 'Airtight Message Match: The Secret to Doubling Paid Traffic CVR',
        body: `**Message Match** is the exact alignment between the promise in your ad and the H1 headline on the landing page the visitor hits after clicking.

Look at what happens when Message Match breaks:
• **Search Query:** *"best CRM for real estate solo agents"*
• **Ad Headline:** *"Simple CRM Built for Solo Real Estate Agents | Free Trial"*
• **Broken Landing Page H1:** *"The All-In-One Revenue Operating System for Modern Enterprises"* → **INSTANT BOUNCE!** The visitor thinks *"Wait, did I click the wrong link?"*

• **Airtight Message Match H1:** *"The Simple CRM Built Specifically for Solo Real Estate Agents."* → **Instant scent-trail confirmation!** The visitor exhales, feels understood, and scrolls right to the CTA.

Higher Message Match boosts BOTH **landing page conversion rate** AND **Google Ads Quality Score**, which directly lowers your Cost Per Click (CPC).`,
        callout: {
          type: 'tip',
          text: 'Never send specific Google Search ad groups to a generic homepage! Build dedicated landing pages (or dynamic hero headline variants) that mirror the exact ad headline and search intent.',
        },
        practice: {
          type: 'scenario',
          question: 'A Google Search ad promises "Waterproof Trail Running Shoes — Free Returns" with a high 9% CTR, yet 78% of clickers bounce within 6 seconds on the destination page. What is the most likely copywriting culprit?',
          options: [
            'The ad headline was too clear.',
            'Broken Message Match — the ad is sending shoppers to a generic homepage or mismatched category page that doesn’t immediately confirm waterproof trail running shoes and free returns above the fold.',
            'The store offers free returns.',
            'Google Search traffic never converts.',
          ],
          correctIndex: 1,
          explanation: 'High ad CTR + high immediate bounce rate is the classic fingerprint of broken Message Match. Mirroring the ad’s exact promise in the landing page H1 immediately restores the scent trail.',
          hint: 'When people click eagerly but leave in 6 seconds, their expectation didn’t match what they saw.',
        },
      },
    ],
    mistakes: [
      'Sending high-intent specific search ads to a generic homepage instead of a message-matched landing page.',
      'Writing repetitive RSA headlines that say the exact same thing 10 ways.',
      'Forgetting to include concrete numbers, ratings, or free-shipping/trial callouts in Google ad descriptions.',
    ],
    checklist: [
      'All Google RSA headlines stay strictly under 30 characters and descriptions under 90 characters.',
      'Covered all 4 RSA buckets: Intent Match, Core Benefit, Proof/Trust, and Offer/CTA.',
      'Verified exact Message Match between the ad headline and the landing page H1 above the fold.',
    ],
    furtherReading: [
      { title: 'CXL: Message Match and Landing Page Optimization', url: 'https://cxl.com/blog/message-match/' },
    ],
  },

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
      'Apply Joanna Wiebe’s "I Want To..." Button Test to replace high-friction generic CTAs',
      'Distinguish friction words ("Submit", "Buy", "Sign Up") from value words ("Get", "Start", "Claim", "See")',
      'Pair every primary CTA with a high-leverage Click Trigger to dissolve last-second hesitation',
    ],
    sections: [
      {
        heading: 'The "I Want To..." Button Test (Value vs. Friction Words)',
        body: `Your Call-to-Action button is the single highest-leverage 2–5 words on the entire website. Yet 80% of sites still use dead friction words like **"Submit"**, **"Register"**, or **"Download"**.

Why does **"Submit"** hurt conversions? Psychologically, "submit" means *give up control* or *do work* — it tells the user what they have to **give**, not what they are about to **get**!

Use Joanna Wiebe's **"I Want To..." Test** to upgrade any button:
Complete the sentence: *"I want to [Button Text]."*
• *"I want to Submit."* → Awkward, zero reward!
• *"I want to Get My Free Audit."* → Clear, rewarding, specific!
• *"I want to Start My 14-Day Free Trial."* → Low-friction, exact expectation!
• *"I want to See Instant Pricing."* → Curiosity + zero commitment!

**First-Person vs. Second-Person Test:** In several famous Copyhackers and Unbounce split tests, switching from *"Start Your Free Trial"* to *"Start My Free Trial"* lifted clicks by up to 24%–90% (always A/B test on your own audience, as context varies!).`,
        callout: {
          type: 'tip',
          text: 'Match CTA commitment level to funnel temperature! Asking a cold B2B visitor to "Book a Sales Demo" feels like a marriage proposal. Offering a micro-commitment like "Watch the 2-Minute Product Tour" or "See Interactive Demo" multiplies clicks.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Which CTA button best passes Joanna Wiebe’s "I Want To..." test for a landing page offering a free ecommerce SEO checklist?',
          options: [
            'Submit Form',
            'Send Me the Free SEO Checklist →',
            'Click Here',
            'Register Account',
          ],
          correctIndex: 1,
          explanation: '"Send Me the Free SEO Checklist →" emphasizes the exact reward the user receives rather than the chore of submitting a form.',
          hint: 'Complete the sentence: "I want to [button text]" — which one sounds like a reward?',
        },
      },
      {
        heading: 'Click Triggers: Eliminating Last-Second Cold Feet',
        body: `A **Click Trigger** is a crisp 1-line reassurance placed directly underneath (or beside) your CTA button — right at the exact millimeter where the visitor's finger or mouse hovers in doubt.

Match the Click Trigger to the reader's #1 fear at that exact moment:
• **Fear of hidden charges (SaaS Trial):** *"No credit card required • Cancel in 1 click."*
• **Fear of spam (Email Opt-In):** *"1 actionable teardown every Tuesday. Unsubscribe anytime."*
• **Fear of wrong fit or buyer's remorse (Ecommerce):** *"Free 2-day shipping • 60-day free returns."*
• **Fear of pushy sales calls (B2B Demo):** *"15-minute live walkthrough • Zero sales pressure."*`,
        practice: {
          type: 'scenario',
          question: 'A SaaS signup page has a great CTA ("Start My Free 14-Day Trial"), but session recordings show users hovering over the button and exiting. What is the fastest microcopy fix?',
          options: [
            'Make the button flash neon red.',
            'Add a reassuring Click Trigger directly below the button: "No credit card required • Setup takes 90 seconds • Cancel anytime."',
            'Change the button text to "Submit."',
            'Add 5 more required form fields above the button.',
          ],
          correctIndex: 1,
          explanation: 'Users hovering on a free trial button are almost always wondering "Will they ask for my credit card and auto-charge me?" Answering that exact fear right under the button unlocks the click.',
          hint: 'What is the #1 hidden anxiety right before clicking a "Free Trial" button?',
        },
      },
    ],
    mistakes: [
      'Using generic friction labels ("Submit", "Sign Up", "Learn More") on primary conversion buttons.',
      'Leaving the space directly underneath a CTA button empty instead of placing an anxiety-busting Click Trigger.',
      'Using high-commitment CTAs ("Buy Now" / "Talk to Sales") for low-awareness cold traffic.',
    ],
    checklist: [
      'Every primary CTA passes the "I Want To..." value test.',
      'CTA commitment matches the visitor’s current awareness and trust level.',
      'Placed a specific, anxiety-reducing Click Trigger directly adjacent to every primary CTA.',
    ],
    furtherReading: [
      { title: 'Copyhackers: Call-to-Action Copywriting That Converts', url: 'https://copyhackers.com/2015/06/call-to-action-examples/' },
    ],
  },
  {
    id: 'copy-m9-l2',
    moduleId: 'copy-module-9',
    slug: 'ux-microcopy-forms-checkout-and-error-states',
    title: 'UX Microcopy: Forms, Checkout Reassurance & Human Error States',
    estimatedMinutes: 45,
    objectives: [
      'Apply Kinneret Yifrah’s UX Microcopy principles to reduce form abandonment and checkout friction',
      'Write clear helper text that explains WHY sensitive fields (phone number, company size) are requested',
      'Turn robotic, blaming error messages into helpful, brand-building recovery moments',
    ],
    sections: [
      {
        heading: 'Form & Checkout Microcopy: Explaining "Why" and Removing Doubt',
        body: `Popularized by UX writing pioneer **Kinneret Yifrah** (*Microcopy: The Complete Guide*), UX microcopy is the tiny interface text inside forms, checkouts, tooltips, and empty states. Even tiny friction here costs millions in abandoned checkouts:

• **Justify Sensitive Fields:** Whenever you ask for a phone number, birthday, or work email, tell the user *why* in 5–8 words right beneath the field.
  - *Bad:* \`Phone Number *\` (User thinks: *"Great, now they're going to spam-call me."*)
  - *Good:* \`Phone Number (optional — for SMS delivery updates only)\`
• **Clarify Coupon Code Boxes:** Empty "Promo Code" boxes make shoppers leave checkout to hunt Google for coupons (and never return!). Label it subtly (*"Have a gift card or promo code?"* inside a collapsed link).
• **Show Exact Next Steps:** Right above the final payment button, summarize: *"You won't be charged until you review your order on the next screen"* or *"Instant access sent to your inbox right after checkout."*`,
        callout: {
          type: 'note',
          text: 'Never put field labels ONLY inside placeholder text! The second a user starts typing, the placeholder disappears — forcing them to delete their input just to remember what the field asked for. Always use persistent visible labels above inputs.',
        },
        practice: {
          type: 'scenario',
          question: 'Your checkout form requires a customer’s phone number because the courier needs it for delivery gate codes, but analytics show 19% of users drop off at the phone field. What microcopy change fixes this?',
          options: [
            'Make the red asterisk bigger.',
            'Add concise helper text directly under the field: "Used only by the delivery courier if they need to reach you at drop-off — zero marketing texts."',
            'Hide the phone field label inside placeholder text.',
            'Display an error saying "Phone number is mandatory by policy."',
          ],
          correctIndex: 1,
          explanation: 'Explaining the exact user-benefiting reason for a sensitive field removes privacy anxiety immediately without removing the field.',
          hint: 'People gladly share information when they trust how it benefits them.',
        },
      },
      {
        heading: 'Human Error Messages, Empty States & Confirmation Screens',
        body: `Robotic error messages blame the user and make them feel stupid (*"ERROR 422: Invalid input syntax"*). Great UX microcopy follows a 3-part formula: **1) Explain simply what happened, 2) Never blame the user, 3) Tell them exactly how to fix it.**

Before / After Error States:
• *Bad:* \`Invalid password.\`
• *Good:* \`That password doesn't match our records. Try again, or reset it in 10 seconds →\`
• *Bad:* \`Card declined.\`
• *Good:* \`Your bank didn't approve this card. Double-check the expiration date or try Apple Pay / another card.\`

**Empty States & Thank-You Pages:** Don't leave empty carts or confirmation pages blank!
• *Empty Cart:* *"Your bag is empty — here are 3 customer favorites with free 2-day shipping."*
• *Order Confirmation:* Reinforce they made a smart decision (*"Great choice! Your order #4821 is locked in — watch your inbox for tracking within 24 hours."*).`,
        practice: {
          type: 'multiple-choice',
          question: 'Which error message best follows UX microcopy best practices?',
          options: [
            'FATAL ERROR: Input validation failed on field email_addr.',
            'You entered a wrong email address!',
            'Hmm, that doesn’t look like a complete email address (e.g., alex@company.com). Could there be a missing "@" or ".com"?',
            'Invalid.',
          ],
          correctIndex: 2,
          explanation: 'It uses a warm, non-blaming tone, explains clearly what went wrong, and gives an immediate example so the user can fix it in 2 seconds.',
          hint: 'Look for warmth, clarity, zero blame, and a clear path to fix.',
        },
      },
    ],
    mistakes: [
      'Asking for phone numbers or personal data without explaining why.',
      'Using placeholder text as the only field label (hurts accessibility and memory).',
      'Writing robotic, blaming error messages ("Invalid input!") with no fix instructions.',
    ],
    checklist: [
      'Added concise "why we ask" helper microcopy beneath every sensitive form field.',
      'Audited all error messages for warmth, clarity, zero blame, and actionable fix steps.',
      'Turned empty states and thank-you screens into helpful, reassuring brand moments.',
    ],
    furtherReading: [
      { title: 'Microcopy: The Complete Guide (Kinneret Yifrah)', url: 'https://www.microcopybook.com/' },
    ],
  },
];

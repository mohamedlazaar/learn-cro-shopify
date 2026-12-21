import { Lesson } from '../../../types/curriculum';

const LESSONS: Lesson[] = [
  {
    id: 'copy-m8-l1',
    moduleId: 'copy-module-8',
    slug: 'meta-and-tiktok-direct-response-ad-copy-and-ugc-scripts',
    title: 'Meta & TikTok Direct-Response Ad Copy: Pattern Interrupts, Angles & UGC Scripts',
    estimatedMinutes: 45,
    objectives: [
      'Write scroll-stopping hooks that fit inside Meta’s 125-character mobile fold and TikTok’s 100-character ad text limit',
      'Script a natural 30-second User-Generated Content (UGC) video ad using the 5-beat direct-response arc',
      'Design 5 genuinely different psychological ad angles to feed modern Advantage+ and Smart+ creative algorithms',
      'Diagnose ad performance using Hook Rate, Hold Rate, and Click-Through Rate (CTR) so you know what to fix first',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Nobody opens Instagram, Facebook, or TikTok hoping to see an ad. People open social apps to relax, laugh, or check on friends. That makes paid social **interruption marketing** (reaching people while they are doing something else).

To win in a busy feed, you write **direct-response copy** — words designed to trigger an immediate action, like tapping "Shop Now" or watching a product demo. Your first job is a **pattern interrupt**: a visual or opening line that breaks the mindless scrolling trance.

Think of a social feed like a loud, crowded street market where everyone is walking fast and staring at their phone. If you step in front of someone and say, *"Hello! Welcome to Acme Hydration Company!"*, they walk right past you. If you say, *"Wait — your backpack is leaking coffee!"*, they stop instantly.

That is the entire secret of paid social copywriting. Never open a cold ad with your brand name or a corporate slogan. Open with a problem, surprise, or curiosity gap that makes the right buyer freeze their thumb in the first **3 seconds**.`,
        callout: {
          type: 'note',
          text: 'Cold traffic means people who have never heard of your brand yet. They care about their own daily frustrations — not your company logo.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why does opening a cold Meta or TikTok ad with "Introducing [Brand Name]!" usually fail?',
          options: [
            'Meta and TikTok ban brand names from appearing in the first sentence of an ad.',
            'People scrolling social feeds are not shopping yet, so a brand introduction does not interrupt their scroll or connect to a problem they care about.',
            'Brand names take up too many characters and break the landing page URL.',
            'Social algorithms only show ads that start with a discount code.',
          ],
          correctIndex: 1,
          explanation: 'On interruption channels, strangers do not care about your brand until they care about the problem you solve. Leading with a relatable pain point or surprising hook earns their attention first.',
          hint: 'Think about the crowded street market analogy — what actually makes a stranger stop walking?',
        },
      },
      {
        heading: 'Winning the first 125 characters (Meta) and 100 characters (TikTok)',
        body: `Before someone watches your full video or reads your story, they see a tiny snippet of text. Each platform cuts off copy differently on mobile screens:

• **Meta (Facebook & Instagram) Primary Text:** Even though the text box lets you write thousands of characters, mobile feeds fold your copy behind **"...See More"** after roughly **125 characters** (about 2 to 3 short lines). Most scrollers never tap "See More," so your hook must land completely inside those first 125 characters. Meta also lets you upload up to **5 Primary Text variations**, **5 Headlines**, and **5 Descriptions** per ad so its **Advantage+ Creative** system can match the best text to each shopper.
• **TikTok Standard In-Feed Ad Text:** Auction ad captions are capped at **100 characters** total, and short captions (around 40–60 characters) are easiest to read without covering the video. Standard auction text does not support clickable links or hashtags.
• **TikTok Spark Ads:** A **Spark Ad** boosts an existing organic TikTok post (from your brand or a creator with an authorization code). In "Pull" mode, it keeps the original organic caption and comments, which makes the ad feel like a real post instead of a commercial.

**Worked Example — Before vs. After (Product: SipLock Leakproof Travel Mug):**
• **Before (Meta Primary Text — weak, buried hook):** *"Introducing the SipLock Pro 16oz Tumbler! Crafted with double-wall stainless steel and innovative sealing technology for busy professionals on the go. Shop our new collection today."* (182 characters — gets cut off mid-sentence and says nothing surprising.)
• **After (Meta Primary Text — hook inside 118 characters):** *"I threw 7 ‘leakproof’ travel mugs upside down in my work bag. Only 1 didn’t ruin my laptop. 👇"* (94 characters before the fold — instant curiosity!)
• **After (TikTok In-Feed Caption — 52 characters):** *"Testing 7 ‘leakproof’ mugs in my bag so you don’t have to."*`,
        callout: {
          type: 'tip',
          text: 'On TikTok and Instagram Reels, always respect the "Safe Zones": keep on-screen captions and hooks out of the top status bar, the right-side like/comment icons, and the bottom caption/CTA area so the app interface never covers your words.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why should your strongest Meta ad hook fit inside the first 125 characters of Primary Text?',
          options: [
            'Meta automatically deletes any text typed after 125 characters.',
            'Mobile feeds hide text after roughly 125 characters behind a "...See More" link, and most scrollers only read what is visible above that fold.',
            'Meta only charges you for clicks if your text is under 125 characters.',
            'Headlines and descriptions are hidden whenever Primary Text exceeds 125 characters.',
          ],
          correctIndex: 1,
          explanation: 'If your opening 2 lines do not earn attention before "...See More", almost nobody taps to read the rest of your caption or clicks through to your site.',
          hint: 'Picture how a Facebook or Instagram ad looks on a phone screen while you scroll.',
        },
      },
      {
        heading: 'The 30-second UGC video ad script blueprint',
        body: `On both TikTok and Instagram Reels, **UGC (User-Generated Content)** style ads often outperform glossy studio commercials. UGC looks like a real customer filming on a smartphone, talking to a friend.

Every strong 25–35 second UGC script follows a simple **5-beat arc**:
1. **0:00–0:03 — Visual + Verbal Hook:** Stop the scroll with a clear callout or action shot.
2. **0:03–0:10 — Relatable Problem:** Name the annoying daily frustration using real customer words (**Voice of Customer**, or VoC).
3. **0:10–0:20 — Demo + Unique Mechanism:** Introduce the product and show *why* it works differently (its **Unique Mechanism** — the specific design or ingredient that solves the root problem).
4. **0:20–0:26 — Outcome + Social Proof:** Show the happy result plus proof (reviews, customer count, or a side-by-side test).
5. **0:26–0:30 — Clear CTA + Risk Reversal:** Tell the viewer what to tap and remove fear (like a 60-day trial or free returns).

**Worked Example — Complete 30-Second UGC Script (Product: CloudNeck Ergonomic Pillow):**`,
        code: `// 30-Second UGC Script — CloudNeck Pillow (Pain / VoC Confession Angle)

[0:00–0:03 | HOOK]
Visual: Creator rubs stiff neck next to a stack of 3 flat pillows.
On-screen text: "Stop blaming your mattress for neck pain."
Spoken: "If you wake up with a stiff neck every morning, read this before buying another $100 pillow."

[0:03–0:10 | RELATABLE PROBLEM]
Visual: Quick cuts of creator folding a flat pillow in half at 2 AM.
Spoken: "I spent $240 on three 'luxury' pillows last year. Every single one went flat by week two, and I kept waking up with a headache."

[0:10–0:20 | DEMO + UNIQUE MECHANISM]
Visual: Close-up pressing hand into CloudNeck's contoured cervical cradle; springs right back.
Spoken: "Then a physical therapist friend told me to try this contoured cradle design. It holds your neck at a natural 15-degree curve instead of letting your head sink."

[0:20–0:26 | OUTCOME + SOCIAL PROOF]
Visual: Creator stretching happily in morning sunlight; screenshot overlay of 4.8★ rating.
Spoken: "By night four, my morning stiffness was gone — and over 12,000 side-sleepers gave it 5 stars."

[0:26–0:30 | CTA + RISK REVERSAL]
Visual: Creator points down toward CTA button; box shown on bed.
Spoken: "Tap Shop Now to try it at home for 60 nights — free returns if you don't wake up pain-free."`,
        language: 'markdown',
        callout: {
          type: 'note',
          text: 'Always read your UGC script out loud with a stopwatch. If you stumble over a corporate phrase like "utilize our ergonomic sleep solution," rewrite it to how a real friend talks ("try this contoured pillow").',
        },
        practice: {
          type: 'scenario',
          question: 'You are reviewing a 30-second UGC script for a stain-removing laundry spray. The creator spends the first 12 seconds talking about the company’s eco-friendly mission before ever showing a stain. What is the best fix?',
          options: [
            'Make the video 60 seconds long so the company story has more room.',
            'Move a visual stain-removal hook (like spraying coffee off a white shirt) into seconds 0:00–0:03, and weave the eco-friendly ingredient detail into the demo beat.',
            'Remove the call-to-action at the end so the video feels more organic.',
            'Replace the creator with a slow-motion animated brand logo.',
          ],
          correctIndex: 1,
          explanation: 'Seconds 0:00–0:03 must stop the scroll with an instant visual payoff or problem. Brand mission details work much better once the viewer already cares about the product demo.',
          hint: 'What happens in the first 3 seconds if a viewer sees a brand mission speech instead of a visible problem?',
        },
      },
      {
        heading: 'Creative diversification: writing 5 distinct angles for 2026 algorithms',
        body: `Years ago, media buyers tried to win by building dozens of tiny audience-targeting groups. Today, ad platforms like Meta (powered by its **Andromeda** ad retrieval system and **Advantage+**) and TikTok (**Smart+**) use your *creative* to find the right buyers.

That makes **creative diversification** your biggest lever. Changing one comma or swapping "great" for "awesome" does **not** count as diversification — the algorithm treats near-identical ads as the same concept. True diversification means writing **5 genuinely different psychological angles**, because different shoppers buy the same product for different reasons:

1. **Pain / PAS Angle (Problem → Agitate → Solve):** Lead with the #1 frustrating daily symptom.
2. **Contrarian / Myth-Buster Angle:** Challenge a common belief in your industry.
3. **Us vs. Them Angle:** Side-by-side comparison against the old, annoying alternative.
4. **Founder / Behind-the-Scenes Angle:** Why you built the product after getting fed up with broken options.
5. **3-Reasons-Why Listicle Angle:** Fast, scannable proof points for skeptical shoppers.

**Worked Example — 5 Angles for a Wide-Toe Walking Shoe ("StrideFree"):**
• **Pain:** *"Tired of your toes feeling squeezed by 3 PM? Your narrow sneakers are the culprit."*
• **Contrarian:** *"Extra-thick foam soles might be making your foot pain worse — here’s why."*
• **Us vs. Them:** *"Standard running shoe (cramped toes) vs. StrideFree (natural foot shape)."*
• **Founder:** *"After 14-hour hospital shifts ruined my arches, I spent 16 months designing this shoe."*
• **Listicle:** *"3 reasons 18,000+ nurses switched to wide-toe walking shoes this year."*`,
        callout: {
          type: 'warning',
          text: 'Meta’s Advantage+ Creative can automatically turn on text enhancements or pull sentences from your caption into video overlays. Always review the live placement previews before publishing so an auto-extracted line never appears out of context.',
        },
        practice: {
          type: 'calculation',
          question: 'In an illustrative ad test, your new Contrarian video gets 12,000 impressions and 3,600 3-second video plays. What is your Hook Rate (3-second plays ÷ impressions × 100)?',
          options: [
            '12%',
            '20%',
            '30%',
            '36%',
          ],
          correctIndex: 2,
          explanation: 'Hook Rate = (3,600 ÷ 12,000) × 100 = 30%. Knowing your Hook Rate tells you immediately whether your opening 3 seconds are stopping thumbs in the feed.',
          hint: 'Divide 3,600 by 12,000, then multiply by 100 to get a percentage.',
        },
      },
      {
        heading: 'How the pros do it: diagnosing metrics instead of guessing',
        body: `Beginners look at an ad that didn't get sales, delete the whole thing, and start over from scratch. Senior performance copywriters read **diagnostic metrics** to find the exact broken part and fix only what is broken.

Here are the four core signals to check (using illustrative example benchmarks to show how they work together):
• **Hook Rate (Thumbstop Rate):** Percentage of people who watch at least 3 seconds (\`3-second plays ÷ impressions\`). If Hook Rate is weak, your opening visual or first sentence failed — **keep the body of the video and shoot 3 new 3-second hooks**.
• **Hold Rate:** Percentage of viewers who stay past the hook (for example, watching 15 seconds or ThruPlay). If Hook Rate is strong but Hold Rate drops off a cliff, your middle section is too slow or feels like a boring sales pitch.
• **Outbound CTR (Click-Through Rate):** Percentage of impressions that click through to your site. If people watch the whole video but do not click, your **offer, risk reversal, or CTA** is too weak.
• **Conversion Rate (CVR) on the landing page:** If CTR is high but nobody buys, your ad did its job — the leak is on the landing page (usually broken Message Match, which you will master in the next lesson!).

Also watch for **Creative Fatigue**: when the same audience sees your winning ad too many times, your frequency climbs and CTR falls. Pros fight fatigue by launching fresh angles every 2–4 weeks using research from the free **Meta Ad Library** and **TikTok Creative Center** (look for competitor ads that have been running for 30+ days — brands rarely pay to keep losing ads live that long).`,
        callout: {
          type: 'tip',
          text: 'Before writing a brand-new script from zero, test 3 different 3-second hooks bolted onto the front of your best-performing video body. It is the fastest, cheapest way to scale a winning angle.',
        },
        practice: {
          type: 'scenario',
          question: 'Your UGC ad has a strong Hook Rate and strong Hold Rate (people watch almost the entire 30-second video), but the Outbound CTR is very low. What should you test first?',
          options: [
            'Delete the entire video and change your brand logo.',
            'Keep the hook and demo, and strengthen the final 5 seconds with a clearer benefit-led CTA, stronger offer, or risk-reversal guarantee.',
            'Turn off captions so people have to turn on sound.',
            'Shorten the landing page checkout form before fixing the ad.',
          ],
          correctIndex: 1,
          explanation: 'High Hook Rate + High Hold Rate means viewers are interested and watching. Low Outbound CTR means they are not motivated enough to click at the end — upgrading the offer, urgency, or CTA directly targets that drop-off.',
          hint: 'If people watch the whole video and enjoy it, which beat of the 5-beat script is responsible for earning the click?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Let’s lock in what you learned in this lesson:
• **Interrupt the scroll first:** Cold social shoppers are not looking for your brand. Lead with a vivid pain point, myth-buster, or curiosity hook in the first 3 seconds.
• **Respect mobile cutoffs:** Land your full hook inside the first **125 characters** on Meta and keep standard TikTok auction captions crisp (under **100 characters**, ideally 40–60).
• **Follow the 5-beat UGC arc:** Hook → Relatable Problem → Demo & Unique Mechanism → Outcome & Social Proof → CTA & Risk Reversal.
• **Diversify angles, then diagnose metrics:** Feed modern algorithms 5 genuinely different psychological angles, and use Hook Rate, Hold Rate, and CTR to fix the exact weak spot.

**Try it yourself (10-minute drill):**
Pick one everyday product sitting near you right now (a water bottle, headphones, coffee mug, or desk lamp).
1. Write **3 Meta Primary Text hooks** under 125 characters each using 3 different angles: **Pain**, **Contrarian**, and **Us vs. Them**.
2. Draft a **30-second UGC script** using the 5-beat structure.
3. Read your script out loud with your phone timer — trim any stiff or corporate words until it finishes cleanly in 25–30 seconds.`,
        practice: {
          type: 'multiple-choice',
          question: 'Which testing plan best follows modern creative diversification best practices for Meta Advantage+ or TikTok Smart+?',
          options: [
            'Running 5 copies of the exact same video with tiny punctuation changes in the caption.',
            'Testing 4–5 distinct psychological angles (such as Pain, Contrarian, Us vs. Them, and Founder Story) paired with clear, front-loaded hooks.',
            'Running only one polished brand commercial for 6 months without checking Hook Rate.',
            'Writing a 1,500-character company history and putting the hook in the final sentence.',
          ],
          correctIndex: 1,
          explanation: 'Modern delivery algorithms perform best when given genuinely diverse creative concepts and angles so they can match different buyer motivations across your audience.',
          hint: 'Think about what gives the algorithm real variety vs. tiny cosmetic tweaks.',
        },
      },
    ],
    visualExample: {
      id: 'copy-m8-l1-visual',
      badge: 'Paid Social Teardown',
      title: 'Meta Feed Ad: Brand-First Pitch vs. Scroll-Stopping Hook',
      brandScenario: 'SipLock (DTC leakproof insulated travel mug, $38) running cold acquisition ads on Instagram & Facebook mobile feeds.',
      hypothesis: 'Replacing a generic brand introduction with a 94-character curiosity hook above the "...See More" fold and a 5-beat UGC demo will lift Hook Rate and Outbound CTR.',
      visualType: 'copywriting',
      metrics: [
        { label: 'Hook Rate (Illustrative)', before: '14%', after: '31%', lift: '+17 pts', isPositive: true },
        { label: 'Outbound CTR (Illustrative)', before: '0.65%', after: '1.55%', lift: '+138%', isPositive: true },
        { label: 'Cost Per Click (Illustrative)', before: '$2.40', after: '$1.18', lift: '-51%', isPositive: true },
      ],
      baseline: {
        title: 'Generic Brand-First Ad',
        tag: 'Control',
        description: 'Opens with the brand name, pushes the real benefit below the 125-character mobile fold, and uses stiff corporate wording.',
        elements: [
          { label: 'Primary Text (Above Fold)', subtext: '"Introducing the SipLock Pro 16oz Tumbler! Crafted with double-wall stainless steel and innovative sealing..." (...See More)', type: 'text', variant: 'danger' },
          { label: 'Video 0:00–0:03', subtext: 'Slow rotating 3D studio render of the mug with brand logo.', type: 'alert', variant: 'warning' },
          { label: 'CTA Button', subtext: 'Learn More', type: 'button', variant: 'neutral' },
        ],
        critiqueOrBenefits: [
          'Cold scrollers do not know or care about "SipLock Pro" yet.',
          'Core benefit is cut off behind "...See More" on mobile.',
          'Studio 3D render screams "ad!" so users scroll past in under 1 second.',
        ],
      },
      optimized: {
        title: 'Pattern-Interrupt UGC Ad',
        tag: 'Winner',
        description: 'Leads with a vivid, relatable test inside 94 characters and pairs it with a native smartphone demo and risk reversal.',
        elements: [
          { label: 'Primary Text (Above Fold)', subtext: '"I threw 7 ‘leakproof’ travel mugs upside down in my work bag. Only 1 didn’t ruin my laptop. 👇"', type: 'text', variant: 'success', highlight: true },
          { label: 'Video 0:00–0:03', subtext: 'Creator shaking an upside-down mug directly over a MacBook on camera.', type: 'badge', variant: 'success', highlight: true },
          { label: 'Headline & Risk Reversal', subtext: '100% Leakproof Guarantee • Free 60-Day Trial', type: 'pill', variant: 'info' },
          { label: 'CTA Button', subtext: 'Shop Now', type: 'button', variant: 'primary' },
        ],
        critiqueOrBenefits: [
          'Entire curiosity hook displays cleanly before the 125-character mobile fold.',
          'Visual pattern interrupt (mug over laptop) creates instant tension in 2 seconds.',
          'Risk reversal removes fear for cold first-time buyers.',
        ],
      },
      keyTakeaways: [
        'Front-load your hook in the first 125 characters on Meta so mobile scrollers see the entire promise.',
        'Pair verbal hooks with a matching visual pattern interrupt in seconds 0:00–0:03.',
        'Close cold social ads with a clear CTA and low-risk guarantee.',
      ],
      developerNotes: 'Use Meta Ads Manager mobile feed, Stories, and Reels previews to verify that on-screen captions and primary text hooks never clip behind UI overlays.',
    },
    deepDive: {
      title: 'Building a Repeatable Paid Social Creative Testing System',
      overview: 'Top ecommerce and SaaS teams treat paid social copywriting as an engineering loop, not a one-off brainstorming session. By separating Concept (angle) testing from Hook iteration, you can scale winning ads predictably while keeping creative fatigue low.',
      realWorldScenario: 'A mid-market DTC sleep brand spent $40,000/month on Meta with declining ROAS because their agency kept launching slight color tweaks of the same product-photo ad. When they shifted to testing 5 distinct UGC angles per month — mined directly from 1-star competitor reviews and 5-star customer reviews — their Contrarian and Us vs. Them angles unlocked fresh cold audiences and stabilized acquisition cost.',
      technicalPlaybook: [
        'Step 1 — Mine Voice of Customer (VoC): Pull 20+ exact phrases from customer reviews, support tickets, and Reddit/TikTok comments describing the problem before buying.',
        'Step 2 — Draft a 5-Angle Concept Brief: Write 1 script per angle (Pain/PAS, Contrarian, Us vs. Them, Founder Story, 3-Reasons-Why) with every opening line under 125 characters.',
        'Step 3 — Film Modular Hooks: Record 1 clean 25-second video body per angle, plus 3 distinct 3-second opening hooks so you can test hook variations cheaply.',
        'Step 4 — Populate Multi-Text Inputs Carefully: Load 3–5 genuinely distinct Primary Text and Headline options in Meta Ads Manager, and audit Advantage+ Creative previews across Feed, Stories, and Reels.',
        'Step 5 — Diagnose & Iterate Weekly: Sort ads by Hook Rate, Hold Rate, and Outbound CTR. Keep winning bodies, swap weak hooks, and retire fatigued ads before CPA spikes.',
      ],
      clientPitchTip: 'When pitching a creative retainer, never promise "we will write prettier ads." Pitch a "5-Angle Creative Testing Engine": show the client their current Meta Ad Library side-by-side with 3 missed psychological angles their competitors are already scaling.',
    },
    simpleEnglish: {
      coreIdea: 'People on Instagram, Facebook, and TikTok are not shopping — they are scrolling for fun. Your first 3 seconds and first 125 characters must interrupt their scroll with a problem or surprise they care about.',
      simplifiedTerms: [
        {
          term: 'Pattern Interrupt',
          simpleMeaning: 'An unexpected visual or opening line that stops someone from scrolling automatically.',
          analogy: 'Like someone tapping your shoulder in a busy hallway and saying "Your shoe is untied!" instead of "Hi, nice weather today."',
        },
        {
          term: 'UGC (User-Generated Content)',
          simpleMeaning: 'Smartphone-style videos that look and sound like a real customer sharing an honest tip.',
          analogy: 'Like getting a recommendation from a friend at lunch instead of watching a glossy TV commercial.',
        },
        {
          term: 'Creative Diversification',
          simpleMeaning: 'Testing several completely different ad angles and formats so ad algorithms can match each message to the right buyer.',
          analogy: 'Like bringing 5 different fishing lures to a lake instead of casting the exact same lure 5 times.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Paid social is interruption marketing — open with the buyer’s problem, not your brand name.' },
        { heading: 'Winning the first 125 characters (Meta) and 100 characters (TikTok)', simpleSummary: 'Mobile feeds cut off long text quickly, so put your full hook at the very beginning.' },
        { heading: 'The 30-second UGC video ad script blueprint', simpleSummary: 'Use the 5-beat arc: Hook, Problem, Demo/Mechanism, Outcome/Proof, and CTA with risk reversal.' },
        { heading: 'Creative diversification: writing 5 distinct angles for 2026 algorithms', simpleSummary: 'Test 5 distinct psychological angles (Pain, Contrarian, Us vs. Them, Founder, Listicle) instead of tiny word tweaks.' },
        { heading: 'How the pros do it: diagnosing metrics instead of guessing', simpleSummary: 'Use Hook Rate, Hold Rate, and CTR to fix the exact broken part of an ad instead of starting over.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Review the core rules and practice writing 3 hooks and a timed 30-second UGC script.' },
      ],
      keyTakeaway: 'Stop the thumb in 3 seconds, speak like a real human in your UGC script, and test genuinely different angles so Meta and TikTok algorithms can find your best buyers.',
    },
    mistakes: [
      'Opening a cold social ad with "Introducing [Brand Name]!" instead of a buyer-focused pattern interrupt.',
      'Writing UGC scripts in stiff corporate jargon ("utilize our innovative solution") that sounds robotic when spoken aloud.',
      'Testing tiny word swaps instead of 4–5 distinct psychological angles and modular 3-second hooks.',
    ],
    checklist: [
      'Opening Meta hook lands completely within the first 125 characters before "...See More".',
      'TikTok auction caption is concise (under 100 characters) and on-screen text sits inside Safe Zones.',
      'Read the 30-second UGC script aloud with a timer to confirm natural spoken flow.',
      'Prepared at least 3–5 distinct angles (e.g., Pain/PAS, Contrarian, Us vs. Them, Founder, Listicle) for testing.',
    ],
    furtherReading: [
      { title: 'Meta Ad Library (Free Competitor Ad Research Tool)', url: 'https://www.facebook.com/ads/library/' },
      { title: 'TikTok Creative Center (Top Ads, Trends & Safe Zones)', url: 'https://ads.tiktok.com/business/creativecenter' },
      { title: 'Meta Business Help Center: Advantage+ Creative & Ad Text', url: 'https://www.facebook.com/business/help' },
    ],
  },
  {
    id: 'copy-m8-l2',
    moduleId: 'copy-module-8',
    slug: 'google-search-ads-and-message-match',
    title: 'Google Search Ads & Message Match: Connecting Search Intent to Landing Pages',
    estimatedMinutes: 50,
    objectives: [
      'Write high-CTR Google Responsive Search Ads (RSAs) inside strict 30-character headline and 90-character description limits',
      'Tailor ad copy to three commercial search intents: Investigation, Transactional, and Competitor Alternative',
      'Engineer airtight Ad-to-Landing-Page Message Match to cut bounce rates, improve Quality Score signals, and lower Cost Per Lead',
      'Audit and optimize RSA asset combinations, Ad Assets (extensions), and pinning without crippling Google’s testing engine',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `In Lesson 1, you learned how to interrupt people on social media. Google Search is the exact opposite. It is **pull marketing** — the shopper is already raising their hand and typing their exact problem or product into the search bar right now.

Because they already want an answer, you do not need a clever riddle. You need **relevance** (proving your ad matches what they just typed) and **Message Match** (making sure the landing page they click into immediately repeats that exact promise).

Think of Google Search like walking into a huge hardware store and asking a clerk, *"Where are the waterproof hiking boots in size 10?"* If the clerk walks you straight to the waterproof hiking boot shelf and hands you a size 10, you buy. If they drop you at the front door and say, *"Welcome to our store — we sell everything!"*, you walk right back out.

Your **Google Search Ad** is the clerk answering the question. Your **Landing Page H1** (main headline) is the aisle sign that confirms they are in the exact right spot. When both match, shoppers feel understood — and conversions soar.`,
        callout: {
          type: 'note',
          text: 'UX researchers call this continuity "Information Scent." Just like following a trail of breadcrumbs, visitors keep moving forward as long as every click confirms the exact words they searched for.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'How is writing Google Search ad copy fundamentally different from writing Meta or TikTok ad copy?',
          options: [
            'Google Search ads allow 2,200-character paragraphs so you can tell long stories.',
            'Google Search is high-intent pull marketing — the shopper is actively searching for a solution, so clear relevance and exact intent match beat clever interruption hooks.',
            'Google Search ads do not need a landing page.',
            'Google Search shoppers never compare prices or read reviews.',
          ],
          correctIndex: 1,
          explanation: 'Searchers already have active intent. Mirroring their exact query, stating a concrete differentiator, and matching the landing page promise wins far more clicks and conversions than vague cleverness.',
          hint: 'Think about the hardware store clerk analogy: what does the shopper already know when they type a query?',
        },
      },
      {
        heading: 'Writing inside tight limits: Google Responsive Search Ads (RSAs)',
        body: `Google Search uses **Responsive Search Ads (RSAs)** — flexible ads where you give Google a pool of headlines and descriptions, and Google’s machine learning automatically tests combinations to find the best match for each searcher.

Google enforces hard character caps (you cannot save an ad if you go even 1 character over, and spaces/punctuation count; double-width languages like Chinese, Japanese, or Korean count as 2 characters per glyph):
• **Headlines:** Min 3, max **15 headlines** — strictly **30 characters** each (up to 3 show side-by-side).
• **Descriptions:** Min 2, max **4 descriptions** — strictly **90 characters** each (up to 2 show at once).
• **Display URL Paths:** Up to **2 optional path slugs** — **15 characters** each (e.g., \`example.com/Standing-Desks/Oak\`).

To earn a "Good" or "Excellent" **Ad Strength** (Google’s asset-variety indicator) and ensure every random 3-headline combination reads smoothly, split your 15 headlines into **4 balanced buckets**:
1. **Keyword / Intent Match (4 headlines):** Mirror what the user searched.
2. **Core Benefit & Differentiator (4 headlines):** State why you beat alternatives.
3. **Proof & Trust (4 headlines):** Numbers, ratings, warranties, or customer counts.
4. **Offer & Action (3 headlines):** Shipping, trial, discount, or clear CTA.

**Worked Example — 4-Bucket RSA Blueprint (Product: LiftPro Standing Desk):**`,
        code: `// Google RSA Asset Pool — Every Headline <= 30 chars, Every Description <= 90 chars

[BUCKET 1: KEYWORD / INTENT MATCH (4)]
H1: Ergonomic Standing Desk        (23 chars)
H2: Solid Oak Standing Desk        (23 chars)
H3: 48" & 60" Sit-Stand Desks      (25 chars)
H4: Dual-Motor Standing Desk       (24 chars)

[BUCKET 2: CORE BENEFIT & DIFFERENTIATOR (4)]
H5: Zero Wobble at Full Height     (26 chars)
H6: Assembles in Under 10 Mins     (26 chars)
H7: Whisper-Quiet Dual Motors      (25 chars)
H8: 4 Memory Height Presets        (23 chars)

[BUCKET 3: PROOF & TRUST (4)]
H9:  4.9★ Rated by 9,200+ Buyers   (27 chars)
H10: 10-Year Steel Frame Warranty  (28 chars)
H11: Built for 300 lb Capacity     (25 chars)
H12: Trusted by Remote Teams       (23 chars)

[BUCKET 4: OFFER & ACTION (3)]
H13: Free 2-Day US Shipping        (22 chars)
H14: Try Risk-Free for 60 Days     (25 chars)
H15: Shop Standing Desks Today     (25 chars)

[DESCRIPTIONS (4 — max 90 chars each)]
D1: Switch from sitting to standing in 8 seconds. Whisper-quiet dual motors with zero wobble. (89)
D2: Rated 4.9★ by 9,200+ remote workers. Backed by a 10-year frame warranty and free returns. (89)
D3: Assembles in 10 minutes with 6 bolts. Choose solid oak, walnut, or matte black finishes.  (88)
D4: Try LiftPro in your home office risk-free for 60 days. Free 2-day shipping on all orders. (89)`,
        language: 'markdown',
        callout: {
          type: 'tip',
          text: 'Google can occasionally display a headline inside a description or show only 1–2 headlines on narrow screens. Write every headline so it stands cleanly on its own and never repeats the exact same phrase twice.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'What is the smartest way to fill your 15 headline slots (max 30 characters each) in a Google Responsive Search Ad?',
          options: [
            'Write the exact same keyword 15 times with small punctuation differences so it always appears.',
            'Divide your 15 headlines across 4 distinct buckets — Intent Match, Core Benefit, Social Proof/Trust, and Offer/CTA — so any combination Google serves reads smoothly.',
            'Leave 12 slots blank so Google cannot test different combinations.',
            'Write long 60-character sentences and let Google automatically trim them.',
          ],
          correctIndex: 1,
          explanation: 'Because Google mixes and matches your RSA assets dynamically, balanced non-repetitive buckets ensure every served ad pairs relevance with benefits, proof, and a clear offer.',
          hint: 'Remember that Google can show up to 3 of your headlines side-by-side in different orders.',
        },
      },
      {
        heading: 'Matching ad copy to Search Intent',
        body: `Two people can search for the same product category while being in totally different buying moods. A **search query** is the exact phrase a person types into Google; a **keyword** is the term you bid on in Google Ads. Great search copywriters tailor their ad groups to three distinct commercial intents:

1. **Commercial Investigation** (*"best standing desk for small apartments"*): The shopper is comparing options. Lead with sizing/fit benefits, review ratings, and clear differentiators.
2. **Transactional / Ready-to-Buy** (*"buy 48 inch oak standing desk"*): The shopper has their wallet out. Lead with exact specs (48-inch, solid oak), shipping speed, warranty, and price or trial.
3. **Competitor / Alternative** (*"BrandX standing desk alternative"*): The shopper knows a rival brand and is looking for something better or cheaper. Lead with the #1 pain point customers complain about with that rival (for example, wobble or slow assembly) and a fair side-by-side comparison.

**Worked Example — Same Product, 3 Intent-Matched Ads:**
• **Investigation Query:** *"best standing desk for small apartments"*
  → **Ad Copy:** *"Compact 48" Standing Desk | Zero Wobble at Full Height | Rated 4.9★ by 9,200+ Buyers"*
• **Transactional Query:** *"buy 48 inch oak standing desk"*
  → **Ad Copy:** *"48" Solid Oak Standing Desk | In Stock — Free 2-Day Shipping | 60-Day Risk-Free Trial"*
• **Alternative Query:** *"wobbly standing desk alternative"*
  → **Ad Copy:** *"Tired of Wobbly Desks? | Rock-Solid Dual-Motor Frame | Compare Specs & 10-Yr Warranty"*`,
        callout: {
          type: 'warning',
          text: 'Avoid inserting a competitor’s trademarked brand name directly into your ad headline — Google Ads trademark policies may disapprove your ad. Instead, address the comparison intent ("Looking for a Sturdier Alternative?") and link to an honest comparison page.',
        },
        practice: {
          type: 'scenario',
          question: 'A prospect searches "buy waterproof trail running shoes men size 11". Which ad headline combination best matches their Transactional search intent?',
          options: [
            'What Is Trail Running? | Read Our 2026 Hiking Blog | Learn More',
            'Men’s Waterproof Trail Shoes | Sizes 8–14 In Stock Now | Free 2-Day Shipping & Returns',
            'Award-Winning Outdoor Brand | Founded in 2014 | Explore Our Story',
            'Running Shoes for Everyone | Comfortable Footwear | Visit Homepage',
          ],
          correctIndex: 1,
          explanation: 'A "buy + exact spec + size" query signals immediate purchase intent. Confirming waterproof trail shoes, stock availability, and fast free shipping/returns matches their exact mood.',
          hint: 'Look for the option that confirms the exact product attributes and removes friction to buy right now.',
        },
      },
      {
        heading: 'Airtight Message Match and Quality Score',
        body: `Getting the click is only half the battle. **Message Match** is the exact alignment between the promise in your ad and the **above-the-fold hero section** (the first screen visitors see without scrolling) on your landing page.

Look at how Message Match makes or breaks paid search traffic:
• **Search Query:** *"simple CRM for solo real estate agents"*
• **Ad Headline:** *"Simple CRM for Solo Realtors | 14-Day Free Trial"*
• **Broken Landing Page H1 (Homepage):** *"The All-In-One Revenue Operating System for Modern Enterprises"* → **Instant Bounce!** The visitor wonders, *"Did I click the wrong link?"*
• **Airtight Message Match H1:** *"The Simple CRM Built for Solo Real Estate Agents."* → **Instant relief!** The scent trail holds, and the visitor clicks the free trial button.

Message Match also protects your budget through **Quality Score** — Google’s 1-to-10 diagnostic rating for your keywords, built from three components (each rated *Below Average*, *Average*, or *Above Average*):
1. **Expected CTR:** How likely searchers are to click your ad.
2. **Ad Relevance:** How closely your ad copy matches the keyword’s intent.
3. **Landing Page Experience:** How relevant, clear, fast, and useful your landing page is after the click.

Note that Google treats the 1–10 Quality Score as a **diagnostic tool** (not a direct live auction formula), but the underlying real-time ad quality signals directly influence your **Ad Rank** and how much you pay per click.

**Worked Example — The Math of Message Match (Illustrative Example):**
Suppose you pay **$3.00 per click (CPC)**.
• **Before Message Match (Homepage):** 2% conversion rate → you need 50 clicks to get 1 lead → **Cost Per Lead (CPL) = $3.00 ÷ 0.02 = $150**.
• **After Message Match (Dedicated Hero H1):** 4% conversion rate → you need 25 clicks to get 1 lead → **Cost Per Lead (CPL) = $3.00 ÷ 0.04 = $75**.
You just cut your customer acquisition cost in half without spending an extra dollar on Google Ads.`,
        callout: {
          type: 'tip',
          text: 'You do not need to design 10 completely separate websites for 10 ad groups. Duplicate one high-converting landing page template and customize the H1 headline, subheadline, and top proof bar to mirror each ad group’s exact search intent.',
        },
        practice: {
          type: 'calculation',
          question: 'In an illustrative example, your Google Search campaign pays $2.50 per click (CPC). After fixing Message Match on your landing page, your conversion rate doubles from 2.5% to 5.0%. What happens to your Cost Per Lead (CPC ÷ Conversion Rate)?',
          options: [
            'It drops from $100 to $50.',
            'It drops from $250 to $125.',
            'It stays at $2.50 because CPC did not change.',
            'It rises from $50 to $100.',
          ],
          correctIndex: 0,
          explanation: 'At 2.5% (0.025), CPL = $2.50 ÷ 0.025 = $100. At 5.0% (0.05), CPL = $2.50 ÷ 0.05 = $50. Doubling landing page conversion rate cuts your Cost Per Lead in half.',
          hint: 'Divide $2.50 by 0.025 for the "before" CPL, then divide $2.50 by 0.05 for the "after" CPL.',
        },
      },
      {
        heading: 'Common traps (and how the pros audit Search ads)',
        body: `Even experienced marketers lose thousands of dollars on Google Search because of four avoidable traps:

1. **Sending specific ad groups to a generic homepage:** A homepage has to speak to everyone, which means it matches nobody’s specific search query. Always route tightly themed ad groups to a matching collection, product, or dedicated landing page.
2. **Repetitive keyword stuffing in RSA headlines:** Writing *"Standing Desk"*, *"Best Standing Desk"*, and *"Buy Standing Desk"* creates awkward, robotic ads when Google serves them side-by-side (\`Standing Desk | Best Standing Desk | Buy Standing Desk\`).
3. **Over-pinning every headline position:** Google lets you **pin** a headline to Position 1, 2, or 3 so it always appears there. Pinning is useful for mandatory legal disclaimers or strict brand requirements, but pinning every slot stops Google’s machine learning from testing combinations and often drags down Ad Strength.
4. **Ignoring Ad Assets (formerly called Extensions):** **Sitelinks** (extra clickable links below your ad), **Callouts** (short trust perks like *"Free 2-Day Shipping"*), and **Structured Snippets** make your ad physically larger on mobile screens and give shoppers more reasons to click — at no extra cost per click.

**Worked Example — Quick Pro Audit (Broken vs. Upgraded):**
• **Broken Ad:** Only 4 repetitive headlines, all pinned, zero Sitelinks, pointing to \`/home\`.
• **Upgraded Ad:** 15 varied headlines across 4 buckets, zero unnecessary pins, 4 Sitelinks (*"Compare Sizes"*, *"60-Day Trial"*, *"Customer Reviews"*, *"10-Yr Warranty"*), 4 Callouts, pointing to \`/standing-desks/oak\` with a matching H1.`,
        callout: {
          type: 'note',
          text: 'Every 30 days, open the "Asset details" report in Google Ads. Replace any headline rated "Low" with a fresh benefit or proof angle, and leave "Best" performers untouched.',
        },
        practice: {
          type: 'scenario',
          question: 'Your Google Search ad promises "Waterproof Trail Running Shoes — Free Returns" and earns a strong CTR, yet most visitors leave the landing page within 6 seconds. What is the most likely copywriting problem?',
          options: [
            'Your ad headline was under 30 characters.',
            'Broken Message Match — the ad is sending shoppers to a generic homepage or broad category page that does not immediately confirm waterproof trail running shoes and free returns above the fold.',
            'You included too many Sitelink assets.',
            'Google Search traffic cannot convert on mobile devices.',
          ],
          correctIndex: 1,
          explanation: 'Strong ad CTR paired with an immediate 6-second bounce is the classic sign of broken Message Match. Mirroring the ad’s exact promise in the landing page hero restores the scent trail.',
          hint: 'The ad clearly earned the click — so why did visitors leave almost immediately after arriving?',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Let’s review the core rules of Google Search copywriting and Message Match:
• **Answer active intent:** Google Search is pull marketing. Match the shopper’s exact mood (Investigation, Transactional, or Alternative) with clear, specific wording.
• **Fill all 4 RSA buckets cleanly:** Stay strictly inside **30 characters** per headline (up to 15) and **90 characters** per description (up to 4), balancing Intent Match, Benefits, Proof, and Offer/CTA.
• **Protect the scent trail:** Mirror your ad’s core promise in your landing page’s H1 headline and hero section so visitors never feel lost.
• **Use Quality Score as a diagnostic compass:** Check Expected CTR, Ad Relevance, and Landing Page Experience, avoid over-pinning, and always add Sitelinks and Callouts.

**Try it yourself (10-minute drill):**
Pick one specific search query a buyer might type for a product you know well (for example, *"quiet portable air conditioner for bedroom"*).
1. Write **8 RSA headlines** (2 per bucket: Intent Match, Benefit, Proof, Offer) — verify every single one is **30 characters or fewer**.
2. Write **2 descriptions** — verify each is **90 characters or fewer**.
3. Write the exact **Landing Page H1 headline** and **1-line subheadline** that deliver airtight Message Match when someone clicks your ad.`,
        practice: {
          type: 'multiple-choice',
          question: 'Why does Google Ads Help recommend using Asset Pinning sparingly in Responsive Search Ads?',
          options: [
            'Pinning reduces your maximum character limit from 30 to 15 characters.',
            'Pinning restricts which combinations Google’s machine learning can test, which can limit optimization unless you only pin legally required text or specific brand rules.',
            'Pinned headlines are hidden on mobile devices.',
            'Pinning automatically lowers your Landing Page Experience score.',
          ],
          correctIndex: 1,
          explanation: 'Pinning locks assets into fixed positions. Use it when compliance or messaging structure truly requires it, but leave most assets unpinned so Google can test and serve top-performing combinations.',
          hint: 'What is the main advantage of a Responsive Search Ad compared to an old static text ad?',
        },
      },
    ],
    visualExample: {
      id: 'copy-m8-l2-visual',
      badge: 'Message Match Teardown',
      title: 'Google Search Ad → Landing Page: Broken Scent vs. Airtight Message Match',
      brandScenario: 'SoloClose (B2B SaaS CRM for independent real estate agents) bidding on the query "simple CRM for solo real estate agents".',
      hypothesis: 'Replacing a generic homepage destination with a dedicated landing page whose H1 mirrors the exact search ad promise will slash bounce rate and cut Cost Per Lead in half.',
      visualType: 'search',
      metrics: [
        { label: 'Landing Page Bounce Rate (Illustrative)', before: '74%', after: '38%', lift: '-36 pts', isPositive: true },
        { label: 'Trial Conversion Rate (Illustrative)', before: '2.0%', after: '4.2%', lift: '+110%', isPositive: true },
        { label: 'Cost Per Lead at $3 CPC (Illustrative)', before: '$150', after: '$71', lift: '-53%', isPositive: true },
      ],
      baseline: {
        title: 'Broken Message Match (Generic Homepage)',
        tag: 'Control',
        description: 'High-intent ad clicks land on a broad enterprise homepage that never mentions solo real estate agents.',
        elements: [
          { label: 'Search Ad Headline', subtext: 'Simple CRM for Solo Realtors | 14-Day Free Trial | No Setup Fees', type: 'badge', variant: 'info' },
          { label: 'Landing Page H1', subtext: '"The All-In-One Revenue Operating System for Modern Enterprises"', type: 'text', variant: 'danger', highlight: true },
          { label: 'Hero CTA', subtext: 'Contact Enterprise Sales', type: 'button', variant: 'warning' },
        ],
        critiqueOrBenefits: [
          'Solo agent sees "Modern Enterprises" and assumes the tool is too complex and expensive.',
          'Ad promised a 14-day free trial, but the page pushes "Contact Enterprise Sales."',
          'High bounce rate signals weak Landing Page Experience.',
        ],
      },
      optimized: {
        title: 'Airtight Message Match (Dedicated Page)',
        tag: 'Winner',
        description: 'Landing page H1, subheadline, and CTA immediately echo the exact search query and ad promise.',
        elements: [
          { label: 'Search Ad Headline', subtext: 'Simple CRM for Solo Realtors | 14-Day Free Trial | No Setup Fees', type: 'badge', variant: 'info' },
          { label: 'Landing Page H1', subtext: '"The Simple CRM Built Specifically for Solo Real Estate Agents."', type: 'text', variant: 'success', highlight: true },
          { label: 'Subheadline & Proof', subtext: 'Track every listing, follow-up, and closing in 5 minutes a day. Trusted by 4,800+ solo agents.', type: 'pill', variant: 'success' },
          { label: 'Hero CTA', subtext: 'Start My 14-Day Free Trial (No Credit Card)', type: 'button', variant: 'primary', highlight: true },
        ],
        critiqueOrBenefits: [
          'Instant scent-trail confirmation: exact words ("Simple CRM", "Solo Real Estate Agents") appear above the fold.',
          'CTA directly fulfills the ad’s "14-Day Free Trial" offer with zero surprise friction.',
          'Higher engagement lifts conversion rate and supports stronger Landing Page Experience.',
        ],
      },
      keyTakeaways: [
        'Never send tightly themed Google Search ad groups to a generic homepage.',
        'Mirror the exact audience, product category, and offer from your ad inside the landing page H1 and primary CTA.',
        'Doubling landing page conversion rate via Message Match cuts Cost Per Lead in half at the exact same CPC.',
      ],
      developerNotes: 'Use clean, dedicated landing page routes (e.g. /crm-solo-real-estate-agents) or URL-parameter headline matching with safe fallbacks so every high-spend ad group has 1-to-1 Message Match above the fold.',
    },
    deepDive: {
      title: 'Engineering High-Converting Search Funnels with Tight Ad Groups & Dynamic Message Match',
      overview: 'In modern Google Ads accounts, automation handles bidding and RSA asset rotation — which means your biggest competitive edge is the quality of your ad-group intent mapping and post-click Message Match.',
      realWorldScenario: 'A B2B software brand spent $25,000/month sending 14 different industry search ad groups (real estate, mortgage brokers, insurance agents, solar reps) to one generic homepage. By keeping their bids identical and spinning up 4 industry-matched landing pages that mirrored each ad group’s exact H1, proof logos, and trial CTA, they lifted paid search trial signups dramatically and moved Landing Page Experience from "Below Average" to "Above Average."',
      technicalPlaybook: [
        'Step 1 — Group Keywords by Intent, Not Just Topic: Separate Investigation ("best X"), Transactional ("buy X"), and Alternative ("Y alternative") queries into distinct ad groups.',
        'Step 2 — Write 15 Non-Repetitive RSA Headlines: Fill all 4 buckets (Intent Match, Benefit, Proof, Offer) strictly under 30 characters and 4 descriptions under 90 characters.',
        'Step 3 — Build Out Full Ad Assets: Add at least 4 Sitelinks, 4 Callouts, and 1 Structured Snippet set to maximize mobile SERP real estate and CTR.',
        'Step 4 — Align Landing Page Hero 1-to-1: Match the ad’s core promise verbatim in the landing page H1, repeat the exact offer in the primary CTA, and verify mobile load speed.',
        'Step 5 — Audit Quality Score Diagnostics Monthly: Add Expected CTR, Ad Relevance, and Landing Page Experience columns in Google Ads; fix "Below Average" components one by one.',
      ],
      clientPitchTip: 'Open the client’s live Google Ads search results on your screen, click their #1 spending ad, and place the ad headline right next to their landing page H1. Whenever those two lines do not match, you have an instant, visual business case for a Message Match landing page sprint.',
    },
    simpleEnglish: {
      coreIdea: 'People on Google Search are already asking for what they want. Write short, specific ads that match their exact search, and send them to a landing page that repeats the exact same promise at the top.',
      simplifiedTerms: [
        {
          term: 'Responsive Search Ad (RSA)',
          simpleMeaning: 'A Google Search ad where you provide up to 15 short headlines and 4 descriptions, and Google mixes and matches the best ones automatically.',
          analogy: 'Like giving a chef 15 fresh ingredients so they can plate the exact meal each hungry customer asks for.',
        },
        {
          term: 'Message Match',
          simpleMeaning: 'Making sure the main headline on your landing page directly repeats the exact promise from the ad the visitor just clicked.',
          analogy: 'Like clicking a door labeled "Winter Coats" and actually walking into the winter coat room instead of a random lobby.',
        },
        {
          term: 'Quality Score',
          simpleMeaning: 'Google’s 1-to-10 diagnostic report card that shows how relevant your ad and landing page are compared to other advertisers.',
          analogy: 'Like a coach’s scorecard showing whether your weak spot is getting noticed (CTR), saying the right thing (Ad Relevance), or delivering on the promise (Landing Page Experience).',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Google Search is pull marketing — match what people typed and confirm it on the landing page.' },
        { heading: 'Writing inside tight limits: Google Responsive Search Ads (RSAs)', simpleSummary: 'Organize up to 15 headlines (30 chars max) and 4 descriptions (90 chars max) into 4 balanced buckets.' },
        { heading: 'Matching ad copy to Search Intent', simpleSummary: 'Adjust your message depending on whether the searcher is comparing, ready to buy, or seeking an alternative.' },
        { heading: 'Airtight Message Match and Quality Score', simpleSummary: 'Matching your ad headline to your landing page H1 cuts bounce rate, improves Quality Score signals, and slashes Cost Per Lead.' },
        { heading: 'Common traps (and how the pros audit Search ads)', simpleSummary: 'Avoid generic homepages, repetitive headlines, over-pinning, and missing Ad Assets like Sitelinks.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Review the core rules and practice drafting 8 RSA headlines, 2 descriptions, and a matching landing page H1.' },
      ],
      keyTakeaway: 'Match the searcher’s exact intent inside Google’s 30/90-character limits, and mirror that exact promise in your landing page H1 so clicks turn into customers.',
    },
    mistakes: [
      'Sending specific, high-intent Google Search ad groups to a generic homepage instead of a message-matched landing page.',
      'Writing 15 repetitive RSA headlines that say the exact same keyword in slightly different ways.',
      'Over-pinning every headline position or skipping Ad Assets (Sitelinks and Callouts), which shrinks mobile visibility and limits testing.',
    ],
    checklist: [
      'Every RSA headline is strictly 30 characters or fewer and every description is 90 characters or fewer.',
      'Filled all 4 RSA buckets: Keyword/Intent Match, Core Benefit, Proof/Trust, and Offer/CTA.',
      'Verified 1-to-1 Message Match between the ad promise and the landing page H1 and primary CTA above the fold.',
      'Added Sitelinks and Callout assets and checked Quality Score diagnostic columns.',
    ],
    furtherReading: [
      { title: 'Google Ads Help: About Responsive Search Ads', url: 'https://support.google.com/google-ads/answer/7684791' },
      { title: 'Google Ads Help: About Quality Score', url: 'https://support.google.com/google-ads/answer/6167118' },
      { title: 'CXL: Message Match and Landing Page Optimization', url: 'https://cxl.com/blog/message-match/' },
    ],
  },
];

export default LESSONS;

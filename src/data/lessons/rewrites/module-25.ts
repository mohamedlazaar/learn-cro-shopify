import { Lesson } from '../../../types/curriculum';

const LESSONS: Lesson[] = [
  // =========================================================================
  // LESSON 1: Day 1 Onboarding, Safe Access & Kickoff Call
  // =========================================================================
  {
    id: 'm25-l1',
    moduleId: 'module-25',
    slug: 'day-1-client-onboarding-safe-access-and-kickoff',
    title: 'Step 1: Day 1 Onboarding, Safe Access & Running the Kickoff Call',
    estimatedMinutes: 35,
    objectives: [
      'Follow a calm, repeatable Day 1 onboarding sequence the moment you land a real job or client project',
      'Request safe, scoped access to Shopify, GA4, Microsoft Clarity, and reviews without ever asking for owner passwords',
      'Run a structured 30-minute kickoff call that aligns on one North Star KPI and prevents scope creep',
      'Write a 1-page Scope & Success Agreement so both sides know exactly what "done" looks like',
    ],
    sections: [
      {
        heading: 'The Big Idea in Plain English: Don’t Touch Code on Day 1',
        body: `Congratulations — you just landed your first real CRO, Shopify, or Copywriting job! Now comes the moment almost every beginner panics: *"What do I actually do first?"*

Think of yourself like a **doctor meeting a new patient**, not a waiter taking food orders. A waiter writes down *"Sure, I'll make the logo bigger and change the button color!"* A doctor says: *"Before we prescribe anything, let's check your vitals, review your chart, and agree on what healthy looks like."*

On Day 1, your ONLY job is **clarity and safe setup**:
1. Get clean, read-only/scoped access to the store and data tools.
2. Run a focused 30-minute Kickoff Call to learn the business goals, margins, and past attempts.
3. Send a crisp 1-page Summary Email confirming scope, timeline, and the single primary metric you are improving.`,
        callout: {
          type: 'tip',
          text: 'Clients immediately feel calm and confident when YOU lead the onboarding process. Sending a clean Day 1 Access Checklist within 2 hours of signing instantly signals senior professionalism.',
        },
        practice: {
          type: 'scenario',
          question: 'A Shopify founder hires you for a 4-week conversion optimization project and says on Day 1: "Go ahead and redesign our homepage right now!" What is the smartest first response?',
          options: [
            'Open the live theme editor immediately and start changing sections to look busy.',
            'Thank them warmly, request safe Collaborator + analytics access first, and schedule a 30-minute kickoff to check where shoppers are actually dropping off before touching the live store.',
            'Tell them the homepage never matters and refuse to look at it.',
            'Ask them to email you their personal Shopify owner password so you can log in faster.',
          ],
          correctIndex: 1,
          explanation: 'Acting like a diagnostic specialist — securing safe access, aligning on goals, and checking real funnel data before editing — protects the live store and ensures you fix the highest-impact leak.',
          hint: 'Think "doctor before waiter": diagnose first, prescribe second.',
        },
      },
      {
        heading: 'The Safe Access Checklist (Exact Tools to Request on Day 1)',
        body: `Never ask a client for their personal email and password — it violates platform Terms of Service and creates massive security risk. Instead, send this exact **Day 1 Access Request Checklist**:

• **Shopify Store (Collaborator Access):** Ask for their \`.myshopify.com\` URL and 4-digit **Collaborator Request Code**. From your free Shopify Partner Dashboard, request scoped permissions (Themes, Products, Analytics, Discounts — *never* ask for Payouts or sensitive billing unless needed).
• **Google Analytics 4 (GA4):** Ask to be added as **Viewer** (or **Editor** if you are fixing tracking) using your work email.
• **Behavior Analytics (Microsoft Clarity or Hotjar):** Ask for read access — or if they have none installed, ask permission to install **Microsoft Clarity** (100% free, lightweight heatmaps + session recordings) on Day 1 so data starts collecting immediately!
• **Customer Voice Assets:** Export of their last 200 product reviews (Judge.me, Loox, Yotpo, or Okendo), plus access to recent customer support FAQs (Gorgias / Zendesk) or Klaviyo email stats.
• **Ad Context (Optional but huge):** Read-only view of top 5 Meta/Google ads (or their public Meta Ad Library link) so you can check ad-to-landing-page Message Match.`,
        code: `// Copy-Paste Day 1 Client Access Email Template
Subject: Welcome aboard! Quick 5-minute setup checklist for [Brand Name]

Hi [Client Name],
Excited to kick off our project! To start our 48-hour diagnostic audit cleanly and safely, could you share:

1. Shopify Collaborator Code (Admin → Settings → Users and permissions → Collaborators)
   - I will send a scoped Partner request (no staff seat used, no passwords shared).
2. Google Analytics 4 (GA4): Viewer access for [your-email@domain.com]
3. Microsoft Clarity / Hotjar: Member access (if not installed yet, I can set up free Clarity on Day 1).
4. Reviews Export: CSV of your last 200 product reviews + top 5 customer support questions.
5. Top Traffic Ads: Links or screenshots of your top 3 active Meta/Google ads.

Once access is live, I'll complete the 48-hour audit and send our prioritized roadmap!`,
        language: 'markdown',
        practice: {
          type: 'multiple-choice',
          question: 'Why should you request Shopify Collaborator Access from your Partner Dashboard instead of asking for the founder’s login or a regular Staff Account?',
          options: [
            'Collaborator access gives you secret admin discounts.',
            'It protects security with scoped permissions, does not consume the merchant’s paid staff-seat limit, and follows Shopify Terms of Service.',
            'Staff accounts cannot edit Liquid theme files.',
            'Collaborator access automatically backs up the entire store to Google Drive.',
          ],
          correctIndex: 1,
          explanation: 'Collaborator accounts are the official Shopify standard: zero password sharing, zero staff-seat consumption, and granular permissions you can audit cleanly.',
          hint: 'Think about security, staff seat limits, and Shopify best practices.',
        },
      },
      {
        heading: 'Running the 30-Minute Kickoff Call (6 Essential Questions)',
        body: `A great 30-minute kickoff call saves you 15 hours of wasted work later. Don't wing it — walk through these **6 exact questions**:

1. **Primary Business Goal:** *"If we look back 60 days from now and call this project a massive win, what single number moved?"* (e.g., Mobile CVR, Revenue Per Session, PDP Add-to-Cart rate, or Email Capture rate.)
2. **Hero Products & Margins:** *"Which 1–3 SKUs drive 70%+ of your revenue and have healthy gross margin?"* (Never waste 2 weeks optimizing a low-margin product nobody clicks!)
3. **Top Traffic Sources:** *"Where does most paid and organic traffic land right now (Homepage, Collection, or specific PDP/Landing Page)?"*
4. **Past Wins & Failures:** *"What have you already tried in the last 6 months that worked — or flopped?"*
5. **Constraints & Brand Guardrails:** *"Are there any upcoming sales, theme freezes, apps we cannot remove, or tone-of-voice lines we should never cross?"*
6. **Approval Workflow:** *"Who has final sign-off on copy and design, and do you prefer async Loom walkthroughs or a weekly 15-minute check-in?"*`,
        callout: {
          type: 'warning',
          text: 'Never leave a kickoff call without knowing WHO has final sign-off! Nothing derails a project faster than getting approval from a marketing manager only to have a co-founder reject everything at launch.',
        },
        practice: {
          type: 'scenario',
          question: 'During your kickoff call, you learn 82% of the brand’s Meta ad spend goes straight to one hero Product Page (PDP), while the Homepage gets only 10% of traffic. How does this shape your project?',
          options: [
            'Spend the first 3 weeks redesigning the Homepage anyway because it is the front door.',
            'Prioritize auditing and optimizing the hero PDP and cart/checkout funnel first — where 82% of paid traffic actually lands.',
            'Turn off all Meta ads until the About Us page is rewritten.',
            'Ignore traffic sources and focus only on the footer links.',
          ],
          correctIndex: 1,
          explanation: 'Always follow the traffic and money. Optimizing the page receiving 82% of paid sessions produces far faster, larger ROI than polishing a low-traffic page.',
          hint: 'Where are the actual paid visitors landing right now?',
        },
      },
      {
        heading: 'Common Traps & The 1-Page Scope Recap',
        body: `Within 2 hours of finishing your kickoff call, send a **1-page Kickoff Recap** in Slack or email:
• **Primary KPI & Guardrails:** e.g., Primary = Mobile PDP Conversion Rate & RPS; Guardrails = AOV, Page Speed (LCP), Refund Rate.
• **In-Scope Deliverables:** Exact list of what you will deliver (e.g., 48-Hr Audit, Top 5 Prioritized Hypotheses, Hero PDP + Cart Drawer Rewrite/Build, QA & 14-Day Measurement Report).
• **Milestones & Dates:** Audit due Day 3 → Wireframes & Loom due Day 6 → Staging QA due Day 11 → Launch Day 12.

**3 Rookie Traps to Avoid on Day 1:**
• *Trap 1 — Promising guaranteed lift percentages:* Never promise *"I'll double your conversion rate in 2 weeks."* Promise a rigorous, transparent process backed by real data.
• *Trap 2 — Silent disappearance:* If access takes 2 days, update the client briefly every 48 hours so they always feel momentum.
• *Trap 3 — Skipping Microsoft Clarity setup:* If the store has zero heatmap/recording tool, installing free Clarity on Day 1 gives you real user videos within 24 hours!`,
        practice: {
          type: 'multiple-choice',
          question: 'Why should you send a 1-page written Kickoff Recap right after your first call?',
          options: [
            'To make the client read more emails.',
            'To lock in shared alignment on the primary KPI, in-scope deliverables, approval owner, and milestone dates — preventing misunderstandings and scope creep later.',
            'Because Shopify requires a written recap before unlocking theme code.',
            'To lock in a guaranteed 200% conversion rate lift.',
          ],
          correctIndex: 1,
          explanation: 'A clear written recap eliminates memory gaps and "I thought you were also redesigning our entire blog" scope creep down the road.',
          hint: 'Think about preventing scope creep and building executive trust.',
        },
      },
      {
        heading: 'Recap & Try It Yourself',
        body: `**Key Takeaways from Step 1:**
• Act like a diagnostic doctor on Day 1 — align on goals and gather vitals before editing anything live.
• Request safe, scoped access (Shopify Partner Collaborator Code, GA4, Microsoft Clarity, Reviews CSV, Top Ads).
• Ask the 6 Kickoff Questions to uncover where the traffic, margins, and real decision-makers live.
• Lock everything down in a crisp 1-page Scope & Milestone Recap within 2 hours.

**Try It Yourself (5-Minute Drill):**
Pick any real Shopify store you admire and pretend they just hired you. Draft your personalized Day 1 Access Request email and list the exact 3 metrics you would ask about on the kickoff call.`,
        practice: {
          type: 'scenario',
          question: 'You just got hired by a store that has GA4 installed, but no heatmap or session recording tool. What should you do on Day 1?',
          options: [
            'Skip qualitative UX research completely because they don’t have a paid Hotjar plan.',
            'Request permission on Day 1 to install Microsoft Clarity (free, lightweight) so you start capturing real mobile scroll maps, rage clicks, and session recordings immediately.',
            'Tell the client they must buy a $2,000/month enterprise tool before you can begin.',
            'Guess where users are clicking based on desktop screenshots.',
          ],
          correctIndex: 1,
          explanation: 'Microsoft Clarity is free and lightweight; installing it on Day 1 ensures you have real behavioral recordings within 24–48 hours for your discovery audit.',
          hint: 'What free, fast behavioral tool can start recording sessions on Day 1?',
        },
      },
    ],
    simpleEnglish: {
      coreIdea: 'When you land a real client job, Day 1 is NOT for rushing into code or random redesigns — it is for getting safe access, understanding where the money and traffic flow, and agreeing on one clear goal.',
      simplifiedTerms: [
        {
          term: 'Collaborator Access',
          simpleMeaning: 'A safe, permission-limited way for freelancers and agencies to access a client’s Shopify store without ever sharing passwords.',
          analogy: 'Like a hotel keycard that opens only the maintenance rooms you need, instead of handing over the master keys to the safe.',
        },
        {
          term: 'Scope Creep',
          simpleMeaning: 'When extra unagreed tasks quietly pile onto a project ("Can you also redesign 10 more pages for free?").',
          analogy: 'Hiring a painter for one bedroom and slowly asking them to paint the whole house for the same price.',
        },
        {
          term: 'North Star KPI',
          simpleMeaning: 'The single most important number everyone agrees defines project success (usually Revenue Per Session or Conversion Rate).',
          analogy: 'The scoreboard at a sports game — everyone looks at the same number to know if you are winning.',
        },
      ],
      sectionSummaries: [
        { heading: 'The Big Idea in Plain English', simpleSummary: 'Diagnose like a doctor before prescribing changes on Day 1.' },
        { heading: 'The Safe Access Checklist', simpleSummary: 'Request Shopify Collaborator Access, GA4, Clarity, reviews, and top ads.' },
        { heading: 'Running the 30-Minute Kickoff Call', simpleSummary: 'Ask 6 focused questions about goals, hero SKUs, traffic, history, constraints, and sign-off.' },
        { heading: 'Common Traps & 1-Page Recap', simpleSummary: 'Send a 1-page written scope & milestone recap within 2 hours.' },
        { heading: 'Recap & Try It Yourself', simpleSummary: 'Practice drafting a clean Day 1 onboarding email.' },
      ],
      keyTakeaway: 'Lead onboarding with a structured access checklist, 6 kickoff questions, and a 1-page written scope recap.',
    },
    deepDive: {
      title: 'Senior Consultant Playbook: Winning Client Trust in the First 24 Hours',
      overview: 'Most client anxiety happens in the 48 hours right after paying an invoice ("Did I hire the right person?"). A crisp, structured Day 1 onboarding sequence eliminates buyer’s remorse and sets you up as a trusted strategic partner.',
      realWorldScenario: 'An illustrative $3M/yr Shopify skincare brand hired a solo CRO specialist. Instead of diving straight into CSS tweaks, the specialist sent a clean Collaborator Access request, installed Microsoft Clarity on Day 1, and ran a 30-minute kickoff that uncovered 78% of ad spend landed on one quiz funnel — saving 3 weeks of wasted homepage work.',
      technicalPlaybook: [
        'Step 1 — Send the 5-item Access Checklist within 2 hours of contract signature.',
        'Step 2 — Request scoped Shopify Collaborator permissions via Partner Dashboard (never share passwords).',
        'Step 3 — Verify GA4 purchase tracking and install Microsoft Clarity if missing.',
        'Step 4 — Run the 30-minute Kickoff Call and record it (with permission) for exact notes.',
        'Step 5 — Deliver a 1-page Scope, KPI & Milestone Recap email before end of Day 1.',
      ],
      clientPitchTip: '"Before we touch a single pixel on your live store, our first 48 hours focus on verifying your tracking and diagnosing exactly where mobile buyers hesitate — so every hour we spend goes straight toward revenue."',
    },
    mistakes: [
      'Editing the live Shopify theme on Day 1 before checking analytics or agreeing on scope.',
      'Asking clients for their personal owner email and password instead of Partner Collaborator Access.',
      'Skipping the sign-off question and getting blindsided by an uninvolved stakeholder later.',
    ],
    checklist: [
      'Requested scoped Shopify Collaborator Access, GA4, Clarity/Hotjar, and reviews CSV.',
      'Completed the 6-question 30-minute Kickoff Call and confirmed the final decision-maker.',
      'Sent a 1-page written Kickoff Recap with Primary KPI, Guardrails, and Milestone Dates.',
    ],
    furtherReading: [
      { title: 'Shopify Help: Collaborator Accounts', url: 'https://help.shopify.com/en/manual/your-account/staff-accounts/collaborator-accounts' },
      { title: 'Microsoft Clarity: Free Heatmaps & Session Recordings', url: 'https://clarity.microsoft.com/' },
    ],
  },

  // =========================================================================
  // LESSON 2: The 48-Hour Discovery Audit & Tool Stack
  // =========================================================================
  {
    id: 'm25-l2',
    moduleId: 'module-25',
    slug: '48-hour-discovery-audit-and-exact-tool-stack',
    title: 'Step 2: The 48-Hour Discovery Audit & Exact Tool Stack to Open',
    estimatedMinutes: 40,
    objectives: [
      'Follow the exact 4-tool audit sequence so you never drown in dashboards or guess randomly',
      'Spot the biggest funnel leaks in Shopify Analytics & GA4 using Mobile vs. Desktop segmentation',
      'Use Microsoft Clarity rage clicks, dead clicks, and 15 session recordings to see WHY users drop off',
      'Combine quantitative funnel leaks with Voice-of-Customer (VoC) review mining and a real-phone walkthrough',
    ],
    sections: [
      {
        heading: 'The Big Idea in Plain English: Follow the 4-Lens Funnel Microscope',
        body: `Opening a client's analytics for the first time can feel like stepping into an airplane cockpit with 100 blinking dials. Where do you even look?

Use the **4-Lens Microscope** — always in this exact order, from broad numbers down to human emotion:
1. **Lens 1 — Quantitative Numbers (Shopify Analytics + GA4):** Tells you **WHERE** the leak is (e.g., *"Mobile PDP Add-to-Cart is 3.1%, while Desktop is 8.4%"*).
2. **Lens 2 — Behavioral Proof (Microsoft Clarity / Hotjar):** Tells you **WHAT** users did right before quitting (e.g., *"Users tapped the non-clickable size chart image 4 times and bounced"*).
3. **Lens 3 — Voice of Customer (Reviews + Support Tickets):** Tells you **WHY** they hesitated in their own words (e.g., *"I wasn't sure if it runs small or fits wide feet"*).
4. **Lens 4 — Real-Phone Walkthrough + PageSpeed Insights:** Lets you **FEEL** the friction yourself on a real smartphone over normal cellular speed.

When all 4 lenses point to the same spot, you don't have an "opinion" — you have an **airtight business case**.`,
        callout: {
          type: 'tip',
          text: 'Never audit a store only on your 27-inch desktop monitor! For most ecommerce stores, 70%–85% of traffic is on mobile phones. Always inspect the store on your actual phone first.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'In the 4-Lens Discovery Audit, what is the specific job of Lens 1 (GA4 / Shopify Analytics) vs. Lens 2 & 3 (Clarity recordings + VoC reviews)?',
          options: [
            'GA4 writes your headlines, while Clarity measures revenue.',
            'GA4/Shopify Analytics pinpoints WHERE users drop off in the funnel; Clarity and VoC reviews reveal WHAT happened and WHY they hesitated.',
            'Clarity replaces GA4 completely.',
            'You should skip GA4 and only read 5-star reviews.',
          ],
          correctIndex: 1,
          explanation: 'Quantitative analytics shows the location and size of the leak; qualitative recordings and VoC reviews explain the human cause behind the numbers.',
          hint: 'Remember: Numbers show WHERE, behavior & customer words show WHY.',
        },
      },
      {
        heading: 'Lens 1 & 2 Worked Example: Finding a Real Leak in 30 Minutes',
        body: `Let's walk through an **illustrative example** on a DTC footwear store (*60,000 monthly sessions, 80% mobile*):

**Step A — Open Shopify Analytics / GA4 (15 minutes):**
Check the 4 funnel steps segmented by **Mobile vs. Desktop** (last 60–90 days):
• Sessions → Product Page View: Mobile 62% | Desktop 68% *(Healthy)*
• Product View → Add to Cart (ATC): **Mobile 3.2%** | Desktop 8.1% *(RED FLAG! Huge mobile gap!)*
• Cart → Checkout Started: Mobile 54% | Desktop 61% *(Okay)*
• Checkout → Purchase: Mobile 46% | Desktop 52% *(Healthy)*

*Instant insight:* Don't waste time on checkout yet! The giant leak is **Mobile PDP → Add to Cart**.

**Step B — Open Microsoft Clarity Filtered to Mobile PDP Bounces (20 minutes):**
Filter recordings by: \`Device = Mobile\` + \`URL contains /products/\` + \`Rage Clicks\` or \`Dead Clicks\`.
Watch 15 recordings at 2x speed. You spot two clear patterns:
• Shoppers scroll past the variant selector, tap a tiny "Size Guide" text link that opens a blurry desktop PDF, pinch-zoom, and exit.
• On 390px screens, the Add-to-Cart button sits way below a 6-line paragraph — 58% of visitors never even scroll far enough to see the price or CTA!`,
        practice: {
          type: 'scenario',
          question: 'In your GA4 device-segmented funnel, Mobile PDP → Add-to-Cart is 2.8% (vs. 7.9% Desktop), while Mobile Checkout → Purchase is 49% (vs. 51% Desktop). Where should you focus your Clarity session recordings first?',
          options: [
            'Desktop Thank You pages',
            'Mobile Product Detail Pages (PDPs), filtered by bounces, dead clicks, and scroll depth',
            'Desktop Blog articles',
            'The Privacy Policy page',
          ],
          correctIndex: 1,
          explanation: 'The checkout completion rate is already strong and balanced across devices. The massive conversion gap sits specifically on Mobile PDPs before Add-to-Cart.',
          hint: 'Always investigate the funnel step with the sharpest drop-off first.',
        },
      },
      {
        heading: 'Lens 3 & 4: VoC Mining, Technical Check & The Evidence Log',
        body: `Now layer in **Lens 3 (Voice of Customer)** and **Lens 4 (Technical & Real-Phone Walkthrough)**:

**Lens 3 — 30-Minute VoC Sprint:**
Sort the client's review export to **3-star and 4-star reviews**, plus scan their top 10 support tickets. Copy verbatim quotes into 3 columns: *Motivation*, *Value*, and *Anxiety*.
*(Illustrative finding: 18 out of 50 reviews say "Runs half a size narrow — wish I knew before ordering!")*

**Lens 4 — Technical & Speed Check (15 minutes):**
Run the hero PDP through **Google PageSpeed Insights** (mobile tab):
• Check **LCP** (Largest Contentful Paint — target ≤ 2.5s), **INP** (≤ 200ms), and **CLS** (≤ 0.1).
• Check **Message Match**: Open their #1 Meta/Google ad, click it on your phone, and ask: *"Does the first screen immediately confirm what the ad promised?"*

**Capture Everything in a Clean Evidence Log:**
Every single issue you find goes into one simple table with 5 columns:
\`Page/Surface\` | \`What's Broken (Screenshot)\` | \`Data / VoC Evidence\` | \`Category (UX / Copy / Speed / Bug)\` | \`Proposed Fix\``,
        code: `// Sample 48-Hour Discovery Audit Evidence Log (Notion / Google Sheets)
| # | Surface     | Finding                                      | Evidence (Quant + Qual)                       | Type  |
|---|-------------|----------------------------------------------|-----------------------------------------------|-------|
| 1 | Mobile PDP  | ATC button & price pushed below fold         | GA4: 3.2% mobile ATC; Clarity: 58% stop above | UX    |
| 2 | Mobile PDP  | Size guide opens unreadable PDF              | Clarity: 14% rage clicks on "Size Guide" link | Bug   |
| 3 | Mobile PDP  | Fit anxiety unaddressed ("runs narrow")      | VoC: 18/50 reviews mention sizing uncertainty | Copy  |
| 4 | Mobile PDP  | Hero product image lazy-loaded (LCP = 4.6s)  | PageSpeed Insights mobile audit               | Speed |`,
        language: 'markdown',
        practice: {
          type: 'multiple-choice',
          question: 'Why does capturing findings in a structured Evidence Log (Surface + Screenshot + Quant/Qual Evidence + Type) make you far more persuasive to clients?',
          options: [
            'Because it makes the document 80 pages long.',
            'Because every recommendation is anchored in observable user evidence (GA4 + Clarity + VoC) rather than subjective personal opinion.',
            'Because clients enjoy reading raw JSON logs.',
            'Because it eliminates the need to ever build or ship anything.',
          ],
          correctIndex: 1,
          explanation: 'Stakeholders argue with opinions ("I think the button is too low"), but they rally quickly behind combined evidence (3.2% mobile ATC + Clarity scroll map + 18 customer quotes).',
          hint: 'Evidence turns subjective design debates into obvious business decisions.',
        },
      },
      {
        heading: 'Common Traps During Your 48-Hour Audit',
        body: `• **Trap 1 — Analysis Paralysis:** Watching 200 session recordings for 2 weeks. *Fix:* Timebox your audit to 48 hours! After 15–20 filtered mobile recordings, you will already see 80% of the recurring patterns.
• **Trap 2 — Auditing Only Your Favorite Discipline:** A developer only looks at Liquid speed; a copywriter only looks at headlines. *Fix:* Always check all 4 lenses (Data, UX/Behavior, Copy/VoC, and Technical Speed/Bugs).
• **Trap 3 — Dumping 60 Unsorted Problems on the Client:** Handing a founder a 60-item list of flaws overwhelms them into doing nothing. *Fix:* Keep the full Evidence Log in the appendix, and highlight only the **Top 5 highest-leverage opportunities** (which we'll prioritize in Step 3!).`,
        practice: {
          type: 'scenario',
          question: 'You have finished 18 filtered mobile session recordings in Microsoft Clarity and already spotted 3 clear, repeating UX bugs backed by GA4 drop-offs and VoC reviews. What should you do next?',
          options: [
            'Watch 300 more recordings for another two weeks just to be 100% sure.',
            'Stop collecting redundant recordings, log the 3 clear findings in your Evidence Log, and move into prioritization so you keep project momentum high.',
            'Delete the recordings and send the client a generic list of 50 CRO tips from a blog.',
            'Immediately push untested CSS changes to the live store.',
          ],
          correctIndex: 1,
          explanation: 'Qualitative research hits diminishing returns fast — 15–20 targeted recordings expose the main friction patterns. Timeboxing keeps you moving toward shipped revenue impact.',
          hint: 'Avoid analysis paralysis once clear patterns repeat.',
        },
      },
      {
        heading: 'Recap & Try It Yourself',
        body: `**Key Takeaways from Step 2:**
• Always audit through the **4-Lens Microscope** in order: (1) GA4/Shopify Analytics → (2) Clarity Heatmaps/Recordings → (3) VoC Reviews/Support → (4) Real-Phone & PageSpeed Walkthrough.
• Segment everything by **Mobile vs. Desktop** — blended averages hide huge mobile leaks.
• Log every finding with concrete proof in a 5-column Evidence Log.
• Timebox the audit to 48 hours to avoid analysis paralysis.

**Try It Yourself (10-Minute Drill):**
Open any live ecommerce store on your smartphone right now. Click through from Homepage → Collection → PDP → Cart → Checkout, run the PDP URL in Google PageSpeed Insights, and write 3 clean Evidence Log rows (1 UX, 1 Copy, 1 Speed).`,
        practice: {
          type: 'multiple-choice',
          question: 'Why should you ALWAYS segment funnel conversion rates by Mobile vs. Desktop during your discovery audit?',
          options: [
            'Because desktop browsers cannot run Google Analytics.',
            'Because blended store averages hide severe mobile-only friction (like thumb-zone issues, slow 4G images, or below-the-fold CTAs) where 70%+ of traffic actually shops.',
            'Because mobile shoppers never buy online.',
            'Because Shopify requires separate domains for mobile.',
          ],
          correctIndex: 1,
          explanation: 'A blended 2.5% store CVR can easily mask a 4.8% Desktop CVR and a broken 1.4% Mobile CVR. Segmenting by device immediately exposes where the real leak lives.',
          hint: 'Think about what an average hides when mobile is 75% of sessions.',
        },
      },
    ],
    simpleEnglish: {
      coreIdea: 'A 48-hour discovery audit uses four simple lenses in order — Numbers, User Recordings, Customer Words, and a Real-Phone Check — so you find the exact leak fast without drowning in data.',
      simplifiedTerms: [
        {
          term: 'Rage Click',
          simpleMeaning: 'When a frustrated visitor taps the same spot on a page 3+ times quickly because it looks clickable or isn’t responding.',
          analogy: 'Repeatedly mashing an elevator button that isn’t lighting up.',
        },
        {
          term: 'Dead Click',
          simpleMeaning: 'When a user taps an image or label expecting something to happen, and nothing happens.',
          analogy: 'Pushing a glass door that actually says "Pull".',
        },
        {
          term: 'Evidence Log',
          simpleMeaning: 'A clean table recording each problem you found, paired with a screenshot and real data/customer proof.',
          analogy: 'A detective’s case board connecting every clue before making an arrest.',
        },
      ],
      sectionSummaries: [
        { heading: 'The 4-Lens Funnel Microscope', simpleSummary: 'Combine GA4 (where), Clarity (what), VoC (why), and real-phone speed checks.' },
        { heading: 'Lens 1 & 2 Worked Example', simpleSummary: 'Segment Mobile vs. Desktop to isolate the biggest funnel drop-off fast.' },
        { heading: 'Lens 3 & 4 + Evidence Log', simpleSummary: 'Pair 3-star/4-star review quotes and PageSpeed checks in one clean table.' },
        { heading: 'Common Audit Traps', simpleSummary: 'Timebox to 48 hours and avoid overwhelming clients with 60 unsorted items.' },
        { heading: 'Recap & Try It Yourself', simpleSummary: 'Practice a 10-minute real-phone audit and write 3 Evidence Log rows.' },
      ],
      keyTakeaway: 'Let numbers tell you WHERE to look, and recordings + customer reviews tell you WHY it is broken.',
    },
    deepDive: {
      title: 'Senior Auditor Playbook: Turning 48 Hours of Research Into an Undeniable Diagnosis',
      overview: 'The fastest way to separate yourself from junior freelancers is replacing vague opinions ("your site looks dated") with triangulated evidence across analytics, behavioral telemetry, and Voice-of-Customer quotes.',
      realWorldScenario: 'On an illustrative $5M/yr apparel brand, a 48-hour audit revealed Mobile PDP ATC was half of Desktop. Fifteen Clarity recordings exposed a broken size-guide PDF and 18 reviews cited fit anxiety — handing the team an immediate high-ROI focus.',
      technicalPlaybook: [
        'Step 1 — Pull 60-day funnel metrics segmented by Mobile vs. Desktop in Shopify Analytics and GA4.',
        'Step 2 — Filter Microsoft Clarity to the highest-leak page on Mobile; review scroll depth, rage clicks, and 15–20 recordings.',
        'Step 3 — Mine 50 recent 3-star and 4-star reviews + top 10 support tickets for Motivation, Value, and Anxiety quotes.',
        'Step 4 — Run mobile PageSpeed Insights and click through the store’s #1 active ad on a physical phone.',
        'Step 5 — Synthesize every finding into a 5-column Evidence Log ready for prioritization.',
      ],
      clientPitchTip: '"Instead of guessing what to redesign, we cross-checked your GA4 funnel, real mobile shopper recordings, and customer reviews — and all three point to the exact same bottleneck on your mobile product page."',
    },
    mistakes: [
      'Auditing a store only on desktop and missing broken mobile layouts.',
      'Spending 2 weeks watching hundreds of recordings instead of timeboxing the audit to 48 hours.',
      'Presenting personal design opinions without screenshots, funnel data, or VoC quotes.',
    ],
    checklist: [
      'Checked 60-day funnel drop-off segmented by Mobile vs. Desktop in GA4 / Shopify Analytics.',
      'Reviewed heatmaps, rage/dead clicks, and 15+ filtered mobile recordings in Clarity/Hotjar.',
      'Mined 3-star/4-star reviews & support tickets and logged all findings in a structured Evidence Log.',
    ],
    furtherReading: [
      { title: 'Google PageSpeed Insights (Core Web Vitals Audit)', url: 'https://pagespeed.web.dev/' },
      { title: 'Baymard Institute: Ecommerce UX Research', url: 'https://baymard.com/research' },
    ],
  },

  // =========================================================================
  // LESSON 3: How to Decide the Next Step (Prioritization & Decision Tree)
  // =========================================================================
  {
    id: 'm25-l3',
    moduleId: 'module-25',
    slug: 'how-to-decide-next-step-prioritization-decision-tree',
    title: 'Step 3: How to Decide the Next Step (The 4-Path Decision Tree & Roadmap)',
    estimatedMinutes: 35,
    objectives: [
      'Use the 4-Path Next-Step Decision Tree to know whether to Fix Now, A/B Test, Rewrite Copy, or Fix Tracking first',
      'Decide cleanly when a store has enough traffic for A/B testing vs. when to ship high-confidence improvements directly',
      'Score your Evidence Log using a simple, objective ICE/PXL prioritization table',
      'Turn prioritized hypotheses into a calm, client-ready 30/60/90-day execution roadmap',
    ],
    sections: [
      {
        heading: 'The Big Idea in Plain English: Never Stare at 20 Problems Wondering "What First?"',
        body: `After your 48-hour audit, you'll have 15–25 findings in your Evidence Log. Beginners freeze here — or worse, pick whichever task feels easiest (like tweaking a footer icon) instead of what actually makes money.

Think like an **emergency room triage nurse**: you don't treat patients in alphabetical order — you stop the biggest bleeding first, then stabilize, then optimize.

Use the **4-Path Next-Step Decision Tree** on every finding in your Evidence Log:
• **Path 1 — Is Tracking Broken?** (e.g., GA4 double-counting orders or missing checkout events) → **STOP & FIX TRACKING FIRST.** You can't fly blind.
• **Path 2 — Is It a Clear Bug, Speed Killer, or Broken UX?** (e.g., broken size-guide PDF, lazy-loaded LCP hero image, broken mobile variant button) → **JUST FIX & SHIP IT!** Never waste a 3-week A/B test proving that a working button beats a broken button.
• **Path 3 — Is It a Strategic Copy/UX Bet on a HIGH-Traffic Store?** *(Rule of thumb: 30,000+ monthly sessions & 300+ monthly orders on the target funnel)* → **RUN A STRUCTURED A/B TEST.**
• **Path 4 — Is It a Strategic Copy/UX Bet on a LOW-Traffic Store?** *(Under ~15,000 monthly sessions / <200 monthly orders)* → **SHIP HIGH-CONFIDENCE VoC/UX UPGRADES DIRECTLY** and validate with pre-launch 5-Second Tests (Lyssna), Clarity scroll maps, and 30-day before/after RPS tracking.`,
        callout: {
          type: 'warning',
          text: 'One of the biggest career-level mistakes in CRO is forcing A/B tests on a low-traffic store (e.g., 5,000 visits/month). It would take 6 months to reach statistical significance! On lower-traffic stores, validate copy with 5-second tests and ship high-conviction VoC/UX fixes directly.',
        },
        practice: {
          type: 'scenario',
          question: 'During your audit of a Shopify store with 8,000 monthly sessions (160 orders/month), you discover two issues: (A) The mobile "Add to Cart" button is partially covered by a chat widget, and (B) The hero headline is vague ("Redefine Comfort"). What is the right next-step decision?',
          options: [
            'Run a 6-month A/B test on whether the chat widget should cover the Add to Cart button.',
            'Fix Bug A immediately (Just Ship It), then rewrite the hero headline using VoC data, validate clarity with a 5-second test, and ship it directly (since traffic is too low for fast A/B testing).',
            'Wait until the store gets 100,000 visitors before fixing anything.',
            'Redesign the entire store logo first.',
          ],
          correctIndex: 1,
          explanation: 'Broken UI bugs are always "Just Fix & Ship" regardless of traffic, and at 160 orders/month a classic A/B test would be severely underpowered — so pre-launch 5-second testing + shipping high-confidence VoC copy is the smartest path.',
          hint: 'Apply Path 2 (clear bug) and Path 4 (low-traffic strategic copy upgrade).',
        },
      },
      {
        heading: 'Scoring & Ranking Ideas (ICE + Evidence Bonus)',
        body: `When you have 10 valid improvements, how do you pick #1, #2, and #3 without guessing? Score each hypothesis from **1 to 5** on three clear criteria (plus an Evidence Bonus):

• **Impact (1–5):** How close is this to checkout/revenue, and how much traffic sees it? (Hero PDP seen by 80% of traffic = 5; About Us page seen by 3% = 1.)
• **Confidence (1–5):** Is it backed by multiple lenses (GA4 + Clarity + VoC = 5), or just a hunch (1)?
• **Ease (1–5):** How fast and safe is it to build and QA? (Copy & Liquid block tweak in 3 hours = 5; custom headless rewrite taking 4 weeks = 1.)

**Priority Score = Impact + Confidence + Ease (Max 15).**

Worked Example from our footwear store audit:
1. *Fix broken Size Guide PDF + add VoC Fit Guide ("Runs half-size narrow"):* Impact 5 + Confidence 5 + Ease 4 = **14/15 → SHIP THIS WEEK!**
2. *Remove lazy-load from Mobile PDP hero image (fix 4.6s LCP):* Impact 4 + Confidence 5 + Ease 5 = **14/15 → SHIP THIS WEEK!**
3. *Rewrite Mobile PDP Hero + Sticky ATC bar with 60-day trial microcopy:* Impact 5 + Confidence 4 + Ease 3 = **12/15 → NEXT A/B TEST!**
4. *Redesign Homepage brand story section:* Impact 2 + Confidence 2 + Ease 2 = **6/15 → BACKLOG!**`,
        practice: {
          type: 'calculation',
          question: 'Compare two ideas using Impact + Confidence + Ease (1–5 each): Idea X (Mobile PDP VoC Fit Guide: Impact 5, Confidence 5, Ease 4) vs. Idea Y (Custom 3D Product Viewer: Impact 4, Confidence 2, Ease 1). Which goes first and what are their scores?',
          options: [
            'Idea Y first (Score 14 vs. 7)',
            'Idea X first (Score 14 vs. 7) — high revenue impact, strong evidence, and fast to ship.',
            'Both are tied at 10.',
            'Idea Y first because 3D viewers look cooler in client demos.',
          ],
          correctIndex: 1,
          explanation: 'Idea X scores 5 + 5 + 4 = 14, while Idea Y scores 4 + 2 + 1 = 7. Shipping Idea X delivers real impact in days instead of burning a month on an unproven heavy feature.',
          hint: 'Add Impact + Confidence + Ease for each option.',
        },
      },
      {
        heading: 'Turning Scores Into a Clear 30/60/90-Day Roadmap',
        body: `Never show a client a messy spreadsheet of 25 raw ideas. Translate your top scores into a calm **3-Wave Execution Roadmap** they can grasp in 30 seconds:

• **Wave 1 — Days 1–14 (Quick Wins & Foundation):**
  Fix tracking gaps, ship obvious UX bugs (Path 2), fix Core Web Vitals LCP killers, and launch your #1 highest-scoring test or VoC copy upgrade. *Goal: Early visible momentum!*
• **Wave 2 — Days 15–45 (Core Funnel Surgery):**
  Optimize the highest-traffic money surfaces (Hero PDP, Cart Drawer upsells/free-shipping bar, Ad-to-Landing-Page Message Match, and Abandoned Cart email copy).
• **Wave 3 — Days 46–90 (Scale & Compound):**
  Iterate on Wave 1–2 winners, optimize secondary surfaces (Collection filtering, Search, Post-Purchase upsells), and document all learnings in a permanent Experiment Playbook.`,
        callout: {
          type: 'tip',
          text: 'Always pair every roadmap item with a 1-sentence Structured Hypothesis: "Because [Evidence], changing [Element] for [Audience] will lift [Metric]." Clients love seeing the exact logic behind every next step.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'What belongs in Wave 1 (Days 1–14) of a real client CRO/Shopify roadmap?',
          options: [
            'A 3-month full rebrand and custom headless migration.',
            'Fixing broken tracking, shipping clear UX/speed quick wins ("Just Fix It" bugs), and launching the #1 highest-scored conversion upgrade.',
            'Redesigning the Careers and Press pages.',
            'Waiting 30 days without shipping anything.',
          ],
          correctIndex: 1,
          explanation: 'Wave 1 builds immediate client trust and momentum by fixing data/bugs fast and putting your highest-leverage revenue change live early.',
          hint: 'Think "stop the bleeding + earn early momentum."',
        },
      },
      {
        heading: 'Recap & Try It Yourself',
        body: `**Key Takeaways from Step 3:**
• Use the **4-Path Decision Tree** to decide your next move cleanly: Fix Tracking → Just Fix Bugs → A/B Test (High Traffic) → Validate & Ship Directly (Low Traffic).
• Score your Evidence Log using **Impact + Confidence + Ease (1–5)** so data — not ego — decides what goes first.
• Present a clear **3-Wave Roadmap** (Quick Wins → Core Funnel → Scale) backed by structured hypotheses.

**Try It Yourself (5-Minute Drill):**
Take the 3 findings from your Step 2 phone audit, assign each an Impact, Confidence, and Ease score (1–5), and decide which Path (1–4) each belongs to.`,
        practice: {
          type: 'scenario',
          question: 'Your client asks: "Why are we fixing the mobile size guide and PDP headline before redesigning our homepage?" What is the clearest, most persuasive answer?',
          options: [
            '"Because I prefer working on product pages."',
            '"Because 80% of your paid traffic lands directly on the mobile PDP, our Clarity + review evidence proves sizing friction is blocking Add-to-Cart, and it scored 14/15 vs. 6/15 for the homepage."',
            '"Homepages never matter in ecommerce."',
            '"We can just do everything at the exact same time this week."',
          ],
          correctIndex: 1,
          explanation: 'Tying your decision back to traffic share, combined user evidence, and objective prioritization scores builds instant executive alignment.',
          hint: 'Anchor your answer in traffic, evidence, and your prioritization score.',
        },
      },
    ],
    visualExample: {
      badge: 'NEXT-STEP DECISION MATRIX',
      title: 'Guessing Randomly vs. Triage Decision Tree',
      brandScenario: 'An illustrative $2.4M/yr Shopify DTC brand had 22 audit findings and only 4 weeks of sprint budget.',
      hypothesis: 'Using the 4-Path Decision Tree + ICE scoring to ship 2 quick-win bugs and test 1 high-impact PDP upgrade first will outperform a cosmetic homepage redesign.',
      visualType: 'ab_test',
      metrics: [
        { label: 'Time to First Shipped Fix', before: '21 days', after: '4 days', lift: '5x faster', isPositive: true },
        { label: 'Illustrative Mobile ATC', before: '3.2%', after: '5.1%', lift: '+59% (illus.)', isPositive: true },
        { label: 'Client Approval Rounds', before: '4 rounds', after: '1 round', lift: '-75% friction', isPositive: true },
      ],
      baseline: {
        title: 'Unstructured Guessing (Rookie Path)',
        tag: 'NO DECISION SYSTEM',
        description: 'Picks flashy redesigns based on opinions, wastes weeks A/B testing tiny bugs, and leaves big leaks untouched.',
        elements: [
          { label: 'Week 1–3: Redesign low-traffic Homepage hero', type: 'alert', variant: 'danger' },
          { label: 'Week 4: A/B test button color shade on 4k visits', type: 'text', variant: 'warning' },
        ],
        critiqueOrBenefits: [
          'Ignores where 80% of paid traffic actually lands.',
          'Burns weeks on underpowered tests with no clear hypothesis.',
          'Client sees no revenue movement after Month 1.',
        ],
      },
      optimized: {
        title: '4-Path Decision Tree + ICE Roadmap (Pro Path)',
        tag: 'TRIAGE SYSTEM',
        description: 'Fixes tracking and obvious bugs in Week 1, then focuses sprint energy strictly on highest-scoring money pages.',
        elements: [
          { label: 'Day 3: Just Ship — Fix broken size-guide PDF & LCP hero', type: 'badge', variant: 'success', highlight: true },
          { label: 'Day 7: Ship/Test — VoC Fit Guide + Above-Fold Mobile CTA', type: 'pill', variant: 'primary', highlight: true },
          { label: 'Day 14: Measure RPS & iterate into Cart Drawer', type: 'pill', variant: 'info' },
        ],
        critiqueOrBenefits: [
          'Visible, high-trust wins shipped in the very first week.',
          'Every next step justified by objective ICE scores and user evidence.',
          'Zero wasted engineering hours on low-impact backlog items.',
        ],
      },
      keyTakeaways: [
        'Never A/B test an obvious bug — fix and ship it immediately.',
        'Match testing vs. direct shipping to the store’s real traffic volume.',
        'Score Impact + Confidence + Ease so you always know the exact next move.',
      ],
      developerNotes: 'Keep your prioritized backlog in a shared Notion or Linear board so clients can watch items move from Audit → Approved → Staging QA → Live.',
    },
    simpleEnglish: {
      coreIdea: 'You never have to guess what to do next on a client project — use a simple 4-path decision tree and an Impact + Confidence + Ease score to pick the highest-value step every time.',
      simplifiedTerms: [
        {
          term: 'Just-Fix-It (Quick Win)',
          simpleMeaning: 'An obvious bug, broken link, or slow image that you fix right away without wasting weeks on an A/B test.',
          analogy: 'You don’t run a scientific study to prove a flat tire should be pumped up — you just fix it.',
        },
        {
          term: 'ICE Score',
          simpleMeaning: 'A quick 1-to-5 score for Impact, Confidence, and Ease used to rank ideas from best to worst.',
          analogy: 'Sorting your to-do list by biggest reward for the least effort.',
        },
        {
          term: '30/60/90-Day Roadmap',
          simpleMeaning: 'A simple 3-stage plan showing what ships first (quick wins), second (core money pages), and third (scaling).',
          analogy: 'A GPS route showing your next turn instead of dumping a whole world map on the dashboard.',
        },
      ],
      sectionSummaries: [
        { heading: 'The 4-Path Decision Tree', simpleSummary: 'Fix tracking first, ship clear bugs immediately, A/B test on high traffic, ship validated upgrades on low traffic.' },
        { heading: 'Scoring & Ranking Ideas', simpleSummary: 'Score Impact + Confidence + Ease (1–5) so data picks #1.' },
        { heading: '30/60/90-Day Roadmap', simpleSummary: 'Group work into 3 clear waves backed by structured hypotheses.' },
        { heading: 'Recap & Try It Yourself', simpleSummary: 'Practice scoring 3 audit findings and choosing their path.' },
      ],
      keyTakeaway: 'Triage like an ER doctor: fix tracking and clear bugs first, then execute your highest ICE-scored money-page upgrades.',
    },
    deepDive: {
      title: 'Senior Strategist Playbook: Eliminating "What Do I Do Next?" Forever',
      overview: 'Clients don’t just pay you to write Liquid or copy — they pay you for judgment. A transparent prioritization framework turns messy audits into confident weekly decisions.',
      realWorldScenario: 'An agency inherited a cluttered 45-item optimization backlog for a Shopify home-goods brand. Applying the 4-Path Decision Tree cleared 6 broken mobile bugs in Week 1 and focused the next 30 days strictly on the top 2 PDP and Cart Drawer hypotheses.',
      technicalPlaybook: [
        'Step 1 — Verify tracking accuracy before prioritizing any UI or copy work.',
        'Step 2 — Separate "Just Fix It" bugs/speed killers from strategic hypotheses.',
        'Step 3 — Check monthly sessions & orders to decide between A/B testing vs. pre-validated direct shipping.',
        'Step 4 — Score all remaining hypotheses on Impact, Confidence, and Ease (1–5).',
        'Step 5 — Present a 3-Wave Roadmap with a 1-sentence hypothesis for every top item.',
      ],
      clientPitchTip: '"We scored every opportunity by revenue impact, user evidence, and build speed — so we’re fixing two clear mobile bugs this week and launching our highest-impact product page upgrade next."',
    },
    mistakes: [
      'Running A/B tests on low-traffic stores where tests will never reach statistical significance.',
      'Wasting A/B test slots on obvious bugs or broken mobile elements instead of fixing them immediately.',
      'Picking the next task based on personal preference instead of Impact + Confidence + Ease.',
    ],
    checklist: [
      'Filtered every audit finding through the 4-Path Decision Tree.',
      'Scored top opportunities on Impact, Confidence, and Ease (1–5).',
      'Built a client-ready 3-Wave Roadmap with structured hypotheses.',
    ],
    furtherReading: [
      { title: 'CXL: PXL Prioritization Framework for CRO', url: 'https://cxl.com/blog/better-way-prioritize-ab-tests/' },
      { title: 'Evan Miller: A/B Sample Size Calculator', url: 'https://www.evanmiller.org/ab-testing/sample-size.html' },
    ],
  },

  // =========================================================================
  // LESSON 4: Designing, Approving, Building & Safely Shipping
  // =========================================================================
  {
    id: 'm25-l4',
    moduleId: 'module-25',
    slug: 'designing-approving-building-and-safely-shipping',
    title: 'Step 4: Designing, Winning Approval, Building & Safely Shipping',
    estimatedMinutes: 35,
    objectives: [
      'Create fast, clear wireframes (Figma / annotated copy doc) and win Round-1 approval using a 4-minute Loom video',
      'Build safely in Shopify using a duplicated staging theme, Git branch, and `shopify theme dev` — never on the live theme',
      'Execute the 12-Point Pre-Launch QA Gate across real mobile devices, checkout, speed, and analytics',
      'Launch cleanly with a rollback plan so you never break a live revenue-generating store',
    ],
    sections: [
      {
        heading: 'The Big Idea in Plain English: Show the Blueprint Before Pouring Concrete',
        body: `Imagine building a house and pouring concrete before showing the homeowner the floor plan — if they want the kitchen moved, you have to smash concrete with a jackhammer.

In real client work, **never jump straight into coding Liquid or editing live pages before getting quick visual/copy sign-off!**

Follow the **4-Step Safe Shipping Pipeline**:
1. **Wireframe First (1–2 hours):** Mock up the mobile and desktop layout in **Figma** (or a clean annotated Copy Wireframe in Notion/Google Docs) showing *Before vs. After*.
2. **Approve Async with a 4-Minute Loom:** Record a crisp Loom walking through the wireframe, citing the exact GA4/Clarity/VoC evidence behind each change, and ask: *"Reply 'Approved' or drop any tweaks by Thursday at 3 PM."*
3. **Build in an Isolated Staging Theme:** Duplicate the live Shopify theme (rename it \`STAGING - [Feature] - [Date]\`), pull it locally with \`shopify theme pull\`, work in a Git feature branch, and preview via \`shopify theme dev\`.
4. **Pass the 12-Point QA Gate → Publish (or Launch A/B Test).**`,
        callout: {
          type: 'tip',
          text: 'A 4-minute Loom walkthrough cuts client revision cycles dramatically! When clients hear your calm voice explaining WHY each element moved based on real customer data, they approve in one round instead of nitpicking colors in email.',
        },
        practice: {
          type: 'scenario',
          question: 'You are ready to implement a new mobile PDP buy-box layout and rewritten value proposition for a live Shopify store doing $8,000/day. What is the correct order of steps?',
          options: [
            'Edit the live production theme directly at 2 PM while customers are checking out.',
            'Share a Before/After wireframe + 4-min Loom for sign-off → build on a duplicated staging theme via Shopify CLI + Git → run full mobile/checkout/tracking QA → publish cleanly during off-peak hours.',
            'Code everything locally without showing the client until after you overwrite their live theme.',
            'Ask the client to edit the Liquid files themselves.',
          ],
          correctIndex: 1,
          explanation: 'Aligning on wireframes first prevents wasted dev hours, and building in a duplicated staging theme + QA gate guarantees zero broken checkouts on a live store.',
          hint: 'Blueprint → Approval → Staging Build → QA → Safe Launch.',
        },
      },
      {
        heading: 'Safe Shopify Build Workflow (Zero Live-Store Disasters)',
        body: `Whether you are a developer editing Liquid/CSS or a CRO specialist using Theme Editor blocks, **never edit the live published theme directly.** Always follow this safe workflow:

1. **Duplicate the Live Theme:** In Shopify Admin → Online Store → Themes → \`•••\` → **Duplicate**. Rename it clearly (e.g., \`CRO-Sprint1-PDP-FitGuide-Dec25\`). That untouched live theme is your instant 1-click rollback safety net!
2. **Use Shopify CLI + Git (for code edits):** Pull the staging theme, create a feature branch, test locally with hot-reload, and push ONLY to the unpublished staging theme ID.
3. **Send the Staging Preview Link:** Share the Shopify Preview URL with the client so they can tap through the exact changes on their own iPhone before going live.`,
        code: `# Safe Shopify Staging Workflow (Never push directly to live!)
git checkout -b feat/pdp-voc-fit-guide

# Pull the duplicated unpublished staging theme (NOT the live theme)
shopify theme pull --theme <STAGING_THEME_ID>

# Develop and test locally with live reload
shopify theme dev --store client-store.myshopify.com

# Run Shopify's official linter before pushing
shopify theme check

# Push changes to the unpublished staging theme for client QA
shopify theme push --theme <STAGING_THEME_ID>`,
        language: 'bash',
        practice: {
          type: 'multiple-choice',
          question: 'Why should you ALWAYS duplicate the live Shopify theme before making changes?',
          options: [
            'Because Shopify deletes your live theme after 30 days.',
            'So all work happens safely on an isolated staging preview link, and if anything unexpected happens after launch, you can roll back to the untouched previous theme in one click.',
            'Because duplicated themes load 2x faster automatically.',
            'Because Shopify CLI only works on duplicated themes.',
          ],
          correctIndex: 1,
          explanation: 'Keeping an untouched backup of the previous live theme gives you an instant 1-click rollback safety net if an app conflict or bug appears in production.',
          hint: 'Think about having an instant safety net if something breaks.',
        },
      },
      {
        heading: 'The 12-Point Pre-Launch QA Gate (Never Skip This!)',
        body: `Before publishing a staging theme (or turning on an A/B test), run this **5-minute 12-Point QA Checklist** — it is what separates trusted professionals from panicked beginners:

**Mobile & Visual (Test on a real phone, not just Chrome DevTools!):**
1. Above-the-fold layout clean on 375–390px screens (no horizontal scroll!).
2. Zero overlapping widgets (chat bubbles, cookie banners, sticky ATC bar).
3. All fonts, icons, and contrast crisp in both light/dark or brand surfaces.

**Core Purchase Flow (The Money Path):**
4. Switching variants (Size/Color) updates price, image, and availability properly.
5. Out-of-stock variants disable Add-to-Cart cleanly.
6. Add-to-Cart opens the cart drawer with accurate quantity, subtotal, and discount logic.
7. Clicking Checkout reaches Shopify Checkout with zero console errors.

**Speed, Tracking & Rollback:**
8. Zero red JavaScript errors in browser Console.
9. Hero image LCP and CLS checked (no layout jump on load!).
10. GA4 DebugView / Shopify Web Pixel fires \`view_item\`, \`add_to_cart\`, and \`begin_checkout\` once (not duplicated!).
11. If A/B testing: verified zero flicker and 50/50 variant assignment across reloads.
12. Published during low-traffic hours (never Friday at 5 PM right before a weekend sale!).`,
        callout: {
          type: 'warning',
          text: 'The Golden Rule of Launching: NEVER publish major theme changes on Friday afternoon or 2 hours before a client’s Black Friday / big email blast! Launch Monday–Wednesday mornings when you are online to monitor live orders and Clarity recordings.',
        },
        practice: {
          type: 'scenario',
          question: 'Your staging theme looks great on desktop Chrome, and it is Friday at 4:45 PM right before the client’s weekend promo email goes out. What should you do?',
          options: [
            'Publish immediately and close your laptop for the weekend.',
            'Hold the launch until Monday morning (after testing on a physical smartphone, verifying variant/cart/checkout flow, and checking GA4 events) so you never risk breaking a live weekend promo.',
            'Delete the backup theme so the admin looks cleaner.',
            'Skip mobile testing because Chrome desktop looked fine.',
          ],
          correctIndex: 1,
          explanation: 'Never risk a client’s weekend promo with an unmonitored Friday deployment. Complete real-device + checkout + tracking QA and publish when you can actively watch live telemetry.',
          hint: 'Protect live revenue during high-stakes windows.',
        },
      },
      {
        heading: 'Recap & Try It Yourself',
        body: `**Key Takeaways from Step 4:**
• Always wireframe first and win fast approval with a 4-minute evidence-backed Loom video.
• Build exclusively in a duplicated staging theme + Git branch — keep the live theme as a 1-click rollback.
• Run the **12-Point Pre-Launch QA Gate** (real phone, variant switching, cart, checkout, console errors, LCP/CLS, GA4 events).
• Launch Monday–Wednesday mornings, never Friday at 5 PM before a big campaign.

**Try It Yourself (5-Minute Drill):**
Pick one page on any Shopify store and run points 1–8 of the Pre-Launch QA Gate on your smartphone (check horizontal scroll, overlapping widgets, variant switching, and cart drawer behavior).`,
        practice: {
          type: 'multiple-choice',
          question: 'Why must you check GA4 DebugView / Pixel events during Pre-Launch QA?',
          options: [
            'Because GA4 automatically styles your CSS buttons.',
            'To verify that your changes did not break or double-fire `add_to_cart` or `begin_checkout` events — otherwise you won’t be able to measure whether your work succeeded.',
            'Because Shopify blocks checkout if GA4 is not open.',
            'Only to check blog post word counts.',
          ],
          correctIndex: 1,
          explanation: 'If a rewritten buy box accidentally breaks the Add-to-Cart event or fires it twice, your post-launch measurement and client ROI report will be corrupted.',
          hint: 'How will you prove your work lifted conversions if tracking broke on launch?',
        },
      },
    ],
    simpleEnglish: {
      coreIdea: 'Never build blindly on a live store: get fast approval on a visual blueprint first, build inside a safe staging copy, pass a 12-point QA check on a real phone, and launch calmly when you can monitor it.',
      simplifiedTerms: [
        {
          term: 'Staging Theme',
          simpleMeaning: 'An unpublished backup copy of a Shopify store’s theme where you can safely build and test changes without real shoppers seeing them.',
          analogy: 'A rehearsal stage where actors practice before opening night.',
        },
        {
          term: 'Pre-Launch QA Gate',
          simpleMeaning: 'A final step-by-step safety check (mobile layout, buttons, cart, checkout, tracking) you run before going live.',
          analogy: 'A pilot’s pre-flight checklist before takeoff.',
        },
        {
          term: 'Rollback Plan',
          simpleMeaning: 'Keeping the untouched previous live theme ready so you can undo a launch in one click if something breaks.',
          analogy: 'Having a Ctrl+Z button for an entire website.',
        },
      ],
      sectionSummaries: [
        { heading: 'Show the Blueprint First', simpleSummary: 'Wireframe first and get fast Round-1 approval with a 4-minute Loom video.' },
        { heading: 'Safe Shopify Build Workflow', simpleSummary: 'Duplicate the live theme and build safely with Shopify CLI and Git.' },
        { heading: 'The 12-Point Pre-Launch QA Gate', simpleSummary: 'Check mobile layout, variants, cart, checkout, speed, and tracking before launching.' },
        { heading: 'Recap & Try It Yourself', simpleSummary: 'Practice running the QA checklist on a real smartphone.' },
      ],
      keyTakeaway: 'Wireframe → Loom Approval → Staging Build → 12-Point QA → Monitored Launch.',
    },
    deepDive: {
      title: 'Senior Delivery Playbook: Shipping High-Velocity Changes With Zero Downtime',
      overview: 'Technical reliability builds long-term retainers just as much as conversion lifts. One broken Friday-night checkout can erase months of goodwill — a disciplined staging and QA gate makes you unshakeable.',
      realWorldScenario: 'Before publishing a new sticky mobile PDP bar for a $4M/yr brand, the 12-point QA gate caught that an iOS Safari bottom bar overlapped a third-party chat icon. Fixing the z-index in staging took 8 minutes and prevented thousands in lost mobile orders.',
      technicalPlaybook: [
        'Step 1 — Create Before/After Figma or annotated Copy Wireframes.',
        'Step 2 — Record a 4-minute Loom explaining the VoC/GA4 rationale and request written approval.',
        'Step 3 — Duplicate live theme, pull to a Git feature branch, and build with `shopify theme dev`.',
        'Step 4 — Run `shopify theme check` and complete all 12 QA points on physical iOS and Android devices.',
        'Step 5 — Publish Monday–Wednesday morning and verify live orders + Clarity recordings for 60 minutes.',
      ],
      clientPitchTip: '"Every change goes through a duplicated staging preview and our 12-point mobile, checkout, and tracking QA gate before touching your live store — so your revenue stays 100% protected."',
    },
    mistakes: [
      'Coding directly on the live production theme with no duplicated backup.',
      'Testing only on desktop Chrome and missing iOS Safari mobile overlap bugs.',
      'Publishing major changes on Friday afternoon right before a weekend promotion.',
    ],
    checklist: [
      'Secured written client approval via wireframe + 4-minute Loom walkthrough.',
      'Built inside a duplicated staging theme with Git version control.',
      'Completed all 12 QA checks (mobile, variants, cart, checkout, console, LCP/CLS, GA4 events).',
    ],
    furtherReading: [
      { title: 'Shopify Dev: Shopify CLI Theme Development', url: 'https://shopify.dev/docs/storefronts/themes/tools/cli' },
      { title: 'Shopify Dev: Theme Check Linter', url: 'https://shopify.dev/docs/storefronts/themes/tools/theme-check' },
    ],
  },

  // =========================================================================
  // LESSON 5: Measuring Results, Executive Reporting & Project Handoff
  // =========================================================================
  {
    id: 'm25-l5',
    moduleId: 'module-25',
    slug: 'measuring-results-executive-reporting-and-project-handoff',
    title: 'Step 5: Measuring Results, Executive Reporting & Project Handoff',
    estimatedMinutes: 30,
    objectives: [
      'Measure launched changes rigorously over at least 14 full days while checking Guardrail Metrics',
      'Write a crisp 1-page Executive ROI Report that founders actually read and share with their team',
      'Handle losing or flat A/B tests with confidence so they strengthen — rather than hurt — client trust',
      'Deliver a clean Handoff Pack, pitch a natural next-phase retainer, and turn the project into a portfolio case study',
    ],
    sections: [
      {
        heading: 'The Big Idea in Plain English: If You Don’t Report the Win, It Never Happened',
        body: `Many talented developers, copywriters, and CRO analysts do amazing work — then quietly send a Slack message saying *"Done, it's live!"* and wonder why the client didn't renew.

Founders are busy. They don't live inside GA4 or Shopify Liquid. Your final step is **translating your work into clear business outcomes** and leaving the project cleaner than you found it.

First, **measure patiently and honestly:**
• Wait at least **14 full days** (two complete Monday–Sunday business cycles) before calling results — never celebrate or panic on Day 2 (the Peeking Trap).
• Check **4 numbers together** (never just raw CVR!):
  1. **Primary Metric** (e.g., Mobile PDP Add-to-Cart or Conversion Rate)
  2. **Revenue Per Session (RPS = Total Revenue ÷ Sessions)** — the truest North Star
  3. **Guardrail Metrics** — AOV, Refund/Return Rate, and Mobile Page Speed (LCP)
  4. **Qualitative Verification** — Watch 10 fresh Clarity recordings on the new page to confirm the old friction actually vanished!`,
        callout: {
          type: 'note',
          text: 'Always note external confounding factors honestly in your report (e.g., "Note: A 20% Memorial Day sale ran during Days 8–10, so we isolated non-promo days for a clean comparison"). Honesty makes founders trust you for years.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why should you report Revenue Per Session (RPS) and Guardrail Metrics (AOV, Refund Rate, LCP) alongside Conversion Rate (CVR)?',
          options: [
            'To make the spreadsheet look more complicated.',
            'Because a change could lift CVR while hurting AOV, slowing down mobile speed, or spiking returns — RPS and guardrails prove the growth is genuinely profitable and healthy.',
            'Because Google Analytics cannot measure CVR.',
            'Because clients never care about revenue.',
          ],
          correctIndex: 1,
          explanation: 'Executives care about net profitable revenue, not vanity lifts. Reporting RPS + guardrails shows true business ownership.',
          hint: 'Remember: RPS = CVR × AOV, and guardrails protect long-term store health.',
        },
      },
      {
        heading: 'The 1-Page Executive Report & What to Say When a Test Loses',
        body: `Founders rarely read 20-page PDFs. Send a **1-Page Executive Summary** (plus a 3-minute Loom) structured in 4 crisp blocks:
1. **What We Diagnosed:** 2 bullets + 1 screenshot of the original bottleneck.
2. **What We Shipped:** Before vs. After visual comparison.
3. **Measured Impact (14–28 Days):** Primary KPI, RPS, Guardrails, and illustrative annualized revenue impact (when statistically valid).
4. **Recommended Next Step:** The #1 highest-scoring opportunity from your backlog to tackle next.

**What if an A/B Test Loses or Comes Back Flat?**
Even the best CRO teams in the world see **60%–70% of A/B tests come back flat or inconclusive**. Never hide a flat test or apologize awkwardly! Frame it like a scientist:
• *"What we learned:"* Explain the exact buyer insight revealed (e.g., *"Shoppers didn't respond to a free-gift framing, which tells us sizing confidence — not price — is the real barrier"*).
• *"What we protected:"* Remind the client that testing prevented rolling out a change that wouldn't have helped.
• *"Our next iteration:"* Present the sharp follow-up hypothesis powered by that new insight.`,
        code: `// 1-Page Executive Client Report Template
# [Brand Name] — Sprint 1 Results & Next-Step Brief

1. Bottleneck Diagnosed:
   • Mobile PDP Add-to-Cart lagged Desktop (illustrative: 3.2% vs. 8.1%); 18 reviews cited fit doubt.

2. What Shipped (Staging QA Passed & Launched [Date]):
   • Replaced broken PDF size guide with interactive mobile Fit Guide + VoC reassurance copy.
   • Removed lazy-loading on hero product image (LCP improved from 4.6s → 2.1s).

3. 14-Day Measured Results (Non-Promo Window):
   • Primary Metric (Mobile ATC): +X.X% relative lift
   • Revenue Per Session (RPS): +$X.XX | Guardrails (AOV, Speed, Refunds): Healthy / Green
   • Clarity Check: Rage clicks on Size Guide dropped to near 0%.

4. Recommended Next Step (Wave 2):
   • Tackle Cart Drawer Free-Shipping Progress Bar & 1-Click Cross-Sell (ICE Score: 13/15).`,
        language: 'markdown',
        practice: {
          type: 'scenario',
          question: 'Your first A/B test for a new client finishes after 14 days with a flat result (+0.4% CVR, not statistically significant). How should you report this to the founder?',
          options: [
            'Pretend the test won by quoting a single lucky Tuesday where it was up +19%.',
            'Report the flat result transparently, highlight the concrete behavioral learning from Clarity/segments, note that testing protected the store from an unverified change, and pitch the data-backed Iteration #2.',
            'Ghost the client and hope they forget about the test.',
            'Blame the client’s customers for not clicking properly.',
          ],
          correctIndex: 1,
          explanation: 'Transparent scientific reporting builds massive executive trust — founders respect honesty, risk protection, and clear next-step leadership far more than spun vanity numbers.',
          hint: 'Honesty + Learning + Clear Next Step turns a flat test into trust.',
        },
      },
      {
        heading: 'Clean Project Handoff, Retainer Pitch & Portfolio Case Study',
        body: `When finishing a fixed-scope project, end on a **10/10 note** with three final moves:

1. **Deliver a Clean Handoff Pack:**
   • Theme Changelog (exact files/sections edited + backup theme name).
   • Updated Evidence Log & Prioritized Backlog (all remaining Wave 2 & 3 opportunities).
   • Quick 3-minute Loom SOP showing their team how to edit any new Liquid blocks or metafields without touching code.
2. **Make the Natural Next-Step Retainer Offer (Zero Pushiness):**
   *"Now that Wave 1 is live and clean, here are the top 3 Wave 2 opportunities sitting in your backlog (Cart Drawer, Checkout Microcopy, Abandoned Cart Emails). Would you like to keep momentum going on a monthly optimization sprint, or wrap cleanly here?"*
3. **Ask for a Testimonial & Case Study Permission:**
   While the win is fresh, ask: *"Would you mind sharing a 2-sentence quote on how this sprint went? And may I feature an anonymized (or branded) Before/After case study in my portfolio?"*`,
        practice: {
          type: 'multiple-choice',
          question: 'What is the smartest, lowest-pressure way to turn a completed 1-time project into an ongoing monthly retainer?',
          options: [
            'Refuse to hand over theme files unless they sign a 12-month contract.',
            'Deliver a spotless Handoff Pack and Executive Report, then show the top 2–3 high-scoring Wave 2 opportunities already uncovered in their backlog and ask if they want to tackle them next month.',
            'Wait 6 months and send a cold "Need any help?" email.',
            'Offer to work for free for 3 months.',
          ],
          correctIndex: 1,
          explanation: 'Showing concrete, already-researched Wave 2 opportunities right alongside your Wave 1 results makes continuing feel like an obvious, high-ROI decision.',
          hint: 'Let your prioritized Wave 2 backlog sell the next month naturally.',
        },
      },
      {
        heading: 'Recap & Try It Yourself',
        body: `**Your Complete End-to-End Job Operating System:**
• **Step 1 (Day 1):** Safe Access Checklist + 6-Question Kickoff Call + 1-Page Scope Recap.
• **Step 2 (Hours 2–48):** 4-Lens Discovery Audit (GA4 → Clarity → VoC → Real-Phone Speed) → Evidence Log.
• **Step 3 (Day 3):** 4-Path Decision Tree + ICE Scoring → 3-Wave Roadmap.
• **Step 4 (Days 4–12):** Wireframe + 4-Min Loom Approval → Duplicated Staging Theme → 12-Point QA Gate → Monitored Launch.
• **Step 5 (Days 14–28):** Patient Measurement + 1-Page Executive Report + Clean Handoff Pack + Natural Retainer / Case Study Ask.

**Try It Yourself (Final Drill):**
Draft a 1-page Executive Summary using the template above for any real or practice optimization you have completed in this course — ready to drop straight into your portfolio!`,
        practice: {
          type: 'multiple-choice',
          question: 'Which item is essential to include in your final Project Handoff Pack?',
          options: [
            'Only a raw invoice with no notes.',
            'A clear theme/copy changelog, the prioritized Wave 2 backlog, and a brief Loom SOP showing the client’s team how to manage any new editable blocks.',
            'Your personal Shopify Partner login credentials.',
            'Unedited raw CSV exports with zero summary.',
          ],
          correctIndex: 1,
          explanation: 'A thoughtful Handoff Pack empowers the client’s team, protects your reputation, and makes clients eager to rehire and refer you.',
          hint: 'Leave the client’s store cleaner, clearer, and easier to run than you found it.',
        },
      },
    ],
    simpleEnglish: {
      coreIdea: 'Finishing a project like a pro means measuring honestly over 14+ days, sharing a crisp 1-page business report, handing over clean documentation, and naturally presenting the next highest-value step.',
      simplifiedTerms: [
        {
          term: 'Confounding Factor',
          simpleMeaning: 'An outside event (like a holiday flash sale or viral TikTok) that can temporarily distort your test numbers.',
          analogy: 'Trying to tell if your new running shoes made you faster while running downhill with a tailwind.',
        },
        {
          term: 'SOP (Standard Operating Procedure)',
          simpleMeaning: 'A short, step-by-step guide (or 3-minute video) showing the client’s team how to use or update what you built.',
          analogy: 'The quick-start card inside a new gadget box.',
        },
        {
          term: 'Retainer',
          simpleMeaning: 'An ongoing monthly partnership where a client keeps you on board to execute the next wave of improvements every month.',
          analogy: 'Having a regular monthly tune-up instead of a one-time emergency repair.',
        },
      ],
      sectionSummaries: [
        { heading: 'Measure Patiently & Honestly', simpleSummary: 'Wait 14+ days and verify Primary KPI, RPS, Guardrails, and fresh Clarity recordings.' },
        { heading: '1-Page Executive Report & Flat Tests', simpleSummary: 'Summarize diagnosis, fix, results, and next step — and frame flat tests as valuable learnings.' },
        { heading: 'Clean Handoff, Retainer & Case Study', simpleSummary: 'Deliver a changelog + SOP, show Wave 2 backlog opportunities, and ask for a testimonial.' },
        { heading: 'Recap & Try It Yourself', simpleSummary: 'Review the full 5-step job playbook from Day 1 to Handoff.' },
      ],
      keyTakeaway: 'Clear reporting, honest science on flat tests, and a spotless Handoff Pack turn one-time gigs into long-term retainers and glowing referrals.',
    },
    deepDive: {
      title: 'Senior Consultant Playbook: Turning One-Off Projects Into Long-Term Retainers & Referrals',
      overview: 'Technical skill gets you hired once; clear executive communication and reliable handoffs get you rehired for years. Mastering the 1-page report and honest framing of inconclusive tests is the ultimate career multiplier.',
      realWorldScenario: 'After delivering a 1-page Sprint 1 report with a 3-minute Loom walkthrough and a clear Wave 2 backlog, a freelance CRO & Shopify specialist converted a $3,500 one-off audit into an ongoing $4,000/month optimization retainer — even though 1 of their first 2 tests was flat.',
      technicalPlaybook: [
        'Step 1 — Monitor post-launch metrics for at least 14 full days and verify zero tracking regressions.',
        'Step 2 — Watch 10 new Clarity recordings on the updated page to verify qualitative friction vanished.',
        'Step 3 — Compile a 1-page Executive Summary (Diagnosis → Shipped → RPS & Guardrails → Next Step).',
        'Step 4 — Deliver a Handoff Pack with theme changelog, Loom SOP, and prioritized Wave 2 backlog.',
        'Step 5 — Propose Wave 2 continuation and request a 2-sentence testimonial + case study permission.',
      ],
      clientPitchTip: '"Here is your 1-page Sprint 1 recap plus a 3-minute Loom walkthrough. Everything is documented cleanly for your team, and I’ve highlighted the top 2 Wave 2 opportunities whenever you’re ready for the next jump."',
    },
    mistakes: [
      'Calling a test winner after 2 days without waiting a full 14-day business cycle.',
      'Hiding or spinning flat A/B test results instead of presenting the learning and next iteration.',
      'Finishing a project with "It’s live!" instead of a 1-page Executive Report and Handoff Pack.',
    ],
    checklist: [
      'Measured results across 14+ full days with Primary KPI, RPS, and Guardrails checked.',
      'Delivered a 1-page Executive Summary + 3-minute Loom walkthrough.',
      'Provided a clean Handoff Pack (changelog, Loom SOP, Wave 2 backlog) and requested a testimonial.',
    ],
    furtherReading: [
      { title: 'CXL: How to Build a CRO Program & Executive Reports', url: 'https://cxl.com/blog/cro-reporting/' },
      { title: 'Nielsen Norman Group: Communicating UX Research Findings', url: 'https://www.nngroup.com/articles/research-reports/' },
    ],
  },
];

export default LESSONS;

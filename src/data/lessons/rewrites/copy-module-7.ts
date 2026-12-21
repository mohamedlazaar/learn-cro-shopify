import { Lesson } from '../../../types/curriculum';

const LESSONS: Lesson[] = [
  {
    id: 'copy-m7-l1',
    moduleId: 'copy-module-7',
    slug: 'email-subject-lines-preview-text-and-story-emails',
    title: 'Subject Lines, Preview Text & Storytelling Emails That Earn Clicks',
    estimatedMinutes: 50,
    objectives: [
      'Write clear, mobile-ready Inbox Envelopes (From Name + Subject Line + Preview Text) that work well with AI inbox summaries',
      'Structure engaging emails using the 5-step Micro-Story arc (Hook, Story, Lesson, Pivot, CTA + P.S.)',
      'Measure email performance with reliable metrics like CTR, CTOR, and Revenue Per Recipient instead of inflated open rates',
      'Follow modern Gmail, Yahoo, and Microsoft Outlook sender rules so your emails reach the inbox instead of Spam',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `Open your phone right now and look at your email inbox. Your marketing email is not just competing against other stores. It is sitting right next to texts from friends, shipping alerts, and urgent work messages.

Most people spend less than two seconds deciding whether to open or delete an email. That means you have to win two tiny battles in order: first, earn the **tap** in the inbox; second, earn the **click** inside the email.

**The Magazine Cover Analogy:** Think of your email like a magazine on a crowded airport shelf.
- Your **From Name** (who sent it), **Subject Line** (the title), and **Preview Text** (the short line beside or under the subject) are the **magazine cover**. Their only job is to make someone pick it up.
- Your **email body** is the **first page**. Its job is not to tell your company's entire life story. Its job is to tell one sharp story and point the reader to **one clear link** (your **CTA**, or Call to Action).

When beginners write emails, they cram five offers, ten links, and giant walls of text into one message. Readers feel overwhelmed and hit delete. Great email copywriters follow the **Rule of One**: one reader, one big idea, and one clear action per email.`,
        callout: {
          type: 'note',
          text: 'Your email does not need to close the entire sale inside the inbox. Its job is to earn the click to your landing page or product page, where the full offer lives.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'In the Magazine Cover Analogy, what is the main job of your email body?',
          options: [
            'To list every product in your store so the reader has plenty of choices.',
            'To share one clear idea or story and guide the reader to one primary Call to Action (CTA) link.',
            'To repeat the subject line three times so spam filters trust the email.',
            'To replace your product page so the shopper never needs to visit your website.',
          ],
          correctIndex: 1,
          explanation: 'Following the Rule of One keeps the reader focused. One clear idea leading to one unmistakable CTA earns far more clicks than a cluttered menu of five unrelated links.',
          hint: 'Think about what happens when a reader sees five different buttons in a short email.',
        },
      },
      {
        heading: 'The Inbox Envelope in the AI Summary Era',
        body: `The **Inbox Envelope** has three parts: the **From Name**, the **Subject Line**, and the **Preview Text** (also called the **preheader**, the snippet shown next to or under the subject line).

On mobile phones, screens cut off long subject lines quickly. Aim for **30 to 50 characters** (about 4 to 7 words), and put your strongest hook in the **first 30 characters** so it never gets chopped off.

**What changed recently: AI Inbox Summaries.** Starting with Apple Intelligence on iOS 18+ devices (and similar tools in other apps), Apple Mail can replace your custom preview text with a short **AI-generated summary** pulled from the live text of your email body. Apple Mail also sorts messages into tabs (*Primary, Transactions, Updates, Promotions*).

Does that mean preview text is dead? **No.** Gmail, Outlook, desktop apps, and older phones still show your custom preview text. Here is how to win in both worlds:
1. **Always write custom preview text** so readers never see ugly default text like *"View this email in your browser."*
2. **Align your Subject Line, Preview Text, and first 2 lines of body copy.** If your body copy matches your subject line clearly, an AI summary will describe your email accurately instead of spoiling a joke or confusing the reader.
3. **Never hide your offer inside an image.** AI summarizers and screen readers read **live HTML text**, not text baked into a JPEG or PNG banner.

**Worked Example — Before vs. After Inbox Envelope (Cooling Bedsheet Brand):**
- **Before (Weak & Vague):**
  - *From:* BreezeSleep Store
  - *Subject (56 chars):* Check out our new summer collection and huge savings now! *(gets cut off on mobile)*
  - *Preview:* View this email in your browser | Unsubscribe
- **After (Sharp, Mobile-First & AI-Safe):**
  - *From:* Maya from BreezeSleep
  - *Subject (37 chars):* Sleep 7 degrees cooler tonight
  - *Preview (46 chars):* No more 3 a.m. night sweats (100-night trial).
  - *First line of body:* Tired of kicking off your blanket at 3 a.m.? Our bamboo-weave sheets pull heat away in 60 seconds—try them risk-free for 100 nights.`,
        code: `<!-- Clean hidden preheader HTML (safe for Gmail/Outlook, paired with aligned body text for Apple AI) -->
<div style="display:none; max-height:0; overflow:hidden; mso-hide:all;">
  No more 3 a.m. night sweats (100-night trial).
</div>
<!-- Live body text starts immediately with the same clear benefit -->
<p>Tired of kicking off your blanket at 3 a.m.? Our bamboo-weave sheets pull heat away in 60 seconds.</p>`,
        language: 'html',
        callout: {
          type: 'warning',
          text: 'Never use fake clickbait like "Re: Your Invoice" or "Fwd: Urgent" when there is no invoice. It tricks people once, then triggers spam complaints that hurt every future email you send.',
        },
        practice: {
          type: 'scenario',
          question: 'A skincare brand sends an email whose entire offer ("20% off Vitamin C Serum ends tonight") is inside a single big PNG image banner. Why is this risky in modern inboxes?',
          options: [
            'Most email apps refuse to display PNG images altogether.',
            'Apple Intelligence AI summaries, spam filters, and screen readers rely on live text—so an image-only email can produce a broken summary, hurt accessibility, and look empty if images are blocked.',
            'PNG images automatically trigger Gmail to delete the subscriber from your list.',
            'Live text is only allowed in plain-text personal emails, not marketing emails.',
          ],
          correctIndex: 1,
          explanation: 'AI summarizers and assistive screen readers parse live HTML text. Putting your key message only inside an image means the AI cannot summarize your offer accurately and many readers see a blank box.',
          hint: 'Think about what an AI model or screen reader actually reads inside an email.',
        },
      },
      {
        heading: 'The Micro-Story Email: Hook -> Story -> Lesson -> Pivot -> CTA',
        body: `If every email you send screams *"BUY NOW! 20% OFF!"*, subscribers quickly learn to ignore you. The best email copywriters earn clicks by sharing a short, human story that connects naturally to the product.

Use the **5-Beat Micro-Story Framework** (120 to 200 words total):
1. **Line 1 Hook (under 10 words):** Drop straight into a relatable moment. No *"Hope you're having a great week!"*
2. **Micro-Story (3 to 5 short lines):** Describe a real customer moment, a founder mistake, or an everyday frustration. Keep every paragraph to **1 to 3 lines** so it is easy to scan on a phone.
3. **The Lesson (1 to 2 lines):** Share one useful takeaway the reader can use right away.
4. **The Smooth Pivot (1 to 2 lines):** Bridge naturally from the lesson to your product (*"That exact problem is why we designed..."*).
5. **One Clear CTA + P.S.:** Give one unmistakable button or link. Then add a **P.S.** (postscript) at the bottom. Skimmers often scroll straight to the signature, so your P.S. is prime space to repeat the main benefit, guarantee, and CTA link.

**Worked Example — Before vs. After (Specialty Coffee Brand):**
- **Before (Generic Promo Blast):**
  *"Hi there! We are excited to announce our RoastMaster Pour-Over Kit is on sale. It has a stainless steel burr grinder, a gooseneck kettle, and a glass carafe. Click here to shop coffee, click here for mugs, or click here for our blog!"*
- **After (5-Beat Micro-Story Email):**
  - **Hook:** *I threw away \$90 of "fancy" coffee last month.*
  - **Story:** *Not because the beans were bad. Because I used a \$15 blade grinder. Blade grinders chop beans into uneven chunks—half dust, half boulders. The dust tastes bitter. The boulders taste sour.*
  - **Lesson:** *Even-sized grounds matter more than expensive beans.*
  - **Pivot:** *That is why our RoastMaster Kit pairs a ceramic burr grinder with a 2-minute pour-over guide—so every cup tastes like your favorite cafe.*
  - **CTA:** **[See the RoastMaster Kit ->]**
  - **P.S.:** *Not sure if pour-over is for you? Try the kit for 30 mornings. If you don't love your first cup, send it back for a full refund. [Claim your 30-day trial here ->]*`,
        callout: {
          type: 'tip',
          text: 'Write like you are emailing one friend at a coffee shop. Read your draft out loud—if a sentence sounds stiff or makes you run out of breath, cut it in half.',
        },
        practice: {
          type: 'scenario',
          question: 'Why do experienced direct-response email writers almost always include a P.S. with a link at the end of a promotional email?',
          options: [
            'Because email service providers require a P.S. to pass DMARC checks.',
            'Because skimmers often scroll straight to the bottom—so a P.S. lets you restate the core benefit, guarantee, or deadline with a clear CTA link.',
            'Because adding a P.S. guarantees the email lands in the Primary tab.',
            'Because the P.S. is the only section that appears in mobile preview text.',
          ],
          correctIndex: 1,
          explanation: 'Many busy readers scan the opening line, then jump straight to the signature and P.S. Putting your offer summary, risk reversal, and link in the P.S. captures those skimmers.',
          hint: 'Think about how you personally skim a long email on your phone.',
        },
      },
      {
        heading: 'Measuring What Actually Matters (Beyond Open Rates)',
        body: `For years, marketers judged subject lines by **Open Rate** (the percentage of people who opened the email). Today, Open Rate is a broken compass.

Why? Two reasons:
1. **Apple Mail Privacy Protection (MPP):** Apple pre-loads email tracking pixels on its own servers, making emails look "opened" even when the subscriber never tapped them.
2. **Zero-Click AI Summaries:** A reader can see your offer inside an AI preview banner and act—or ignore it—without ever triggering an open pixel.

Instead of trusting Open Rate alone, track three **downstream metrics** (actions people actually take):
- **CTR (Click-Through Rate):** \`(Unique Clicks ÷ Delivered Emails) × 100\`. Industry averages for standard broadcast campaigns sit around **1.5% to 2.5%**, while automated flows often reach **5% to 6%+**.
- **CTOR (Click-to-Open Rate):** \`(Unique Clicks ÷ Unique Opens) × 100\`. Useful for comparing how well your *body copy* earns clicks among people who opened, though still affected by MPP.
- **RPR (Revenue Per Recipient):** \`Total Attributed Revenue ÷ Delivered Emails\`. This tells you how much money each delivered email earned.

**Worked Example (Illustrative A/B Test Math):**
Suppose you send a promo email to **10,000 delivered subscribers** (5,000 get Version A, 5,000 get Version B):
- **Version A (Clickbait subject: "URGENT: Don't miss this"):**
  - Reported Opens: 2,400 (48%) | Unique Clicks: **75** (CTR = **1.5%**) | Orders: 6 at \$60 AOV = **\$360** (RPR = **\$0.072**) | Spam complaints: 18 (0.36% — danger zone!).
- **Version B (Clear benefit subject: "Fix bitter morning coffee in 2 min"):**
  - Reported Opens: 2,000 (40%) | Unique Clicks: **150** (CTR = **3.0%**) | Orders: 15 at \$60 AOV = **\$900** (RPR = **\$0.18** ) | Spam complaints: 2 (0.04% — healthy!).

Version B had a *lower* reported open rate, yet earned **2.5× more revenue** and kept your sender reputation safe.`,
        callout: {
          type: 'note',
          text: 'Litmus research shows a helpful habit: many subscribers check and triage emails on mobile, but desktop users often click at roughly double the rate of mobile users. Make your email easy to read on phones AND clean on desktop.',
        },
        practice: {
          type: 'calculation',
          question: 'You send a campaign to 8,000 delivered subscribers. It gets 200 unique clicks and generates 20 orders with an average order value (AOV) of $50. What are your CTR and Revenue Per Recipient (RPR)?',
          options: [
            'CTR = 2.5% and RPR = $0.125',
            'CTR = 4.0% and RPR = $0.25',
            'CTR = 2.5% and RPR = $1.25',
            'CTR = 0.25% and RPR = $0.125',
          ],
          correctIndex: 0,
          explanation: 'CTR = (200 ÷ 8,000) × 100 = 2.5%. Total revenue = 20 × $50 = $1,000. RPR = $1,000 ÷ 8,000 = $0.125 per delivered email.',
          hint: 'Divide unique clicks by delivered emails for CTR, and divide total revenue (orders × AOV) by delivered emails for RPR.',
        },
      },
      {
        heading: 'How the Pros Protect Deliverability (And Avoid Spam Traps)',
        body: `Even the greatest copy in the world earns **\$0** if it lands in the Spam folder. **Deliverability** is your ability to land in the subscriber's inbox instead of Spam or getting blocked.

Since 2024–2025, **Google (Gmail)**, **Yahoo**, and **Microsoft (Outlook.com, enforced May 2025)** enforce strict global rules—especially for **bulk senders** (sending **5,000+ emails per day** to personal consumer accounts like \`@gmail.com\` or \`@outlook.com\`):
1. **Domain Authentication (SPF, DKIM, DMARC):** These are DNS (Domain Name System) security records that prove your **ESP** (Email Service Provider, like Klaviyo, Mailchimp, or Shopify Email) is truly allowed to send from your domain—not a scammer spoofing you.
2. **One-Click Unsubscribe (RFC 8058):** Marketing emails must include one-click unsubscribe headers so inbox apps show an easy "Unsubscribe" button, and opt-outs must be honored within **2 days (48 hours)**.
3. **Spam Complaint Ceiling:** Keep your spam complaint rate (tracked in **Google Postmaster Tools**) **below 0.10%** (less than 1 complaint per 1,000 emails). Hitting **0.30% or higher** triggers throttling or inbox blocks.

**4 Common Copywriting Traps That Hurt Deliverability:**
- **Hiding the unsubscribe link** in tiny light-gray text. If people cannot find "Unsubscribe," they click "Report Spam" instead—which hurts you far worse!
- **Sending to dead contacts** who haven't clicked or engaged in 6+ months.
- **Over-designed, image-heavy templates** with almost no live text.
- **Misleading subject lines** that break the promise made in the inbox.`,
        callout: {
          type: 'warning',
          text: 'Never fear unsubscribes—fear spam complaints. A clean, visible unsubscribe link protects your domain reputation and keeps your spam rate safely below 0.10%.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Under Gmail and Yahoo bulk sender guidelines, what spam complaint rate should you stay below—and what is the hard ceiling you must never reach?',
          options: [
            'Stay below 1.0%, with a hard ceiling of 5.0%.',
            'Stay below 0.10%, with a hard ceiling of 0.30%.',
            'Stay below 0.50%, with a hard ceiling of 2.0%.',
            'Spam complaint rates do not matter as long as your open rate is above 30%.',
          ],
          correctIndex: 1,
          explanation: 'Google and Yahoo require senders to keep spam complaint rates well below 0.10% and never reach 0.30% or higher, or mailbox providers will throttle or block your mail.',
          hint: 'It is a very small fraction of 1%—less than 1 to 3 complaints per 1,000 emails.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Here is everything you need to remember from this lesson:
- **Win the Inbox Envelope first:** Keep subject lines to 30–50 characters (hook in the first 30), write custom preview text, and align both with the opening two lines of live body text so Apple AI summaries stay accurate.
- **Follow the Rule of One + Micro-Story Arc:** Hook -> Micro-Story -> Lesson -> Pivot -> One Clear CTA + P.S. Keep paragraphs to 1–3 lines for mobile readers.
- **Track real actions, not vanity opens:** Because Apple MPP and AI summaries distort open rates, judge winners by **CTR**, **CTOR**, and **RPR**.
- **Protect deliverability:** Make sure SPF, DKIM, DMARC, and one-click unsubscribe are active, keep your unsubscribe link easy to spot, and keep spam complaints below **0.10%**.

**Try It Yourself (10-Minute Practice Task):**
Open your own inbox and pick one boring promotional email from a brand you know. Rewrite it in a doc with:
1. A new **Subject Line** (under 45 characters) + matching **Preview Text** (under 60 characters).
2. A **120-to-180-word Micro-Story email** using the 5 beats (Hook, Story, Lesson, Pivot, 1 CTA).
3. A **P.S.** that restates the main benefit, adds risk reversal (like a trial or guarantee), and repeats the CTA link.`,
        practice: {
          type: 'scenario',
          question: 'You are reviewing a junior copywriter’s draft email before sending it to 25,000 subscribers. It has a 78-character subject line, default "View in browser" preview text, 4 different product links, and no P.S. What should you fix FIRST?',
          options: [
            'Add 3 more product links so every subscriber finds something they like.',
            'Trim the subject line under 45 characters, write aligned custom preview text, focus the email on ONE offer/CTA, and add a clear P.S. with the main link.',
            'Turn the entire email into a single large PNG image so the font looks nicer.',
            'Change the subject line to "Re: Your Order" to force more opens.',
          ],
          correctIndex: 1,
          explanation: 'Fixing the Inbox Envelope (short subject + custom preview text) earns the open, and applying the Rule of One + a strong P.S. turns readers into clickers without hurting deliverability.',
          hint: 'Apply the Inbox Envelope rules and the Rule of One together.',
        },
      },
    ],
    visualExample: {
      id: 'vis-copy-m7-l1',
      badge: 'Inbox Envelope + Micro-Story Rewrite',
      title: 'Generic Promo Blast vs. Aligned Envelope + Micro-Story Email',
      brandScenario: 'RoastMaster (DTC specialty coffee gear, $79 pour-over kit, 25,000-subscriber list)',
      hypothesis: 'Replacing a cluttered multi-link promo blast with a mobile-first subject/preview pair and a single-CTA Micro-Story email with a P.S. will double click-through rate and cut spam complaints.',
      visualType: 'copywriting',
      metrics: [
        { label: 'Click-Through Rate (CTR)', before: '1.4%', after: '3.1%', lift: '+121% (illustrative)', isPositive: true },
        { label: 'Revenue Per Recipient (RPR)', before: '$0.08', after: '$0.19', lift: '+138% (illustrative)', isPositive: true },
        { label: 'Spam Complaint Rate', before: '0.24%', after: '0.04%', lift: '-83% (illustrative)', isPositive: true },
      ],
      baseline: {
        title: 'Generic Multi-Link Promo Blast',
        tag: 'Before',
        description: 'Truncated subject line, broken default preheader, dense text, and 4 competing links.',
        elements: [
          { label: 'Subject: Check out our huge fall coffee gear sale and new arrivals today!', subtext: '69 chars — gets cut off on mobile', type: 'alert', variant: 'danger' },
          { label: 'Preview: View this email in your browser | Manage preferences', subtext: 'Wasted inbox real estate', type: 'text', variant: 'warning' },
          { label: 'Body: 4 unrelated links (Grinders, Mugs, Beans, Blog)', subtext: 'Violates the Rule of One', type: 'pill', variant: 'neutral' },
          { label: 'Footer: No P.S., tiny low-contrast unsubscribe link', subtext: 'Triggers spam complaints', type: 'text', variant: 'danger' },
        ],
        critiqueOrBenefits: [
          'Key benefit is cut off past character 40 on mobile screens.',
          'Default preheader wastes half the inbox preview space.',
          'Four competing links create decision paralysis and low CTR.',
        ],
      },
      optimized: {
        title: 'Aligned Envelope + 5-Beat Micro-Story',
        tag: 'After',
        description: '36-char hook, aligned preview + live opening line for AI summaries, 1 story, 1 CTA, and a clear P.S.',
        elements: [
          { label: 'Subject: Fix bitter morning coffee in 2 min', subtext: '34 chars — full hook visible on mobile', type: 'badge', variant: 'success', highlight: true },
          { label: 'Preview: Why a $15 blade grinder ruins great beans.', subtext: 'Aligned with opening body text for AI summaries', type: 'text', variant: 'info' },
          { label: 'Body: 150-word Micro-Story -> 1 Button ("See the Pour-Over Kit")', subtext: 'Short 1–3 line mobile paragraphs', type: 'button', variant: 'primary', highlight: true },
          { label: 'P.S.: 30-morning guarantee + repeat CTA + clear Unsubscribe', subtext: 'Captures skimmers & protects deliverability', type: 'pill', variant: 'success' },
        ],
        critiqueOrBenefits: [
          'Subject, preview text, and opening line tell one clear story for humans and AI summarizers.',
          'Single CTA removes friction and lifts clicks.',
          'P.S. captures skimmers with a risk-free 30-morning trial.',
        ],
      },
      keyTakeaways: [
        'Keep subject lines between 30 and 50 characters and front-load the hook in the first 30.',
        'Always align Subject + Preview Text + opening live body text so AI summaries never confuse readers.',
        'Use the Rule of One and a high-leverage P.S. to turn skimmers into clickers.',
      ],
      developerNotes: 'Use a clean hidden preheader div paired with live HTML body text (never image-only emails). Verify SPF, DKIM, DMARC, and RFC 8058 List-Unsubscribe-Post headers in your ESP before scaling sends.',
    },
    deepDive: {
      title: 'Engineering High-Click Emails for Modern AI-Filtered Inboxes',
      overview: 'Between Apple Mail Privacy Protection (MPP), Apple Intelligence inbox summaries, and strict Gmail/Yahoo/Microsoft bulk sender enforcement, email copywriting is now both a persuasion craft and a deliverability discipline.',
      realWorldScenario: 'A DTC apparel brand with 120,000 subscribers noticed its campaign CTR had fallen from 2.4% to 1.1%, while Google Postmaster Tools showed spam complaints creeping toward 0.25%. Their emails were 90% graphic banners with clever, vague subject lines ("You will not believe this...") and 6 category links.',
      technicalPlaybook: [
        'Audit DNS authentication (SPF, 2048-bit DKIM, and DMARC) and confirm RFC 8058 one-click unsubscribe headers are firing cleanly in Gmail and Yahoo.',
        'Switch from image-only promos to hybrid live-HTML templates (at least 60% live text) so Apple Intelligence summaries and screen readers parse the core offer accurately.',
        'Enforce a strict Envelope QA checklist: From Name with a human touch, 30–50 char subject line, custom preview text, and matching first 2 lines of body copy.',
        'Rewrite weekly campaigns using the 5-Beat Micro-Story structure with one primary CTA and a P.S. restating the guarantee or deadline.',
        'Evaluate every A/B test on Click-Through Rate (CTR) and Revenue Per Recipient (RPR) over 48 hours—never on MPP-inflated open rates.',
      ],
      clientPitchTip: 'Show the client their last 5 campaigns on a real iPhone screen. Point out truncated subject lines, broken preview text, and competing links—then propose a 2-week A/B test pitting their current promo template against a single-CTA Micro-Story email measured strictly on CTR and RPR.',
    },
    mistakes: [
      'Leaving default "View this email in your browser" text in the preview slot or relying on image-only banners that AI summaries cannot read.',
      'Cramming 5 different links and 3 unrelated offers into one email, breaking the Rule of One.',
      'Judging subject line A/B tests by Open Rate instead of Click-Through Rate (CTR) and Revenue Per Recipient (RPR).',
    ],
    checklist: [
      'Subject line is 30–50 characters (strongest hook in the first 30) with aligned custom preview text and matching live opening lines.',
      'Email follows the 1-Email = 1-Goal rule with short 1–3 line mobile-friendly paragraphs.',
      'Included a clear P.S. restating the main benefit, guarantee/deadline, and primary CTA link.',
      'Verified visible unsubscribe link and active SPF, DKIM, DMARC, and one-click unsubscribe headers.',
    ],
    furtherReading: [
      { title: 'Really Good Emails (Curated Swipe Library)', url: 'https://reallygoodemails.com/' },
      { title: 'Litmus: The Ultimate Guide to Preview Text Support', url: 'https://www.litmus.com/blog/the-ultimate-guide-to-preview-text-support' },
      { title: 'Google Workspace Admin Help: Email Sender Guidelines', url: 'https://support.google.com/a/answer/81126' },
    ],
    simpleEnglish: {
      coreIdea: 'Great emails win two quick steps: a clear, mobile-ready subject and preview earn the tap, and one short story with one link earns the click—while clean sender habits keep you out of Spam.',
      simplifiedTerms: [
        {
          term: 'Inbox Envelope',
          simpleMeaning: 'The three things a reader sees before opening: From Name, Subject Line, and Preview Text.',
          analogy: 'Like the cover of a magazine on a crowded store shelf.',
        },
        {
          term: 'Apple Mail Privacy Protection (MPP)',
          simpleMeaning: 'An Apple privacy feature that pre-loads emails automatically, making open rates look higher than they really are.',
          analogy: 'Like a store door counter that clicks every time someone walks past the window, even if they never step inside.',
        },
        {
          term: 'Revenue Per Recipient (RPR)',
          simpleMeaning: 'The average amount of sales earned for each delivered email.',
          analogy: 'If you hand out 1,000 flyers and make $200 in sales, each flyer earned $0.20.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Your email competes with friends and work alerts, so stick to one idea and one link.' },
        { heading: 'The Inbox Envelope in the AI Summary Era', simpleSummary: 'Keep subjects short (30–50 chars), write custom preview text, and match your opening live text for AI summaries.' },
        { heading: 'The Micro-Story Email: Hook -> Story -> Lesson -> Pivot -> CTA', simpleSummary: 'Tell a short, human story that leads smoothly to one CTA and a skimmer-friendly P.S.' },
        { heading: 'Measuring What Actually Matters (Beyond Open Rates)', simpleSummary: 'Ignore inflated open rates and measure real clicks (CTR) and sales per email (RPR).' },
        { heading: 'How the Pros Protect Deliverability (And Avoid Spam Traps)', simpleSummary: 'Authenticate your domain (SPF/DKIM/DMARC), make unsubscribing easy, and keep spam complaints under 0.10%.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Practice by rewriting one real promo email into a tight envelope, a 150-word story, and a strong P.S.' },
      ],
      keyTakeaway: 'Write for one person, align your subject, preview, and opening lines, use one clear CTA + P.S., and measure success by clicks and revenue—not open rates.',
    },
  },
  {
    id: 'copy-m7-l2',
    moduleId: 'copy-module-7',
    slug: 'automated-email-flows-welcome-abandoned-cart-launch',
    title: 'Revenue-Driving Automated Flows: Welcome, Abandoned Cart & Launch Sequences',
    estimatedMinutes: 50,
    objectives: [
      'Architect a 4-email Welcome Sequence that turns brand-new subscribers into first-time buyers',
      'Write a 3-email Abandoned Cart flow that protects profit margins by solving objections before offering a discount',
      'Plan a 4-day Launch or Promotional sequence that drives strong sales without burning out your list',
      'Configure essential flow filters (exit conditions, Smart Sending, and cart vs. checkout triggers) so shoppers never get annoyed',
    ],
    sections: [
      {
        heading: 'The big idea in plain English',
        body: `In email marketing, there are two types of emails:
1. **Campaigns:** One-time emails you send to a whole list or segment at once (like a Friday newsletter or holiday sale).
2. **Automated Flows (Lifecycle Sequences):** Emails triggered automatically by what a specific person just did—like signing up for your list or leaving an item in their cart.

According to Klaviyo's ecommerce benchmarks, **automated flows generate roughly 41% of total email revenue from only about 5% of total email sends**. Why do flows perform so much better than campaigns? **Timing and intent.**

**The Helpful Store Associate Analogy:**
- A **campaign** is like standing outside a mall shouting into a megaphone. A few people happen to want what you are selling right now; most walk right past.
- An **automated flow** is like a friendly store associate who walks up the exact second a shopper picks up a jacket and says, *"Need a medium? It comes with free exchanges."*

When you write three core sequences well—your **Welcome Sequence**, **Abandoned Cart Flow**, and **Launch Sequence**—your store earns steady revenue every day while you sleep.`,
        callout: {
          type: 'note',
          text: 'Klaviyo benchmark data shows Abandoned Cart flows average around $6.77 in Revenue Per Recipient (with top 10% brands reaching $13.70+), while Welcome Series flows average around $5.75 RPR—many times higher than standard broadcast campaigns.',
        },
        practice: {
          type: 'multiple-choice',
          question: 'Why do automated email flows typically generate far higher Revenue Per Recipient (RPR) than one-time broadcast campaigns?',
          options: [
            'Because automated flows are sent to 10 times more people every week.',
            'Because flows are triggered by real-time shopper behavior (like signing up or abandoning a cart), reaching people at peak buying intent.',
            'Because inbox providers automatically place every automated flow in the Primary tab.',
            'Because automated flows always include a 50% discount code.',
          ],
          correctIndex: 1,
          explanation: 'Automated flows match the exact moment a subscriber is thinking about your brand or product, making the message far more relevant than a generic blast.',
          hint: 'Think about the difference between shouting into a megaphone and helping a shopper who just picked up an item.',
        },
      },
      {
        heading: 'The 4-Part Welcome Sequence: Turning New Subscribers into First-Time Buyers',
        body: `Your **Welcome Sequence** runs right after someone joins your list (for example, via a popup or lead magnet). Curiosity is at its highest right now—welcome flows often see **~6.5% click rates** and strong early engagement. Do not waste that moment on a lazy *"Thanks for subscribing!"* email.

Build a **4-email Welcome Sequence** that earns trust step by step:
1. **Email 1 (Immediate): Deliver + Quick Win + Reply Prompt**
   Deliver the promised discount code or guide right away. State your **UVP** (Unique Value Proposition—why you are different) in 2–3 lines. Ask a simple question inviting a reply (replies signal Gmail and Outlook that readers want your emails).
2. **Email 2 (Day 2): Origin Story & Unique Mechanism**
   Explain *why* your brand exists using "Old Way vs. New Way." Show the **Unique Mechanism** (the specific feature or method that makes your product work better).
3. **Email 3 (Day 4): Social Proof & #1 Objection Crusher**
   Tackle the biggest doubt from your **VoC** (Voice of Customer—real customer reviews and support tickets) and back it up with 2–3 real customer quotes.
4. **Email 4 (Day 6): Soft-to-Direct Offer + Risk Reversal**
   Remind non-buyers of their welcome perk (if you offered one), highlight your guarantee, and give one clear CTA to shop.

**Worked Example — 4-Email Welcome Blueprint (Home Espresso Brand "CremaCraft"):**
- **Email 1 (Immediate):** *Subject:* Your 10% code + 2-min brew guide | *Body:* Here is code \`FIRSTCUP10\`. We built CremaCraft so busy mornings taste like Rome without a \$1,500 machine. Hit reply: do you drink espresso straight or with milk?
- **Email 2 (Day 2):** *Subject:* Why home espresso usually tastes sour | *Body:* Most cheap machines drop water temperature mid-shot (Old Way). Our dual-thermoblock holds 93°C steady from first drop to last (Unique Mechanism).
- **Email 3 (Day 4):** *Subject:* "I thought espresso was too hard..." | *Body:* Feature 3 beginner customer reviews showing they pulled cafe-quality shots on Day 1.
- **Email 4 (Day 6):** *Subject:* Your 10% welcome code expires tonight | *Body:* Remind non-buyers of \`FIRSTCUP10\` + 60-day at-home trial + single "Build Your Espresso Kit" CTA.`,
        callout: {
          type: 'tip',
          text: 'Always add a Flow Filter so anyone who buys after Email 1 or Email 2 exits the Welcome Sequence automatically. Never send "Use your first-order code!" to someone who already bought.',
        },
        practice: {
          type: 'scenario',
          question: 'A new subscriber signs up for a 10% off popup on your store. What should Email #1 of your Welcome Sequence do?',
          options: [
            'Wait 48 hours so you do not seem too eager, then share a 1,500-word founder biography.',
            'Send immediately with the promised 10% code, a short 2–3 line reminder of your core value, one clear Shop CTA, and a friendly question inviting a reply.',
            'Skip the 10% code and ask them to follow you on five social media channels first.',
            'Pitch 12 unrelated product collections so they can browse everything you sell.',
          ],
          correctIndex: 1,
          explanation: 'Email #1 must immediately fulfill the exact promise that got them to sign up while excitement is highest, reinforce why you are different, and encourage early engagement.',
          hint: 'What is the subscriber checking their inbox for 30 seconds after typing in their email?',
        },
      },
      {
        heading: 'The 3-Email Abandoned Cart Flow (Without Destroying Profit Margins)',
        body: `Roughly 7 out of 10 online shopping carts are abandoned before checkout. Most brands panic and fire off *"HERE IS 15% OFF!"* 30 minutes later. That is a costly trap:
1. Many shoppers simply got distracted by a phone call or a kid—they would have bought at **full price**.
2. Savvy shoppers quickly learn to abandon carts on purpose just to farm coupon codes.

Instead, sequence your **Abandoned Cart Flow** by **psychology first, discount last**:
- **Email 1 (1 to 2 Hours After Abandonment): Helpful Reminder (NO Discount)**
  Warm, zero-pressure tone. Show the exact product left behind + direct return-to-cart link + *"Have a quick question about sizing or shipping? Just hit reply."*
- **Email 2 (24 Hours): Objection Crusher + Social Proof (Still NO Discount)**
  Address the top 2 buying fears (shipping speed, fit, quality, returns) + 2 vivid customer reviews + your guarantee.
- **Email 3 (48 to 72 Hours): Final Nudge / Optional Small Incentive**
  Only now—for true holdouts—offer a time-bound perk (like free shipping or 10% off for first-time buyers only) with a real 24-hour expiration.

**Worked Example — Margin Math (Illustrative Example):**
Imagine **1,000 abandoned carts** at **\$100 AOV** (Average Order Value):
- **Strategy A (15% off in Email 1):** Recovers 60 orders, ALL discounted to \$85 -> **\$5,100 revenue** (you gave away **\$900** in unnecessary discounts).
- **Strategy B (Psychology First, 10% off in Email 3 only):**
  - Email 1 (No discount) recovers 25 full-price orders = **\$2,500**
  - Email 2 (Proof, no discount) recovers 15 full-price orders = **\$1,500**
  - Email 3 (10% off = \$90) recovers 20 holdout orders = **\$1,800**
  - Total: 60 orders -> **\$5,800 revenue**. Same 60 orders, **\$700 more profit kept in your pocket!**`,
        callout: {
          type: 'tip',
          text: 'Test a plain-text "Founder Check-In" for Email #2 ("Hey, saw you left the Merino Hoodie in your cart — did you have a quick question about sizing? Just hit reply!"). It feels personal and often beats glossy HTML promos.',
        },
        practice: {
          type: 'calculation',
          question: 'Using the illustrative scenario of 1,000 abandoned carts at $100 AOV: if Email 1 recovers 20 full-price orders, Email 2 recovers 10 full-price orders, and Email 3 (10% off) recovers 20 orders, how much total revenue does the flow generate?',
          options: [
            '$4,500',
            '$4,800',
            '$5,000',
            '$4,200',
          ],
          correctIndex: 1,
          explanation: 'Email 1: 20 × $100 = $2,000. Email 2: 10 × $100 = $1,000. Email 3 (10% off = $90): 20 × $90 = $1,800. Total = $2,000 + $1,000 + $1,800 = $4,800.',
          hint: 'Calculate full-price orders ($100 each) for Emails 1 and 2, and discounted orders ($90 each) for Email 3, then add them up.',
        },
      },
      {
        heading: 'The 4-Day Launch & Promo Sequence (High Sales, Low Burnout)',
        body: `Whether you are launching a new product or running a seasonal sale (like Black Friday), sending just **one** announcement email leaves most of your revenue on the table. People are busy and miss emails.

On the other hand, blasting *"BUY NOW!"* twice a day for two weeks spikes unsubscribes and spam complaints. The sweet spot is a focused **4-Day Launch Sequence** where every email has a **different psychological angle** and **buyers are automatically excluded** from the remaining promo emails.

**Worked Example — 4-Day Product Launch Calendar:**`,
        code: `// 4-Day Launch / Promo Sequence Blueprint (Always exclude anyone who already bought!)

Day 1 (Morning)  — Angle: Curiosity & Early Access (VIPs / Waitlist)
  Subject: "Early access is open (24 hrs only)"
  Job: Reward your warmest subscribers first and build early momentum.

Day 2 (Morning)  — Angle: Problem -> Unique Mechanism + Full Reveal
  Subject: "We spent 14 months fixing leaky travel mugs"
  Job: Tell the origin story, show how it works, and link to the launch page.

Day 3 (Afternoon)— Angle: Social Proof + Top 3 FAQs / Objections
  Subject: "Will it fit in a car cupholder? (+ 2 other Qs)"
  Job: Remove practical doubts using real tester quotes and clear answers.

Day 4 (Morning)  — Angle: Reminder + Guarantee (Non-Buyers Only)
  Subject: "Launch bonus ends tonight at midnight"
  Job: Summarize the offer + risk-reversal guarantee for fence-sitters.

Day 4 (Evening)  — Angle: Final 3-Hour Plain-Text Nudge (Engaged Non-Buyers Only)
  Subject: "closing at midnight (quick reminder)"
  Job: Short 4-line personal note. Send ONLY to people who clicked/engaged & didn't buy.`,
        language: 'markdown',
        callout: {
          type: 'warning',
          text: 'Only use real deadlines. If you say a bonus or discount ends at midnight, actually close it at midnight. Fake urgency destroys trust permanently.',
        },
        practice: {
          type: 'scenario',
          question: 'On Day 4 evening of a 4-day product launch, who should receive the final "3 hours left" reminder email?',
          options: [
            'Everyone on your entire email list, including people who already bought on Day 1.',
            'Only non-buyers (ideally engaged non-buyers who showed interest), excluding everyone who already purchased.',
            'Only people who unsubscribed earlier in the week.',
            'Only people who have never opened an email from your brand in the past year.',
          ],
          correctIndex: 1,
          explanation: 'Excluding buyers prevents annoying your happiest customers, and targeting engaged non-buyers captures last-minute sales while keeping spam complaints low.',
          hint: 'Think about how you would feel getting a "Last chance to buy!" email two days after you already bought the item.',
        },
      },
      {
        heading: 'Common Traps (And Flow Hygiene Rules Pros Never Skip)',
        body: `Even brilliant copy fails if your automation rules are sloppy. Before turning any flow live in an ESP like Klaviyo or Shopify Email, pros check four hygiene rules:

1. **Always Set Exit Conditions (Flow Filters):** Every Welcome, Abandoned Cart, and Launch flow needs a filter: *"Has Placed Order zero times since starting this flow."* The moment someone buys, they should stop getting "buy now" reminders and move into a Post-Purchase Thank-You flow.
2. **Know Cart Abandonment vs. Checkout Abandonment:** On Shopify, **Added to Cart** (a shopper put an item in their bag but never started checkout) is different from **Started Checkout** (they entered their email on the checkout screen). Give them separate flows or filters so a shopper never gets two duplicate reminders at once.
3. **Turn On Smart Sending (Frequency Capping):** Smart Sending prevents a subscriber from getting too many marketing emails in a short window (for example, skipping a broadcast campaign if they just received a Welcome email 4 hours ago). Turn Smart Sending **OFF** for urgent transactional-feeling flows like Abandoned Cart Email #1, and **ON** for routine campaigns.
4. **Build a Sunset Flow:** If a subscriber hasn't clicked or bought in 90–180 days, send a 2-email *"Still want to hear from us?"* check-in. If they stay silent, suppress them from regular sends to protect your domain reputation.

**Worked Example — Clean Abandoned Checkout Flow Logic:**`,
        code: `// Abandoned Checkout Flow Configuration (Shopify + Klaviyo style)
TRIGGER:       Checkout Started (Shopify event)
FLOW FILTERS:
  - Placed Order = 0 times since starting this flow   // Exit immediately on purchase
  - Has NOT been in this flow in the last 14 days     // Prevent repeat nagging

CONDITIONAL SPLIT (Before Email 3):
  - IF Placed Order (all time) == 0 (First-Time Buyer):
      -> Send Email 3A with single-use 10% code (expires in 24h)
  - ELSE (Repeat Customer):
      -> Send Email 3B with free priority shipping or loyalty points (protects margin!)

SMART SENDING: OFF for Email 1 (high intent); ON for broadcast campaigns`,
        language: 'javascript',
        callout: {
          type: 'shopify',
          text: 'In Shopify + Klaviyo, "Started Checkout" works out of the box, while "Added to Cart" requires a small storefront tracking snippet (and only fires for known profiles who already opted in or clicked a previous email). Always exclude "Started Checkout" inside your "Added to Cart" flow so shoppers never get double-emailed.',
        },
        practice: {
          type: 'code',
          question: 'Look at the Flow Configuration above. Why does the Conditional Split before Email 3 check `Placed Order (all time) == 0`?',
          options: [
            'To delete repeat customers from the email list so they never receive emails again.',
            'To reserve the 10% discount code for first-time buyers only, while offering repeat customers a margin-friendly perk instead of training them to abandon carts for coupons.',
            'Because Shopify blocks repeat customers from receiving any automated emails.',
            'To make sure Email 1 is sent twice to every shopper.',
          ],
          correctIndex: 1,
          explanation: 'Splitting first-time buyers from repeat customers lets you give hesitant newcomers a small nudge without training loyal repeat buyers to abandon carts for discounts.',
          hint: 'Think about how repeat customers behave if they discover every abandoned cart earns a 10% coupon.',
        },
      },
      {
        heading: 'Recap and try it yourself',
        body: `Here is your quick-reference recap for automated email flows:
- **Flows do the heavy lifting:** Behavior-triggered flows generate a huge share of ecommerce email revenue from a tiny fraction of send volume because they match real-time intent.
- **Welcome Sequence (4 emails):** Deliver the promised perk immediately + invite a reply -> Origin Story & Unique Mechanism -> VoC Objection Crusher & Social Proof -> Final Offer & Guarantee.
- **Abandoned Cart Flow (3 emails):** Psychology first, discount last. Email 1 (1–2 hrs, helpful reminder, no discount) -> Email 2 (24 hrs, proof & objections, no discount) -> Email 3 (48–72 hrs, optional time-bound perk for holdouts).
- **Launch Sequence & Flow Hygiene:** Vary your angle across 4 days, honor real deadlines, always exclude buyers with Flow Filters, and separate Added to Cart from Started Checkout.

**Try It Yourself (15-Minute Practice Task):**
Map out a **3-Email Abandoned Cart Flow** for an **\$85 Vitamin C Skincare Serum**. For each of the 3 emails, write:
1. The exact **send delay** (e.g., 1 hour, 24 hours, 48 hours).
2. The **Subject Line** (under 45 characters) + **Preview Text**.
3. The **core angle** (Reminder, Objection/Proof, or Final Nudge) and **whether a discount is included**.
4. The exact **Flow Filter** you will turn on so buyers never get nagged.`,
        practice: {
          type: 'multiple-choice',
          question: 'Which sequence order best follows the "psychology first, incentive last" rule for an Abandoned Cart flow?',
          options: [
            'Email 1 (15% off) -> Email 2 (20% off) -> Email 3 (Helpful reminder).',
            'Email 1 (Helpful reminder, no discount) -> Email 2 (Social proof & objection handling, no discount) -> Email 3 (Final nudge with optional time-bound perk for holdouts).',
            'Email 1 (Company history) -> Email 2 (Blog posts) -> Email 3 (50% off sitewide).',
            'Send only one email 14 days after the shopper leaves the site.',
          ],
          correctIndex: 1,
          explanation: 'Capturing distracted full-price buyers in Email 1 and answering doubts with proof in Email 2 protects your margins, saving any small incentive only for true holdouts in Email 3.',
          hint: 'Never give away margin to shoppers who only needed a friendly reminder.',
        },
      },
    ],
    visualExample: {
      id: 'vis-copy-m7-l2',
      badge: 'Abandoned Cart Margin Protection',
      title: 'Instant-Coupon Cart Blast vs. 3-Step Psychology-First Flow',
      brandScenario: 'GlowLab Skincare ($85 Vitamin C Serum, 1,200 abandoned checkouts/month)',
      hypothesis: 'Replacing a single "15% OFF!" email sent 30 minutes after abandonment with a 3-email psychology-first flow (discount reserved for first-time holdouts in Email 3) will increase total recovered revenue and protect gross margin.',
      visualType: 'copywriting',
      metrics: [
        { label: 'Flow Recovery Rate', before: '4.1%', after: '6.8%', lift: '+66% (illustrative)', isPositive: true },
        { label: 'Full-Price Recovered Orders', before: '0%', after: '67%', lift: '+67 pts (illustrative)', isPositive: true },
        { label: 'Revenue Per Recipient (RPR)', before: '$2.96', after: '$5.58', lift: '+89% (illustrative)', isPositive: true },
      ],
      baseline: {
        title: '1-Email Instant 15% Discount',
        tag: 'Before',
        description: 'Fires 30 minutes after checkout abandonment with a 15% coupon for everyone and no follow-up.',
        elements: [
          { label: '30 min: "WAIT! Take 15% OFF your cart right now!"', subtext: 'Discounts distracted full-price buyers', type: 'alert', variant: 'danger' },
          { label: 'No Email 2 or Email 3 follow-up', subtext: 'Leaves hesitant shoppers unanswered', type: 'text', variant: 'warning' },
          { label: 'No repeat-customer split', subtext: 'Trains loyal buyers to abandon carts for coupons', type: 'pill', variant: 'danger' },
        ],
        critiqueOrBenefits: [
          'Gives away 15% margin to shoppers who simply got distracted.',
          'Fails to answer real objections like sensitive-skin safety or return policy.',
          'Conditions repeat customers to abandon carts on purpose.',
        ],
      },
      optimized: {
        title: '3-Email Psychology-First Cart Flow',
        tag: 'After',
        description: 'Helpful reminder first, plain-text objection & proof check-in second, conditional holdout perk third.',
        elements: [
          { label: 'Email 1 (1 hr): "Saved your bag — quick question?" (No discount)', subtext: 'Captures distracted buyers at 100% full price', type: 'badge', variant: 'success', highlight: true },
          { label: 'Email 2 (24 hr): Plain-text Founder Check-In + Sensitive-Skin Reviews', subtext: 'Resolves top VoC doubt with 60-day guarantee', type: 'text', variant: 'info', highlight: true },
          { label: 'Email 3 (48 hr): Conditional Split (10% off 1st-time / Free Ship repeat)', subtext: 'Protects margin while closing true holdouts', type: 'button', variant: 'primary' },
          { label: 'Exit Filter: Placed Order = 0 since starting flow', subtext: 'Buyers exit immediately — zero nagging', type: 'pill', variant: 'success' },
        ],
        critiqueOrBenefits: [
          'Recovers two-thirds of orders at full price without any coupon.',
          'Plain-text Email 2 earns high replies and answers real buying doubts.',
          'Conditional split protects long-term pricing integrity.',
        ],
      },
      keyTakeaways: [
        'Never lead with a discount in Abandoned Cart Email #1.',
        'Use Email #2 to crush top VoC objections with real reviews and a risk-reversal guarantee.',
        'Always add exit filters and first-time vs. repeat customer splits before launching.',
      ],
      developerNotes: 'Configure separate triggers for Shopify "Started Checkout" vs. "Added to Cart" with mutual exclusion filters so shoppers never receive duplicate reminders. Use dynamic single-use coupon codes in Email 3 so codes cannot leak to coupon browser extensions.',
    },
    deepDive: {
      title: 'Building a Margin-Safe Lifecycle Flow Architecture on Shopify & Klaviyo',
      overview: 'Automated lifecycle flows are the highest-leverage revenue asset in ecommerce copywriting. When structured with psychology-first messaging, clean exit filters, and single-use dynamic coupons, flows turn passive traffic into repeatable profit.',
      realWorldScenario: 'A home-goods brand doing $180k/month had only one welcome email ("Thanks for joining!") and one 15% off abandoned cart email. Flows accounted for only 14% of their email revenue, and coupon extensions like Honey were leaking their static `CART15` code across the web.',
      technicalPlaybook: [
        'Replace the single welcome email with a 4-email arc (Instant Delivery + Reply Prompt -> Origin/Mechanism -> VoC Objection + Reviews -> Offer/Guarantee) with an automatic exit filter on purchase.',
        'Rebuild the Abandoned Checkout flow into 3 steps (1–2h Reminder -> 24h Plain-Text Objection/Proof -> 48–72h Holdout Nudge) and swap static coupons for expiring single-use dynamic codes.',
        'Add a Conditional Split before Cart Email #3 (`Placed Order all time == 0`) so only first-time buyers see a discount, while repeat customers receive a non-margin-eroding perk.',
        'Build a separate "Added to Cart" flow with a filter excluding anyone who triggered "Started Checkout" so high-intent browsers get a gentle nudge without double emails.',
        'Layer a 90–180 day Sunset Flow to suppress unengaged contacts, keeping spam complaints under 0.10% and preserving strong inbox placement for all flows.',
      ],
      clientPitchTip: 'Audit the client’s Klaviyo Flow Analytics tab in 5 minutes. Compare their current Abandoned Cart RPR against the ~$6.77 average and $13.70+ top-10% benchmark, and point out any static discount codes in Email #1—fixing those two items alone often pays for your entire retainer in month one.',
    },
    mistakes: [
      'Putting a 15% discount in the very first abandoned cart email, destroying full-price margins and training shoppers to abandon carts for coupons.',
      'Sending only one "Welcome!" email instead of a structured 4-email onboarding sequence.',
      'Forgetting to set exit filters ("Placed Order = 0 since starting flow") so customers keep receiving cart or launch reminders after they already bought.',
    ],
    checklist: [
      'Mapped a 4-email Welcome Sequence covering Delivery + Reply Prompt, Origin/Mechanism, Objection/Proof, and Offer + Guarantee.',
      'Built a 3-email Abandoned Cart flow (Helpful Reminder -> Social Proof/Objection Crusher -> Conditional Final Nudge).',
      'Planned a 4-day Launch Sequence with distinct daily angles and strict buyer exclusions.',
      'Verified Flow Filters (exit on purchase), Smart Sending settings, and separation between Added to Cart and Started Checkout.',
    ],
    furtherReading: [
      { title: 'Klaviyo: High-Converting Welcome Email Examples', url: 'https://www.klaviyo.com/blog/welcome-email-examples' },
      { title: 'Klaviyo: Abandoned Cart Email Guide & Best Practices', url: 'https://www.klaviyo.com/blog/abandoned-cart-email' },
      { title: 'Shopify: Abandoned Cart Emails Guide & Examples', url: 'https://www.shopify.com/blog/abandoned-cart-emails' },
    ],
    simpleEnglish: {
      coreIdea: 'Automated email flows earn far more per email than one-time blasts because they respond to what a shopper just did—welcoming new subscribers, helping distracted cart abandoners without rushing to discount, and closing launches cleanly.',
      simplifiedTerms: [
        {
          term: 'Automated Flow',
          simpleMeaning: 'A pre-written series of emails that sends automatically when a shopper takes a specific action, like signing up or leaving a cart.',
          analogy: 'Like a helpful store clerk who steps over right when you pick up an item, instead of shouting through a megaphone outside.',
        },
        {
          term: 'Flow Filter (Exit Condition)',
          simpleMeaning: 'A rule that removes someone from a flow the moment they buy, so they stop getting sales reminders.',
          analogy: 'Like a waiter stopping by to offer dessert, not handing you the dinner menu again after you already ordered.',
        },
        {
          term: 'Smart Sending',
          simpleMeaning: 'A safety setting that stops your email tool from sending too many marketing emails to the same person in one day.',
          analogy: 'Like a polite friend who waits until tomorrow to text you again if they just messaged you an hour ago.',
        },
      ],
      sectionSummaries: [
        { heading: 'The big idea in plain English', simpleSummary: 'Automated flows earn a huge share of email revenue from a tiny share of sends because they match shopper intent.' },
        { heading: 'The 4-Part Welcome Sequence: Turning New Subscribers into First-Time Buyers', simpleSummary: 'Guide new signups through 4 steps: instant delivery, brand story, social proof, and a clear offer.' },
        { heading: 'The 3-Email Abandoned Cart Flow (Without Destroying Profit Margins)', simpleSummary: 'Remind first, answer doubts second, and save any small discount for true holdouts in Email 3.' },
        { heading: 'The 4-Day Launch & Promo Sequence (High Sales, Low Burnout)', simpleSummary: 'Use 4 distinct daily angles, honor real deadlines, and exclude buyers as they purchase.' },
        { heading: 'Common Traps (And Flow Hygiene Rules Pros Never Skip)', simpleSummary: 'Set purchase exit filters, separate Cart vs. Checkout triggers, use Smart Sending, and sunset dead contacts.' },
        { heading: 'Recap and try it yourself', simpleSummary: 'Practice by mapping a complete 3-email Abandoned Cart flow with delays, angles, and exit filters.' },
      ],
      keyTakeaway: 'Lead with helpfulness and proof before discounting, always exclude buyers from sales sequences, and let well-timed automated flows earn steady revenue every day.',
    },
  },
];

export default LESSONS;

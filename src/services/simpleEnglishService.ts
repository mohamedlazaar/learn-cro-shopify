import { Lesson } from '../types/curriculum';

export interface SimpleTermItem {
  term: string;
  simpleMeaning: string;
  example: string;
}

/**
 * Plain-English replacements for complex, academic, or idiomatic words/phrases.
 * Ordered from longer phrases to single words so multi-word phrases match first.
 */
const PLAIN_ENGLISH_RULES: [RegExp, string][] = [
  // Multi-word academic / corporate / idiomatic phrases
  [/\bholy grail\b/gi, 'only goal'],
  [/\bartificially inflate\b/gi, 'make look bigger than it really is'],
  [/\bartificially inflated\b/gi, 'made to look bigger than it really is'],
  [/\bvanity percentages\b/gi, 'numbers that look good but do not help profit'],
  [/\bvanity metrics\b/gi, 'numbers that look good but do not help profit'],
  [/\bmathematically incomplete\b/gi, 'only part of the picture'],
  [/\bdisciplined engineering\b/gi, 'careful design and building'],
  [/\bvisitor revenue efficiency\b/gi, 'how much money you earn from each visitor'],
  [/\bfinancial depth of each commitment\b/gi, 'how much each customer spends'],
  [/\bvelocity of visitor commitment\b/gi, 'how fast visitors decide to buy'],
  [/\bsuccession of micro-commitments\b/gi, 'series of small steps'],
  [/\bmicro-commitments\b/gi, 'small steps'],
  [/\bmicro-conversions\b/gi, 'small actions (like Add to Cart)'],
  [/\bmicro conversions\b/gi, 'small actions (like Add to Cart)'],
  [/\bmacro-conversions\b/gi, 'main goals (completed orders)'],
  [/\bmacro conversions\b/gi, 'main goals (completed orders)'],
  [/\bmacro-conversion\b/gi, 'main goal (completed order)'],
  [/\bmicro-conversion\b/gi, 'small step before buying'],
  [/\bdiminishing returns\b/gi, 'smaller gains for the same work'],
  [/\bcognitive load\b/gi, 'mental effort'],
  [/\babove the fold\b/gi, 'at the top of the screen (before scrolling)'],
  [/\bbelow the fold\b/gi, 'lower down on the page (after scrolling)'],
  [/\bsocial proof\b/gi, 'customer reviews and trust signals'],
  [/\bvalue proposition\b/gi, 'main reason to buy from you'],
  [/\benterprise value\b/gi, 'total business value'],
  [/\bprofit contribution\b/gi, 'real profit left after costs'],
  [/\bcontribution margin\b/gi, 'profit left after product and ad costs'],
  [/\btraffic acquisition investment\b/gi, 'money spent to bring visitors'],
  [/\bstatistical significance\b/gi, 'enough data to be sure the result is real'],
  [/\bhigh-converting\b/gi, 'high-selling'],
  [/\blow-ticket\b/gi, 'low-price'],
  [/\bhigh-ticket\b/gi, 'high-price'],
  [/\bsitewide\b/gi, 'across the whole store'],
  [/\bin other words\b/gi, 'simply put'],
  [/\bas a result\b/gi, 'so'],
  [/\bconsequently\b/gi, 'so'],
  [/\bfurthermore\b/gi, 'also'],
  [/\bmoreover\b/gi, 'also'],
  [/\bnevertheless\b/gi, 'even so'],
  [/\bnonetheless\b/gi, 'even so'],
  [/\bin order to\b/gi, 'to'],
  [/\bprior to\b/gi, 'before'],
  [/\bsubsequent to\b/gi, 'after'],
  [/\bin conjunction with\b/gi, 'together with'],
  [/\bwith respect to\b/gi, 'about'],
  [/\bpertaining to\b/gi, 'about'],

  // Single-word complex / academic vocabulary -> everyday international English
  [/\bfallacy\b/gi, 'common mistake'],
  [/\bskyrocket\b/gi, 'jump up fast'],
  [/\bcrater\b/gi, 'drop badly'],
  [/\bplummet\b/gi, 'drop fast'],
  [/\bsoar\b/gi, 'rise fast'],
  [/\bstagnate\b/gi, 'stop growing'],
  [/\bmitigate\b/gi, 'reduce'],
  [/\bleverage\b/gi, 'use'],
  [/\butilize\b/gi, 'use'],
  [/\butilization\b/gi, 'use'],
  [/\bubiquitous\b/gi, 'everywhere'],
  [/\bparadigm\b/gi, 'approach'],
  [/\bpitfalls\b/gi, 'common mistakes'],
  [/\bpitfall\b/gi, 'common mistake'],
  [/\bcomprehensive\b/gi, 'complete'],
  [/\bsuboptimal\b/gi, 'weak'],
  [/\bexponentially\b/gi, 'very fast'],
  [/\bcatastrophic\b/gi, 'very bad'],
  [/\bprerequisite\b/gi, 'required first step'],
  [/\bbottleneck\b/gi, 'slowest step'],
  [/\bambiguous\b/gi, 'unclear'],
  [/\bconsolidate\b/gi, 'combine'],
  [/\bredundant\b/gi, 'not needed'],
  [/\bgranular\b/gi, 'detailed'],
  [/\bimperative\b/gi, 'very important'],
  [/\bcaveat\b/gi, 'important note'],
  [/\bsuccinct\b/gi, 'short and clear'],
  [/\bheuristics\b/gi, 'proven rules'],
  [/\bheuristic\b/gi, 'proven rule'],
  [/\bempirical\b/gi, 'proven by real data'],
  [/\badjacent\b/gi, 'next to'],
  [/\bdisproportionate\b/gi, 'much bigger'],
  [/\bproliferation\b/gi, 'fast spread'],
  [/\balleviate\b/gi, 'reduce'],
  [/\bbolster\b/gi, 'strengthen'],
  [/\bdetrimental\b/gi, 'harmful'],
  [/\berroneous\b/gi, 'wrong'],
  [/\bfacilitate\b/gi, 'make easier'],
  [/\bfluctuate\b/gi, 'go up and down'],
  [/\binadvertently\b/gi, 'by accident'],
  [/\bincentivize\b/gi, 'encourage'],
  [/\bmanifest\b/gi, 'show up'],
  [/\bnecessitate\b/gi, 'require'],
  [/\bnegligible\b/gi, 'very small'],
  [/\bobstacle\b/gi, 'blocker'],
  [/\bperceive\b/gi, 'see'],
  [/\bpredominantly\b/gi, 'mostly'],
  [/\bprioritize\b/gi, 'put first'],
  [/\bprohibit\b/gi, 'stop'],
  [/\bquantify\b/gi, 'measure in numbers'],
  [/\breplicate\b/gi, 'copy'],
  [/\bscrutinize\b/gi, 'check closely'],
  [/\bsimultaneously\b/gi, 'at the same time'],
  [/\bsubsequently\b/gi, 'after that'],
  [/\bsubstantial\b/gi, 'large'],
  [/\bsuperfluous\b/gi, 'extra and not needed'],
  [/\bviable\b/gi, 'workable'],
  [/\bwhereas\b/gi, 'while'],
  [/\bendeavor\b/gi, 'try'],
  [/\bcorrelate\b/gi, 'connect'],
  [/\bexacerbate\b/gi, 'make worse'],
  [/\bameliorate\b/gi, 'improve'],
  [/\blucrative\b/gi, 'high-profit'],
  [/\bstreamline\b/gi, 'make simpler'],
  [/\bculprit\b/gi, 'main cause'],
  [/\bcompromise\b/gi, 'hurt'],
  [/\binterconnected\b/gi, 'connected'],
  [/\bnaive\b/gi, 'simple'],
  [/\bchasing\b/gi, 'only looking at'],
  [/\bsurge\b/gi, 'big jump'],
  [/\babsorbed\b/gi, 'had to pay for'],
  [/\bparcels\b/gi, 'packages'],
  [/\bapparel\b/gi, 'clothing'],
  [/\bspecifically\b/gi, 'in particular'],
  [/\bessentially\b/gi, 'basically'],
  [/\bfundamentally\b/gi, 'at the core'],
  [/\bdrastically\b/gi, 'a lot'],
  [/\bsignificantly\b/gi, 'a lot'],
  [/\bsubstantially\b/gi, 'a lot'],
  [/\bmethodology\b/gi, 'method'],
  [/\bframework\b/gi, 'step-by-step system'],
  [/\banatomy\b/gi, 'layout and parts'],
  [/\bdiagnose\b/gi, 'find the problem in'],
  [/\bdiagnosing\b/gi, 'finding the problem in'],
  [/\bhypothesis\b/gi, 'clear guess to test'],
  [/\bhypotheses\b/gi, 'clear guesses to test'],
  [/\bfriction\b/gi, 'anything that slows or confuses the shopper'],
  [/\bhesitation\b/gi, 'doubt'],
  [/\babandonment\b/gi, 'leaving without buying'],
  [/\bobscure\b/gi, 'hard to see'],
  [/\bclutter\b/gi, 'too many things on screen'],
  [/\biterative\b/gi, 'step-by-step'],
  [/\bpersuasive\b/gi, 'convincing'],
  [/\bcredibility\b/gi, 'trust'],
  [/\bcomprehension\b/gi, 'understanding'],
];

/**
 * Match replacement case to the original matched token's leading character.
 */
function preserveCase(match: string, replacement: string): string {
  if (!match) return replacement;
  const first = match[0];
  if (first >= 'A' && first <= 'Z') {
    return replacement[0].toUpperCase() + replacement.slice(1);
  }
  return replacement;
}

/**
 * Splits a long prose paragraph (3+ sentences and >230 chars) into shorter 2-sentence paragraphs
 * so non-native English readers and people with concentration difficulties never hit a wall of text.
 */
function splitDenseParagraph(paragraph: string): string[] {
  const trimmed = paragraph.trim();
  if (!trimmed || trimmed.length < 230) return [trimmed];

  // Do not split list blocks or code-heavy lines
  const lines = trimmed.split('\n');
  if (lines.length > 1) return [trimmed];

  // Split on sentence endings followed by whitespace + capital letter or digit
  const sentences = trimmed.split(/(?<=[.!?])\s+(?=[A-Z0-9*`])/);
  if (sentences.length < 3) return [trimmed];

  const chunks: string[] = [];
  for (let i = 0; i < sentences.length; i += 2) {
    const pair = sentences.slice(i, i + 2).join(' ').trim();
    if (pair) chunks.push(pair);
  }
  return chunks.length > 0 ? chunks : [trimmed];
}

/**
 * Converts dense technical/academic English into clear, everyday international English.
 * Preserves inline `code` spans and **bold** markers safely.
 */
export function simplifyEnglishText(
  text: string,
  options: { splitLongParagraphs?: boolean } = {}
): string {
  if (!text) return '';

  // 1. Protect inline `code` spans so variable/code names are never altered
  const protectedTokens: string[] = [];
  let working = text.replace(/`[^`]+`/g, (token) => {
    const idx = protectedTokens.length;
    protectedTokens.push(token);
    return `___CODE_TOKEN_${idx}___`;
  });

  // 2. Apply plain-English word and phrase replacements
  for (const [pattern, replacement] of PLAIN_ENGLISH_RULES) {
    working = working.replace(pattern, (match) => preserveCase(match, replacement));
  }

  // 3. Optionally split long paragraphs into short 2-sentence chunks
  if (options.splitLongParagraphs) {
    const blocks = working.split('\n\n');
    const expanded: string[] = [];
    for (const block of blocks) {
      expanded.push(...splitDenseParagraph(block));
    }
    working = expanded.join('\n\n');
  }

  // 4. Restore protected `code` spans
  protectedTokens.forEach((token, idx) => {
    working = working.replace(`___CODE_TOKEN_${idx}___`, token);
  });

  return working;
}

/**
 * Plain-English glossary for common CRO & Shopify terms so non-native English
 * professionals immediately understand acronyms and industry words.
 */
const SIMPLE_TERMS_DICTIONARY: {
  keywords: string[];
  term: string;
  simpleMeaning: string;
  example: string;
}[] = [
  {
    keywords: ['cvr', 'conversion rate'],
    term: 'CVR (Conversion Rate)',
    simpleMeaning: 'The percentage of store visitors who buy something.',
    example: 'If 100 people visit and 2 buy, your CVR is 2%.',
  },
  {
    keywords: ['aov', 'average order value'],
    term: 'AOV (Average Order Value)',
    simpleMeaning: 'The average amount of money a customer spends in one order.',
    example: 'If 2 customers spend $40 and $60, your AOV is $50.',
  },
  {
    keywords: ['rps', 'revenue per session', 'rpv'],
    term: 'RPS (Revenue Per Session)',
    simpleMeaning: 'How much money your store earns for every single visit.',
    example: 'If 1,000 visits make $3,000, your RPS is $3.00.',
  },
  {
    keywords: ['ltv', 'lifetime value', 'clv'],
    term: 'LTV (Customer Lifetime Value)',
    simpleMeaning: 'Total money one customer spends with your store over time.',
    example: 'A buyer who orders 3 times at $50 has an LTV of $150.',
  },
  {
    keywords: ['cogs', 'cost of goods'],
    term: 'COGS (Cost of Goods Sold)',
    simpleMeaning: 'What it costs you to buy or make the product you sell.',
    example: 'You sell a shirt for $30 and it costs $10 to make -> COGS is $10.',
  },
  {
    keywords: ['pdp', 'product detail page', 'product page'],
    term: 'PDP (Product Page)',
    simpleMeaning: 'The page where a shopper sees one product, its price, and the Buy button.',
    example: 'The main page for a pair of shoes on a store.',
  },
  {
    keywords: ['atc', 'add to cart'],
    term: 'ATC (Add to Cart)',
    simpleMeaning: 'When a shopper clicks the button to put an item in their shopping bag.',
    example: 'Clicking "Add to Cart" on a jacket page.',
  },
  {
    keywords: ['cta', 'call to action'],
    term: 'CTA (Call to Action)',
    simpleMeaning: 'The main button you want the visitor to click next.',
    example: '"Add to Cart", "Buy Now", or "Start Free Trial".',
  },
  {
    keywords: ['bounce rate'],
    term: 'Bounce Rate',
    simpleMeaning: 'The % of visitors who leave right away after viewing only one page.',
    example: '60 out of 100 visitors close the tab without clicking anything.',
  },
  {
    keywords: ['above the fold'],
    term: 'Above the Fold',
    simpleMeaning: 'The first screen a visitor sees before they scroll down.',
    example: 'The top photo, title, price, and Buy button on a phone screen.',
  },
  {
    keywords: ['funnel', 'drop-off'],
    term: 'Sales Funnel',
    simpleMeaning: 'The step-by-step path from landing on the store to paying.',
    example: 'Home page -> Product page -> Cart -> Checkout -> Order complete.',
  },
  {
    keywords: ['lcp', 'largest contentful paint'],
    term: 'LCP (Loading Speed)',
    simpleMeaning: 'How fast the biggest main image or text appears on screen.',
    example: 'Goal: under 2.5 seconds so shoppers do not get bored and leave.',
  },
  {
    keywords: ['cls', 'cumulative layout shift'],
    term: 'CLS (Page Jumping)',
    simpleMeaning: 'How much buttons or text jump around while the page loads.',
    example: 'When you try to tap "Buy" and an ad loads and moves the button.',
  },
  {
    keywords: ['inp', 'interaction to next paint'],
    term: 'INP (Click Response Speed)',
    simpleMeaning: 'How fast the page reacts when a shopper taps a button.',
    example: 'Clicking a size option and seeing it select right away.',
  },
  {
    keywords: ['ttfb', 'time to first byte'],
    term: 'TTFB (Server Response Time)',
    simpleMeaning: 'How fast the server starts sending the page to the browser.',
    example: 'Waiting for the shop door to open after you knock.',
  },
  {
    keywords: ['liquid'],
    term: 'Liquid',
    simpleMeaning: 'Shopify’s template language that fills in live product names, prices, and images.',
    example: '{{ product.title }} automatically shows the current product name.',
  },
  {
    keywords: ['metafield'],
    term: 'Metafields',
    simpleMeaning: 'Extra custom data fields you attach to products (like fabric care or size guide).',
    example: 'Adding a "Washing Instructions" box to every clothing item.',
  },
  {
    keywords: ['a/b test', 'split test'],
    term: 'A/B Test',
    simpleMeaning: 'Showing Version A to half of visitors and Version B to the other half to see which sells more.',
    example: 'Testing a green Buy button vs. a black Buy button.',
  },
  {
    keywords: ['upsell', 'cross-sell'],
    term: 'Upsell / Cross-sell',
    simpleMeaning: 'Suggesting a better item (upsell) or a matching extra item (cross-sell).',
    example: 'Offering socks when someone puts shoes in their cart.',
  },
  {
    keywords: ['social proof', 'trust badge'],
    term: 'Social Proof',
    simpleMeaning: 'Reviews, star ratings, and real buyer photos that prove the store is safe.',
    example: '"4.8 stars from 1,200 happy customers".',
  },
  {
    keywords: ['sticky', 'cart drawer'],
    term: 'Sticky Bar / Cart Drawer',
    simpleMeaning: 'A Buy bar that stays on screen as you scroll, or a cart that slides out without leaving the page.',
    example: 'A slide-out cart panel on the right side of the screen.',
  },
  {
    keywords: ['roas', 'cac'],
    term: 'ROAS & CAC',
    simpleMeaning: 'ROAS = money earned per ad dollar. CAC = cost to get one new buyer.',
    example: 'Spend $20 on ads to get a $60 order -> CAC is $20, ROAS is 3x.',
  },
];

/**
 * Extracts up to 6 key technical terms actually used in the given lesson,
 * returning clear everyday English explanations and short examples.
 */
export function extractLessonKeyTerms(lesson: Lesson): SimpleTermItem[] {
  const fullText = [
    lesson.title,
    ...lesson.objectives,
    ...lesson.sections.map((s) => `${s.heading} ${s.body} ${s.callout?.text || ''}`),
  ]
    .join(' ')
    .toLowerCase();

  const matched: SimpleTermItem[] = [];
  for (const entry of SIMPLE_TERMS_DICTIONARY) {
    if (entry.keywords.some((kw) => fullText.includes(kw))) {
      matched.push({
        term: entry.term,
        simpleMeaning: entry.simpleMeaning,
        example: entry.example,
      });
    }
    if (matched.length >= 6) break;
  }

  return matched;
}

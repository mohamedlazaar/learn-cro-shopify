import { MockSurfaceKey } from './MockApparelStore';

/**
 * Extracts CSS from markdown ```css blocks, <style> tags, or raw CSS rules
 * and scopes every selector under `.ms-viewport` so it never leaks outside the mock store.
 */
export function extractScopedStoreCss(raw: string): { scopedCss: string; ruleCount: number } {
  if (!raw.trim()) return { scopedCss: '', ruleCount: 0 };

  const chunks: string[] = [];

  // 1. Fenced ```css ... ``` blocks
  const cssFenceRe = /```css\s*([\s\S]*?)```/gi;
  let match: RegExpExecArray | null;
  while ((match = cssFenceRe.exec(raw)) !== null) {
    if (match[1]?.trim()) chunks.push(match[1].trim());
  }

  // 2. <style> ... </style> blocks
  const styleTagRe = /<style[^>]*>([\s\S]*?)<\/style>/gi;
  while ((match = styleTagRe.exec(raw)) !== null) {
    if (match[1]?.trim()) chunks.push(match[1].trim());
  }

  // 3. Fallback: if no fenced css/style tag, look for raw `selector { prop: val; }` blocks
  if (chunks.length === 0) {
    const rawRuleRe = /([.#a-zA-Z][^{}\n`]{1,80}\{[^{}]+\})/g;
    const rawMatches = raw.match(rawRuleRe);
    if (rawMatches) {
      chunks.push(rawMatches.join('\n'));
    }
  }

  const combined = chunks.join('\n');
  if (!combined.trim()) return { scopedCss: '', ruleCount: 0 };

  // Strip comments and scope each rule to `.ms-viewport`
  const cleaned = combined.replace(/\/\*[\s\S]*?\*\//g, '');
  let ruleCount = 0;

  const scoped = cleaned.replace(/([^{}]+)\{([^{}]*)\}/g, (_full, selGroup: string, body: string) => {
    const trimmedSel = selGroup.trim();
    if (!trimmedSel || trimmedSel.startsWith('@')) return '';
    ruleCount += 1;
    const prefixed = trimmedSel
      .split(',')
      .map((s) => {
        const part = s.trim();
        if (!part) return '';
        if (part.startsWith('.ms-viewport')) return part;
        return `.ms-viewport ${part}`;
      })
      .filter(Boolean)
      .join(', ');
    return `${prefixed} { ${body.trim()} }`;
  });

  return { scopedCss: scoped, ruleCount };
}

export const SURFACE_SELECTOR_HINTS: Record<MockSurfaceKey, string> = {
  home: '.ms-hero, .ms-hero-title, .ms-ghost-btn',
  'mobile-nav': '.ms-m-header, .ms-m-link, .ms-m-search',
  collection: '.ms-grid, .ms-card-img, .ms-soldout',
  pdp: '.ms-pdp-desc, .ms-select, .ms-atc',
  cart: '.ms-continue, .ms-checkout, .ms-upsell',
};

export const STARTER_TECH_TEMPLATES: Record<MockSurfaceKey, string> = {
  home: `**1. Static Hero + Clear Value Proposition (Liquid):**
- Replace the 3s auto-rotating carousel in \`sections/hero.liquid\` with a single static hero and \`fetchpriority="high"\` on the LCP image.
- Cap hero height so Featured Products & reviews appear above the fold.

\`\`\`css
.ms-hero { min-height: 290px; }
.ms-ghost-btn {
  background: #1a1714;
  color: #ffffff;
  border-color: #1a1714;
  font-weight: 700;
}
\`\`\``,

  'mobile-nav': `**1. Compact Sticky Header + 48px Thumb Targets:**
- Shrink mobile header padding, move Search to the top bar via \`/search/suggest.json\`, and render \`{{ cart.item_count }}\` badge.

\`\`\`css
.ms-m-announce { display: none; }
.ms-m-header { padding: 10px 14px; }
.ms-m-link { height: 44px; font-size: 14px; }
\`\`\``,

  collection: `**1. Uniform 3:4 Grid + Search & Discovery Filters:**
- Render \`collection.filters\` and \`sort_by\` bar above the grid, and enforce consistent \`aspect-ratio: 3 / 4\` to prevent CLS.

\`\`\`css
.ms-card-img { height: 185px !important; aspect-ratio: 3 / 4; }
.ms-soldout { opacity: 0.65; }
\`\`\``,

  pdp: `**1. Buy-Box Hierarchy + High-Contrast Primary CTA:**
- Move the long description into a collapsed accordion below the buy box, replace the dropdown with size pills + Size Guide, and make the ATC button high-contrast.

\`\`\`css
.ms-pdp-desc { display: none; }
.ms-atc {
  background: #1a1714;
  color: #ffffff;
  font-weight: 700;
}
\`\`\``,

  cart: `**1. Fix Inverted CTA Hierarchy + Free-Shipping Progress:**
- Promote **Checkout** to the full-width primary CTA, demote Continue Shopping to a subtle text link, and add a dynamic \`cart.total_price\` shipping bar.

\`\`\`css
.ms-continue {
  background: transparent;
  color: #6b625a;
  text-decoration: underline;
  padding: 4px;
}
.ms-checkout {
  width: 100%;
  padding: 12px;
  background: #1a1714;
  color: #ffffff;
  border-color: #1a1714;
  font-weight: 700;
}
\`\`\``,
};

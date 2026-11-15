import React, { useState, useEffect } from 'react';
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  ChevronRight,
  ChevronDown,
  Star,
  Lock,
  X,
  Minus,
  Plus,
  Heart,
  ScanEye,
  Pause,
  Play,
  Lightbulb,
  CheckCircle2,
  SlidersHorizontal,
  ShieldCheck,
} from 'lucide-react';
import { GarmentIllustration, GarmentKind } from './GarmentIllustrations';
import './MockApparelStore.css';

/* =========================================================
   Simulated "Loom & Lane" apparel store with planted CRO flaws.
   Each surface maps (by `surface` name) to a finding row in AuditExercise.
   ========================================================= */

export type MockSurfaceKey = 'home' | 'mobile-nav' | 'collection' | 'pdp' | 'cart';

export interface MockSurfaceMeta {
  key: MockSurfaceKey;
  /** Must match the `surface` string stored in AuditExercise findings. */
  surface: string;
  tab: string;
  emoji: string;
  url: string;
  hints: string[];
  answerKey: { flaw: string; fix: string }[];
}

export const APPAREL_SURFACES: MockSurfaceMeta[] = [
  {
    key: 'home',
    surface: 'Homepage Hero',
    tab: 'Homepage',
    emoji: '🏠',
    url: 'loomandlane.com/',
    hints: [
      'Read the headline out loud. Would a first-time visitor know what this store sells?',
      'How easy is this button to spot against the background?',
      'Watch the dots. What happens if a shopper is still reading slide 1?',
      'What can a visitor see without scrolling? Any products, prices, or reviews?',
    ],
    answerKey: [
      {
        flaw: 'Vague, "clever" headline ("Be The Moment.") fails the 5-second test. No product category, audience or differentiator.',
        fix: 'Rewrite as a clear value prop, e.g. "Breathable linen essentials for warm days, free returns". Expose it via section.settings so merch can A/B test copy.',
      },
      {
        flaw: 'Ghost "Discover" CTA has low contrast (fails WCAG 4.5:1) and a non-specific label.',
        fix: 'Use a solid high-contrast button with a specific label ("Shop New Linen"), linked straight to the hero collection.',
      },
      {
        flaw: 'Auto-rotating carousel (3s) moves content before it is read, and slides 2–4 get almost no attention.',
        fix: 'Replace with a single static hero, or disable autoplay and respect prefers-reduced-motion. Lazy-load slides 2+ and keep slide 1 as the LCP image with fetchpriority="high".',
      },
      {
        flaw: 'A full-viewport hero pushes every product, price and review below the fold.',
        fix: 'Cap hero height (~60vh desktop / 45vh mobile) and add a featured-collection row plus a review/trust strip above the fold.',
      },
    ],
  },
  {
    key: 'mobile-nav',
    surface: 'Mobile Navigation',
    tab: 'Mobile Nav',
    emoji: '📱',
    url: 'loomandlane.com/ (iPhone 14)',
    hints: [
      'How much of the phone screen does the fixed header take up?',
      'Where would a shopper who knows exactly what they want go first?',
      'Try tapping these links with your thumb. How big are they?',
      'After adding something, how would the shopper know the cart has items?',
    ],
    answerKey: [
      {
        flaw: 'Sticky header (announcement bar + oversized logo) takes ~25% of the mobile viewport on every page.',
        fix: 'Collapse the announcement bar on scroll and shrink the logo. Use a compact 56px header that hides on scroll-down and reappears on scroll-up (IntersectionObserver / scroll direction).',
      },
      {
        flaw: 'Search is buried at the bottom of the hamburger drawer. High-intent searchers (who convert 2–3× better) can\'t find it.',
        fix: 'Put a search icon (or a full search bar) in the header next to the cart, and wire it to Shopify Predictive Search (/search/suggest.json).',
      },
      {
        flaw: 'Menu links are ~28px tall with tiny text, below the 44–48px minimum tap target, and nested 3 levels deep.',
        fix: 'Set min-height: 48px on menu items, use 16px+ font, flatten to 2 levels and add visual category tiles for the top sellers.',
      },
      {
        flaw: 'Cart icon has no item-count badge, so there is no feedback after adding to cart.',
        fix: 'Render {{ cart.item_count }} in a badge and refresh it via the Section Rendering API after /cart/add.js.',
      },
    ],
  },
  {
    key: 'collection',
    surface: 'Collection Grid',
    tab: 'Collection',
    emoji: '🗂️',
    url: 'loomandlane.com/collections/all',
    hints: [
      '148 products. How would a shopper narrow that down?',
      'Look at which products appear first.',
      'Compare the image heights across the row.',
      'What information is missing from some cards?',
    ],
    answerKey: [
      {
        flaw: 'There is no filter or sort bar for 148 SKUs, which leads to choice overload (Hick\'s Law) and pogo-sticking.',
        fix: 'Enable Shopify Search & Discovery filters (size, color, price, fabric) and render collection.filters plus a sort_by dropdown, sticky on mobile.',
      },
      {
        flaw: 'Sold-out products rank first, so the most valuable slots are wasted.',
        fix: 'Push sold-out items to the end (Search & Discovery setting, or sort in Liquid by product.available) and add "Notify me" for back-in-stock.',
      },
      {
        flaw: 'Inconsistent image aspect ratios make a jagged grid and cause layout shift (CLS).',
        fix: 'Force a consistent aspect-ratio: 3/4 with object-fit: cover, and set width/height on image_tag so space is reserved.',
      },
      {
        flaw: 'Some cards have no price ("View details") and none show color swatches or ratings.',
        fix: 'Always show the price (with compare_at_price), add variant swatches from product.options_with_values and a star rating snippet from the reviews app metafield.',
      },
    ],
  },
  {
    key: 'pdp',
    surface: 'Product Detail Page (PDP)',
    tab: 'Product Page',
    emoji: '👕',
    url: 'loomandlane.com/products/everyday-linen-shirt',
    hints: [
      'Is there any social proof near the product title?',
      'What sits between the price and the size selector?',
      'Apparel\'s #1 return reason is fit. What would help here?',
      'How noticeable is the main call to action?',
      'Where would a shopper find shipping cost and return policy?',
    ],
    answerKey: [
      {
        flaw: 'No reviews or star rating near the title, so there is no social proof at the moment of evaluation.',
        fix: 'Add a star rating + review count under the title (reviews app block or product.metafields.reviews.rating) that anchor-links to the reviews section.',
      },
      {
        flaw: 'A wall-of-text description sits above the size selector, pushing Add to Bag below the fold.',
        fix: 'Move the description into an accordion below the buy box and put 3 scannable benefit bullets near the price instead.',
      },
      {
        flaw: 'Size is a "Select size" dropdown with no size guide, and sold-out sizes are not marked.',
        fix: 'Render sizes as pill buttons from product.variants (disabled + struck-through when !variant.available) with a "Size guide" modal link right next to them.',
      },
      {
        flaw: 'Add to Bag is a pale grey button that looks disabled, giving a weak visual hierarchy.',
        fix: 'Make it a full-width, high-contrast primary button and add Shopify dynamic checkout ({{ form | payment_button }}) for express wallets.',
      },
      {
        flaw: 'Shipping & returns are hidden in a collapsed accordion and there is no delivery estimate.',
        fix: 'Show "Free shipping over $75 · Free 30-day returns · Arrives Thu–Mon" as an inline trust row directly under the ATC button.',
      },
    ],
  },
  {
    key: 'cart',
    surface: 'Cart Drawer',
    tab: 'Cart Drawer',
    emoji: '🛒',
    url: 'loomandlane.com/ (cart drawer open)',
    hints: [
      'Which button is the most visually dominant?',
      'The announcement bar promised free shipping on "some orders". How close is this cart?',
      'What does this field invite the shopper to go and do?',
      'How much space does the upsell take compared to the checkout?',
      'What reassurance is missing right before payment?',
    ],
    answerKey: [
      {
        flaw: 'Inverted button hierarchy: "Continue Shopping" is big and solid while "Checkout" is a small outline button.',
        fix: 'Make Checkout the full-width primary button and demote Continue Shopping to a text link (or the drawer close X).',
      },
      {
        flaw: 'There is no free-shipping progress bar, and "Shipping calculated at checkout" leaves the cost a surprise (the #1 cause of cart abandonment).',
        fix: 'Add a progress bar: "You\'re $13 away from free shipping", computed from cart.total_price against a threshold in theme settings and re-rendered on every cart change.',
      },
      {
        flaw: 'A prominent discount-code field sends shoppers off to coupon sites.',
        fix: 'Collapse it behind a subtle "Have a code?" link, or move it to checkout, and auto-apply active promos via /discount/CODE links or Shopify Functions.',
      },
      {
        flaw: 'A large "Complete the look" upsell pushes the checkout CTA off-screen, and the quantity controls are tiny.',
        fix: 'Turn the upsell into a single compact horizontal row (Product Recommendations API, intent=complementary) below the CTA, and use 44px quantity steppers.',
      },
      {
        flaw: 'No trust signals or express checkout before payment.',
        fix: 'Add payment icons (shop.enabled_payment_types), a secure-checkout line, and Shop Pay / Apple Pay express buttons in the drawer.',
      },
    ],
  },
];

/* ---------- Hint pin + X-Ray badge ---------- */
interface PinProps {
  n: number;
  text: string;
  show: boolean;
  open: boolean;
  onToggle: () => void;
  xray?: boolean;
  xrayLabel?: string;
  className?: string;
  children: React.ReactNode;
}

const Flaw: React.FC<PinProps> = ({
  n,
  show,
  open,
  onToggle,
  xray,
  xrayLabel,
  className = '',
  children,
}) => (
  <div className={`ms-flaw${show ? ' is-hinted' : ''}${xray ? ' is-xray' : ''} ${className}`}>
    {children}
    {xray && xrayLabel && (
      <span className="ms-xray-tag" aria-hidden="true">
        {xrayLabel}
      </span>
    )}
    {show && (
      <button
        type="button"
        className={`ms-pin${open ? ' is-open' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        aria-label={`Hint ${n}`}
        aria-expanded={open}
      >
        {n}
      </button>
    )}
  </div>
);

/* ---------- Shared desktop chrome ---------- */
const DesktopHeader: React.FC = () => (
  <>
    <div className="ms-announce">FREE SHIPPING ON SOME ORDERS* · NEW DROP · SALE</div>
    <div className="ms-header">
      <nav className="ms-nav" aria-label="Store navigation">
        <span>Shop</span>
        <span>Explore</span>
        <span>Journal</span>
        <span>Community</span>
      </nav>
      <div className="ms-logo">LOOM &amp; LANE</div>
      <div className="ms-icons">
        <Search size={15} />
        <User size={15} />
        <ShoppingBag size={15} />
      </div>
    </div>
  </>
);

const HERO_SLIDES = [
  {
    title: 'Be The Moment.',
    sub: 'A new era of you.',
    cta: 'Discover',
    bg: 'linear-gradient(135deg, #c9b99f 0%, #b39d7d 55%, #9c8667 100%)',
    garment: 'shirt' as GarmentKind,
  },
  {
    title: 'Summer Archive.',
    sub: 'Textures of calm.',
    cta: 'Explore',
    bg: 'linear-gradient(135deg, #aeb9a7 0%, #8c9a84 55%, #73826b 100%)',
    garment: 'dress' as GarmentKind,
  },
  {
    title: 'The Quiet Edit.',
    sub: 'Designed to linger.',
    cta: 'View Lookbook',
    bg: 'linear-gradient(135deg, #c5b6be 0%, #a5929d 55%, #8a7682 100%)',
    garment: 'cardigan' as GarmentKind,
  },
  {
    title: 'Effortless Form.',
    sub: 'Made for movement.',
    cta: 'See More',
    bg: 'linear-gradient(135deg, #b8c2cc 0%, #929fae 55%, #768494 100%)',
    garment: 'trouser' as GarmentKind,
  },
];

interface ProductItem {
  name: string;
  price: string | null;
  bg: string;
  garment: GarmentKind;
  color: string;
  accent: string;
  h: number;
  soldOut?: boolean;
}

const PRODUCTS: ProductItem[] = [
  { name: 'Linen Camp Shirt', price: '$68.00', bg: '#efe7da', garment: 'shirt', color: '#dfd0ba', accent: '#97836a', h: 145, soldOut: true },
  { name: 'Relaxed Chino', price: '$84.00', bg: '#e3e8df', garment: 'chino', color: '#c4cfbc', accent: '#75826d', h: 198, soldOut: true },
  { name: 'Cotton Crew Tee', price: null, bg: '#f3e7e4', garment: 'tee', color: '#e6cdc7', accent: '#a87d75', h: 122 },
  { name: 'Wrap Midi Dress', price: '$112.00', bg: '#e3e7f0', garment: 'dress', color: '#c5cde0', accent: '#737e99', h: 182 },
  { name: 'Merino Cardigan', price: '$129.00', bg: '#ece4ee', garment: 'cardigan', color: '#d8c5dc', accent: '#8e7394', h: 162 },
  { name: 'Canvas Market Tote', price: null, bg: '#eee9db', garment: 'tote', color: '#dfd6be', accent: '#94896c', h: 126 },
  { name: 'Wide Leg Trouser', price: '$96.00', bg: '#e1eae8', garment: 'trouser', color: '#bdd1cd', accent: '#6d8a84', h: 190 },
  { name: 'Woven Bucket Hat', price: '$38.00', bg: '#f2e8d6', garment: 'hat', color: '#e3cfa9', accent: '#9e8558', h: 138 },
];

interface CartLine {
  id: string;
  name: string;
  variant: string;
  price: number;
  qty: number;
  garment: GarmentKind;
  color: string;
  accent: string;
}

const INITIAL_CART: CartLine[] = [
  { id: 'shirt', name: 'Everyday Linen Shirt', variant: 'Sand / M', price: 68, qty: 1, garment: 'shirt', color: '#dfd0ba', accent: '#97836a' },
  { id: 'hat', name: 'Woven Bucket Hat', variant: 'Natural', price: 38, qty: 1, garment: 'hat', color: '#e3cfa9', accent: '#9e8558' },
];

/* ---------- Main component ---------- */
interface MockApparelStoreProps {
  active: MockSurfaceKey;
  onSelect: (key: MockSurfaceKey) => void;
  showHints: boolean;
  doneKeys: Set<MockSurfaceKey>;
  liveCss?: string;
  liveCssRuleCount?: number;
}

export const MockApparelStore: React.FC<MockApparelStoreProps> = ({
  active,
  onSelect,
  showHints,
  doneKeys,
  liveCss = '',
  liveCssRuleCount = 0,
}) => {
  const [openPin, setOpenPin] = useState<{ surface: MockSurfaceKey; pin: number } | null>(null);
  const [xray, setXray] = useState(false);
  const [viewMode, setViewMode] = useState<'broken' | 'your-css' | 'fixed'>('broken');

  // Homepage interactive carousel
  const [heroSlide, setHeroSlide] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  // Mobile nav interactive state
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(true);
  const [mobileTapFeedback, setMobileTapFeedback] = useState<string | null>(null);

  // PDP interactive state
  const [pdpThumb, setPdpThumb] = useState(0);
  const [sizeDropdownOpen, setSizeDropdownOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [shippingOpen, setShippingOpen] = useState(false);
  const [atcFlash, setAtcFlash] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  // Cart drawer interactive state
  const [cartLines, setCartLines] = useState<CartLine[]>(INITIAL_CART);
  const [discountInput, setDiscountInput] = useState('');
  const [discountNote, setDiscountNote] = useState<string | null>(null);

  const meta = APPAREL_SURFACES.find((s) => s.key === active)!;
  const activeOpenPin = openPin?.surface === active ? openPin.pin : null;

  useEffect(() => {
    if (active !== 'home' || !autoplay) return;
    const id = window.setInterval(() => {
      setHeroSlide((s) => (s + 1) % HERO_SLIDES.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [active, autoplay]);

  const pin = (n: number, xrayLabel?: string) => ({
    n,
    text: meta.hints[n - 1],
    show: showHints,
    open: activeOpenPin === n,
    onToggle: () => setOpenPin((p) => (p?.surface === active && p.pin === n ? null : { surface: active, pin: n })),
    xray,
    xrayLabel,
  });

  const updateQty = (id: string, delta: number) => {
    setCartLines((prev) =>
      prev
        .map((l) => (l.id === id ? { ...l, qty: Math.max(0, l.qty + delta) } : l))
        .filter((l) => l.qty > 0),
    );
  };

  const cartSubtotal = cartLines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const cartCount = cartLines.reduce((sum, l) => sum + l.qty, 0);

  const renderSurface = () => {
    switch (active) {
      case 'home': {
        const slide = HERO_SLIDES[heroSlide];
        return (
          <div className="ms-page">
            <DesktopHeader />
            <div className="ms-hero" style={{ background: slide.bg }}>
              {/* Editorial woven texture + garment silhouette */}
              <div className="ms-hero-pattern" aria-hidden="true" />
              <div className="ms-hero-garment" aria-hidden="true">
                <GarmentIllustration kind={slide.garment} color="rgba(255,255,255,0.22)" accent="rgba(255,255,255,0.45)" size={220} />
              </div>

              <div className="ms-hero-content">
                <span className="ms-hero-eyebrow">NEW SEASON COLLECTION</span>
                <Flaw {...pin(1, '5-sec test: Fail ❌')} className="ms-hero-copy">
                  <h3 className="ms-hero-title">{slide.title}</h3>
                  <p className="ms-hero-sub">{slide.sub}</p>
                </Flaw>
                <Flaw {...pin(2, 'Contrast 2.1:1 ❌')}>
                  <button type="button" className="ms-ghost-btn">
                    {slide.cta}
                  </button>
                </Flaw>
              </div>

              <Flaw {...pin(3, 'Auto-rotates 3s ❌')} className="ms-dots-wrap">
                <div className="ms-dots">
                  {HERO_SLIDES.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`Slide ${idx + 1}`}
                      className={`ms-dot-btn${heroSlide === idx ? ' is-on' : ''}`}
                      onClick={() => setHeroSlide(idx)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="ms-autoplay"
                  onClick={() => setAutoplay((a) => !a)}
                  title="Toggle carousel autoplay"
                >
                  {autoplay ? <Pause size={9} /> : <Play size={9} />}
                  {autoplay ? 'auto-advances every 3s (click to pause)' : 'paused — slide 1–4'}
                </button>
              </Flaw>
            </div>

            <Flaw {...pin(4, '0 products above fold ❌')} className="ms-fold">
              <div className="ms-fold-line">
                <span>— 1080px Desktop Fold (scroll down to see products) —</span>
              </div>
            </Flaw>

            {/* Actual below-the-fold content so learner sees what got pushed down */}
            <div className="ms-below-section">
              <div className="ms-below-head">
                <h4>Featured Essentials</h4>
                <span>4.8 ★ (412 verified reviews)</span>
              </div>
              <div className="ms-below-grid">
                {PRODUCTS.slice(0, 4).map((p) => (
                  <div key={p.name} className="ms-below-card">
                    <div className="ms-below-thumb" style={{ background: p.bg }}>
                      <GarmentIllustration kind={p.garment} color={p.color} accent={p.accent} size={56} />
                    </div>
                    <div className="ms-below-name">{p.name}</div>
                    <div className="ms-below-price">{p.price ?? '$42.00'}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      }

      case 'mobile-nav':
        return (
          <div className="ms-phone-stage">
            <div className="ms-phone-wrap">
              <div className="ms-phone">
                <div className="ms-phone-statusbar">
                  <span>9:41</span>
                  <div className="ms-phone-notch" />
                  <span>5G ▮▮</span>
                </div>

                <Flaw {...pin(1, 'Header: 25% of screen ❌')} className="ms-m-header-wrap">
                  <div className="ms-m-announce">FREE SHIPPING ON SOME ORDERS* · NEW DROP</div>
                  <div className="ms-m-header">
                    <button
                      type="button"
                      className="ms-m-icon-btn"
                      onClick={() => setMobileDrawerOpen((o) => !o)}
                      aria-label={mobileDrawerOpen ? 'Close menu' : 'Open menu'}
                    >
                      {mobileDrawerOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                    <div className="ms-m-logo">LOOM &amp; LANE</div>
                    <Flaw {...pin(4, 'No cart badge ❌')}>
                      <ShoppingBag size={18} />
                    </Flaw>
                  </div>
                </Flaw>

                {mobileDrawerOpen ? (
                  <div className="ms-m-drawer">
                    <div className="ms-m-drawer-head">
                      <span>Menu</span>
                      <button type="button" className="ms-m-close-txt" onClick={() => setMobileDrawerOpen(false)}>
                        Close ×
                      </button>
                    </div>
                    <Flaw {...pin(3, 'Tap target: 18px (<44px) ❌')} className="ms-m-links">
                      {['Women', 'Men', 'Kids', 'Accessories', 'Collections', 'Lookbook'].map((l) => (
                        <button
                          key={l}
                          type="button"
                          className="ms-m-link"
                          onClick={() => setMobileTapFeedback(`Tapped "${l}" — 18px height (min 44px recommended)`)}
                        >
                          {l} <ChevronRight size={10} />
                        </button>
                      ))}
                      <div className="ms-m-sub">Women › Tops › Shirts › Linen (3 levels deep)</div>
                      {['Journal', 'Sustainability', 'Gift Cards', 'Stores', 'Help', 'Account'].map((l) => (
                        <button
                          key={l}
                          type="button"
                          className="ms-m-link is-plain"
                          onClick={() => setMobileTapFeedback(`Tapped "${l}" — 18px height (min 44px recommended)`)}
                        >
                          {l}
                        </button>
                      ))}
                    </Flaw>
                    <Flaw {...pin(2, 'Search buried at bottom ❌')}>
                      <div className="ms-m-search">
                        <Search size={11} /> Search store...
                      </div>
                    </Flaw>
                  </div>
                ) : (
                  <div className="ms-m-page-scroll">
                    <div className="ms-m-hero-mini">
                      <GarmentIllustration kind="shirt" color="rgba(255,255,255,0.3)" accent="rgba(255,255,255,0.65)" size={90} />
                      <h5>Be The Moment.</h5>
                      <span className="ms-m-hero-cta">Discover</span>
                    </div>
                    <div className="ms-m-body-note">
                      Notice how the oversized sticky header eats ~25% of the viewport. Tap ☰ above to inspect the menu.
                    </div>
                  </div>
                )}
              </div>
              {mobileTapFeedback && (
                <div className="ms-m-toast" role="status">
                  {mobileTapFeedback}
                </div>
              )}
            </div>
          </div>
        );

      case 'collection':
        return (
          <div className="ms-page">
            <DesktopHeader />
            <div className="ms-coll-head">
              <div>
                <h3>All Products</h3>
                <p className="ms-coll-sub">Spring / Summer Linen &amp; Cotton Essentials</p>
              </div>
              <Flaw {...pin(1, 'No filters or sort (148 SKUs) ❌')}>
                <div className="ms-coll-meta">148 products</div>
              </Flaw>
            </div>
            <div className="ms-grid">
              {PRODUCTS.map((p, i) => {
                const card = (
                  <div className="ms-card">
                    <div className="ms-card-img" style={{ background: p.bg, height: p.h }}>
                      <GarmentIllustration kind={p.garment} color={p.color} accent={p.accent} size={Math.min(86, p.h - 26)} />
                      {p.soldOut && <em className="ms-soldout">Sold out</em>}
                    </div>
                    <div className="ms-card-name">{p.name}</div>
                    <div className="ms-card-price">{p.price ?? <span className="ms-muted">View details</span>}</div>
                  </div>
                );
                if (i === 0)
                  return (
                    <Flaw key={i} {...pin(2, 'Sold out ranked #1 ❌')}>
                      {card}
                    </Flaw>
                  );
                if (i === 1)
                  return (
                    <Flaw key={i} {...pin(3, 'Mixed ratios (CLS) ❌')}>
                      {card}
                    </Flaw>
                  );
                if (i === 2)
                  return (
                    <Flaw key={i} {...pin(4, 'No price / swatches ❌')}>
                      {card}
                    </Flaw>
                  );
                return <React.Fragment key={i}>{card}</React.Fragment>;
              })}
            </div>
            <div className="ms-pagination">‹ Page 1 of 13 ›</div>
          </div>
        );

      case 'pdp':
        return (
          <div className="ms-page">
            <DesktopHeader />
            <div className="ms-pdp">
              <div className="ms-pdp-gallery">
                <div className="ms-pdp-img">
                  <GarmentIllustration
                    kind="shirt"
                    color={pdpThumb === 1 ? '#d2be9e' : pdpThumb === 2 ? '#e7dcc9' : '#dfd0ba'}
                    accent="#8d785e"
                    size={165}
                  />
                  <button
                    type="button"
                    className={`ms-pdp-heart${wishlisted ? ' is-liked' : ''}`}
                    onClick={() => setWishlisted((w) => !w)}
                    aria-label="Save to wishlist"
                  >
                    <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
                  </button>
                  <span className="ms-pdp-view-tag">{['Front View', 'Collar Detail', '100% Flax Weave'][pdpThumb]}</span>
                </div>
                <div className="ms-pdp-thumbs">
                  {['Front', 'Detail', 'Fabric'].map((label, idx) => (
                    <button
                      key={label}
                      type="button"
                      className={`ms-pdp-thumb${pdpThumb === idx ? ' is-active' : ''}`}
                      onClick={() => setPdpThumb(idx)}
                    >
                      <GarmentIllustration kind="shirt" color="#dfd0ba" accent="#97836a" size={32} />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="ms-pdp-info">
                <Flaw {...pin(1, 'No star rating / reviews ❌')}>
                  <h3 className="ms-pdp-title">The Everyday Linen Shirt</h3>
                </Flaw>
                <div className="ms-pdp-price">$68.00</div>
                <Flaw {...pin(2, 'Wall of text above buy box ❌')}>
                  <p className="ms-pdp-desc">
                    Crafted from 100% European flax linen that has been garment-washed for a lived-in softness from the very
                    first wear, the Everyday Linen Shirt is our love letter to slow summers. Linen is one of the oldest
                    textiles in the world, and our mill in Portugal has been weaving it for four generations using
                    low-impact processes. The relaxed camp collar, coconut-shell buttons and a slightly dropped shoulder
                    give it an effortless drape, while the straight hem means it works tucked or untucked. Model is 6&apos;1&quot;
                    and wears a size M. Care: machine wash cold, line dry, warm iron if desired…
                  </p>
                </Flaw>
                <div className="ms-pdp-label">Color: Sand</div>
                <Flaw {...pin(3, 'Dropdown + no size guide ❌')}>
                  <div className="ms-select-wrap">
                    <button
                      type="button"
                      className="ms-select"
                      onClick={() => setSizeDropdownOpen((o) => !o)}
                      aria-expanded={sizeDropdownOpen}
                    >
                      <span>{selectedSize ?? 'Select size'}</span>
                      <ChevronDown size={13} />
                    </button>
                    {sizeDropdownOpen && (
                      <div className="ms-select-menu">
                        {['XS', 'S', 'M', 'L', 'XL'].map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => {
                              setSelectedSize(sz);
                              setSizeDropdownOpen(false);
                            }}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </Flaw>
                <Flaw {...pin(4, 'Weak CTA (looks disabled) ❌')}>
                  <button
                    type="button"
                    className={`ms-atc${atcFlash ? ' is-flashed' : ''}`}
                    onClick={() => {
                      setAtcFlash(true);
                      window.setTimeout(() => setAtcFlash(false), 600);
                    }}
                  >
                    {atcFlash ? 'Added…' : 'Add to bag'}
                  </button>
                </Flaw>
                <Flaw {...pin(5, 'Shipping & returns buried ❌')}>
                  <div className="ms-accordion-wrap">
                    <button
                      type="button"
                      className="ms-accordion"
                      onClick={() => setShippingOpen((o) => !o)}
                      aria-expanded={shippingOpen}
                    >
                      <span>Shipping &amp; Returns</span>
                      {shippingOpen ? <Minus size={13} /> : <Plus size={13} />}
                    </button>
                    {shippingOpen && (
                      <div className="ms-accordion-body">
                        Free standard shipping on orders over $75. Free 30-day returns on unworn items with tags attached.
                      </div>
                    )}
                  </div>
                </Flaw>
              </div>
            </div>
          </div>
        );

      case 'cart':
        return (
          <div className="ms-page ms-page-cart">
            <DesktopHeader />
            <div className="ms-cart-scrim" />
            <aside className="ms-drawer" aria-label="Shopping bag drawer">
              <div className="ms-drawer-head">
                <span>Your Bag ({cartCount})</span>
                <X size={15} />
              </div>
              <div className="ms-drawer-body">
                {cartLines.length === 0 ? (
                  <div className="ms-muted" style={{ textAlign: 'center', padding: '16px 0' }}>
                    Your bag is empty.{' '}
                    <button type="button" className="ms-reset-cart" onClick={() => setCartLines(INITIAL_CART)}>
                      Restore items
                    </button>
                  </div>
                ) : (
                  cartLines.map((it) => (
                    <div key={it.id} className="ms-line">
                      <div className="ms-line-img">
                        <GarmentIllustration kind={it.garment} color={it.color} accent={it.accent} size={38} />
                      </div>
                      <div className="ms-line-info">
                        <div className="ms-line-name">{it.name}</div>
                        <div className="ms-muted">{it.variant}</div>
                        <div className="ms-qty">
                          <button type="button" onClick={() => updateQty(it.id, -1)} aria-label="Decrease quantity">
                            <Minus size={8} />
                          </button>
                          <span>{it.qty}</span>
                          <button type="button" onClick={() => updateQty(it.id, 1)} aria-label="Increase quantity">
                            <Plus size={8} />
                          </button>
                        </div>
                      </div>
                      <div className="ms-line-price">${(it.price * it.qty).toFixed(2)}</div>
                    </div>
                  ))
                )}

                <Flaw {...pin(4, 'Oversized upsell + tiny qty ❌')}>
                  <div className="ms-upsell">
                    <div className="ms-upsell-title">Complete the look ✨</div>
                    <div className="ms-upsell-row">
                      {[
                        { id: 'chino', name: 'Chino', price: 84, g: 'chino' as GarmentKind, c: '#c4cfbc', a: '#75826d' },
                        { id: 'cardigan', name: 'Cardigan', price: 129, g: 'cardigan' as GarmentKind, c: '#d8c5dc', a: '#8e7394' },
                        { id: 'tote', name: 'Tote', price: 45, g: 'tote' as GarmentKind, c: '#dfd6be', a: '#94896c' },
                      ].map((u) => (
                        <button
                          key={u.id}
                          type="button"
                          className="ms-upsell-item"
                          onClick={() =>
                            setCartLines((prev) =>
                              prev.some((x) => x.id === u.id)
                                ? prev.map((x) => (x.id === u.id ? { ...x, qty: x.qty + 1 } : x))
                                : [...prev, { id: u.id, name: u.name, variant: 'One Size', price: u.price, qty: 1, garment: u.g, color: u.c, accent: u.a }],
                            )
                          }
                        >
                          <GarmentIllustration kind={u.g} color={u.c} accent={u.a} size={36} />
                          <small>Add +</small>
                        </button>
                      ))}
                    </div>
                  </div>
                </Flaw>

                <Flaw {...pin(3, 'Prominent promo box ❌')}>
                  <div className="ms-discount">
                    <input
                      type="text"
                      value={discountInput}
                      onChange={(e) => setDiscountInput(e.target.value)}
                      placeholder="Discount code"
                      aria-label="Discount code"
                    />
                    <button type="button" onClick={() => setDiscountNote('Invalid code — try searching Google?')}>
                      Apply
                    </button>
                  </div>
                  {discountNote && <div className="ms-discount-note">{discountNote}</div>}
                </Flaw>

                <Flaw {...pin(2, 'No free-shipping bar ❌')}>
                  <div className="ms-totals">
                    <div>
                      <span>Subtotal</span>
                      <b>${cartSubtotal.toFixed(2)}</b>
                    </div>
                    <div className="ms-muted">Shipping calculated at checkout</div>
                  </div>
                </Flaw>

                <Flaw {...pin(1, 'Inverted CTA hierarchy ❌')}>
                  <div className="ms-cart-btns">
                    <button type="button" className="ms-continue">
                      CONTINUE SHOPPING
                    </button>
                    <button type="button" className="ms-checkout">
                      Checkout
                    </button>
                  </div>
                </Flaw>
                <Flaw {...pin(5, 'No trust / express pay ❌')}>
                  <div className="ms-no-trust" aria-hidden="true" />
                </Flaw>
              </div>
            </aside>
          </div>
        );
      default:
        return null;
    }
  };

  const renderFixedSurface = () => {
    switch (active) {
      case 'home':
        return (
          <div className="ms-page">
            <DesktopHeader />
            <div className="ms-hero ms-hero-fixed">
              <div className="ms-hero-pattern" aria-hidden="true" />
              <div className="ms-hero-garment" aria-hidden="true">
                <GarmentIllustration kind="shirt" color="rgba(255,255,255,0.28)" accent="rgba(255,255,255,0.55)" size={190} />
              </div>
              <div className="ms-hero-content">
                <span className="ms-hero-eyebrow">100% EUROPEAN FLAX LINEN</span>
                <h3 className="ms-hero-title">Breathable linen essentials for warm days.</h3>
                <p className="ms-hero-sub">Garment-washed in Portugal · Free 30-day returns &amp; exchanges</p>
                <button type="button" className="ms-solid-btn">
                  Shop New Linen →
                </button>
              </div>
            </div>
            <div className="ms-below-section" style={{ paddingTop: 14 }}>
              <div className="ms-below-head">
                <h4>Featured Essentials (Above the Fold)</h4>
                <span>4.8 ★ (412 verified reviews)</span>
              </div>
              <div className="ms-below-grid">
                {PRODUCTS.slice(0, 4).map((p) => (
                  <div key={p.name} className="ms-below-card">
                    <div className="ms-below-thumb" style={{ background: p.bg }}>
                      <GarmentIllustration kind={p.garment} color={p.color} accent={p.accent} size={56} />
                    </div>
                    <div className="ms-below-name">{p.name}</div>
                    <div className="ms-below-price">{p.price ?? '$42.00'}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'mobile-nav':
        return (
          <div className="ms-phone-stage">
            <div className="ms-phone-wrap">
              <div className="ms-phone">
                <div className="ms-phone-statusbar">
                  <span>9:41</span>
                  <div className="ms-phone-notch" />
                  <span>5G ▮▮</span>
                </div>
                <div className="ms-m-header ms-m-header-compact">
                  <Menu size={18} />
                  <div className="ms-m-logo">LOOM &amp; LANE</div>
                  <div className="ms-m-actions-fixed">
                    <Search size={17} />
                    <div className="ms-m-bag-wrap">
                      <ShoppingBag size={17} />
                      <span className="ms-m-badge">2</span>
                    </div>
                  </div>
                </div>
                <div className="ms-m-drawer">
                  <div className="ms-m-search-top">
                    <Search size={13} /> Search linen shirts, chinos, dresses...
                  </div>
                  <div className="ms-m-links">
                    {['New Arrivals', 'Linen Shirts', 'Trousers & Chinos', 'Dresses', 'Best Sellers'].map((l) => (
                      <div key={l} className="ms-m-link-fixed">
                        <span>{l}</span>
                        <ChevronRight size={14} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'collection':
        return (
          <div className="ms-page">
            <DesktopHeader />
            <div className="ms-coll-head">
              <div>
                <h3>All Products</h3>
                <p className="ms-coll-sub">148 items · Sorted by Best Selling (in-stock first)</p>
              </div>
            </div>
            <div className="ms-filter-bar">
              <div className="ms-filter-pills">
                <span><SlidersHorizontal size={11} /> Filters:</span>
                <button type="button">Size ▾</button>
                <button type="button">Color ▾</button>
                <button type="button">Fabric ▾</button>
                <button type="button">In Stock ✓</button>
              </div>
              <div className="ms-sort-pill">Sort: Best Selling ▾</div>
            </div>
            <div className="ms-grid ms-grid-fixed">
              {PRODUCTS.filter((p) => !p.soldOut)
                .concat(PRODUCTS.filter((p) => p.soldOut))
                .map((p, i) => (
                  <div key={i} className="ms-card">
                    <div className="ms-card-img ms-card-img-fixed" style={{ background: p.bg }}>
                      <GarmentIllustration kind={p.garment} color={p.color} accent={p.accent} size={86} />
                      {p.soldOut && <em className="ms-soldout">Notify me</em>}
                    </div>
                    <div className="ms-swatches" aria-hidden="true">
                      <span style={{ background: p.color }} />
                      <span style={{ background: '#2a2622' }} />
                      <span style={{ background: '#94a3b8' }} />
                    </div>
                    <div className="ms-card-name">{p.name}</div>
                    <div className="ms-card-rating">★★★★★ <span>(48)</span></div>
                    <div className="ms-card-price">{p.price ?? '$42.00'}</div>
                  </div>
                ))}
            </div>
          </div>
        );

      case 'pdp':
        return (
          <div className="ms-page">
            <DesktopHeader />
            <div className="ms-pdp">
              <div className="ms-pdp-gallery">
                <div className="ms-pdp-img">
                  <GarmentIllustration kind="shirt" color="#dfd0ba" accent="#8d785e" size={165} />
                </div>
              </div>
              <div className="ms-pdp-info">
                <div className="ms-pdp-rating-top">★★★★★ 4.8 (184 reviews)</div>
                <h3 className="ms-pdp-title">The Everyday Linen Shirt</h3>
                <div className="ms-pdp-price">$68.00</div>
                <ul className="ms-pdp-bullets">
                  <li>✓ 100% breathable European flax linen</li>
                  <li>✓ Pre-washed for zero shrinkage &amp; soft drape</li>
                  <li>✓ Relaxed camp collar with coconut-shell buttons</li>
                </ul>
                <div className="ms-pdp-size-head">
                  <span className="ms-pdp-label">Select Size</span>
                  <span className="ms-size-guide-link">Size Guide</span>
                </div>
                <div className="ms-size-pills">
                  {['XS', 'S', 'M', 'L', 'XL'].map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      className={`ms-size-pill${sz === 'M' ? ' is-oos' : ''}${sz === 'L' ? ' is-selected' : ''}`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
                <button type="button" className="ms-atc-fixed">
                  Add to Bag — $68.00
                </button>
                <div className="ms-pdp-trust-row">
                  <span>🚚 Free shipping $75+</span>
                  <span>↺ Free 30-day returns</span>
                  <span>📅 Arrives Thu–Mon</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'cart':
        return (
          <div className="ms-page ms-page-cart">
            <DesktopHeader />
            <div className="ms-cart-scrim" />
            <aside className="ms-drawer" aria-label="Optimized shopping bag drawer">
              <div className="ms-drawer-head">
                <span>Your Bag ({cartCount})</span>
                <X size={15} />
              </div>
              <div className="ms-shipping-bar">
                <div className="ms-shipping-bar-txt">
                  {cartSubtotal >= 75
                    ? '✓ You unlocked FREE Express Shipping!'
                    : `You're $${(75 - cartSubtotal).toFixed(2)} away from FREE shipping`}
                </div>
                <div className="ms-shipping-track">
                  <div style={{ width: `${Math.min(100, (cartSubtotal / 75) * 100)}%` }} />
                </div>
              </div>
              <div className="ms-drawer-body">
                {cartLines.map((it) => (
                  <div key={it.id} className="ms-line">
                    <div className="ms-line-img">
                      <GarmentIllustration kind={it.garment} color={it.color} accent={it.accent} size={38} />
                    </div>
                    <div className="ms-line-info">
                      <div className="ms-line-name">{it.name}</div>
                      <div className="ms-muted">{it.variant}</div>
                      <div className="ms-qty ms-qty-fixed">
                        <button type="button" onClick={() => updateQty(it.id, -1)} aria-label="Decrease quantity">
                          <Minus size={11} />
                        </button>
                        <span>{it.qty}</span>
                        <button type="button" onClick={() => updateQty(it.id, 1)} aria-label="Increase quantity">
                          <Plus size={11} />
                        </button>
                      </div>
                    </div>
                    <div className="ms-line-price">${(it.price * it.qty).toFixed(2)}</div>
                  </div>
                ))}
                <div className="ms-promo-collapsed">Have a discount code?</div>
                <div className="ms-totals">
                  <div>
                    <span>Subtotal</span>
                    <b>${cartSubtotal.toFixed(2)}</b>
                  </div>
                  <div className="ms-muted" style={{ color: '#16a34a' }}>
                    {cartSubtotal >= 75 ? 'Shipping: FREE' : 'Est. shipping: $6.00 (Free at $75)'}
                  </div>
                </div>
                <button type="button" className="ms-checkout-primary">
                  Proceed to Checkout →
                </button>
                <div className="ms-express-pay">Shop Pay · Apple Pay</div>
                <div className="ms-trust-badges">
                  <ShieldCheck size={12} /> 256-bit SSL · 30-Day Free Returns
                </div>
              </div>
            </aside>
          </div>
        );
    }
  };

  return (
    <div className="ms-root">
      {/* Surface tabs */}
      <div className="ms-tabs" role="tablist" aria-label="Store surfaces">
        {APPAREL_SURFACES.map((s, i) => (
          <button
            key={s.key}
            id={`ms-tab-${s.key}`}
            type="button"
            role="tab"
            aria-selected={active === s.key}
            className={`ms-tab${active === s.key ? ' is-active' : ''}${doneKeys.has(s.key) ? ' is-done' : ''}`}
            onClick={() => {
              setOpenPin(null);
              onSelect(s.key);
            }}
          >
            <span className="ms-tab-emoji">{doneKeys.has(s.key) ? '✅' : s.emoji}</span>
            <span className="ms-tab-label">
              <small>Surface {i + 1}</small>
              {s.tab}
            </span>
          </button>
        ))}
      </div>

      {/* Browser frame */}
      <div className="ms-browser">
        <div className="ms-browser-bar">
          <div className="ms-browser-dots">
            <span />
            <span />
            <span />
          </div>
          <div className="ms-browser-url">
            <Lock size={10} /> {meta.url}
          </div>
          <div className="ms-mode-switch" role="group" aria-label="Storefront preview mode">
            <button
              type="button"
              className={viewMode === 'broken' ? 'is-on' : ''}
              onClick={() => setViewMode('broken')}
            >
              Broken
            </button>
            <button
              type="button"
              className={viewMode === 'your-css' ? 'is-on' : ''}
              onClick={() => setViewMode('your-css')}
              disabled={liveCssRuleCount === 0}
              title={
                liveCssRuleCount > 0
                  ? `Preview ${liveCssRuleCount} CSS rule(s) from your recommendation`
                  : 'Write CSS in ```css blocks in your Technical Recommendation to preview it live'
              }
            >
              Your CSS{liveCssRuleCount > 0 ? ` (${liveCssRuleCount})` : ''}
            </button>
            <button
              type="button"
              className={viewMode === 'fixed' ? 'is-on' : ''}
              onClick={() => setViewMode('fixed')}
              title="Preview the high-converting production benchmark for this surface"
            >
              <CheckCircle2 size={11} /> Fixed
            </button>
          </div>
          <button
            type="button"
            className={`ms-xray-btn${xray ? ' is-on' : ''}`}
            onClick={() => setXray((v) => !v)}
            title="Toggle CRO X-Ray telemetry badges on flawed elements"
          >
            <ScanEye size={12} />
            <span>{xray ? 'X-Ray On' : 'CRO X-Ray'}</span>
          </button>
          <div className="ms-browser-rating" title="Baseline store conversion rate">
            <Star size={10} /> {viewMode === 'fixed' ? 'CVR ~3.8%' : 'CVR 2.1%'}
          </div>
        </div>

        {viewMode === 'your-css' && liveCssRuleCount > 0 && (
          <div className="ms-preview-banner is-css">
            Live Preview: Applying {liveCssRuleCount} CSS rule{liveCssRuleCount > 1 ? 's' : ''} from your Technical Recommendation
          </div>
        )}
        {viewMode === 'fixed' && (
          <div className="ms-preview-banner is-fixed">
            Benchmark Preview (After): Production CRO &amp; Shopify Liquid/CSS best-practice layout
          </div>
        )}

        <div className="ms-viewport" key={`${active}-${viewMode}`}>
          {viewMode === 'your-css' && liveCss && <style>{liveCss}</style>}
          {viewMode === 'fixed' ? renderFixedSurface() : renderSurface()}
        </div>

        {/* Non-clipping Hint Inspector Bar when a hint pin is clicked */}
        {showHints && activeOpenPin !== null && (
          <div className="ms-hint-bar" role="status">
            <div className="ms-hint-bar-badge">
              <Lightbulb size={13} /> Hint {activeOpenPin} of {meta.hints.length}
            </div>
            <div className="ms-hint-bar-text">{meta.hints[activeOpenPin - 1]}</div>
            <div className="ms-hint-bar-nav">
              <button
                type="button"
                onClick={() =>
                  setOpenPin({
                    surface: active,
                    pin: activeOpenPin > 1 ? activeOpenPin - 1 : meta.hints.length,
                  })
                }
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() =>
                  setOpenPin({
                    surface: active,
                    pin: activeOpenPin < meta.hints.length ? activeOpenPin + 1 : 1,
                  })
                }
              >
                Next
              </button>
              <button type="button" onClick={() => setOpenPin(null)} aria-label="Close hint">
                ×
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

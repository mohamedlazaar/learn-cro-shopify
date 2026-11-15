import React from 'react';

export type GarmentKind =
  | 'shirt'
  | 'chino'
  | 'tee'
  | 'dress'
  | 'cardigan'
  | 'tote'
  | 'trouser'
  | 'hat';

interface GarmentIllustrationProps {
  kind: GarmentKind;
  color?: string;
  accent?: string;
  size?: number;
}

/** Minimalist editorial vector garment illustrations for the simulated apparel storefront. */
export const GarmentIllustration: React.FC<GarmentIllustrationProps> = ({
  kind,
  color = '#d8c9b4',
  accent = '#9c8a73',
  size = 84,
}) => {
  switch (kind) {
    case 'shirt':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
          {/* Sleeves & body */}
          <path
            d="M34 24L14 38L24 58L35 51V102H85V51L96 58L106 38L86 24L72 19C68 25 52 25 48 19L34 24Z"
            fill={color}
            stroke={accent}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Camp collar */}
          <path d="M48 19L60 35L72 19" stroke={accent} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M48 19L41 33L55 36" fill={color} stroke={accent} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M72 19L79 33L65 36" fill={color} stroke={accent} strokeWidth="1.4" strokeLinejoin="round" />
          {/* Placket & coconut buttons */}
          <line x1="60" y1="35" x2="60" y2="100" stroke={accent} strokeWidth="1.2" strokeOpacity="0.55" />
          {[46, 60, 74, 88].map((cy) => (
            <circle key={cy} cx="60" cy={cy} r="2.1" fill={accent} fillOpacity="0.85" />
          ))}
          {/* Chest pocket */}
          <path d="M68 47H80V60C80 62 78 63 74 63C70 63 68 62 68 60V47Z" stroke={accent} strokeWidth="1.2" strokeOpacity="0.65" />
        </svg>
      );

    case 'chino':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <path
            d="M36 16H84L88 104H67L60 52L53 104H32L36 16Z"
            fill={color}
            stroke={accent}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="36" y1="24" x2="84" y2="24" stroke={accent} strokeWidth="1.4" />
          <line x1="60" y1="24" x2="60" y2="42" stroke={accent} strokeWidth="1.2" strokeOpacity="0.6" />
          <circle cx="60" cy="20" r="1.8" fill={accent} />
          <path d="M37 26C42 32 42 38 35 42" stroke={accent} strokeWidth="1.2" strokeOpacity="0.6" />
          <path d="M83 26C78 32 78 38 85 42" stroke={accent} strokeWidth="1.2" strokeOpacity="0.6" />
        </svg>
      );

    case 'tee':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <path
            d="M37 22L14 36L23 55L35 48V101H85V48L97 55L106 36L83 22C77 30 43 30 37 22Z"
            fill={color}
            stroke={accent}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M41 23C47 33 73 33 79 23" stroke={accent} strokeWidth="1.6" />
          <line x1="35" y1="95" x2="85" y2="95" stroke={accent} strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.5" />
        </svg>
      );

    case 'dress':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <path
            d="M44 16L37 46L24 104H96L83 46L76 16L66 19L60 36L54 19L44 16Z"
            fill={color}
            stroke={accent}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Wrap waist tie */}
          <path d="M37 46Q60 51 83 46" stroke={accent} strokeWidth="1.6" />
          <path d="M56 48L48 66M61 48L66 64" stroke={accent} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M50 56L42 98M70 56L78 98" stroke={accent} strokeWidth="1" strokeOpacity="0.35" />
        </svg>
      );

    case 'cardigan':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <path
            d="M36 22L14 42L21 88L33 85L35 50V102H85V50L87 85L99 88L106 42L84 22L70 19L60 44L50 19L36 22Z"
            fill={color}
            stroke={accent}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="60" y1="44" x2="60" y2="102" stroke={accent} strokeWidth="1.5" />
          {[54, 67, 80, 93].map((cy) => (
            <circle key={cy} cx="60" cy={cy} r="2.2" fill={accent} />
          ))}
          <rect x="40" y="72" width="13" height="15" rx="2" stroke={accent} strokeWidth="1.2" strokeOpacity="0.6" />
          <rect x="67" y="72" width="13" height="15" rx="2" stroke={accent} strokeWidth="1.2" strokeOpacity="0.6" />
        </svg>
      );

    case 'tote':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
          {/* Handles */}
          <path d="M44 44V26C44 17 76 17 76 26V44" stroke={accent} strokeWidth="3.2" strokeLinecap="round" />
          {/* Bag body */}
          <path
            d="M28 42H92L87 102H33L28 42Z"
            fill={color}
            stroke={accent}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="30" y1="52" x2="90" y2="52" stroke={accent} strokeWidth="1.1" strokeOpacity="0.5" />
          <rect x="48" y="65" width="24" height="12" rx="1.5" stroke={accent} strokeWidth="1.1" strokeOpacity="0.55" />
        </svg>
      );

    case 'trouser':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <path
            d="M36 16H84L93 104H65L60 50L55 104H27L36 16Z"
            fill={color}
            stroke={accent}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="36" y1="24" x2="84" y2="24" stroke={accent} strokeWidth="1.4" />
          {/* Pleats */}
          <line x1="47" y1="24" x2="43" y2="85" stroke={accent} strokeWidth="1.1" strokeOpacity="0.45" />
          <line x1="73" y1="24" x2="77" y2="85" stroke={accent} strokeWidth="1.1" strokeOpacity="0.45" />
        </svg>
      );

    case 'hat':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
          {/* Crown */}
          <path
            d="M38 64L43 34C44 30 76 30 77 34L82 64"
            fill={color}
            stroke={accent}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Brim */}
          <path
            d="M20 77C22 65 40 62 60 62C80 62 98 65 100 77C84 84 36 84 20 77Z"
            fill={color}
            stroke={accent}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M39 58Q60 62 81 58" stroke={accent} strokeWidth="1.2" strokeOpacity="0.6" />
        </svg>
      );
  }
};

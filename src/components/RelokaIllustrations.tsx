import React, { useState } from 'react';
import torontoImg from '../assets/images/landmark_canada_toronto_1796827963898.webp';
import berlinImg from '../assets/images/landmark_germany_berlin_1796827964826.webp';
import londonImg from '../assets/images/landmark_uk_london_1796827963041.webp';
import sydneyImg from '../assets/images/landmark_australia_sydney_1796827963422.webp';
import nycImg from '../assets/images/landmark_usa_nyc_1796827962960.webp';
import dubaiImg from '../assets/images/landmark_uae_dubai_1796827964163.webp';

interface DestinationVisualMeta {
  city: string;
  image?: string;
  alt: string;
  gradient: string;
}

const DESTINATION_VISUALS: Record<string, DestinationVisualMeta> = {
  CAN: {
    city: 'Toronto',
    image: torontoImg,
    alt: 'Toronto city skyline with CN Tower by Lake Ontario',
    gradient: 'from-[#0f3d5e] via-[#13547a] to-[#0d5c63]'
  },
  DEU: {
    city: 'Berlin',
    image: berlinImg,
    alt: 'Berlin cityscape and Brandenburg Gate at golden hour',
    gradient: 'from-[#103b5c] via-[#1a526e] to-[#0d5c63]'
  },
  GBR: {
    city: 'London',
    image: londonImg,
    alt: 'London Thames skyline and Tower Bridge',
    gradient: 'from-[#0b2f49] via-[#174b6d] to-[#0d5c63]'
  },
  LUX: {
    city: 'Luxembourg City',
    alt: 'Luxembourg City Adolphe Bridge arches and Grund valley skyline illustration',
    gradient: 'from-[#0f3d5e] via-[#11506b] to-[#0d5c63]'
  },
  NLD: {
    city: 'Amsterdam',
    alt: 'Amsterdam canal houses and bridges skyline illustration',
    gradient: 'from-[#0d3b5c] via-[#0f526e] to-[#0d5c63]'
  },
  IRL: {
    city: 'Dublin',
    alt: 'Dublin Samuel Beckett Bridge over River Liffey skyline illustration',
    gradient: 'from-[#0f3d5e] via-[#0d5563] to-[#126863]'
  },
  PRT: {
    city: 'Lisbon',
    alt: 'Lisbon hills, 25 de Abril bridge, and yellow tram skyline illustration',
    gradient: 'from-[#0f3d5e] via-[#165370] to-[#0d5c63]'
  },
  AUS: {
    city: 'Sydney',
    image: sydneyImg,
    alt: 'Sydney Harbour and Opera House at daylight',
    gradient: 'from-[#0b3954] via-[#0f556e] to-[#0d5c63]'
  },
  USA: {
    city: 'New York',
    image: nycImg,
    alt: 'New York City Manhattan skyline view',
    gradient: 'from-[#0b2b44] via-[#114466] to-[#0d5c63]'
  },
  ARE: {
    city: 'Dubai',
    image: dubaiImg,
    alt: 'Dubai skyline and marina waterfront at sunrise',
    gradient: 'from-[#0f3d5e] via-[#174d67] to-[#0d5c63]'
  }
};

const ArchitecturalSkylineSvg: React.FC<{ countryCode: string }> = ({ countryCode }) => {
  if (countryCode === 'LUX') {
    // Adolphe Bridge & Grund viaduct arches
    return (
      <svg viewBox="0 0 400 180" className="w-full h-full" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="luxSky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0b2c44" />
            <stop offset="100%" stopColor="#0d5c63" />
          </linearGradient>
        </defs>
        <rect width="400" height="180" fill="url(#luxSky)" />
        <circle cx="330" cy="46" r="22" fill="#f59e0b" fillOpacity="0.22" />
        <path d="M0 128 Q90 105 180 124 T400 118 L400 180 L0 180 Z" fill="#082438" fillOpacity="0.7" />
        {/* Old town spires */}
        <rect x="44" y="64" width="22" height="48" fill="#174d73" />
        <polygon points="55,40 42,64 68,64" fill="#1d5f8c" />
        <rect x="74" y="76" width="32" height="36" fill="#123f60" />
        <rect x="292" y="68" width="28" height="44" fill="#174d73" />
        <polygon points="306,46 290,68 322,68" fill="#f59e0b" fillOpacity="0.85" />
        {/* Adolphe Bridge main deck & arches */}
        <rect x="0" y="96" width="400" height="8" fill="#e2e8f0" fillOpacity="0.85" />
        <path d="M88 180 C115 104 285 104 312 180 L282 180 C262 124 138 124 118 180 Z" fill="#94a3b8" fillOpacity="0.55" />
        <path d="M22 180 C34 118 68 118 80 180 Z" fill="#0b2c44" />
        <path d="M320 180 C332 118 366 118 378 180 Z" fill="#0b2c44" />
      </svg>
    );
  }

  if (countryCode === 'NLD') {
    // Amsterdam canal gable houses & reflections
    return (
      <svg viewBox="0 0 400 180" className="w-full h-full" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="nldSky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0b2e47" />
            <stop offset="100%" stopColor="#0d5c63" />
          </linearGradient>
        </defs>
        <rect width="400" height="180" fill="url(#nldSky)" />
        <circle cx="72" cy="44" r="20" fill="#fbbf24" fillOpacity="0.22" />
        {/* Canal houses */}
        <g fill="#124566">
          <rect x="36" y="72" width="38" height="62" />
          <polygon points="36,72 55,50 74,72" fill="#1a5c85" />
          <rect x="78" y="64" width="42" height="70" fill="#175175" />
          <path d="M78 64 L78 52 L90 52 L90 44 L108 44 L108 52 L120 52 L120 64 Z" fill="#f59e0b" fillOpacity="0.75" />
          <rect x="124" y="76" width="36" height="58" />
          <polygon points="124,76 142,56 160,76" fill="#206894" />
          <rect x="164" y="68" width="40" height="66" fill="#154d70" />
          <polygon points="164,68 184,48 204,68" fill="#1a5c85" />
          <rect x="208" y="74" width="38" height="60" />
          <path d="M208 74 Q227 48 246 74 Z" fill="#206894" />
          <rect x="250" y="62" width="44" height="72" fill="#175175" />
          <polygon points="250,62 272,42 294,62" fill="#f59e0b" fillOpacity="0.6" />
          <rect x="298" y="74" width="42" height="60" />
          <polygon points="298,74 319,54 340,74" fill="#1a5c85" />
        </g>
        {/* Warm lit windows */}
        <g fill="#fde68a" fillOpacity="0.75">
          <rect x="46" y="84" width="7" height="10" rx="1" />
          <rect x="57" y="84" width="7" height="10" rx="1" />
          <rect x="89" y="78" width="8" height="11" rx="1" />
          <rect x="102" y="78" width="8" height="11" rx="1" />
          <rect x="174" y="82" width="7" height="10" rx="1" />
          <rect x="262" y="78" width="8" height="11" rx="1" />
          <rect x="275" y="78" width="8" height="11" rx="1" />
        </g>
        {/* Canal water */}
        <rect x="0" y="134" width="400" height="46" fill="#082438" />
        <path d="M0 144 Q100 138 200 144 T400 144" stroke="#5eead4" strokeOpacity="0.35" strokeWidth="2" fill="none" />
        <path d="M40 160 Q140 155 240 160 T380 158" stroke="#fbbf24" strokeOpacity="0.25" strokeWidth="1.5" fill="none" />
      </svg>
    );
  }

  if (countryCode === 'IRL') {
    // Dublin Samuel Beckett Harp Bridge & River Liffey
    return (
      <svg viewBox="0 0 400 180" className="w-full h-full" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="irlSky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0d3550" />
            <stop offset="100%" stopColor="#0f645d" />
          </linearGradient>
        </defs>
        <rect width="400" height="180" fill="url(#irlSky)" />
        <circle cx="318" cy="48" r="24" fill="#5eead4" fillOpacity="0.16" />
        {/* Skyline silhouettes */}
        <rect x="28" y="84" width="46" height="48" fill="#134866" />
        <rect x="82" y="74" width="38" height="58" fill="#103d59" />
        <rect x="286" y="78" width="44" height="54" fill="#134866" />
        <rect x="336" y="88" width="38" height="44" fill="#103d59" />
        {/* Harp-shaped bridge mast */}
        <path d="M188 132 C176 88 188 46 218 30 C210 62 204 96 202 132 Z" fill="#e2e8f0" fillOpacity="0.9" />
        {/* Bridge cables */}
        <g stroke="#bae6fd" strokeOpacity="0.65" strokeWidth="1.3">
          <line x1="208" y1="42" x2="96" y2="126" />
          <line x1="204" y1="54" x2="120" y2="126" />
          <line x1="200" y1="68" x2="144" y2="126" />
          <line x1="198" y1="82" x2="168" y2="126" />
          <line x1="208" y1="44" x2="294" y2="126" />
          <line x1="204" y1="62" x2="270" y2="126" />
          <line x1="200" y1="80" x2="246" y2="126" />
        </g>
        <rect x="0" y="124" width="400" height="7" fill="#f8fafc" fillOpacity="0.88" />
        <rect x="0" y="131" width="400" height="49" fill="#082438" />
        <path d="M30 150 H360" stroke="#f59e0b" strokeOpacity="0.3" strokeWidth="2" />
      </svg>
    );
  }

  // PRT: Lisbon 25 de Abril bridge + Alfama terracotta rooftops + yellow tram accent
  return (
    <svg viewBox="0 0 400 180" className="w-full h-full" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="prtSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f3d5e" />
          <stop offset="100%" stopColor="#0d5c63" />
        </linearGradient>
      </defs>
      <rect width="400" height="180" fill="url(#prtSky)" />
      <circle cx="88" cy="48" r="24" fill="#fbbf24" fillOpacity="0.28" />
      {/* Suspension bridge towers in distance */}
      <g stroke="#e11d48" strokeOpacity="0.55" strokeWidth="3">
        <line x1="242" y1="48" x2="242" y2="126" />
        <line x1="340" y1="54" x2="340" y2="126" />
      </g>
      <path d="M180 62 Q242 104 242 50 Q291 108 340 56 Q370 90 400 84" stroke="#f43f5e" strokeOpacity="0.55" strokeWidth="2" fill="none" />
      <rect x="0" y="126" width="400" height="54" fill="#08263b" />
      {/* Lisbon hillside buildings */}
      <rect x="24" y="92" width="52" height="36" fill="#175175" />
      <polygon points="20,92 50,76 80,92" fill="#d97706" />
      <rect x="82" y="82" width="58" height="46" fill="#1c5d85" />
      <polygon points="78,82 111,68 144,82" fill="#f59e0b" />
      <rect x="146" y="96" width="52" height="32" fill="#134563" />
      {/* Iconic yellow Lisbon tram silhouette */}
      <rect x="108" y="114" width="46" height="22" rx="4" fill="#fbbf24" />
      <rect x="114" y="118" width="10" height="8" rx="1" fill="#0f3d5e" />
      <rect x="126" y="118" width="10" height="8" rx="1" fill="#0f3d5e" />
      <rect x="138" y="118" width="10" height="8" rx="1" fill="#0f3d5e" />
    </svg>
  );
};

interface RouteDestinationVisualProps {
  countryCode: string;
  flagEmoji: string;
  countryName: string;
  badgeText?: string;
  badgeTone?: 'emerald' | 'amber' | 'slate';
  heightClass?: string;
}

export const RouteDestinationVisual: React.FC<RouteDestinationVisualProps> = ({
  countryCode,
  flagEmoji,
  countryName,
  badgeText,
  badgeTone = 'slate',
  heightClass = 'h-32 sm:h-36'
}) => {
  const [imgError, setImgError] = useState(false);
  const meta = DESTINATION_VISUALS[countryCode] || DESTINATION_VISUALS.CAN;

  const badgeCls =
    badgeTone === 'emerald'
      ? 'bg-emerald-600/95 text-white border-emerald-400/50'
      : badgeTone === 'amber'
      ? 'bg-amber-400/95 text-slate-950 border-amber-300/60'
      : 'bg-slate-900/80 text-white border-white/20';

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden rounded-xl bg-gradient-to-br ${meta.gradient} shrink-0`}
    >
      {meta.image && !imgError ? (
        <img
          src={meta.image}
          alt={meta.alt}
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <ArchitecturalSkylineSvg countryCode={countryCode} />
      )}

      {/* Subtle dark gradient scrim for crisp contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-slate-950/15"
      />

      <div className="absolute inset-x-3 bottom-2.5 flex items-end justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-7 h-7 rounded-lg bg-white/95 dark:bg-slate-900/95 shadow-xs flex items-center justify-center text-base leading-none shrink-0"
            aria-hidden="true"
          >
            {flagEmoji}
          </span>
          <div className="min-w-0">
            <span className="block text-xs font-extrabold text-white drop-shadow-xs truncate">
              {meta.city}, {countryName}
            </span>
          </div>
        </div>

        {badgeText && (
          <span
            className={`px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold border backdrop-blur-xs shrink-0 ${badgeCls}`}
          >
            {badgeText}
          </span>
        )}
      </div>
    </div>
  );
};

/**
 * Custom navy/teal/gold inline SVG illustrations for all 12 journey steps
 */
export const JourneyStepIllustration: React.FC<{ stepNumber: number }> = ({ stepNumber }) => {
  const renderIconArt = () => {
    switch (stepNumber) {
      case 1: // Route Compass
        return (
          <>
            <circle cx="48" cy="48" r="26" fill="#e0f2fe" stroke="#0f3d5e" strokeWidth="2.5" />
            <polygon points="48,28 54,48 48,68 42,48" fill="#0d5c63" />
            <polygon points="48,28 54,48 48,48" fill="#f59e0b" />
            <circle cx="48" cy="48" r="3.5" fill="#ffffff" />
          </>
        );
      case 2: // Check You Qualify (bars + checkmark)
        return (
          <>
            <rect x="20" y="50" width="12" height="22" rx="3" fill="#94a3b8" />
            <rect x="38" y="38" width="12" height="34" rx="3" fill="#0d5c63" />
            <rect x="56" y="26" width="14" height="46" rx="3" fill="#0f3d5e" />
            <circle cx="66" cy="24" r="10" fill="#f59e0b" />
            <path d="M61.5 24 L65 27.5 L71 21" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          </>
        );
      case 3: // Gather Documents (folder + passport)
        return (
          <>
            <rect x="22" y="24" width="36" height="48" rx="4" fill="#ffffff" stroke="#0f3d5e" strokeWidth="2.2" />
            <line x1="30" y1="36" x2="50" y2="36" stroke="#0d5c63" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="30" y1="45" x2="48" y2="45" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="44" y="36" width="28" height="38" rx="4" fill="#0f3d5e" />
            <circle cx="58" cy="53" r="6" fill="none" stroke="#f59e0b" strokeWidth="2" />
          </>
        );
      case 4: // Language Test (headset + A+)
        return (
          <>
            <path d="M26 50 C26 33 70 33 70 50" fill="none" stroke="#0f3d5e" strokeWidth="3.5" strokeLinecap="round" />
            <rect x="21" y="48" width="10" height="18" rx="4" fill="#0d5c63" />
            <rect x="65" y="48" width="10" height="18" rx="4" fill="#0d5c63" />
            <circle cx="48" cy="54" r="11" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
            <path d="M44 58 L48 49 L52 58 M45.5 55.5 H50.5" stroke="#0f3d5e" strokeWidth="2" strokeLinecap="round" fill="none" />
          </>
        );
      case 5: // Check Certificates (diploma + seal)
        return (
          <>
            <rect x="22" y="26" width="52" height="36" rx="4" fill="#ffffff" stroke="#0f3d5e" strokeWidth="2.4" />
            <line x1="30" y1="38" x2="56" y2="38" stroke="#0d5c63" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="30" y1="47" x2="50" y2="47" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="64" cy="56" r="11" fill="#f59e0b" />
            <path d="M59 56 L63 60 L69 52" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          </>
        );
      case 6: // Prepare Money Proof (safe ledger + coins)
        return (
          <>
            <rect x="22" y="30" width="48" height="38" rx="5" fill="#0f3d5e" />
            <rect x="28" y="38" width="36" height="6" rx="2" fill="#14b8a6" fillOpacity="0.45" />
            <circle cx="62" cy="56" r="12" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
            <path d="M62 50 V62 M58.5 53.5 C58.5 51.5 65.5 51.5 65.5 54 C65.5 56 58.5 56 58.5 58.5 C58.5 60.5 65.5 60.5 65.5 58.5" stroke="#ffffff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          </>
        );
      case 7: // Apply Online (browser form + submit)
        return (
          <>
            <rect x="18" y="24" width="60" height="48" rx="6" fill="#ffffff" stroke="#0f3d5e" strokeWidth="2.4" />
            <rect x="18" y="24" width="60" height="12" rx="4" fill="#0f3d5e" />
            <rect x="26" y="44" width="44" height="6" rx="2" fill="#e2e8f0" />
            <rect x="26" y="56" width="26" height="9" rx="3" fill="#0d5c63" />
            <circle cx="64" cy="60" r="6" fill="#f59e0b" />
          </>
        );
      case 8: // Biometrics / Embassy
        return (
          <>
            <rect x="26" y="22" width="44" height="52" rx="6" fill="#f8fafc" stroke="#0f3d5e" strokeWidth="2.4" />
            <circle cx="48" cy="40" r="9" fill="#0d5c63" />
            <path d="M35 60 C35 52 61 52 61 60" fill="#0d5c63" />
            <path d="M22 34 V24 H32 M74 34 V24 H64 M22 62 V72 H32 M74 62 V72 H64" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          </>
        );
      case 9: // Wait & Follow Up (hourglass / timeline envelope)
        return (
          <>
            <rect x="20" y="34" width="56" height="36" rx="5" fill="#ffffff" stroke="#0f3d5e" strokeWidth="2.4" />
            <path d="M22 36 L48 54 L74 36" fill="none" stroke="#0d5c63" strokeWidth="2.4" />
            <circle cx="68" cy="32" r="10" fill="#f59e0b" />
            <path d="M68 27 V32 L72 34" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </>
        );
      case 10: // Get Decision (approved stamp)
        return (
          <>
            <rect x="22" y="24" width="42" height="50" rx="5" fill="#ffffff" stroke="#0f3d5e" strokeWidth="2.2" />
            <line x1="30" y1="36" x2="56" y2="36" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="30" y1="45" x2="50" y2="45" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="62" cy="56" r="14" fill="#059669" stroke="#ffffff" strokeWidth="2.5" />
            <path d="M56 56 L60 60 L68 51" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          </>
        );
      case 11: // Prepare to Travel (luggage + ticket)
        return (
          <>
            <rect x="28" y="32" width="40" height="40" rx="6" fill="#0f3d5e" />
            <path d="M38 32 V24 H58 V32" fill="none" stroke="#0d5c63" strokeWidth="3" strokeLinecap="round" />
            <rect x="35" y="42" width="26" height="20" rx="2" fill="#14b8a6" fillOpacity="0.35" />
            <polygon points="56,18 76,24 64,34 62,27" fill="#f59e0b" />
          </>
        );
      default: // 12 Arrive & Settle In (home + key)
        return (
          <>
            <polygon points="48,22 20,44 76,44" fill="#0f3d5e" />
            <rect x="28" y="44" width="40" height="28" rx="3" fill="#ffffff" stroke="#0f3d5e" strokeWidth="2.4" />
            <rect x="43" y="54" width="10" height="18" rx="1.5" fill="#0d5c63" />
            <circle cx="66" cy="30" r="9" fill="#f59e0b" />
            <path d="M62 30 H70 M66 26 V34" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 96 96"
      className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-1"
      role="img"
      aria-label={`Illustration for step ${stepNumber}`}
    >
      <circle cx="48" cy="48" r="40" fill="#0d5c63" fillOpacity="0.06" />
      {renderIconArt()}
    </svg>
  );
};

/**
 * Custom mini SVG illustrations for the 6 Homepage feature cards
 */
export const HomeFeatureIllustration: React.FC<{ index: number }> = ({ index }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="12" fill="#0f3d5e" fillOpacity="0.05" />
      {index === 0 && (
        <>
          <circle cx="32" cy="32" r="18" fill="#0f3d5e" />
          <polygon points="32,18 37,32 32,46 27,32" fill="#f59e0b" />
          <circle cx="32" cy="32" r="2.5" fill="#ffffff" />
        </>
      )}
      {index === 1 && (
        <>
          <rect x="14" y="18" width="36" height="8" rx="4" fill="#0d5c63" />
          <rect x="14" y="30" width="28" height="8" rx="4" fill="#0f3d5e" />
          <rect x="14" y="42" width="20" height="8" rx="4" fill="#f59e0b" />
        </>
      )}
      {index === 2 && (
        <>
          <rect x="16" y="14" width="26" height="36" rx="4" fill="#ffffff" stroke="#0f3d5e" strokeWidth="2.5" />
          <line x1="22" y1="24" x2="36" y2="24" stroke="#0d5c63" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="22" y1="32" x2="34" y2="32" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="44" cy="42" r="9" fill="#059669" />
          <path d="M40 42 L43 45 L48 39" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" fill="none" />
        </>
      )}
      {index === 3 && (
        <>
          <rect x="14" y="16" width="36" height="32" rx="5" fill="#0f3d5e" />
          <rect x="20" y="23" width="14" height="10" rx="2" fill="#f59e0b" />
          <line x1="38" y1="25" x2="44" y2="25" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="38" y1="31" x2="44" y2="31" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="20" y1="40" x2="44" y2="40" stroke="#5eead4" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {index === 4 && (
        <>
          <rect x="13" y="17" width="38" height="26" rx="7" fill="#0d5c63" />
          <polygon points="22,43 22,51 31,43" fill="#0d5c63" />
          <circle cx="25" cy="30" r="2.5" fill="#ffffff" />
          <circle cx="32" cy="30" r="2.5" fill="#ffffff" />
          <circle cx="39" cy="30" r="2.5" fill="#fbbf24" />
        </>
      )}
      {index >= 5 && (
        <>
          <polygon points="32,14 14,25 50,25" fill="#0f3d5e" />
          <rect x="18" y="26" width="6" height="18" fill="#0d5c63" />
          <rect x="29" y="26" width="6" height="18" fill="#0d5c63" />
          <rect x="40" y="26" width="6" height="18" fill="#0d5c63" />
          <rect x="14" y="45" width="36" height="5" rx="2" fill="#f59e0b" />
        </>
      )}
    </svg>
  );
};

/**
 * Calm vector campus banner illustration (no stolen logos, no fake portraits)
 */
export const UniversityCampusIllustration: React.FC = () => (
  <svg
    viewBox="0 0 220 96"
    className="w-44 h-20 sm:w-52 sm:h-24 shrink-0 rounded-2xl bg-[#0b2c44]/60 border border-white/10"
    role="img"
    aria-label="Calm university campus buildings illustration"
  >
    <rect width="220" height="96" rx="12" fill="#0b2c44" />
    <circle cx="184" cy="24" r="12" fill="#fbbf24" fillOpacity="0.25" />
    {/* Main campus building */}
    <rect x="46" y="44" width="128" height="36" fill="#13486b" />
    <polygon points="110,20 38,44 182,44" fill="#1a5c85" />
    <rect x="98" y="54" width="24" height="26" rx="10" fill="#0b2c44" />
    {/* Columns */}
    <rect x="60" y="48" width="7" height="32" fill="#cbd5e1" fillOpacity="0.8" />
    <rect x="78" y="48" width="7" height="32" fill="#cbd5e1" fillOpacity="0.8" />
    <rect x="135" y="48" width="7" height="32" fill="#cbd5e1" fillOpacity="0.8" />
    <rect x="153" y="48" width="7" height="32" fill="#cbd5e1" fillOpacity="0.8" />
    {/* Side trees */}
    <circle cx="24" cy="64" r="12" fill="#0d5c63" />
    <rect x="22" y="72" width="4" height="10" fill="#94a3b8" />
    <circle cx="196" cy="64" r="12" fill="#0d5c63" />
    <rect x="194" y="72" width="4" height="10" fill="#94a3b8" />
    <rect x="0" y="80" width="220" height="16" fill="#071e30" />
  </svg>
);

/**
 * Clean geometric initial & scales monogram badge for Lawyers (no stock human portraits)
 */
export const LawyerInitialsBadge: React.FC<{ name: string }> = ({ name }) => {
  const initials = name
    .replace(/^(Dr\.|Barrister|Adv\.|Mr\.|Ms\.)\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  return (
    <div
      className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0f3d5e] to-[#0d5c63] text-white flex items-center justify-center font-extrabold text-base tracking-tight shadow-xs shrink-0 border border-teal-400/30 relative"
      aria-hidden="true"
    >
      <span>{initials || 'LG'}</span>
      <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-amber-400 border-2 border-white dark:border-slate-900" />
    </div>
  );
};

/**
 * Custom shield & red-flag vector graphic for Stay Safe / Avoid Scams
 */
export const ScamShieldIllustration: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <svg
    viewBox="0 0 96 96"
    className={`${compact ? 'w-12 h-12' : 'w-16 h-16 sm:w-20 sm:h-20'} shrink-0`}
    role="img"
    aria-label="Safety shield protection illustration"
  >
    <path
      d="M48 10 L80 22 V48 C80 68 65 81 48 88 C31 81 16 68 16 48 V22 L48 10 Z"
      fill="#0f3d5e"
      stroke="#fbbf24"
      strokeWidth="3"
    />
    <path
      d="M48 18 L72 27 V48 C72 63 60 73 48 79 C36 73 24 63 24 48 V27 L48 18 Z"
      fill="#0d5c63"
    />
    {/* Checkmark inside shield */}
    <path
      d="M36 49 L44 57 L61 39"
      stroke="#fde68a"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

/**
 * Calm compass & map vector for empty search/filter results
 */
export const CalmEmptyStateIllustration: React.FC = () => (
  <svg
    viewBox="0 0 120 96"
    className="w-28 h-24 mx-auto"
    role="img"
    aria-label="Calm empty state map illustration"
  >
    <rect x="18" y="20" width="84" height="56" rx="12" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
    <path d="M32 60 Q52 44 64 52 T90 36" stroke="#0d5c63" strokeWidth="2.5" strokeDasharray="4 4" fill="none" />
    <circle cx="32" cy="60" r="5" fill="#0f3d5e" />
    <circle cx="90" cy="36" r="6" fill="#f59e0b" />
    <circle cx="60" cy="48" r="14" fill="#ffffff" stroke="#0f3d5e" strokeWidth="2.2" />
    <path d="M56 48 H64 M60 44 V52" stroke="#0d5c63" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

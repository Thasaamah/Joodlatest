import React from 'react';

export const CATEGORY_PASTEL_BG: Record<string, string> = {
  All: '#EEF4FC',
  Automotive: '#EEF4FC',
  'Beauty and SPA': '#FDF0F6',
  Education: '#FDF5EB',
  Fashion: '#FDF0F4',
  Health: '#ECFBF3',
  'Hotels and Tourism': '#EEF4FC',
  Households: '#FDF5EB',
  'Restaurants and Cafes': '#FDF5EB',
  'Shipping and Cargo': '#EEF4FC',
  'Sports and Entertainment': '#FDF0F6',
  Others: '#ECFBF3',
};

export const CATEGORY_PASTEL_BG_DARK: Record<string, string> = {
  All: 'rgba(11,67,147,0.32)',
  Automotive: 'rgba(59,130,246,0.18)',
  'Beauty and SPA': 'rgba(236,72,153,0.18)',
  Education: 'rgba(245,158,11,0.18)',
  Fashion: 'rgba(244,63,94,0.18)',
  Health: 'rgba(16,185,129,0.18)',
  'Hotels and Tourism': 'rgba(59,130,246,0.18)',
  Households: 'rgba(245,158,11,0.18)',
  'Restaurants and Cafes': 'rgba(249,115,22,0.18)',
  'Shipping and Cargo': 'rgba(59,130,246,0.18)',
  'Sports and Entertainment': 'rgba(236,72,153,0.18)',
  Others: 'rgba(16,185,129,0.18)',
};

const renderIconPaths = (id: string, stroke: string, strokeWidth = 1.9) => {
  switch (id) {
    case 'All':
      return (
        <>
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.8" stroke={stroke} strokeWidth={strokeWidth} />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8" stroke={stroke} strokeWidth={strokeWidth} />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8" stroke={stroke} strokeWidth={strokeWidth} />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8" stroke={stroke} strokeWidth={strokeWidth} />
        </>
      );
    case 'Automotive':
      return (
        <>
          <path
            d="M4.5 14.5v-2.2c0-.9.5-1.7 1.3-2.1l1.4-2.8C7.7 6.5 8.6 6 9.6 6h4.8c1 0 1.9.5 2.4 1.4l1.4 2.8c.8.4 1.3 1.2 1.3 2.1v2.2a1.3 1.3 0 0 1-1.3 1.3H5.8a1.3 1.3 0 0 1-1.3-1.3Z"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          <circle cx="8" cy="15.8" r="1.9" stroke={stroke} strokeWidth={strokeWidth} />
          <circle cx="16" cy="15.8" r="1.9" stroke={stroke} strokeWidth={strokeWidth} />
          <path d="M5 10.6h14" stroke={stroke} strokeWidth={strokeWidth * 0.85} strokeLinecap="round" />
        </>
      );
    case 'Beauty and SPA':
      return (
        <>
          <circle cx="12" cy="8.2" r="2.2" stroke={stroke} strokeWidth={strokeWidth * 0.9} />
          <circle cx="8.8" cy="9.8" r="2.1" stroke={stroke} strokeWidth={strokeWidth * 0.9} />
          <circle cx="15.2" cy="9.8" r="2.1" stroke={stroke} strokeWidth={strokeWidth * 0.9} />
          <circle cx="12" cy="12" r="1.4" stroke={stroke} strokeWidth={strokeWidth * 0.85} />
          <path d="M12 14v5.5" stroke={stroke} strokeWidth={strokeWidth * 0.9} strokeLinecap="round" />
          <path d="M12 17.5c-2.6-.2-4.2-1.4-4.8-3 2.2-.2 3.8.9 4.8 3Z" stroke={stroke} strokeWidth={strokeWidth * 0.8} strokeLinejoin="round" />
          <path d="M12 17.5c2.6-.2 4.2-1.4 4.8-3-2.2-.2-3.8.9-4.8 3Z" stroke={stroke} strokeWidth={strokeWidth * 0.8} strokeLinejoin="round" />
        </>
      );
    case 'Education':
      return (
        <>
          <path
            d="M12 4.5 21 9l-9 4.5L3 9l9-4.5Z"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          <path
            d="M6.8 11v4.4c0 1.4 2.3 2.8 5.2 2.8s5.2-1.4 5.2-2.8V11"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M20 9.8v4.8" stroke={stroke} strokeWidth={strokeWidth * 0.9} strokeLinecap="round" />
        </>
      );
    case 'Fashion':
      return (
        <path
          d="M8.5 4.8 5 6.8 3.2 10.6l3.1 1.4 1.1-2v9.2c0 .7.6 1.3 1.3 1.3h6.6c.7 0 1.3-.6 1.3-1.3V10l1.1 2 3.1-1.4L19 6.8l-3.5-2c-.7 1.3-2 2.1-3.5 2.1s-2.8-.8-3.5-2.1Z"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
      );
    case 'Health':
      return (
        <>
          <path
            d="M12 19.6S4.2 15 4.2 9.4C4.2 6.8 6.2 4.8 8.7 4.8c1.5 0 2.6.8 3.3 1.9.7-1.1 1.8-1.9 3.3-1.9 2.5 0 4.5 2 4.5 4.6 0 5.6-7.8 10.2-7.8 10.2Z"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          <path
            d="M7.2 11.2h2.3l1.3-2.5 2.2 5 1.5-3.2.8.7h1.6"
            stroke={stroke}
            strokeWidth={strokeWidth * 0.9}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case 'Hotels and Tourism':
      return (
        <>
          <rect x="6.5" y="4.2" width="11" height="15.6" rx="2.4" stroke={stroke} strokeWidth={strokeWidth} />
          <path d="M9.6 15.8c1.4-1.2 3.4-1.2 4.8 0" stroke={stroke} strokeWidth={strokeWidth * 0.85} strokeLinecap="round" />
        </>
      );
    case 'Households':
      return (
        <>
          <path
            d="M4.2 11.2 12 4.5l7.8 6.7V18.8a1.2 1.2 0 0 1-1.2 1.2H5.4a1.2 1.2 0 0 1-1.2-1.2v-7.6Z"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          <path
            d="M9.5 20v-5.6a1.1 1.1 0 0 1 1.1-1.1h2.8a1.1 1.1 0 0 1 1.1 1.1V20"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        </>
      );
    case 'Restaurants and Cafes':
      return (
        <>
          <path
            d="M6.8 4.8v5.1c0 1.4 1.1 2.5 2.5 2.5s2.5-1.1 2.5-2.5V4.8M9.3 12.4v7"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <path
            d="M17.2 19.4V4.8c-2 .8-3.2 2.8-3.2 5.4 0 1.7.9 3 2.2 3.5h1"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case 'Shipping and Cargo':
      return (
        <>
          <path
            d="M3.8 7.2h10.2v8.4H3.8V7.2Z"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          <path
            d="M14 9.5h3.5l2.7 3.2v2.9H14V9.5Z"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          <circle cx="8" cy="16.5" r="2" stroke={stroke} strokeWidth={strokeWidth} />
          <circle cx="17" cy="16.5" r="2" stroke={stroke} strokeWidth={strokeWidth} />
        </>
      );
    case 'Sports and Entertainment':
      return (
        <>
          <path
            d="M7.5 4.8h9v4.5a4.5 4.5 0 0 1-9 0V4.8Z"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          <path
            d="M7.5 6.8H5.2c0 2.5 1.1 3.8 2.8 4M16.5 6.8h2.3c0 2.5-1.1 3.8-2.8 4"
            stroke={stroke}
            strokeWidth={strokeWidth * 0.9}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M12 13.8v4.4M8.8 19.2h6.4" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" />
        </>
      );
    case 'Others':
      return (
        <>
          <path
            d="M12 4.6 15.2 10H8.8L12 4.6Z"
            stroke={stroke}
            strokeWidth={strokeWidth * 0.95}
            strokeLinejoin="round"
          />
          <rect x="4.8" y="13.2" width="5.8" height="5.8" rx="1.4" stroke={stroke} strokeWidth={strokeWidth * 0.95} />
          <circle cx="16.3" cy="16.1" r="3" stroke={stroke} strokeWidth={strokeWidth * 0.95} />
        </>
      );
    case 'family-all':
      return (
        <>
          <circle cx="9.2" cy="8.2" r="2.8" stroke={stroke} strokeWidth={strokeWidth} />
          <path
            d="M3.8 18.8c0-2.9 2.4-5.2 5.4-5.2s5.4 2.3 5.4 5.2"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <circle cx="16.4" cy="9.2" r="2.2" stroke={stroke} strokeWidth={strokeWidth * 0.92} />
          <path
            d="M15.8 13.9c2.5.3 4.4 2.3 4.4 4.9"
            stroke={stroke}
            strokeWidth={strokeWidth * 0.92}
            strokeLinecap="round"
          />
        </>
      );
    case 'family-spouse':
      return (
        <path
          d="M12 19.6S4.2 15 4.2 9.4C4.2 6.8 6.2 4.8 8.7 4.8c1.5 0 2.6.8 3.3 1.9.7-1.1 1.8-1.9 3.3-1.9 2.5 0 4.5 2 4.5 4.6 0 5.6-7.8 10.2-7.8 10.2Z"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
      );
    case 'family-kids':
      return (
        <path
          d="m12 4.5 2.25 4.56 5.03.73-3.64 3.55.86 5.01L12 16l-4.5 2.35.86-5.01-3.64-3.55 5.03-.73L12 4.5Z"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
      );
    case 'family-parents':
      return (
        <>
          <path
            d="M4.2 11.2 12 4.5l7.8 6.7V18.8a1.2 1.2 0 0 1-1.2 1.2H5.4a1.2 1.2 0 0 1-1.2-1.2v-7.6Z"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          <path
            d="M9.5 20v-5.6a1.1 1.1 0 0 1 1.1-1.1h2.8a1.1 1.1 0 0 1 1.1 1.1V20"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        </>
      );
    case 'games-spin':
      return (
        <>
          <circle cx="12" cy="12" r="8" stroke={stroke} strokeWidth={strokeWidth} />
          <circle cx="12" cy="12" r="1.8" stroke={stroke} strokeWidth={strokeWidth * 0.9} />
          <path
            d="M12 4v6.2M12 13.8V20M4 12h6.2M13.8 12H20M6.34 6.34l4.38 4.38M13.28 13.28l4.38 4.38M17.66 6.34l-4.38 4.38M10.72 13.28l-4.38 4.38"
            stroke={stroke}
            strokeWidth={strokeWidth * 0.72}
            strokeLinecap="round"
          />
        </>
      );
    case 'games-memory':
      return (
        <>
          <rect x="3.8" y="6.2" width="10.2" height="13.2" rx="2.2" stroke={stroke} strokeWidth={strokeWidth} />
          <path
            d="M9.8 6.2V5.4c0-1.1.9-2 2-2h6.4c1.1 0 2 .9 2 2v9.8c0 1.1-.9 2-2 2h-4.2"
            stroke={stroke}
            strokeWidth={strokeWidth * 0.95}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="m8.9 10.6.7 1.4 1.5.2-1.1 1.1.3 1.5-1.4-.7-1.4.7.3-1.5-1.1-1.1 1.5-.2.7-1.4Z"
            stroke={stroke}
            strokeWidth={strokeWidth * 0.78}
            strokeLinejoin="round"
          />
        </>
      );
    case 'games-scratch':
      return (
        <>
          <rect x="3.5" y="6" width="17" height="12" rx="2.4" stroke={stroke} strokeWidth={strokeWidth} />
          <path
            d="m7.2 14.5 3.2-5 1.8 4.4 3.2-4.4 1.4 3.2"
            stroke={stroke}
            strokeWidth={strokeWidth * 0.95}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case 'games-trivia':
      return (
        <>
          <path
            d="M12 4a5.6 5.6 0 0 0-3.4 10.05c.5.39.9.98.9 1.62V16h5v-.33c0-.64.4-1.23.9-1.62A5.6 5.6 0 0 0 12 4Z"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          <path d="M9.6 18.6h4.8M10.4 21h3.2" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" />
        </>
      );
    default:
      return <circle cx="12" cy="12" r="7" stroke={stroke} strokeWidth={strokeWidth} />;
  }
};

export const CategoryLineIconBox: React.FC<{
  id: string;
  active: boolean;
  isDark?: boolean;
  size?: 'grid' | 'rail';
}> = ({ id, active, isDark = false, size = 'grid' }) => {
  const reactId = React.useId().replace(/:/g, '');
  const gradId = `cat-grad-${reactId}`;
  const iconClass = size === 'rail' ? 'h-[30px] w-[30px]' : 'h-[44px] w-[44px]';
  const strokeWidth = active ? 2.05 : isDark ? 2.0 : 1.85;

  return (
    <span className="flex shrink-0 items-center justify-center transition-transform duration-200" aria-hidden="true">
      <svg viewBox="0 0 24 24" className={iconClass} fill="none">
        {!active ? (
          <defs>
            <linearGradient id={gradId} x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              {isDark ? (
                <>
                  <stop offset="0%" stopColor="#7DD3FC" />
                  <stop offset="52%" stopColor="#F472B6" />
                  <stop offset="100%" stopColor="#FDBA74" />
                </>
              ) : (
                <>
                  <stop offset="0%" stopColor="#0B4EA2" />
                  <stop offset="52%" stopColor="#B91272" />
                  <stop offset="100%" stopColor="#F57E25" />
                </>
              )}
            </linearGradient>
          </defs>
        ) : null}
        {renderIconPaths(id, active ? '#FFFFFF' : `url(#${gradId})`, strokeWidth)}
      </svg>
    </span>
  );
};

export const CategoryBannerWatermark: React.FC<{ id: string }> = ({ id }) => (
  <svg
    viewBox="0 0 24 24"
    className="pointer-events-none h-24 w-24 text-white/22"
    fill="none"
    aria-hidden="true"
  >
    {renderIconPaths(id, 'currentColor', 1.4)}
  </svg>
);

export const getCategoryShortLabel = (id: string, fallback: string, isAr: boolean): string => {
  if (isAr) return fallback;
  switch (id) {
    case 'Beauty and SPA':
      return 'Beauty & Spa';
    case 'Hotels and Tourism':
      return 'Hotels & Tourism';
    case 'Restaurants and Cafes':
      return 'Restaurants & Cafes';
    case 'Shipping and Cargo':
      return 'Shipping & Cargo';
    case 'Sports and Entertainment':
      return 'Sports & Entertainment';
    default:
      return fallback;
  }
};

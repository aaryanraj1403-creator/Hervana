import React from 'react';

interface ProductMockupProps {
  productId: string;
  name: string;
}

export const ProductMockup: React.FC<ProductMockupProps> = ({ productId, name }) => {
  const isPink =
    productId === 'organic-pantyliners' ||
    productId === 'postpartum-care-kit' ||
    productId === 'menstrual-hygiene-kit';

  return (
    <svg
      viewBox="0 0 220 150"
      className="h-36 w-full max-w-[210px] drop-shadow-sm"
      role="img"
      aria-label={`${name} packaging mockup`}
    >
      {/* Packaging Box */}
      <rect
        x="35"
        y="14"
        width="150"
        height="122"
        rx="14"
        fill={isPink ? '#F4DCE3' : '#DCE8D8'}
        stroke="#285C40"
        strokeWidth="2"
      />
      {/* Inner Label */}
      <rect x="48" y="28" width="124" height="94" rx="8" fill="#FAF8F2" />
      {/* Brand Header */}
      <rect x="48" y="28" width="124" height="22" rx="8" fill="#285C40" />
      <text
        x="110"
        y="43"
        textAnchor="middle"
        fill="#FAF8F2"
        fontSize="10"
        fontWeight="bold"
        fontFamily="Georgia, serif"
      >
        HERVANA
      </text>
      {/* Leaf Emblem */}
      <circle cx="110" cy="74" r="14" fill="#A8C3A0" fillOpacity="0.35" />
      <path
        d="M110 64 C103 64 100 70 100 75 C100 81 105 84 110 85 C115 84 120 81 120 75 C120 70 117 64 110 64 Z"
        fill="#285C40"
        fillOpacity="0.85"
      />
      {/* Tagline */}
      <text
        x="110"
        y="102"
        textAnchor="middle"
        fill="#24352B"
        fontSize="7.5"
        fontWeight="600"
      >
        {name.slice(0, 22)}
      </text>
      <text x="110" y="113" textAnchor="middle" fill="#4E6356" fontSize="6">
        Illustrative Eco-Care
      </text>
    </svg>
  );
};

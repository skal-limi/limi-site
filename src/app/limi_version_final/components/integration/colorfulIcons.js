// Actual brand logo icons for IntegrationShowcaseSection
export const renderColorfulIcon = (iconType, color) => {
  const size = 48;
  
  const icons = {
    calendar: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#4285F4"/>
        <path d="M3 8h18v2H3z" fill="#EA4335"/>
        <text x="12" y="17" fontSize="10" fontWeight="bold" fill="white" textAnchor="middle">31</text>
      </svg>
    ),
    whatsapp: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill={color}/>
        <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.51 3.58 1.39 5.06L2 22l5.06-1.39C8.54 21.49 10.27 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z" fill={color}/>
        <path d="M16.5 14.5c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43s.17-.25.25-.41c.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.23-.17-.48-.29z" fill="white"/>
      </svg>
    ),
    ubereats: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="4" fill={color}/>
        <path d="M8 8h8M8 12h8M8 16h5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    uber: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="4" fill={color}/>
        <path d="M12 7v10M7 12h10" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
    stripe: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="4" fill={color}/>
        <path d="M12 8c-2 0-3 1-3 2s1 2 3 2 3 1 3 2-1 2-3 2" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    gmail: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" fill={color}/>
        <path d="M22 6l-10 7L2 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    sms: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" fill={color}/>
        <circle cx="9" cy="10" r="1.5" fill="white"/>
        <circle cx="12" cy="10" r="1.5" fill="white"/>
        <circle cx="15" cy="10" r="1.5" fill="white"/>
      </svg>
    ),
    booking: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill={color}/>
        <path d="M9 22V12h6v10" fill="white" opacity="0.3"/>
      </svg>
    ),
    opentable: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill={color}/>
        <path d="M8 12h8M12 8v8" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    telegram: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill={color}/>
        <path d="M16 8l-8 5 2 6 2-4 4-2z" fill="white"/>
      </svg>
    ),
    weather: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="10" r="4" fill={color}/>
        <path d="M12 2v2M12 18v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    hue: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="5" fill={color}/>
        <path d="M12 1v6M12 17v6M4.22 4.22l4.24 4.24M15.54 15.54l4.24 4.24M1 12h6M17 12h6M4.22 19.78l4.24-4.24M15.54 8.46l4.24-4.24" stroke={color} strokeWidth="2"/>
      </svg>
    ),
    twilio: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill={color}/>
        <circle cx="8" cy="8" r="2" fill="white"/>
        <circle cx="16" cy="8" r="2" fill="white"/>
        <circle cx="8" cy="16" r="2" fill="white"/>
        <circle cx="16" cy="16" r="2" fill="white"/>
      </svg>
    ),
    fedex: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="8" width="20" height="8" rx="2" fill={color}/>
        <path d="M6 12h3M15 12h3" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    hotel: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="16" rx="2" fill={color} opacity="0.3"/>
        <rect x="3" y="4" width="18" height="4" fill={color}/>
        <circle cx="8" cy="10" r="2" fill={color}/>
        <rect x="13" y="9" width="6" height="3" rx="1" fill={color}/>
      </svg>
    ),
    concierge: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="3" fill={color}/>
        <path d="M6 21v-2a6 6 0 0 1 12 0v2" fill={color} opacity="0.6"/>
        <path d="M12 14l-3 3h6l-3-3z" fill={color}/>
      </svg>
    ),
    laundry: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="5" y="2" width="14" height="20" rx="2" fill={color} opacity="0.3"/>
        <rect x="5" y="2" width="14" height="4" rx="2" fill={color}/>
        <circle cx="12" cy="14" r="5" fill={color} opacity="0.6"/>
        <path d="M12 11v6M9 14h6" stroke="white" strokeWidth="2"/>
      </svg>
    ),
    spa: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M12 2C8 2 5 5 5 9c0 4 3 7 7 7s7-3 7-7c0-4-3-7-7-7z" fill={color} opacity="0.6"/>
        <path d="M12 16c-3 0-5 2-5 4v2h10v-2c0-2-2-4-5-4z" fill={color}/>
      </svg>
    ),
    zoom: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="6" width="20" height="12" rx="2" fill={color}/>
        <path d="M15 9l5-3v12l-5-3" fill={color} opacity="0.7"/>
      </svg>
    ),
    instacart: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM17 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" fill={color}/>
        <path d="M7.17 14.75l.03-.12.9-3.63H17l3-7H6.54l-.94-2H2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.13 0-.25-.11-.25-.25z" fill={color}/>
      </svg>
    ),
    pharmacy: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="4" y="4" width="16" height="16" rx="2" fill={color} opacity="0.3"/>
        <path d="M12 8v8M8 12h8" stroke={color} strokeWidth="3" strokeLinecap="round"/>
      </svg>
    ),
    movies: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="6" width="20" height="12" rx="2" fill={color}/>
        <polygon points="10,9 10,15 15,12" fill="white"/>
      </svg>
    ),
    metro: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="6" y="4" width="12" height="16" rx="2" fill={color}/>
        <rect x="6" y="4" width="12" height="8" fill={color} opacity="0.6"/>
        <circle cx="9" cy="17" r="1.5" fill="white"/>
        <circle cx="15" cy="17" r="1.5" fill="white"/>
      </svg>
    ),
    carrental: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M5 11l1.5-4.5h11L19 11" fill={color} opacity="0.3"/>
        <path d="M5 11h14v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-6z" fill={color}/>
        <circle cx="8" cy="15" r="1.5" fill="white"/>
        <circle cx="16" cy="15" r="1.5" fill="white"/>
      </svg>
    ),
    flights: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" fill={color}/>
      </svg>
    ),
    amazon: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M4 19h16M4 19c0-2 2-3 4-3s4 1 4 3M4 19c0-2 2-3 4-3" stroke={color} strokeWidth="2"/>
        <path d="M12 8c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4" fill={color}/>
      </svg>
    ),
    tickets: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="7" width="20" height="10" rx="2" fill={color}/>
        <circle cx="2" cy="12" r="2" fill="#121212"/>
        <circle cx="22" cy="12" r="2" fill="#121212"/>
        <path d="M10 7v10M14 7v10" stroke="white" strokeWidth="1" strokeDasharray="2 2"/>
      </svg>
    ),
    news: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="2" fill={color} opacity="0.3"/>
        <rect x="6" y="6" width="12" height="3" rx="1" fill={color}/>
        <rect x="6" y="11" width="8" height="2" rx="1" fill={color}/>
        <rect x="6" y="15" width="10" height="2" rx="1" fill={color}/>
      </svg>
    ),
    instagram: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="url(#instagramGradient)"/>
        <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="2" fill="none"/>
        <circle cx="17.5" cy="6.5" r="1.5" fill="white"/>
        <defs>
          <linearGradient id="instagramGradient" x1="2" y1="22" x2="22" y2="2">
            <stop offset="0%" stopColor="#FD5" />
            <stop offset="50%" stopColor="#FF543E" />
            <stop offset="100%" stopColor="#C837AB" />
          </linearGradient>
        </defs>
      </svg>
    ),
    spotify: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill={color}/>
        <path d="M8 10c2-1 6-1 8 0M8 13c1.5-.5 4.5-.5 6 0M9 16c1-.3 3-.3 4 0" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    gaming: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="4" y="8" width="16" height="8" rx="4" fill={color}/>
        <circle cx="8" cy="12" r="1.5" fill="white"/>
        <circle cx="16" cy="10" r="1" fill="white"/>
        <circle cx="16" cy="14" r="1" fill="white"/>
      </svg>
    ),
    arvr: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="8" width="20" height="8" rx="2" fill={color}/>
        <circle cx="8" cy="12" r="2" fill="white"/>
        <circle cx="16" cy="12" r="2" fill="white"/>
      </svg>
    ),
    crypto: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill={color}/>
        <path d="M12 6v12M9 9h6M9 15h6" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
    nft: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="2" fill="url(#nftGradient)"/>
        <path d="M8 8h8v8H8z" fill="white" opacity="0.3"/>
        <defs>
          <linearGradient id="nftGradient" x1="3" y1="3" x2="21" y2="21">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>
      </svg>
    ),
    pets: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <ellipse cx="12" cy="14" rx="4" ry="3" fill={color}/>
        <circle cx="8" cy="9" r="2" fill={color}/>
        <circle cx="16" cy="9" r="2" fill={color}/>
        <circle cx="6" cy="12" r="1.5" fill={color}/>
        <circle cx="18" cy="12" r="1.5" fill={color}/>
      </svg>
    ),
    fitness: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill={color}/>
        <circle cx="12" cy="12" r="3" fill="white"/>
      </svg>
    ),
    doordash: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="4" fill={color}/>
        <path d="M7 12h10M12 7v10" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
    paypal: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M7 4h8c3 0 5 2 5 5s-2 5-5 5h-3l-1 6H8l3-16z" fill={color}/>
        <path d="M9 10h7c2 0 4 1.5 4 3.5S18 17 16 17h-2l-1 4H10l2-11z" fill={color} opacity="0.6"/>
      </svg>
    ),
    airbnb: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M12 2C10 2 8 4 8 6c0 2 2 4 4 4s4-2 4-4c0-2-2-4-4-4z" fill={color}/>
        <path d="M12 10c-4 0-8 3-8 7v3h16v-3c0-4-4-7-8-7z" fill={color} opacity="0.6"/>
      </svg>
    ),
    nest: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="8" fill={color} opacity="0.3"/>
        <circle cx="12" cy="12" r="5" fill={color}/>
        <circle cx="12" cy="12" r="2" fill="white"/>
      </svg>
    )
  };

  return icons[iconType] || icons.hue;
};

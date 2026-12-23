/** Small drawings that build themselves as the cards appear: coins, a clock, a stack of papers. */
export const COST_ART = [
  <>
    <svg className="cost-icon" data-k="0" viewBox="0 0 120 84" fill="none" aria-hidden>
      <path className="cost-receipt" d="M24 6h44v66l-7.3-6-7.3 6-7.4-6-7.3 6-7.4-6-7.3 6z" fill="#fff"></path>
      <path d="M33 20h26M33 30h18M33 40h22" stroke="#C6CBE0" strokeWidth="4" strokeLinecap="round"></path>
      <g className="coin-1">
        <ellipse cx="86" cy="70" rx="20" ry="8" fill="#A66F14"></ellipse>
        <ellipse cx="86" cy="65" rx="20" ry="8" fill="#D49C34"></ellipse>
      </g>
      <g className="coin-2">
        <ellipse cx="86" cy="58" rx="20" ry="8" fill="#A66F14"></ellipse>
        <ellipse cx="86" cy="53" rx="20" ry="8" fill="#E2B04E"></ellipse>
      </g>
      <g className="coin-3">
        <ellipse cx="86" cy="46" rx="20" ry="8" fill="#A66F14"></ellipse>
        <ellipse cx="86" cy="41" rx="20" ry="8" fill="#F6DC92"></ellipse>
      </g>
    </svg>
  </>,
  <>
    <svg className="cost-icon" data-k="1" viewBox="0 0 120 84" fill="none" aria-hidden>
      <circle cx="60" cy="42" r="35" fill="#fff"></circle>
      <circle cx="60" cy="42" r="35" stroke="#E4E6F1" strokeWidth="7"></circle>
      <circle
        className="clock-ring"
        cx="60"
        cy="42"
        r="35"
        stroke="url(#coG)"
        strokeWidth="7"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray="100"
        transform="rotate(-90 60 42)"
      ></circle>
      <g className="clock-hand">
        <path d="M60 42V21" stroke="#0A2B5E" strokeWidth="5" strokeLinecap="round"></path>
      </g>
      <path d="M60 42l12 8" stroke="#0A2B5E" strokeWidth="5" strokeLinecap="round"></path>
      <circle cx="60" cy="42" r="4.5" fill="#D49C34"></circle>
      <defs>
        <linearGradient id="coG" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#F6DC92"></stop>
          <stop offset="1" stopColor="#C98F2B"></stop>
        </linearGradient>
      </defs>
    </svg>
  </>,
  <>
    <svg className="cost-icon" data-k="2" viewBox="0 0 120 84" fill="none" aria-hidden>
      <g className="sheet-1">
        <rect x="36" y="8" width="48" height="64" rx="6" fill="#DDE3F4"></rect>
      </g>
      <g className="sheet-2">
        <rect x="36" y="8" width="48" height="64" rx="6" fill="#EFF2FB"></rect>
      </g>
      <rect x="36" y="8" width="48" height="64" rx="6" fill="#fff"></rect>
      <circle cx="49" cy="23" r="6" fill="#0A2B5E"></circle>
      <path d="M60 20h16M60 27h10M44 40h32M44 49h32M44 58h20" stroke="#C6CBE0" strokeWidth="4" strokeLinecap="round"></path>
      <g className="cost-tick">
        <circle cx="84" cy="66" r="13" fill="#0F7A54"></circle>
        <path d="M78 66.5l4.3 4.3 8-8.6" stroke="#fff" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round"></path>
      </g>
    </svg>
  </>,
];

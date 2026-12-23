const DISPLAY = { fontFamily: 'var(--font-display), sans-serif' };

/** Small drawings of each paper. The cards and the folder point to them by name. */
export const PaperArt = () => (
  <svg width="0" height="0" aria-hidden style={{ position: 'absolute' }}>
    <defs>
      <g id="paper-ct">
        <rect width="120" height="90" rx="7" fill="#fff"></rect>
        <text x="12" y="19" style={DISPLAY} fontWeight="900" fontSize="12" fill="#0A2B5E">
          Contract
        </text>
        <path d="M12 30h84M12 39h96M12 48h60" stroke="#CBD8D3" strokeWidth="3.5" strokeLinecap="round"></path>
        <path d="M12 78h54" stroke="#8A90AE" strokeWidth="1"></path>
        <path
          d="M15 73c6-15 11-13 8-3s7-11 11-8-1 10 7 5 8-4 16-3"
          fill="none"
          stroke="#0A2B5E"
          strokeWidth="2.2"
          strokeLinecap="round"
        ></path>
        <g transform="translate(66 71) rotate(-38)">
          <path d="M9-4h31a4 4 0 0 1 0 8H9z" fill="#D49C34"></path>
          <path d="M0 0l9-4v8z" fill="#0A2B5E"></path>
        </g>
      </g>
      <g id="paper-sk">
        <rect width="120" height="90" rx="7" fill="#fff"></rect>
        <text x="12" y="19" style={DISPLAY} fontWeight="900" fontSize="12" fill="#0A2B5E">
          Skill level
        </text>
        <rect x="12" y="58" width="30" height="22" rx="4" fill="#3E8F6C"></rect>
        <rect x="45" y="46" width="30" height="34" rx="4" fill="#1F7A56"></rect>
        <rect x="78" y="32" width="30" height="48" rx="4" fill="#0B5238"></rect>
        <g fill="#fff" textAnchor="middle" style={DISPLAY} fontWeight="900" fontSize="14">
          <text x="27" y="74">
            3
          </text>
          <text x="60" y="74">
            2
          </text>
          <text x="93" y="74">
            1
          </text>
        </g>
      </g>
      <g id="paper-dg">
        <rect width="120" height="90" rx="7" fill="#fff"></rect>
        <rect x="6" y="6" width="108" height="78" rx="4" fill="#FFFBF0" stroke="#D49C34" strokeWidth="1.8"></rect>
        <text x="60" y="28" textAnchor="middle" style={DISPLAY} fontWeight="900" fontSize="16" fill="#0A2B5E">
          Degree
        </text>
        <path d="M26 38h68M36 46h48" stroke="#D9D3BF" strokeWidth="3.5" strokeLinecap="round"></path>
        <path d="M53 66l-5 16 12-5 12 5-5-16z" fill="#0F7A54"></path>
        <circle cx="60" cy="62" r="10" fill="#D49C34"></circle>
        <circle cx="60" cy="62" r="6" fill="#F6DC92"></circle>
      </g>
      <g id="paper-sl">
        <rect width="120" height="90" rx="7" fill="#fff"></rect>
        <path d="M7 0h106a7 7 0 0 1 7 7v17H0V7a7 7 0 0 1 7-7z" fill="#0F7A54"></path>
        <text x="12" y="17" style={DISPLAY} fontWeight="900" fontSize="12" fill="#fff">
          Payslip
        </text>
        <text x="12" y="47" style={DISPLAY} fontWeight="900" fontSize="16" fill="#0A2B5E">
          AED 15,000
        </text>
        <path d="M12 60h62M12 70h44M12 80h54" stroke="#CBD8D3" strokeWidth="3.5" strokeLinecap="round"></path>
        <ellipse cx="96" cy="78" rx="13" ry="5" fill="#A66F14"></ellipse>
        <ellipse cx="96" cy="72" rx="13" ry="5" fill="#D49C34"></ellipse>
        <ellipse cx="96" cy="66" rx="13" ry="5" fill="#F6DC92"></ellipse>
      </g>
      <g id="paper-pm">
        <rect width="120" height="90" rx="7" fill="#fff"></rect>
        <path d="M7 0h106a7 7 0 0 1 7 7v17H0V7a7 7 0 0 1 7-7z" fill="#0A2B5E"></path>
        <text x="12" y="17" style={DISPLAY} fontWeight="900" fontSize="12" fill="#fff">
          Permit
        </text>
        <rect x="12" y="34" width="34" height="44" rx="4" fill="#CDEBDB"></rect>
        <circle cx="29" cy="50" r="7" fill="#0F7A54"></circle>
        <path d="M16 78c0-12 5-18 13-18s13 6 13 18z" fill="#0F7A54"></path>
        <path d="M56 40h50M56 50h38" stroke="#CBD8D3" strokeWidth="3.5" strokeLinecap="round"></path>
        <rect x="84" y="61" width="24" height="17" rx="3.5" fill="#E9BE5E"></rect>
        <path d="M84 69.5h24M92 61v17M100 61v17" stroke="#A66F14" strokeWidth="1"></path>
      </g>
      <g id="paper-in">
        <rect width="120" height="90" rx="7" fill="#fff"></rect>
        <text x="12" y="23" style={DISPLAY} fontWeight="900" fontSize="15" fill="#0A2B5E">
          AED 360,000
        </text>
        <path d="M12 80h96" stroke="#CBD8D3" strokeWidth="2"></path>
        <path d="M14 79V65h11v14zM30 79V60h11v19zM46 79V63h11v16z" fill="#8CCDB0"></path>
        <path d="M62 79V54h11v25zM78 79V47h11v32zM94 79V38h11v41z" fill="#0F7A54"></path>
        <path
          d="M18 56l17-6 16 3 17-10 16-7"
          fill="none"
          stroke="#D49C34"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
      </g>
      <g id="paper-bk">
        <rect width="120" height="90" rx="7" fill="#fff"></rect>
        <path d="M12 21l13-10 13 10v3H12zM15 26h4v9h-4zM23 26h4v9h-4zM31 26h4v9h-4zM12 36h26v3H12z" fill="#0A2B5E"></path>
        <text x="46" y="29" style={DISPLAY} fontWeight="900" fontSize="12" fill="#0A2B5E">
          Statement
        </text>
        <path d="M12 52h46M12 64h38M12 76h52" stroke="#CBD8D3" strokeWidth="3.5" strokeLinecap="round"></path>
        <path d="M86 52h22M80 64h28M90 76h18" stroke="#0F7A54" strokeWidth="4.5" strokeLinecap="round"></path>
      </g>
      <g id="paper-iv">
        <rect width="120" height="90" rx="7" fill="#fff"></rect>
        <text x="12" y="20" style={DISPLAY} fontWeight="900" fontSize="12" fill="#0A2B5E">
          Your share
        </text>
        <circle cx="36" cy="55" r="18" fill="none" stroke="#CDEBDB" strokeWidth="12"></circle>
        <path d="M36 37a18 18 0 0 1 15.6 27" fill="none" stroke="#0F7A54" strokeWidth="12"></path>
        <path d="M72 42h36M72 53h26M72 64h32" stroke="#CBD8D3" strokeWidth="3.5" strokeLinecap="round"></path>
        <path d="M72 76h20" stroke="#D49C34" strokeWidth="4" strokeLinecap="round"></path>
      </g>
      <g id="paper-lc">
        <rect width="120" height="90" rx="7" fill="#fff"></rect>
        <rect x="5" y="5" width="110" height="80" rx="4" fill="none" stroke="#BFD0E8" strokeWidth="1.5"></rect>
        <text x="13" y="24" style={DISPLAY} fontWeight="900" fontSize="13" fill="#0A2B5E">
          Trade licence
        </text>
        <path d="M13 36h70M13 46h52M13 56h46M13 66h34" stroke="#CBD8D3" strokeWidth="3.5" strokeLinecap="round"></path>
        <circle cx="91" cy="62" r="15" fill="#E3F5EB" stroke="#0F7A54" strokeWidth="2.5"></circle>
        <path d="M84 62l5 5 9-10" fill="none" stroke="#0F7A54" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"></path>
      </g>
    </defs>
  </svg>
);

export const ReadyStamp = () => (
  <svg aria-hidden viewBox="0 0 200 112" fill="none" stroke="#0B5238" strokeWidth="5">
    <rect x="6" y="8" width="188" height="96" rx="12"></rect>
    <g fill="#0B5238" stroke="none" textAnchor="middle" style={DISPLAY} fontWeight="900">
      <text x="100" y="60" fontSize="38">
        READY
      </text>
      <text x="100" y="86" fontSize="20">
        EMPRESO
      </text>
    </g>
  </svg>
);

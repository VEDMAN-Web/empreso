/** The big EMPRESO word with a plane that lights it up as it flies past. */
export const FooterWordmark = () => (
  <svg className="footer-wings" aria-hidden viewBox="0 -90 1240 305">
    <defs>
      <linearGradient id="ftA" gradientUnits="userSpaceOnUse" x1="0" y1="27" x2="0" y2="210">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity=".95"></stop>
        <stop offset="0.45" stopColor="#E4DCF6" stopOpacity=".6"></stop>
        <stop offset="1" stopColor="#B9A8E0" stopOpacity=".14"></stop>
      </linearGradient>
      <linearGradient id="ftB" gradientUnits="userSpaceOnUse" x1="-260" y1="0" x2="180" y2="0">
        <stop offset="0" stopColor="#D49C34" stopOpacity="0"></stop>
        <stop offset="0.5" stopColor="#E9B852"></stop>
        <stop offset="0.75" stopColor="#FFF0BC"></stop>
        <stop offset="1" stopColor="#FFF0BC" stopOpacity="0"></stop>
      </linearGradient>
      <linearGradient id="ftT" gradientUnits="userSpaceOnUse" x1="-430" y1="0" x2="-36" y2="0">
        <stop offset="0" stopColor="#F6D27A" stopOpacity="0"></stop>
        <stop offset="1" stopColor="#FFE8A8" stopOpacity=".9"></stop>
      </linearGradient>
      <clipPath id="ftC">
        <text x="0" y="205" textLength="1240">
          EMPRESO
        </text>
      </clipPath>
    </defs>
    <text x="0" y="205" textLength="1240" fill="url(#ftA)">
      EMPRESO
    </text>
    <g clipPath="url(#ftC)">
      <rect className="footer-wordmark" x="-260" y="0" width="440" height="215" fill="url(#ftB)"></rect>
    </g>
    <g className="footer-plane">
      <rect x="-430" y="-4" width="394" height="8" rx="4" fill="url(#ftT)"></rect>
      <g transform="rotate(89) scale(.72)">
        <path
          fill="url(#pR)"
          d="M4 -14C16 -8 40 10 62 26C64 28 64.5 32 64 35L60 34C42 25 22 18 4 17ZM3 38C10 41 18 47 25 53C26.5 54.5 26.5 57 26 59C18 55.5 10 53 3 52Z"
        ></path>
        <path
          fill="url(#pL)"
          d="M-4 -14C-16 -8 -40 10 -62 26C-64 28 -64.5 32 -64 35L-60 34C-42 25 -22 18 -4 17ZM-3 38C-10 41 -18 47 -25 53C-26.5 54.5 -26.5 57 -26 59C-18 55.5 -10 53 -3 52Z"
        ></path>
        <path
          fill="url(#pB)"
          d="M0 -64C5 -62 8.5 -52 8.5 -40L8.5 26C8.5 42 5 54 1.8 62L-1.8 62C-5 54 -8.5 42 -8.5 26L-8.5 -40C-8.5 -52 -5 -62 0 -64Z"
        ></path>
      </g>
    </g>
  </svg>
);

export const ContactIcons = {
  whatsapp: (
    <svg
      width="1.3125rem"
      height="1.3125rem"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#3A2503"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 20l1.3-4A8 8 0 1 1 8.5 19z"></path>
      <path d="M9 11h6M9 14h3.5"></path>
    </svg>
  ),
  email: (
    <svg
      width="1.3125rem"
      height="1.3125rem"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#3A2503"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="14" rx="2.5"></rect>
      <path d="M4 7.5l8 6 8-6"></path>
    </svg>
  ),
  office: (
    <svg
      width="1.3125rem"
      height="1.3125rem"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#3A2503"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21c4.5-4.8 7-8.2 7-11.5a7 7 0 0 0-14 0C5 12.8 7.5 16.2 12 21z"></path>
      <circle cx="12" cy="9.5" r="2.5"></circle>
    </svg>
  ),
};

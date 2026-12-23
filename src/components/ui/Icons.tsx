type IconProps = { size?: number; color?: string; width?: number };

export const ArrowRight = ({ size = 16, color = 'currentColor', width = 3 }: IconProps) => (
  <svg
    width={`${size / 16}rem`}
    height={`${size / 16}rem`}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

export const TickMark = ({ size = 11 }: IconProps) => (
  <svg
    width={`${size / 16}rem`}
    height={`${size / 16}rem`}
    viewBox="0 0 24 24"
    fill="none"
    stroke="#fff"
    strokeWidth={4.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M4 12.5l5.5 5.5L20 7" />
  </svg>
);

/** A white tick in a green circle. */
export const Tick = () => (
  <span className="tick" aria-hidden>
    <TickMark />
  </span>
);

const WINGS = [
  'M90 132C130 58 200 40 280 40C330 40 368 36 394 24C364 84 311 102 240 102C180 102 130 106 90 132Z',
  'M68 238C108 164 178 146 258 146C278 146 296 142 322 130C292 190 254 208 218 208C158 208 108 212 68 238Z',
  'M46 344C86 270 156 252 236 252C268 252 294 248 320 236C290 296 246 314 196 314C136 314 86 318 46 344Z',
];

/** The three wings of the logo, without the plane. */
export function Wings({ height, colors = ['#fff', '#EBC05C', '#fff'] }: { height: number; colors?: string[] }) {
  return (
    <svg aria-hidden height={`${height / 16}rem`} viewBox="46 24 348 320" style={{ display: 'block', flex: 'none' }}>
      {WINGS.map((d, i) => (
        <path key={i} fill={colors[i]} d={d} />
      ))}
    </svg>
  );
}

/** The full logo mark: three wings and the plane that flies up along them. */
export const LogoMark = () => (
  <svg
    aria-hidden
    width="2.3125rem"
    height="2.125rem"
    viewBox="46 24 348 320"
    style={{ display: 'block', flex: 'none', overflow: 'visible' }}
  >
    <path fill="url(#wN)" d="M90 132C130 58 200 40 280 40C330 40 368 36 394 24C364 84 311 102 240 102C180 102 130 106 90 132Z"></path>
    <path
      fill="url(#wG)"
      d="M68 238C108 164 178 146 258 146C278 146 296 142 322 130C292 190 254 208 218 208C158 208 108 212 68 238Z"
    ></path>
    <path fill="url(#wN2)" d="M46 344C86 270 156 252 236 252C268 252 294 248 320 236C290 296 246 314 196 314C136 314 86 318 46 344Z"></path>
    <g transform="translate(34 344) rotate(11.7)">
      <g className="logo-plane">
        <rect className="logo-trail" x="-11" y="70" width="22" height="190" rx="11" fill="url(#pT)"></rect>
        <g transform="scale(1.3)">
          <g fill="url(#pR)">
            <path d="M4 -14C16 -8 40 10 62 26C64 28 64.5 32 64 35L60 34C42 25 22 18 4 17Z"></path>
            <path d="M3 38C10 41 18 47 25 53C26.5 54.5 26.5 57 26 59C18 55.5 10 53 3 52Z"></path>
          </g>
          <g fill="url(#pL)">
            <path d="M-4 -14C-16 -8 -40 10 -62 26C-64 28 -64.5 32 -64 35L-60 34C-42 25 -22 18 -4 17Z"></path>
            <path d="M-3 38C-10 41 -18 47 -25 53C-26.5 54.5 -26.5 57 -26 59C-18 55.5 -10 53 -3 52Z"></path>
          </g>
          <path
            fill="url(#pB)"
            d="M0 -64C5 -62 8.5 -52 8.5 -40L8.5 26C8.5 42 5 54 1.8 62L-1.8 62C-5 54 -8.5 42 -8.5 26L-8.5 -40C-8.5 -52 -5 -62 0 -64Z"
          ></path>
        </g>
      </g>
    </g>
  </svg>
);

/** The gold plane, pointing up. */
export const Plane = () => (
  <svg viewBox="-68 -68 136 136" aria-hidden>
    <g transform="scale(1)">
      <g fill="url(#pR)">
        <path d="M4 -14C16 -8 40 10 62 26C64 28 64.5 32 64 35L60 34C42 25 22 18 4 17Z"></path>
        <path d="M3 38C10 41 18 47 25 53C26.5 54.5 26.5 57 26 59C18 55.5 10 53 3 52Z"></path>
      </g>
      <g fill="url(#pL)">
        <path d="M-4 -14C-16 -8 -40 10 -62 26C-64 28 -64.5 32 -64 35L-60 34C-42 25 -22 18 -4 17Z"></path>
        <path d="M-3 38C-10 41 -18 47 -25 53C-26.5 54.5 -26.5 57 -26 59C-18 55.5 -10 53 -3 52Z"></path>
      </g>
      <rect x="20" y="-5" width="8.5" height="19" rx="4" fill="#062A5E"></rect>
      <rect x="-28.5" y="-5" width="8.5" height="19" rx="4" fill="#0D4C9C"></rect>
      <path
        fill="url(#pB)"
        d="M0 -64C5 -62 8.5 -52 8.5 -40L8.5 26C8.5 42 5 54 1.8 62L-1.8 62C-5 54 -8.5 42 -8.5 26L-8.5 -40C-8.5 -52 -5 -62 0 -64Z"
      ></path>
      <path fill="#062654" d="M-4.8 -50C-2 -53.5 2 -53.5 4.8 -50L3.6 -45.5C1.5 -47 -1.5 -47 -3.6 -45.5Z"></path>
    </g>
  </svg>
);

export const SmallPlane = () => (
  <svg width="1.375rem" height="1.375rem" viewBox="-68 -68 136 136" aria-hidden>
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
  </svg>
);

/** Fine banknote-style lines, used on cards and dark panels. */
export const Guilloche = ({ className = 'guilloche' }: { className?: string }) => (
  <svg className={className} aria-hidden viewBox="0 0 400 400">
    <use href="/guilloche.svg#g" />
  </svg>
);

/** Gradients and line art that other drawings point to by name. Placed once per page. */
export const SharedDrawings = () => (
  <svg width="0" height="0" aria-hidden style={{ position: 'absolute' }}>
    <defs>
      <linearGradient id="wN" gradientUnits="userSpaceOnUse" x1="60" y1="0" x2="400" y2="60">
        <stop offset="0" stopColor="#0B4594"></stop>
        <stop offset="0.333" stopColor="#002A60"></stop>
        <stop offset="0.667" stopColor="#1058B0"></stop>
        <stop offset="1" stopColor="#00183D"></stop>
      </linearGradient>
      <linearGradient id="wN2" gradientUnits="userSpaceOnUse" x1="30" y1="250" x2="330" y2="330">
        <stop offset="0" stopColor="#0B4594"></stop>
        <stop offset="0.333" stopColor="#002A60"></stop>
        <stop offset="0.667" stopColor="#1058B0"></stop>
        <stop offset="1" stopColor="#00183D"></stop>
      </linearGradient>
      <linearGradient id="wG" gradientUnits="userSpaceOnUse" x1="60" y1="0" x2="330" y2="40">
        <stop offset="0" stopColor="#B47C1E"></stop>
        <stop offset="0.25" stopColor="#EBC05C"></stop>
        <stop offset="0.5" stopColor="#FFE79A"></stop>
        <stop offset="0.75" stopColor="#D9A036"></stop>
        <stop offset="1" stopColor="#A56E17"></stop>
      </linearGradient>
      <linearGradient id="pL" gradientUnits="userSpaceOnUse" x1="-62" y1="0" x2="0" y2="0">
        <stop offset="0" stopColor="#FFE8A8"></stop>
        <stop offset="0.5" stopColor="#E9B852"></stop>
        <stop offset="1" stopColor="#C48A28"></stop>
      </linearGradient>
      <linearGradient id="pR" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="62" y2="0">
        <stop offset="0" stopColor="#D9A03A"></stop>
        <stop offset="0.5" stopColor="#A56E17"></stop>
        <stop offset="1" stopColor="#855510"></stop>
      </linearGradient>
      <linearGradient id="pB" gradientUnits="userSpaceOnUse" x1="-9" y1="0" x2="9" y2="0">
        <stop offset="0" stopColor="#FFF0BC"></stop>
        <stop offset="0.333" stopColor="#F6D27A"></stop>
        <stop offset="0.667" stopColor="#D29A36"></stop>
        <stop offset="1" stopColor="#8F5E12"></stop>
      </linearGradient>
      <linearGradient id="pT" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F6D27A"></stop>
        <stop offset="0.4" stopColor="#D9A036" stopOpacity=".75"></stop>
        <stop offset="1" stopColor="#D9A036" stopOpacity="0"></stop>
      </linearGradient>
    </defs>
  </svg>
);

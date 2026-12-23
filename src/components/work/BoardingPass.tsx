import { Img } from '@/components/ui/Img';
import { Plane, Wings } from '@/components/ui/Icons';
import { Scene } from '@/components/ui/Scene';

export function BoardingPass() {
  return (
    <Scene name="boardingPass" as="div" className="hero-art boarding">
      <div className="pass-card" role="img" aria-label="Sample boarding pass from Mumbai to Dubai for someone on a work visa">
        <div className="pass-main">
          <div className="pass-head">
            <Wings height={19} />
            <span>Boarding pass</span>
            <span>Sample</span>
          </div>
          <div className="pass-photo">
            <Img name="airport-traveller" alt="" />
          </div>
          <div className="pass-cities">
            <span>
              <b>BOM</b>
              <span className="pass-city">Mumbai</span>
            </span>
            <div className="pass-route">
              <svg className="orb-a" viewBox="0 0 400 50" preserveAspectRatio="none" aria-hidden>
                <path
                  d="M52 40Q200 -16 348 40"
                  fill="none"
                  stroke="#9FB2DC"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="1 9"
                  vectorEffect="non-scaling-stroke"
                ></path>
              </svg>
              <span className="pass-plane">
                <Plane />
              </span>
            </div>
            <span style={{ textAlign: 'right' }}>
              <b>DXB</b>
              <span className="pass-city">Dubai</span>
            </span>
          </div>
          <div className="pass-info">
            <span>
              <small>Passenger</small>
              <b>You</b>
            </span>
            <span>
              <small>Visa</small>
              <b>Work</b>
            </span>
            <span>
              <small>Gate</small>
              <b>B7</b>
            </span>
            <span>
              <small>Seat</small>
              <b>12A</b>
            </span>
          </div>
        </div>
        <div className="pass-stub">
          <div className="pass-head">
            <Wings height={19} />
          </div>
          <div className="pass-stub-body">
            <span className="big">DXB</span>
            <span style={{ marginTop: '-0.5rem', fontSize: '0.9375rem', fontWeight: 600, color: '#565C7B' }}>Dubai</span>
            <span className="stub-row">
              <small>Passenger</small>
              <b>You</b>
            </span>
            <span className="stub-visa">
              <small>Visa</small>
              <b>Work</b>
            </span>
            <span className="stub-pair">
              <span>
                <small>Gate</small>
                <b>B7</b>
              </span>
              <span>
                <small>Seat</small>
                <b>12A</b>
              </span>
            </span>
            <svg className="barcode" aria-hidden viewBox="0 0 150 40" preserveAspectRatio="none">
              <path
                fill="#12183A"
                d="M0 0h1v40h-1zM4 0h3v40h-3zM9 0h3v40h-3zM13 0h3v40h-3zM17 0h4v40h-4zM22 0h1v40h-1zM24 0h2v40h-2zM29 0h1v40h-1zM31 0h1v40h-1zM33 0h1v40h-1zM37 0h3v40h-3zM43 0h1v40h-1zM46 0h4v40h-4zM53 0h1v40h-1zM56 0h1v40h-1zM58 0h1v40h-1zM60 0h1v40h-1zM64 0h1v40h-1zM67 0h3v40h-3zM73 0h1v40h-1zM75 0h1v40h-1zM79 0h1v40h-1zM81 0h1v40h-1zM83 0h4v40h-4zM88 0h1v40h-1zM92 0h4v40h-4zM99 0h1v40h-1zM102 0h1v40h-1zM106 0h2v40h-2zM110 0h3v40h-3zM116 0h2v40h-2zM121 0h3v40h-3zM126 0h1v40h-1zM128 0h1v40h-1zM132 0h1v40h-1zM136 0h1v40h-1zM138 0h4v40h-4zM144 0h4v40h-4z"
              ></path>
            </svg>
          </div>
        </div>
      </div>
    </Scene>
  );
}

import { ArrowRight, Plane, Guilloche } from '@/components/ui/Icons';
import { Scene } from '@/components/ui/Scene';
import { css } from '@/lib/css';
import { Skyline } from './Skyline';

// where the flight likes to rest: one stop for each chapter, and the numbers at the end
const STOPS = [0.27, 0.47, 0.67, 1];

export function Flight() {
  return (
    <Scene name="flight" className="flight" id="top" data-nt="1">
      <div className="flight-stage">
        <div className="abs fill" style={{ background: 'linear-gradient(180deg, #DAD8FB, #F6DDEF 30%, #FBB9B4 47%)' }}></div>
        <div className="skyline sky" data-layer="0">
          <Skyline name="sky" first />
        </div>
        <div
          className="abs fill"
          data-day="1"
          style={{
            background:
              'radial-gradient(34% 40% at 86% 6%, rgba(255,252,232,.95), rgba(255,250,226,.35) 38%, rgba(255,250,226,0) 72%), radial-gradient(30% 5% at 18% 25%, rgba(255,255,255,.5), rgba(255,255,255,0)), radial-gradient(26% 4% at 64% 33%, rgba(255,255,255,.45), rgba(255,255,255,0)), linear-gradient(180deg, #559FE4 0%, #8AC3F2 30%, #CDE7F9 52%, #E8F4FB 70%)',
            opacity: 0,
          }}
        ></div>
        <div
          className="abs fill"
          data-night="1"
          style={{ background: 'linear-gradient(180deg, #070D2B 0%, #171742 26%, #4A2A5E 46%, #1A1636 60%)', opacity: 0 }}
        ></div>
        <div className="dubai-word" aria-hidden>
          <span className="letter">D</span>
          <span className="letter">U</span>
          <span className="letter">B</span>
          <span className="letter">A</span>
          <span className="letter">I</span>
        </div>
        <canvas className="abs fill" aria-hidden></canvas>
        <div className="hero-plane" aria-hidden>
          <Plane />
        </div>
        <div className="skyline" data-layer="1">
          <Skyline name="far" />
          <Skyline name="far-day" className="day" first />
          <Skyline name="far-night" className="night" first />
        </div>
        <div className="mist" aria-hidden></div>
        <div className="skyline" data-layer="2">
          <Skyline name="mid" />
          <Skyline name="mid-day" className="day" first />
          <Skyline name="mid-night" className="night" first />
        </div>
        <div className="skyline" data-layer="3">
          <Skyline name="near" />
          <Skyline name="near-day" className="day" first />
          <Skyline name="near-night" className="night" first />
        </div>
        <canvas className="abs fill" aria-hidden></canvas>
        <div
          className="abs fill"
          data-dim="1"
          aria-hidden
          style={{ background: 'radial-gradient(90% 80% at 50% 50%, rgba(6,10,34,.62), rgba(6,10,34,.18) 75%)', opacity: 0 }}
        ></div>
        <div className="hero-ui">
          <h1 className="hero-title">
            <span className="hero-half">
              Settle in <span className="sr-only">Dubai.</span>
            </span>
            <span className="hero-half desktop-only">We handle the paperwork.</span>
          </h1>
          <div className="wrap hero-bottom">
            <div className="hero-bar">
              <p>
                <b
                  className="mobile-only"
                  style={{ font: '800 1.5rem/1.1 var(--font-display), sans-serif', letterSpacing: '-.03em', marginBottom: '0.5rem' }}
                >
                  We handle the paperwork.
                </b>
                <strong>One advisor, from your first call to your Emirates ID.</strong>{' '}
                <span className="hero-services">
                  <span>Residence visas</span> <span>Family visas</span> <span>Company setup</span>
                </span>
              </p>
              <div className="hero-btns">
                <a className="btn btn-navy" data-magnet="1" href="#start">
                  Talk to an advisor
                  <span className="btn-arrow" aria-hidden>
                    <ArrowRight size={14} color="#3A2503" />
                  </span>
                </a>
                <a className="btn btn-white" data-magnet="1" href="#first-chapter" data-fly-in="1">
                  Fly in
                  <svg
                    width="1rem"
                    height="1rem"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0A2B5E"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                    className="bob"
                  >
                    <path d="M12 4v15M6 13l6 6 6-6"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="chapters">
          <div className="chapter">
            <div className="chapter-object">
              <div className="visa-gold-card">
                <Guilloche />
                <span className="shine"></span>
                <b>Golden Visa</b>
                <i></i>
                <span className="visa-gold-row">
                  <span>Renewable</span>
                  <strong>10 years</strong>
                </span>
              </div>
            </div>
            <div className="chapter-text">
              <h2>Stay for up to ten years</h2>
              <p>Golden Visa or Green Visa, without tying your life to one employer.</p>
            </div>
          </div>
          <div className="chapter reverse">
            <div className="chapter-object">
              <div className="licence-behind"></div>
              <div className="licence">
                <Guilloche />
                <b>Trade licence</b>
                <span className="licence-line" style={{ width: '62%' }}></span>
                <span className="licence-line"></span>
                <span className="licence-line" style={{ width: '84%' }}></span>
                <span className="licence-line" style={{ width: '46%' }}></span>
                <span className="seal">
                  <svg aria-hidden viewBox="0 0 100 100" width="100%" height="100%">
                    <path
                      fill="#C08A2B"
                      d="M92.0 50.0L97.6 56.3L90.6 60.9L94.3 68.4L86.4 71.0L88.1 79.2L79.7 79.7L79.2 88.1L71.0 86.4L68.4 94.3L60.9 90.6L56.3 97.6L50.0 92.0L43.7 97.6L39.1 90.6L31.6 94.3L29.0 86.4L20.8 88.1L20.3 79.7L11.9 79.2L13.6 71.0L5.7 68.4L9.4 60.9L2.4 56.3L8.0 50.0L2.4 43.7L9.4 39.1L5.7 31.6L13.6 29.0L11.9 20.8L20.3 20.3L20.8 11.9L29.0 13.6L31.6 5.7L39.1 9.4L43.7 2.4L50.0 8.0L56.3 2.4L60.9 9.4L68.4 5.7L71.0 13.6L79.2 11.9L79.7 20.3L88.1 20.8L86.4 29.0L94.3 31.6L90.6 39.1L97.6 43.7Z"
                    ></path>
                    <circle cx="50" cy="50" r="35" fill="#F6DC92"></circle>
                    <circle cx="50" cy="50" r="30" fill="none" stroke="#A66F14" strokeWidth="1.5" strokeDasharray="2 3"></circle>
                    <path
                      d="M36 51l10 10 19-21"
                      fill="none"
                      stroke="#7A4F0A"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </span>
              </div>
            </div>
            <div className="chapter-text">
              <h2>Open your own company</h2>
              <p>Mainland or free zone, with the licence, approvals and visas that follow.</p>
            </div>
          </div>
          <div className="chapter">
            <div className="chapter-object">
              <div className="mini-passports">
                <div
                  className="mini-passport"
                  style={{
                    background: 'linear-gradient(140deg, #6E1F33, #42101E)',
                    transform: 'translate(-3.625rem, 0.875rem) rotate(-14deg)',
                  }}
                >
                  <svg
                    className="cover-emblem"
                    aria-hidden
                    viewBox="0 0 100 100"
                    width="6.875rem"
                    height="6.875rem"
                    fill="none"
                    stroke="#F1CF80"
                    strokeWidth="1.6"
                  >
                    <ellipse cx="50" cy="50" rx="34" ry="34"></ellipse>
                    <ellipse cx="50" cy="50" rx="22" ry="34"></ellipse>
                    <ellipse cx="50" cy="50" rx="9" ry="34"></ellipse>
                    <path d="M16 50h68M21 33h58M21 67h58"></path>
                    <circle cx="50" cy="50" r="44" strokeDasharray="1.5 3"></circle>
                  </svg>
                </div>
                <div
                  className="mini-passport"
                  style={{
                    background: 'linear-gradient(140deg, #145A4C, #08332B)',
                    transform: 'translate(3.625rem, 1rem) rotate(13deg) translateZ(1.25rem)',
                  }}
                >
                  <svg
                    className="cover-emblem"
                    aria-hidden
                    viewBox="0 0 100 100"
                    width="6.875rem"
                    height="6.875rem"
                    fill="none"
                    stroke="#F1CF80"
                    strokeWidth="1.6"
                  >
                    <ellipse cx="50" cy="50" rx="34" ry="34"></ellipse>
                    <ellipse cx="50" cy="50" rx="22" ry="34"></ellipse>
                    <ellipse cx="50" cy="50" rx="9" ry="34"></ellipse>
                    <path d="M16 50h68M21 33h58M21 67h58"></path>
                    <circle cx="50" cy="50" r="44" strokeDasharray="1.5 3"></circle>
                  </svg>
                </div>
                <div
                  className="mini-passport"
                  style={{ background: 'linear-gradient(140deg, #1C4A93, #071F47)', transform: 'translateZ(3rem)' }}
                >
                  <svg
                    className="cover-emblem"
                    aria-hidden
                    viewBox="0 0 100 100"
                    width="6.875rem"
                    height="6.875rem"
                    fill="none"
                    stroke="#F1CF80"
                    strokeWidth="1.6"
                  >
                    <ellipse cx="50" cy="50" rx="34" ry="34"></ellipse>
                    <ellipse cx="50" cy="50" rx="22" ry="34"></ellipse>
                    <ellipse cx="50" cy="50" rx="9" ry="34"></ellipse>
                    <path d="M16 50h68M21 33h58M21 67h58"></path>
                    <circle cx="50" cy="50" r="44" strokeDasharray="1.5 3"></circle>
                  </svg>
                </div>
              </div>
            </div>
            <div className="chapter-text">
              <h2>Bring your family with you</h2>
              <p>Husband or wife and children, on visas matched to yours.</p>
            </div>
          </div>
        </div>
        <div
          className="abs fill"
          data-bloom="1"
          aria-hidden
          style={{
            background: 'radial-gradient(70% 70% at 53% 48%, #FFFDF6, #FFE9C8 45%, #FDE6E2 100%)',
            opacity: 0,
            pointerEvents: 'none',
          }}
        ></div>
      </div>
      {STOPS.map((at, k) => (
        <i key={at} className="stop" id={k ? undefined : 'first-chapter'} style={css({ '--at': at })} />
      ))}
    </Scene>
  );
}

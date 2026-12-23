import { ArrowRight, Plane, Guilloche } from '@/components/ui/Icons';
import { Scene } from '@/components/ui/Scene';
import { css } from '@/lib/css';
import { Skyline } from './Skyline';

// where the flight likes to rest: one stop for each chapter
const STOPS = [1 / 4, 2 / 4, 3 / 4, 1];
const MOODS = ['day', 'evening', 'night'];
const FACTS = [
  { number: 10, after: ' years', text: 'Longest Golden Visa' },
  { number: 5, after: ' years', text: 'Green Visa, no employer needed' },
  { number: 100, after: '%', text: 'Foreign ownership in free zones' },
  { number: 0, after: '%', text: 'Income tax on your salary' },
];

export function Flight() {
  return (
    <Scene name="flight" className="flight" id="top" data-nt="0">
      <div className="flight-stage">
        {MOODS.map((mood) => (
          <div key={mood} className="city-layer" data-sky={mood} data-depth="0.35">
            <Skyline name={`sky-${mood}`} first={mood !== 'evening'} />
          </div>
        ))}
        <div className="dubai-word" aria-hidden>
          <span className="letter">D</span>
          <span className="letter">U</span>
          <span className="letter">B</span>
          <span className="letter">A</span>
          <span className="letter">I</span>
        </div>
        <div className="hero-plane" aria-hidden>
          <i />
          <Plane />
        </div>
        {MOODS.map((mood) => (
          <div key={mood} className="city-layer" data-city={mood} data-depth="1">
            <Skyline name={`city-${mood}`} first={mood !== 'evening'} />
          </div>
        ))}
        <div className="city-layer deep-night" data-depth="0.7">
          <Skyline name="chapters" />
        </div>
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
                <a className="btn btn-white" data-magnet="1" href="#first-chapter">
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
          <div className="chapter chapter-facts">
            <h2>UAE residence in numbers</h2>
            <div className="facts">
              {FACTS.map(({ number, after, text }) => (
                <div key={text}>
                  <b>
                    <span data-fact={number}>{number}</span>
                    {after}
                  </b>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <i className="flight-top" />
      {STOPS.map((at, k) => (
        <i key={at} className="stop" id={k ? undefined : 'first-chapter'} style={css({ '--at': at })} />
      ))}
    </Scene>
  );
}

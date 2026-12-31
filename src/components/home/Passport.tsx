import { Scene } from '@/components/ui/Scene';
import { GoalText } from './GoalText';
import { Tick, Guilloche } from '@/components/ui/Icons';
import { Words } from '@/components/ui/Words';
import { css } from '@/lib/css';

const PAPERS = ['Passport copy, valid for at least 6 months', 'Recent passport-size photo, white background'];

export function Passport() {
  return (
    <Scene name="passport" className="passport" id="steps">
      <div className="passport-pin">
        <div className="wrap passport-grid">
          <div>
            <Words as="h2" className="passport-heading">
              Your passport to Dubai, page by page
            </Words>
            <ol className="passport-steps">
              <li data-step="0">
                <b>Tell us your plan</b>
                <span>One short call or a WhatsApp chat.</span>
              </li>
              <li data-step="1">
                <b>Get your checklist</b>
                <span>A passport copy and a recent photo.</span>
              </li>
              <li data-step="2">
                <b>We check your file</b>
                <span>Every paper, before it goes in.</span>
              </li>
              <li data-step="3">
                <b>Medical, then your ID</b>
                <span>We book it and tell you where to go.</span>
              </li>
            </ol>
          </div>
          <div className="passport-stage">
            <div
              className="passport-book"

              role="img"
              aria-label="A passport that opens page by page as you scroll, showing the four steps"
            >
              <div className="passport-back"></div>
              <div className="page passport-last" data-page="3">
                <Guilloche />
                <h3>Welcome home</h3>
                <div className="page-row" style={css({ '--d': '.1s' })}>
                  <Tick />
                  Medical test done
                </div>
                <div className="page-row" style={css({ '--d': '.35s' })}>
                  <Tick />
                  Fingerprints given
                </div>
                <div className="resident-card">
                  <span className="shine"></span>
                  <b>Resident card</b>
                  <em>Sample</em>
                  <i></i>
                  <strong>Your name here</strong>
                  <span>
                    <GoalText part="card" />
                  </span>
                </div>
                <svg className="stamp" aria-hidden viewBox="0 0 200 140" fill="none" stroke="#A66F14" strokeWidth="4">
                  <circle cx="100" cy="70" r="62"></circle>
                  <circle cx="100" cy="70" r="53" strokeWidth="1.5"></circle>
                  <g
                    fill="#A66F14"
                    stroke="none"
                    textAnchor="middle"
                    style={{ fontFamily: 'var(--font-display), sans-serif' }}
                    fontWeight="900"
                  >
                    <text x="100" y="70" fontSize="19" letterSpacing="-.3">
                      WELCOME
                    </text>
                    <text x="100" y="88" fontSize="13" letterSpacing=".5">
                      DUBAI
                    </text>
                  </g>
                </svg>
              </div>
              <div className="leaf" data-leaf="3">
                <div className="page-front page" data-page="2">
                  <Guilloche />
                  <h3>File check</h3>
                  <div className="scan-box">
                    <div className="scan-photo">
                      <svg viewBox="0 0 84 92" width="4.375rem" height="4.8125rem" fill="#7F88BC">
                        <circle cx="42" cy="36" r="19"></circle>
                        <path d="M6 96c0-24 16-36 36-36s36 12 36 36z"></path>
                      </svg>
                    </div>
                    <div className="scan-lines">
                      <div>
                        <div style={{ height: '0.4375rem', width: '44%', borderRadius: '0.25rem', background: '#D9DBEA' }}></div>
                        <div
                          style={{
                            height: '0.6875rem',
                            width: '86%',
                            borderRadius: '0.25rem',
                            background: '#8E96C4',
                            marginTop: '0.3125rem',
                          }}
                        ></div>
                      </div>
                      <div>
                        <div style={{ height: '0.4375rem', width: '44%', borderRadius: '0.25rem', background: '#D9DBEA' }}></div>
                        <div
                          style={{
                            height: '0.6875rem',
                            width: '64%',
                            borderRadius: '0.25rem',
                            background: '#8E96C4',
                            marginTop: '0.3125rem',
                          }}
                        ></div>
                      </div>
                      <div>
                        <div style={{ height: '0.4375rem', width: '44%', borderRadius: '0.25rem', background: '#D9DBEA' }}></div>
                        <div
                          style={{
                            height: '0.6875rem',
                            width: '74%',
                            borderRadius: '0.25rem',
                            background: '#8E96C4',
                            marginTop: '0.3125rem',
                          }}
                        ></div>
                      </div>
                    </div>
                    <span className="scan-beam"></span>
                  </div>
                  <div className="page-row" style={css({ '--d': '.5s' })}>
                    <Tick />
                    Name matches
                  </div>
                  <div className="page-row" style={css({ '--d': '.8s' })}>
                    <Tick />
                    Photo corrected
                  </div>
                  <div className="page-row" style={css({ '--d': '1.1s' })}>
                    <Tick />
                    Valid long enough
                  </div>
                  <svg className="stamp" aria-hidden viewBox="0 0 200 140" fill="none" stroke="#A8324E" strokeWidth="4">
                    <circle cx="100" cy="70" r="62"></circle>
                    <circle cx="100" cy="70" r="53" strokeWidth="1.5"></circle>
                    <g
                      fill="#A8324E"
                      stroke="none"
                      textAnchor="middle"
                      style={{ fontFamily: 'var(--font-display), sans-serif' }}
                      fontWeight="900"
                    >
                      <text x="100" y="70" fontSize="19" letterSpacing="-.3">
                        CHECKED
                      </text>
                      <text x="100" y="88" fontSize="13" letterSpacing=".5">
                        EMPRESO
                      </text>
                    </g>
                  </svg>
                </div>
                <div className="page-back page">
                  <Guilloche />
                  <div className="old-stamp">
                    <svg className="stamp" aria-hidden viewBox="0 0 200 140" fill="none" stroke="#A8324E" strokeWidth="4">
                      <circle cx="100" cy="70" r="62"></circle>
                      <circle cx="100" cy="70" r="53" strokeWidth="1.5"></circle>
                      <g
                        fill="#A8324E"
                        stroke="none"
                        textAnchor="middle"
                        style={{ fontFamily: 'var(--font-display), sans-serif' }}
                        fontWeight="900"
                      >
                        <text x="100" y="70" fontSize="19" letterSpacing="-.3">
                          CHECKED
                        </text>
                        <text x="100" y="88" fontSize="13" letterSpacing=".5">
                          EMPRESO
                        </text>
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="leaf" data-leaf="2">
                <div className="page-front page" data-page="1">
                  <Guilloche />
                  <h3>Papers to bring</h3>
                  {PAPERS.map((name, k) => (
                    <div key={name} className="page-row paper-row" style={css({ '--d': `${0.1 + k * 0.35}s` })}>
                      <Tick />
                      <span>{name}</span>
                    </div>
                  ))}
                  <svg className="stamp" aria-hidden viewBox="0 0 200 140" fill="none" stroke="#0F7A54" strokeWidth="4">
                    <rect x="6" y="22" width="188" height="96" rx="12"></rect>
                    <rect x="13" y="29" width="174" height="82" rx="7" strokeWidth="1.5"></rect>
                    <g
                      fill="#0F7A54"
                      stroke="none"
                      textAnchor="middle"
                      style={{ fontFamily: 'var(--font-display), sans-serif' }}
                      fontWeight="900"
                    >
                      <text x="100" y="72" fontSize="20" letterSpacing="-.3">
                        PAPERS READY
                      </text>
                      <text x="100" y="95" fontSize="13" letterSpacing=".5">
                        EMPRESO
                      </text>
                    </g>
                  </svg>
                </div>
                <div className="page-back page">
                  <Guilloche />
                  <div className="old-stamp">
                    <svg className="stamp" aria-hidden viewBox="0 0 200 140" fill="none" stroke="#0F7A54" strokeWidth="4">
                      <rect x="6" y="22" width="188" height="96" rx="12"></rect>
                      <rect x="13" y="29" width="174" height="82" rx="7" strokeWidth="1.5"></rect>
                      <g
                        fill="#0F7A54"
                        stroke="none"
                        textAnchor="middle"
                        style={{ fontFamily: 'var(--font-display), sans-serif' }}
                        fontWeight="900"
                      >
                        <text x="100" y="72" fontSize="20" letterSpacing="-.3">
                          PAPERS READY
                        </text>
                        <text x="100" y="95" fontSize="13" letterSpacing=".5">
                          EMPRESO
                        </text>
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="leaf" data-leaf="1">
                <div className="page-front page" data-page="0">
                  <Guilloche />
                  <h3>Your plan</h3>
                  <div className="page-row page-pair" style={css({ '--d': '.1s' })}>
                    <span>I want to</span>
                    <b>
                      <GoalText part="goal" />
                    </b>
                  </div>
                  <div className="page-row page-pair" style={css({ '--d': '.35s' })}>
                    <span>Coming with me</span>
                    <b>
                      <GoalText part="who" />
                    </b>
                  </div>
                  <div className="page-row page-pair" style={css({ '--d': '.6s' })}>
                    <span>The service that fits</span>
                    <b>
                      <GoalText part="service" />
                    </b>
                  </div>
                  <svg className="stamp" aria-hidden viewBox="0 0 200 140" fill="none" stroke="#1C4A93" strokeWidth="4">
                    <rect x="6" y="22" width="188" height="96" rx="12"></rect>
                    <rect x="13" y="29" width="174" height="82" rx="7" strokeWidth="1.5"></rect>
                    <g
                      fill="#1C4A93"
                      stroke="none"
                      textAnchor="middle"
                      style={{ fontFamily: 'var(--font-display), sans-serif' }}
                      fontWeight="900"
                    >
                      <text x="100" y="72" fontSize="23" letterSpacing="-.3">
                        PLAN SET
                      </text>
                      <text x="100" y="95" fontSize="13" letterSpacing=".5">
                        EMPRESO
                      </text>
                    </g>
                  </svg>
                </div>
                <div className="page-back page">
                  <Guilloche />
                  <div className="old-stamp">
                    <svg className="stamp" aria-hidden viewBox="0 0 200 140" fill="none" stroke="#1C4A93" strokeWidth="4">
                      <rect x="6" y="22" width="188" height="96" rx="12"></rect>
                      <rect x="13" y="29" width="174" height="82" rx="7" strokeWidth="1.5"></rect>
                      <g
                        fill="#1C4A93"
                        stroke="none"
                        textAnchor="middle"
                        style={{ fontFamily: 'var(--font-display), sans-serif' }}
                        fontWeight="900"
                      >
                        <text x="100" y="72" fontSize="23" letterSpacing="-.3">
                          PLAN SET
                        </text>
                        <text x="100" y="95" fontSize="13" letterSpacing=".5">
                          EMPRESO
                        </text>
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="leaf" data-leaf="0">
                <div className="page-front passport-cover">
                  <span className="shine"></span>
                  <span className="cover-brand">EMPRESO</span>
                  <svg
                    className="cover-emblem"
                    aria-hidden
                    viewBox="0 0 100 100"
                    width="9.875rem"
                    height="9.875rem"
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
                  <span className="cover-title">PASSPORT TO DUBAI</span>
                </div>
                <div className="page-back page inside-cover">
                  <Guilloche />
                  <svg
                    aria-hidden
                    viewBox="0 0 100 100"
                    width="9.375rem"
                    height="9.375rem"
                    fill="none"
                    stroke="#B47D20"
                    strokeWidth="1.6"
                    style={{ position: 'relative', alignSelf: 'center', justifySelf: 'center' }}
                  >
                    <ellipse cx="50" cy="50" rx="34" ry="34"></ellipse>
                    <ellipse cx="50" cy="50" rx="22" ry="34"></ellipse>
                    <ellipse cx="50" cy="50" rx="9" ry="34"></ellipse>
                    <path d="M16 50h68M21 33h58M21 67h58"></path>
                    <circle cx="50" cy="50" r="44" strokeDasharray="1.5 3"></circle>
                  </svg>
                  <p>This passport belongs to someone about to start a new life.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <i className="checklist-mark" id="checklist" />
    </Scene>
  );
}

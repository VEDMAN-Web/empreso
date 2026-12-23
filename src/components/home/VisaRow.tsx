import Link from 'next/link';
import { ArrowRight, Tick } from '@/components/ui/Icons';
import { Img } from '@/components/ui/Img';
import { Scene } from '@/components/ui/Scene';
import { Words } from '@/components/ui/Words';

const DOTS = ['Golden Visa', 'Green Visa', 'Work visa', 'Company setup', 'Family visa', 'After you land'];
const YEARS = Array.from({ length: 10 }, (_, i) => i);

export function VisaRow() {
  return (
    <section id="visas">
      <div className="wrap">
        <div className="section-head" data-reveal="1">
          <Words as="h2">Pick your way in</Words>
          <p className="section-lead">UAE Golden, Green, work and family visas, plus company setup and help after you land.</p>
        </div>
        <Scene
          name="carousel"
          as="div"
          className="visa-carousel"
          data-reveal="1"
          role="group"
          aria-roledescription="carousel"
          aria-label="Ways to live in Dubai"
        >
          <span className="visa-glow" aria-hidden></span>
          <div className="visa-track">
            <article className="visa-card" id="golden-visa">
              <div className="visa-scene" data-tilt="1" style={{ background: 'linear-gradient(120deg, #FFE9CF, #FFD9D2)' }}>
                <Img name="golden-dining-room" alt="Dining room in a modern Dubai style home" sizes="(max-width: 820px) 200px, 230px" />
                <span className="glare" aria-hidden></span>
                <div
                  className="abs paper-chip"
                  aria-hidden
                  style={{ left: '1.125rem', bottom: '1.125rem', padding: '0.875rem 1rem', width: 'min(84%, 16.375rem)' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.9375rem' }}>
                    <span>Stay until {new Date().getFullYear() + 10}</span>
                    <span style={{ color: '#0F7A54' }}>Renewable</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: '0.25rem', marginTop: '0.6875rem' }}>
                    {YEARS.map((year) => (
                      <span key={year} className="visa-year" style={{ animationDelay: `${year * 0.16}s` }} />
                    ))}
                  </div>
                </div>
              </div>
              <h3>
                <Link href="/golden-visa" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Golden Visa
                </Link>
              </h3>
              <p style={{ marginTop: '0.3125rem', color: '#454B6B' }}>
                For investors, founders and top talent. Live here for 5 or 10 years without a sponsor.
              </p>
              <a className="text-link" href="#checklist" data-goal="0" style={{ textDecoration: 'none' }}>
                See its papers
                <ArrowRight size={17} color="#0A2B5E" />
              </a>
              <Link
                className="text-link"
                href="/golden-visa"
                aria-label="Full guide: Golden Visa"
                style={{ textDecoration: 'none', marginLeft: '1.25rem' }}
              >
                Full guide
                <ArrowRight size={17} color="#0A2B5E" />
              </Link>
            </article>
            <article className="visa-card" id="green-visa">
              <div className="visa-scene" data-tilt="1" style={{ background: 'linear-gradient(120deg, #D8F1E6, #E3F0FA)' }}>
                <Img
                  name="green-desk"
                  alt="Freelancer at work beside a computer"
                  sizes="(max-width: 820px) 200px, 230px"
                  style={{ objectPosition: '50% 30%' }}
                />
                <span className="glare" aria-hidden></span>
                <div
                  className="abs"
                  aria-hidden
                  style={{ left: '1.125rem', bottom: '1.125rem', display: 'grid', gap: '0.5rem', fontWeight: 700, fontSize: '0.9375rem' }}
                >
                  <div
                    className="paper-chip pop-in"
                    style={{ padding: '0.625rem 0.875rem', color: '#6A6F8C', textDecoration: 'line-through', justifySelf: 'start' }}
                  >
                    Sponsor: employer
                  </div>
                  <div
                    className="paper-chip pop-in"
                    style={{ padding: '0.625rem 0.875rem', display: 'flex', gap: '0.5625rem', alignItems: 'center', animationDelay: '.7s' }}
                  >
                    <Tick />
                    Sponsor: yourself
                  </div>
                </div>
              </div>
              <h3>
                <Link href="/green-visa" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Green Visa
                </Link>
              </h3>
              <p style={{ marginTop: '0.3125rem', color: '#454B6B' }}>
                For freelancers and skilled people. Five years, and your stay is not tied to one job.
              </p>
              <a className="text-link" href="#checklist" data-goal="1" style={{ textDecoration: 'none' }}>
                See its papers
                <ArrowRight size={17} color="#0A2B5E" />
              </a>
              <Link
                className="text-link"
                href="/green-visa"
                aria-label="Full guide: Green Visa"
                style={{ textDecoration: 'none', marginLeft: '1.25rem' }}
              >
                Full guide
                <ArrowRight size={17} color="#0A2B5E" />
              </Link>
            </article>
            <article className="visa-card" id="work-visa">
              <div className="visa-scene" data-tilt="1" style={{ background: 'linear-gradient(120deg, #E2E0FC, #F6E0F0)' }}>
                <Img name="job-offer-signing" alt="Person signing a job offer" sizes="(max-width: 820px) 200px, 230px" />
                <span className="glare" aria-hidden></span>
                <div
                  className="abs paper-chip"
                  aria-hidden
                  style={{ left: '1.125rem', bottom: '1.125rem', padding: '0.8125rem 1rem', width: 'min(66%, 13.75rem)' }}
                >
                  <div style={{ fontWeight: 700, fontSize: '0.9375rem' }}>Job offer</div>
                  <svg
                    viewBox="0 0 180 46"
                    width="100%"
                    height="2.875rem"
                    fill="none"
                    stroke="#0A2B5E"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ display: 'block' }}
                  >
                    <path
                      pathLength="1"
                      d="M8 32C18 8 30 4 27 20s-14 22-8 17 20-26 26-20-8 20 0 17 14-14 20-12-3 13 5 10 12-20 20-20-6 22 4 18 18-13 26-11 18 3 42-9"
                      style={{ strokeDasharray: 1, animation: 'dw 8s infinite' }}
                    ></path>
                    <path d="M8 43h164" stroke="#C9CCE0" strokeWidth="1.5"></path>
                  </svg>
                  <div
                    className="pop-in"
                    style={{
                      display: 'flex',
                      gap: '0.5rem',
                      alignItems: 'center',
                      fontWeight: 700,
                      fontSize: '0.9375rem',
                      marginTop: '0.4375rem',
                      animationDelay: '2.9s',
                    }}
                  >
                    <Tick />
                    Signed
                  </div>
                </div>
              </div>
              <h3>
                <Link href="/work-visa" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Work visa
                </Link>
              </h3>
              <p style={{ marginTop: '0.3125rem', color: '#454B6B' }}>
                Your employer sponsors you. We get your side of the papers right the first time.
              </p>
              <a className="text-link" href="#checklist" data-goal="2" style={{ textDecoration: 'none' }}>
                See its papers
                <ArrowRight size={17} color="#0A2B5E" />
              </a>
              <Link
                className="text-link"
                href="/work-visa"
                aria-label="Full guide: Work visa"
                style={{ textDecoration: 'none', marginLeft: '1.25rem' }}
              >
                Full guide
                <ArrowRight size={17} color="#0A2B5E" />
              </Link>
            </article>
            <article className="visa-card" id="company-setup">
              <div className="visa-scene" data-tilt="1" style={{ background: 'linear-gradient(120deg, #D6E8FB, #E6E3FD)' }}>
                <Img name="downtown-dubai" alt="Downtown Dubai from the air" sizes="(max-width: 820px) 200px, 230px" />
                <span className="glare" aria-hidden></span>
                <div
                  className="abs"
                  aria-hidden
                  style={{ left: '1.125rem', bottom: '1.125rem', display: 'grid', gap: '0.5rem', fontSize: '0.9375rem', fontWeight: 700 }}
                >
                  <div className="paper-chip" style={{ padding: '0.625rem 0.875rem', width: '12.875rem' }}>
                    <div style={{ color: '#5A6080', fontWeight: 600 }}>Company name</div>
                    <div style={{ display: 'flex', alignItems: 'center', height: '1.5625rem', fontSize: '1.125rem' }}>
                      <span
                        style={{
                          fontFamily: 'ui-monospace, monospace',
                          display: 'block',
                          overflow: 'hidden',
                          whiteSpace: 'nowrap',
                          width: '9.6ch',
                          fontSize: '1rem',
                          animation: 'ty 8s infinite steps(24)',
                        }}
                      >
                        Your name
                      </span>
                      <span style={{ width: 2, height: '1.1875rem', background: '#C4902F' }}></span>
                    </div>
                  </div>
                  <div
                    className="paper-chip pop-in"
                    style={{
                      padding: '0.625rem 0.875rem',
                      display: 'flex',
                      gap: '0.5625rem',
                      alignItems: 'center',
                      justifySelf: 'start',
                      animationDelay: '2.4s',
                    }}
                  >
                    <Tick />
                    Name is free
                  </div>
                </div>
              </div>
              <h3>
                <Link href="/company-setup" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Company setup
                </Link>
              </h3>
              <p style={{ marginTop: '0.3125rem', color: '#454B6B' }}>
                Pick the right licence and place, then add visas for you and your team.
              </p>
              <a className="text-link" href="#checklist" data-goal="3" style={{ textDecoration: 'none' }}>
                See its papers
                <ArrowRight size={17} color="#0A2B5E" />
              </a>
              <Link
                className="text-link"
                href="/company-setup"
                aria-label="Full guide: Company setup"
                style={{ textDecoration: 'none', marginLeft: '1.25rem' }}
              >
                Full guide
                <ArrowRight size={17} color="#0A2B5E" />
              </Link>
            </article>
            <article className="visa-card" id="family-visa">
              <div className="visa-scene" data-tilt="1" style={{ background: 'linear-gradient(120deg, #FFE0E4, #FFEFD6)' }}>
                <Img
                  name="parent-lifting-child"
                  alt="Parent lifting a laughing child"
                  sizes="(max-width: 820px) 200px, 230px"
                  style={{ objectPosition: '50% 20%' }}
                />
                <span className="glare" aria-hidden></span>
                <div
                  className="abs"
                  aria-hidden
                  style={{
                    left: '1.125rem',
                    bottom: '1.125rem',
                    display: 'grid',
                    gap: '0.4375rem',
                    fontSize: '0.9375rem',
                    fontWeight: 700,
                    justifyItems: 'start',
                  }}
                >
                  <div
                    className="paper-chip pop-in"
                    style={{ padding: '0.5625rem 0.875rem', display: 'flex', gap: '0.5625rem', alignItems: 'center' }}
                  >
                    <Tick />
                    You
                  </div>
                  <div
                    className="paper-chip pop-in"
                    style={{
                      padding: '0.5625rem 0.875rem',
                      display: 'flex',
                      gap: '0.5625rem',
                      alignItems: 'center',
                      animationDelay: '.6s',
                    }}
                  >
                    <Tick />
                    Husband or wife
                  </div>
                  <div
                    className="paper-chip pop-in"
                    style={{
                      padding: '0.5625rem 0.875rem',
                      display: 'flex',
                      gap: '0.5625rem',
                      alignItems: 'center',
                      animationDelay: '1.2s',
                    }}
                  >
                    <Tick />
                    Children
                  </div>
                </div>
              </div>
              <h3>
                <Link href="/family-visa" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Family visa
                </Link>
              </h3>
              <p style={{ marginTop: '0.3125rem', color: '#454B6B' }}>
                Their stay is linked to yours. We plan both together and match the dates.
              </p>
              <a className="text-link" href="#checklist" data-goal="4" style={{ textDecoration: 'none' }}>
                See its papers
                <ArrowRight size={17} color="#0A2B5E" />
              </a>
              <Link
                className="text-link"
                href="/family-visa"
                aria-label="Full guide: Family visa"
                style={{ textDecoration: 'none', marginLeft: '1.25rem' }}
              >
                Full guide
                <ArrowRight size={17} color="#0A2B5E" />
              </Link>
            </article>
            <article className="visa-card" id="after-you-land">
              <div className="visa-scene" data-tilt="1" style={{ background: 'linear-gradient(120deg, #D9F0F3, #FCE6EE)' }}>
                <Img
                  name="airport-window"
                  alt="Traveller waiting at an airport window as a plane takes off"
                  sizes="(max-width: 820px) 200px, 230px"
                  style={{ objectPosition: '62% 50%' }}
                />
                <span className="glare" aria-hidden></span>
                <div
                  className="abs paper-chip"
                  aria-hidden
                  style={{
                    left: '1.125rem',
                    bottom: '1.125rem',
                    padding: '0.375rem 1rem',
                    width: 'min(64%, 13.25rem)',
                    fontSize: '0.9375rem',
                    fontWeight: 700,
                  }}
                >
                  <div
                    className="pop-in"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      minHeight: '2.25rem',
                      borderBottom: '1px solid #E3E4EF',
                    }}
                  >
                    Medical test
                    <Tick />
                  </div>
                  <div
                    className="pop-in"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      minHeight: '2.25rem',
                      borderBottom: '1px solid #E3E4EF',
                      animationDelay: '.7s',
                    }}
                  >
                    Fingerprints
                    <Tick />
                  </div>
                  <div
                    className="pop-in"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      minHeight: '2.25rem',
                      animationDelay: '1.4s',
                    }}
                  >
                    Emirates ID
                    <Tick />
                  </div>
                </div>
              </div>
              <h3>After you land</h3>
              <p style={{ marginTop: '0.3125rem', color: '#454B6B' }}>
                We book your medical and fingerprints and tell you where to go, until the ID arrives.
              </p>
              <a className="text-link" href="#steps" style={{ textDecoration: 'none' }}>
                See how it works
                <ArrowRight size={17} color="#0A2B5E" />
              </a>
            </article>
          </div>
          <button className="visa-arrow prev" type="button" data-magnet="1" aria-label="Previous visa">
            <svg
              width="1.25rem"
              height="1.25rem"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M20 12H5M11 6l-6 6 6 6"></path>
            </svg>
          </button>
          <button className="visa-arrow next" type="button" data-magnet="1" aria-label="Next visa">
            <ArrowRight size={20} width={2.8} />
          </button>
          <div className="visa-dots">
            {DOTS.map((name) => (
              <button key={name} className="visa-dot" type="button">
                <i />
                <span>{name}</span>
              </button>
            ))}
          </div>
        </Scene>
      </div>
    </section>
  );
}

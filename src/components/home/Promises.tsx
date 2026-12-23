import { Words } from '@/components/ui/Words';

const PROMISES = [
  ['One advisor', 'The same person from the first call to the last paper.'],
  ['Fee in writing', 'Our fee and the government fees, before we start.'],
  ['Updates on WhatsApp', 'A message each time your file moves.'],
  ['A straight answer', 'If you do not qualify, we say so and show another route.'],
];
const MESSAGES = [
  ['Your papers are complete', 'We start your application today.', 'Mon'],
  ['Medical test booked', 'Tuesday, 10:30. Bring your passport.', 'Thu'],
  ['Your Emirates ID is ready', 'Welcome home.', 'Wed'],
];

export function Promises() {
  return (
    <section className="promises-section">
      <div className="wrap two-col">
        <div data-reveal="1">
          <Words>You always know where you stand</Words>
          <div className="promises">
            {PROMISES.map(([title, text]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="messages" data-reveal="1" aria-hidden>
          {MESSAGES.map(([title, text, day], k) => (
            <div key={title} className="glass pop-in message" style={{ animationDelay: `${k}s` }}>
              <span className="message-icon">
                <svg
                  width="1.3125rem"
                  height="1.3125rem"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                >
                  <path d="M4 20l1.3-4A8 8 0 1 1 8.5 19z" />
                  <path d="M9 11h6M9 14h3.5" />
                </svg>
              </span>
              <span>
                <b>{title}</b>
                <span>{text}</span>
              </span>
              <span className="message-day">{day}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

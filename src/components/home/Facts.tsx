const FACTS = [
  { number: 10, after: ' years', text: 'Longest Golden Visa' },
  { number: 5, after: ' years', text: 'Green Visa, no employer needed' },
  { number: 100, after: '%', text: 'Foreign ownership in free zones' },
  { number: 0, after: '%', text: 'Income tax on your salary' },
];

export function Facts() {
  return (
    <section className="facts-band">
      <div className="wrap">
        <h2 className="sr-only">UAE residence in numbers</h2>
        <div className="facts">
          {FACTS.map(({ number, after, text }) => (
            <div key={text}>
              <b className="gold-text">
                <span data-count="1">{number}</span>
                {after}
              </b>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

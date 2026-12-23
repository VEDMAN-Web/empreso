import { Words } from '@/components/ui/Words';
import type { ServiceContent } from '@/content/types';
import { COST_ART } from './CostArt';

// amounts such as "AED 100" never break over two lines
const keepAmounts = (text: string) => text.replaceAll('AED ', 'AED\u00a0');

export function Costs({ content }: { content: ServiceContent['costs'] }) {
  return (
    <section id="cost" className="section">
      <div className="wrap">
        <div className="section-title" data-reveal="1">
          <Words>{content.title}</Words>
          <p>{content.lead}</p>
        </div>
        <div className="cost-grid tint-panel" data-reveal="1" data-stagger="1" data-in="1">
          {content.cards.map(({ figure, note, question, text }, i) => (
            <article key={question} className="cost-card frost">
              <div className="cost-top">
                {COST_ART[i]}
                <div className="cost-figure">
                  <b>{figure}</b>
                  <span>{note}</span>
                </div>
              </div>
              <h3>{question}</h3>
              <p>{keepAmounts(text)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

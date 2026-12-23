import { Plane } from '@/components/ui/Icons';
import { Scene } from '@/components/ui/Scene';
import { Words } from '@/components/ui/Words';
import type { ServiceContent } from '@/content/types';
import { css } from '@/lib/css';

const height = (x: number) => 60 - 30 * Math.sin(x * Math.PI * 2.4 + 0.4);
const LINE = 'M' + Array.from({ length: 101 }, (_, i) => `${i * 12} ${height(i / 100).toFixed(1)}`).join('L');

const PathLine = ({ dashed }: { dashed?: boolean }) => (
  <svg
    className="path-line"
    viewBox="0 0 1200 120"
    preserveAspectRatio="none"
    fill="none"
    strokeLinecap="round"
    data-gold={dashed ? undefined : '1'}
  >
    <path
      vectorEffect="non-scaling-stroke"
      d={LINE}
      stroke={dashed ? '#C3C8DE' : '#C98F2B'}
      strokeWidth={dashed ? 3 : 4}
      strokeDasharray={dashed ? '2 11' : undefined}
    />
  </svg>
);

export function Steps({ content }: { content: ServiceContent['steps'] }) {
  const { title, lead, tint, items } = content;
  const n = items.length;
  return (
    <section id="steps" className="section" style={{ background: `linear-gradient(180deg, #fff, ${tint} 45%, #fff)` }}>
      <div className="wrap">
        <div className="section-title" data-reveal="1">
          <Words>{title}</Words>
          <p>{lead}</p>
        </div>
        <Scene name="path" as="div" className="path">
          <div className="path-track" aria-hidden>
            <PathLine dashed />
            <div className="path-gold">
              <PathLine />
            </div>
            {items.map((_, i) => {
              const at = (i + 0.5) / n;
              return (
                <i
                  key={i}
                  className="path-dot"
                  data-dot={at.toFixed(4)}
                  style={{ left: `${(at * 100).toFixed(2)}%`, top: `${((height(at) / 120) * 100).toFixed(1)}%` }}
                />
              );
            })}
            <div className="path-plane">
              <Plane />
            </div>
          </div>
          <ol className="path-steps" style={css({ '--n': n })}>
            {items.map(([name, text]) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </Scene>
      </div>
    </section>
  );
}

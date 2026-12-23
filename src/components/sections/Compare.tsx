import { Words } from '@/components/ui/Words';
import type { ServiceContent } from '@/content/types';

export function Compare({ content }: { content: ServiceContent['compare'] }) {
  const { title, lead, columns, rows, widths } = content;
  return (
    <section id="compare" className="section">
      <div className="wrap">
        <div className="section-title" data-reveal="1">
          <Words>{title}</Words>
          <p>{lead}</p>
        </div>
        <div className="compare-wrap" data-reveal="1" data-in="1" tabIndex={0} role="region" aria-label={title}>
          <table className="compare-table">
            <thead>
              <tr>
                {columns.map((name, i) => (
                  <th key={i} scope="col" style={{ width: `${widths[i]}%` }}>
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([name, ...cells]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  {cells.map((cell, i) => (
                    <td key={i}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

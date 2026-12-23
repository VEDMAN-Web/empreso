import { Fragment, type CSSProperties } from 'react';
import { css } from '@/lib/css';

type Props = { as?: 'h1' | 'h2'; children: string; className?: string; style?: CSSProperties; intro?: boolean };

/** A heading whose words rise one after another: when it scrolls into view, or at once with "intro". */
export function Words({ as: Tag = 'h2', children, className, style, intro }: Props) {
  return (
    <Tag className={className} style={style} data-words={intro ? 'intro' : '1'}>
      {children.split(' ').map((word, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="rise-word" style={css({ '--i': i })}>
            <span>{word}</span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}

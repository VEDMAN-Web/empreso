import { Wings } from '@/components/ui/Icons';

/** Service pages open like a window blind: the wings lift first, then the page behind them. */
export const Curtain = ({ dark = false }: { dark?: boolean }) => (
  <div className={dark ? 'curtain curtain-dark' : 'curtain'} aria-hidden>
    <Wings height={85} colors={dark ? ['#fff', 'url(#wG)', '#fff'] : ['url(#wN)', 'url(#wG)', 'url(#wN2)']} />
  </div>
);

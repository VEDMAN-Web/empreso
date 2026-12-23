import { Guilloche } from '@/components/ui/Icons';
import { Scene } from '@/components/ui/Scene';

export function GoldCard() {
  return (
    <Scene name="goldCard" as="div" className="hero-art gold-stage">
      <span className="gold-glow" aria-hidden></span>
      <div className="gold-card" role="img" aria-label="Sample Golden Visa card">
        <Guilloche />
        <b style={{ left: '8%', top: '9%', fontSize: 'clamp(1.25rem, 2.3cqw, 1.9375rem)' }}>Golden Visa</b>
        <span className="card-chip"></span>
        <b style={{ right: '8%', bottom: '9%', fontSize: 'clamp(1.875rem, 3.9cqw, 3.375rem)' }}>10 years</b>
        <span style={{ position: 'absolute', left: '8%', bottom: '11%', fontWeight: 700, fontSize: '0.9375rem' }}>Sample card</span>
        <span className="gold-sheen"></span>
      </div>
      <span className="gold-tag" style={{ left: 0, bottom: '8%' }}>
        No sponsor needed
      </span>
      <span className="gold-tag" style={{ right: 0, top: '5%', animationDelay: '-3s' }}>
        Your family can come
      </span>
    </Scene>
  );
}

import { ArrowRight } from '@/components/ui/Icons';
import { Img } from '@/components/ui/Img';

export function RouteCards() {
  return (
    <div className="route-cards" data-reveal="1" data-stagger="1">
      <a href="#tool" data-route="0">
        <Img name="employee-desk" alt="" sizes="(max-width: 820px) 100vw, 400px" />
        <span className="route-kind">Employee</span>
        <span className="route-figure">AED 15,000</span>
        <span className="route-note">salary a month, or more</span>
        <span className="btn-arrow" aria-hidden>
          <ArrowRight size={16} color="#3A2503" />
        </span>
      </a>
      <a href="#tool" data-route="1">
        <Img name="freelancer-home" alt="" sizes="(max-width: 820px) 100vw, 400px" />
        <span className="route-kind">Freelancer</span>
        <span className="route-figure">AED 360,000</span>
        <span className="route-note">a year, for the last two years</span>
        <span className="btn-arrow" aria-hidden>
          <ArrowRight size={16} color="#3A2503" />
        </span>
      </a>
      <a href="#tool" data-route="2">
        <Img name="company-plan" alt="" sizes="(max-width: 820px) 100vw, 400px" />
        <span className="route-kind">Business partner</span>
        <span className="route-figure">Your investment</span>
        <span className="route-note">proof of it, in a UAE business</span>
        <span className="btn-arrow" aria-hidden>
          <ArrowRight size={16} color="#3A2503" />
        </span>
      </a>
    </div>
  );
}

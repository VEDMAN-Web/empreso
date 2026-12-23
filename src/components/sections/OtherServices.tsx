import Link from 'next/link';
import { ArrowRight } from '@/components/ui/Icons';
import { Img, type Photo } from '@/components/ui/Img';
import { Words } from '@/components/ui/Words';
import { SERVICES, type ServiceHref } from '@/lib/site';

const CARDS: Record<ServiceHref, { photo: Photo; alt: string; text: string }> = {
  '/golden-visa': { photo: 'marina-dusk', alt: 'Dubai Marina at dusk', text: 'Stay up to 10 years.' },
  '/green-visa': { photo: 'freelancer', alt: 'Freelancer smiling at his laptop', text: 'Sponsor yourself.' },
  '/work-visa': { photo: 'signing-papers', alt: 'Signing a job offer', text: 'Your employer pays.' },
  '/family-visa': { photo: 'couple-with-son', alt: 'Couple in a park holding their young son', text: 'Live here together.' },
  '/company-setup': { photo: 'company-plan', alt: 'Advisor going through a company plan with a client', text: 'Mainland or free zone.' },
};

export function OtherServices({ current }: { current: ServiceHref }) {
  return (
    <section className="section other-services" aria-label="Other services">
      <div className="wrap">
        <div className="section-title" data-reveal="1">
          <Words>Other ways in</Words>
        </div>
        <div className="other-grid" data-reveal="1" data-stagger="1">
          {SERVICES.filter(({ href }) => href !== current).map(({ href, name }) => (
            <Link key={href} href={href}>
              <Img name={CARDS[href].photo} alt={CARDS[href].alt} sizes="(max-width: 820px) 50vw, 310px" />
              <span className="other-caption frost">
                <b>
                  {name}
                  <i>
                    <ArrowRight size={15} color="#fff" />
                  </i>
                </b>
                <span className="other-text">{CARDS[href].text}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

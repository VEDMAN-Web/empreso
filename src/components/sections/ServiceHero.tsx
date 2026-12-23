import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Guilloche } from '@/components/ui/Icons';
import { Words } from '@/components/ui/Words';
import type { ServiceContent } from '@/content/types';

type Props = { content: ServiceContent; backdrop?: ReactNode; /** The picture on the right. */ children: ReactNode };

export function ServiceHero({ content, backdrop, children }: Props) {
  return (
    <section className={content.dark ? 'hero hero-dark' : 'hero'} id="top">
      {backdrop}
      <i className="orb orb-a" aria-hidden />
      <i className="orb orb-c" aria-hidden />
      <Guilloche className="hero-lines" />
      <div className="wrap">
        <nav aria-label="Breadcrumb">
          <ol className="crumbs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">{content.crumb}</li>
          </ol>
        </nav>
        <div className="hero-grid">
          <div>
            <Words as="h1" intro>
              {content.heading}
            </Words>
            <p className="hero-lead">{content.lead}</p>
            <div className="hero-actions">
              <a className="btn btn-navy" data-magnet="1" href="#tool">
                {content.action}
                <span className="btn-arrow" aria-hidden>
                  <ArrowRight size={14} color="#3A2503" />
                </span>
              </a>
              <a className="btn btn-white" data-magnet="1" href="#start">
                Talk to an advisor
              </a>
            </div>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}

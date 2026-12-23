import type { ReactNode } from 'react';
import { Faq } from '@/components/sections/Faq';
import { OtherServices } from '@/components/sections/OtherServices';
import { ServiceHero } from '@/components/sections/ServiceHero';
import { Start } from '@/components/sections/Start';
import { JsonLd } from '@/components/ui/JsonLd';
import type { ServiceContent } from '@/content/types';
import type { ServiceHref } from '@/lib/site';
import { servicePage } from '@/lib/structured-data';
import { Curtain } from './Curtain';
import { Shell } from './Shell';
import '@/styles/service.css';

type Props = {
  href: ServiceHref;
  content: ServiceContent;
  /** The picture on the right of the opening, and what stands behind it. */
  art: ReactNode;
  backdrop?: ReactNode;
  children: ReactNode;
};

/** The frame that all five service pages share. Each page adds its own middle sections. */
export function ServicePage({ href, content, art, backdrop, children }: Props) {
  const { theme, dark, questions, questionsTitle, start, goal } = content;
  return (
    <Shell current={href} theme={theme} dark={dark} questions={questions}>
      <JsonLd data={servicePage(content, href)} />
      <Curtain dark={dark} />
      <ServiceHero content={content} backdrop={backdrop}>
        {art}
      </ServiceHero>
      {children}
      <Faq title={questionsTitle} questions={questions} look="cards" />
      <OtherServices current={href} />
      <Start {...start} goal={goal} />
    </Shell>
  );
}

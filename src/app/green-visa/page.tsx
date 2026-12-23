import { PapersTool } from '@/components/green/PapersTool';
import { PhotoPanels } from '@/components/green/PhotoPanels';
import { RouteCards } from '@/components/green/RouteCards';
import { YearsCard } from '@/components/green/YearsCard';
import { ServicePage } from '@/components/layout/ServicePage';
import { Answer } from '@/components/sections/Answer';
import { Compare } from '@/components/sections/Compare';
import { Costs } from '@/components/sections/Costs';
import { Steps } from '@/components/sections/Steps';
import { greenVisa } from '@/content/green-visa';
import { pageMetadata } from '@/lib/metadata';
import '@/styles/green-visa.css';

export const metadata = pageMetadata({ title: greenVisa.title, description: greenVisa.description, path: '/green-visa' });

export default function GreenVisaPage() {
  return (
    <ServicePage href="/green-visa" content={greenVisa} art={<PhotoPanels />}>
      <Answer content={greenVisa.answer} aside={<YearsCard />}>
        <RouteCards />
      </Answer>
      <PapersTool />
      <Steps content={greenVisa.steps} />
      <Costs content={greenVisa.costs} />
      <Compare content={greenVisa.compare} />
    </ServicePage>
  );
}

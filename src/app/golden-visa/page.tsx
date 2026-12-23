import { ArrivalsBoard } from '@/components/golden/ArrivalsBoard';
import { GoldCard } from '@/components/golden/GoldCard';
import { NightCity } from '@/components/golden/NightCity';
import { RouteTool } from '@/components/golden/RouteTool';
import { ServicePage } from '@/components/layout/ServicePage';
import { Answer } from '@/components/sections/Answer';
import { Compare } from '@/components/sections/Compare';
import { Costs } from '@/components/sections/Costs';
import { Steps } from '@/components/sections/Steps';
import { goldenVisa } from '@/content/golden-visa';
import { pageMetadata } from '@/lib/metadata';
import '@/styles/golden-visa.css';

export const metadata = pageMetadata({ title: goldenVisa.title, description: goldenVisa.description, path: '/golden-visa' });

export default function GoldenVisaPage() {
  return (
    <ServicePage href="/golden-visa" content={goldenVisa} art={<GoldCard />} backdrop={<NightCity />}>
      <Answer content={goldenVisa.answer} />
      <ArrivalsBoard />
      <RouteTool />
      <Steps content={goldenVisa.steps} />
      <Costs content={goldenVisa.costs} />
      <Compare content={goldenVisa.compare} />
    </ServicePage>
  );
}

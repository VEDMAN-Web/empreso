import { FamilyBuilder } from '@/components/family/FamilyBuilder';
import { FamilyWall } from '@/components/family/FamilyWall';
import { ServicePage } from '@/components/layout/ServicePage';
import { Answer } from '@/components/sections/Answer';
import { Compare } from '@/components/sections/Compare';
import { Costs } from '@/components/sections/Costs';
import { Steps } from '@/components/sections/Steps';
import { familyVisa } from '@/content/family-visa';
import { pageMetadata } from '@/lib/metadata';
import '@/styles/family-visa.css';

export const metadata = pageMetadata({ title: familyVisa.title, description: familyVisa.description, path: '/family-visa' });

export default function FamilyVisaPage() {
  return (
    <ServicePage href="/family-visa" content={familyVisa} art={<FamilyWall />}>
      <Answer content={familyVisa.answer} />
      <FamilyBuilder />
      <Costs content={familyVisa.costs} />
      <Compare content={familyVisa.compare} />
      <Steps content={familyVisa.steps} />
    </ServicePage>
  );
}

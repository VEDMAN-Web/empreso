import { CompanyStory } from '@/components/company/CompanyStory';
import { ZoneQuiz } from '@/components/company/ZoneQuiz';
import { ServicePage } from '@/components/layout/ServicePage';
import { Answer } from '@/components/sections/Answer';
import { Compare } from '@/components/sections/Compare';
import { Costs } from '@/components/sections/Costs';
import { Steps } from '@/components/sections/Steps';
import { companySetup } from '@/content/company-setup';
import { pageMetadata } from '@/lib/metadata';
import '@/styles/company-setup.css';

export const metadata = pageMetadata({ title: companySetup.title, description: companySetup.description, path: '/company-setup' });

export default function CompanySetupPage() {
  return (
    <ServicePage href="/company-setup" content={companySetup} art={<CompanyStory />}>
      <Answer content={companySetup.answer} />
      <ZoneQuiz />
      <Steps content={companySetup.steps} />
      <Costs content={companySetup.costs} />
      <Compare content={companySetup.compare} />
    </ServicePage>
  );
}

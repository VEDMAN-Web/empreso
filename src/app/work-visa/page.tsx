import { BoardingPass } from '@/components/work/BoardingPass';
import { EmployerPays } from '@/components/work/EmployerPays';
import { JobSteps } from '@/components/work/JobSteps';
import { ServicePage } from '@/components/layout/ServicePage';
import { Answer } from '@/components/sections/Answer';
import { Compare } from '@/components/sections/Compare';
import { Costs } from '@/components/sections/Costs';
import { Steps } from '@/components/sections/Steps';
import { workVisa } from '@/content/work-visa';
import { pageMetadata } from '@/lib/metadata';
import '@/styles/work-visa.css';

export const metadata = pageMetadata({ title: workVisa.title, description: workVisa.description, path: '/work-visa' });

export default function WorkVisaPage() {
  return (
    <ServicePage href="/work-visa" content={workVisa} art={<BoardingPass />}>
      <Answer content={workVisa.answer} />
      <JobSteps />
      <EmployerPays />
      <Steps content={workVisa.steps} />
      <Costs content={workVisa.costs} />
      <Compare content={workVisa.compare} />
    </ServicePage>
  );
}

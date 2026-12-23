import { Tick } from '@/components/ui/Icons';
import { Words } from '@/components/ui/Words';

export function EmployerPays() {
  return (
    <section className="section" aria-label="Who pays">
      <div className="wrap">
        <div className="pays-band" data-reveal="1">
          <div>
            <Words as="h2">Your employer pays</Words>
            <p>
              UAE labour law puts recruitment and visa costs on the employer. If a company or agent asks you to pay for your work visa, stop
              and ask us first.
            </p>
          </div>
          <ul>
            <li>
              <Tick />
              Work permit
            </li>
            <li>
              <Tick />
              Entry permit
            </li>
            <li>
              <Tick />
              Medical test
            </li>
            <li>
              <Tick />
              Emirates ID
            </li>
            <li>
              <Tick />
              Residence visa
            </li>
            <li>
              <Tick />
              Recruitment costs
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

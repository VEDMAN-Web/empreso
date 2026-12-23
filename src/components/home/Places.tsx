import { Img, type Photo } from '@/components/ui/Img';
import { Scene } from '@/components/ui/Scene';
import { Words } from '@/components/ui/Words';

const PLACES: { name: string; text: string; photo: Photo; at: string; alt: string }[] = [
  {
    name: 'Dubai Marina',
    text: 'Towers on the water, trams below.',
    photo: 'dubai-marina',
    at: '50% 50%',
    alt: 'Dubai Marina towers in daylight',
  },
  {
    name: 'Downtown',
    text: 'Beside Burj Khalifa and offices.',
    photo: 'downtown-dubai',
    at: '50% 50%',
    alt: 'Downtown Dubai from the air',
  },
  {
    name: 'Palm Jumeirah',
    text: 'The sea on both sides of home.',
    photo: 'palm-jumeirah',
    at: '50% 40%',
    alt: 'Palm Jumeirah from the air',
  },
  {
    name: 'Jumeirah',
    text: 'Quiet villas close to the beach.',
    photo: 'burj-al-arab',
    at: '70% 50%',
    alt: 'Burj Al Arab from Jumeirah beach',
  },
  {
    name: 'JBR',
    text: 'Beach homes and evening walks.',
    photo: 'jbr-beach',
    at: '50% 62%',
    alt: 'Camels on the beach in front of JBR towers',
  },
  {
    name: 'Umm Suqeim',
    text: 'Family streets, view of the sail.',
    photo: 'umm-suqeim-coast',
    at: '40% 50%',
    alt: 'The Dubai coast at sunset',
  },
];

/** The row is written three times so that it can roll for ever. Only the first is read out. */
export function Places() {
  return (
    <section id="where-to-live">
      <div className="wrap">
        <Words>Where will home be?</Words>
      </div>
      <Scene name="places" as="div" className="places">
        <div className="places-track">
          {[0, 1, 2].flatMap((copy) =>
            PLACES.map(({ name, text, photo, at, alt }) => (
              <figure key={`${copy} ${name}`} aria-hidden={copy > 0 || undefined}>
                <div className="place-photo">
                  <Img name={photo} alt={copy ? '' : alt} style={{ objectPosition: at }} sizes="290px" />
                </div>
                <figcaption>
                  <b>{name}</b>
                  <span>{text}</span>
                </figcaption>
              </figure>
            )),
          )}
        </div>
      </Scene>
    </section>
  );
}

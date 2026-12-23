import { Img } from '@/components/ui/Img';

export function NightCity() {
  return (
    <>
      <Img
        name="dubai-night"
        alt="Dubai at night"
        priority
        sizes="(max-width: 820px) 90vw, 74vw"
        style={{
          position: 'absolute',
          right: 0,
          bottom: 0,
          width: '74%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: '50% 70%',
          opacity: 0.62,
          WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 60%)',
          maskImage: 'linear-gradient(90deg, transparent, #000 60%)',
        }}
      />
      <span
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(60% 90% at 72% 45%, rgba(92,54,120,.35), rgba(10,16,48,0) 70%), linear-gradient(180deg, rgba(10,16,48,.55), rgba(10,16,48,.1) 40%, rgba(10,16,48,.8))',
        }}
      ></span>
    </>
  );
}

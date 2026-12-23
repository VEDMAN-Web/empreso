type Props = { name: string; /** Needed for the first seconds, so it loads first. */ first?: boolean };

const files = (name: string, type: string, widths: number[]) => widths.map((w) => `/images/skyline/${name}-${w}.${type} ${w}w`).join(', ');

/** One picture of the city. It covers the screen, so its width depends on the taller side too. */
export const Skyline = ({ name, first }: Props) => (
  <picture>
    {(['avif', 'webp'] as const).flatMap((type) => [
      <source key={`${type} phone`} media="(max-width: 820px)" type={`image/${type}`} srcSet={files(name, type, [1600])} />,
      <source key={type} type={`image/${type}`} srcSet={files(name, type, [2000, 2800])} sizes="max(100vw, 176vh)" />,
    ])}
    <img
      src={`/images/skyline/${name}-1600.webp`}
      alt=""
      width={2000}
      height={1146}
      fetchPriority={first ? 'high' : 'low'}
      decoding="async"
      draggable={false}
    />
  </picture>
);

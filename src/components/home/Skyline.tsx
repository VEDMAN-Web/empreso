type Props = { name: string; className?: string; /** Needed for the first seconds, so it loads first. */ first?: boolean };

const file = (name: string, width: number, type: string) => `/images/skyline/${name}-${width}.${type}`;

/** One layer of the city. Phones get the light version. */
export const Skyline = ({ name, className, first }: Props) => (
  <picture>
    {(['avif', 'webp'] as const).flatMap((type) => [
      <source key={`${type} phone`} media="(max-width: 820px)" type={`image/${type}`} srcSet={file(name, 1200, type)} />,
      <source key={type} type={`image/${type}`} srcSet={file(name, 2000, type)} />,
    ])}
    <img
      className={className}
      src={file(name, 1200, 'webp')}
      alt=""
      width={2000}
      height={1146}
      fetchPriority={first ? 'high' : 'low'}
      decoding="async"
    />
  </picture>
);

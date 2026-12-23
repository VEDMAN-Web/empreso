import Link from 'next/link';
import type { ComponentProps } from 'react';

/** Links inside the page stay plain, so that the browser reports the jump and the visa row can follow it. */
export const NavLink = ({ href, ...rest }: ComponentProps<'a'> & { href: string }) =>
  href.startsWith('#') ? <a href={href} {...rest} /> : <Link href={href} {...rest} />;

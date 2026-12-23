import type { CSSProperties } from 'react';

/** Lets a style object carry CSS variables such as --i. */
export const css = (style: Record<string, string | number>) => style as CSSProperties;

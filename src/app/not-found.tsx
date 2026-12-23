import type { Metadata } from 'next';
import Link from 'next/link';
import { Shell } from '@/components/layout/Shell';
import { Plane } from '@/components/ui/Icons';
import '@/styles/plain.css';

export const metadata: Metadata = { title: 'Page not found | Empreso' };

export default function NotFound() {
  return (
    <Shell>
      <div className="plain lost wrap" id="top">
        <div className="lost-plane" aria-hidden>
          <Plane />
        </div>
        <h1>This page has flown</h1>
        <p>The address may be old or mistyped. Everything about moving to Dubai starts from the homepage.</p>
        <Link className="btn btn-navy" href="/">
          Go to the homepage
        </Link>
      </div>
    </Shell>
  );
}

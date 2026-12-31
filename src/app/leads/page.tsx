import type { Metadata } from 'next';
import { LogoMark, SharedDrawings } from '@/components/ui/Icons';
import { newestLeads } from '@/lib/db';
import { signedIn } from '@/lib/session';
import { close, markContacted, open, remove } from './actions';
import './leads.css';

export const metadata: Metadata = { title: 'Leads | Empreso', robots: { index: false, follow: false } };

const date = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Dubai',
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
});

const Help = ({ children }: { children: string }) => (
  <details className="help">
    <summary aria-label="Help">i</summary>
    <p>{children}</p>
  </details>
);

function SignIn({ note }: { note: string }) {
  return (
    <form className="leads-card leads-door" action={open}>
      <h1>Leads</h1>
      <label className="field-label" htmlFor="password">
        Password
      </label>
      <input className="field" id="password" name="password" type="password" autoComplete="current-password" required />
      <p role="alert">{note}</p>
      <button className="btn btn-navy" type="submit">
        Open
      </button>
    </form>
  );
}

async function List() {
  const list = await newestLeads().catch(() => null);
  if (!list)
    return (
      <div className="leads-card">
        <h1>The leads cannot be shown right now</h1>
        <p>The database does not answer. Nothing is deleted. Reload this page in a minute, or ask your developer to check it.</p>
      </div>
    );
  const fresh = list.filter((lead) => !lead.contacted).length;
  return (
    <>
      <div className="leads-head">
        <h1>
          {list.length} {list.length === 1 ? 'lead' : 'leads'}, {fresh} to contact
        </h1>
        <Help>
          Every form sent from the website lands here, newest first. Tap a number to open WhatsApp, or an email address to write an email.
          Press Contacted after you write to the person. Times are Dubai time.
        </Help>
        <span className="leads-tools">
          <a className="btn btn-white" href="/api/leads/csv">
            Download for Excel
          </a>
          <form action={close}>
            <button className="btn btn-white" type="submit">
              Sign out
            </button>
          </form>
        </span>
      </div>
      {list.length === 0 && <p className="leads-card">No leads yet. The first form that somebody sends shows up here.</p>}
      <ul className="leads-list">
        {list.map(({ _id, name, phone, email, goal, page, at, contacted }) => (
          <li key={String(_id)} className="leads-card" data-done={contacted ? '1' : undefined}>
            <div>
              <b>{name}</b>
              <a href={`https://wa.me/${phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">
                {phone}
              </a>
              {email && <a href={`mailto:${email}`}>{email}</a>}
            </div>
            <div>
              <b>{goal}</b>
              <span>
                {date.format(at)}, from {page === '/' ? 'the homepage' : page.slice(1).replaceAll('-', ' ')}
              </span>
            </div>
            <div className="leads-buttons">
              <form action={markContacted}>
                <input type="hidden" name="id" value={String(_id)} />
                <input type="hidden" name="to" value={contacted ? 'no' : 'yes'} />
                <button className={contacted ? 'btn btn-white' : 'btn btn-navy'} type="submit">
                  {contacted ? 'Undo' : 'Contacted'}
                </button>
              </form>
              <details className="leads-delete">
                <summary>Delete</summary>
                <form action={remove}>
                  <input type="hidden" name="id" value={String(_id)} />
                  <button type="submit">Yes, delete for ever</button>
                </form>
              </details>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default async function Leads({ searchParams }: { searchParams: Promise<{ wrong?: string; wait?: string }> }) {
  const { wrong, wait } = await searchParams;
  const inside = await signedIn();
  return (
    <div className="site leads">
      <SharedDrawings />
      <header>
        <LogoMark />
        <span>EMPRESO</span>
      </header>
      <main>
        {inside ? (
          <List />
        ) : (
          <SignIn note={wait ? 'Too many tries. Please wait 15 minutes.' : wrong ? 'That password is not right.' : ''} />
        )}
      </main>
    </div>
  );
}

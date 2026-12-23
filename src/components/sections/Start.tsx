'use client';

import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import { ArrowRight } from '@/components/ui/Icons';
import { Img } from '@/components/ui/Img';
import { Scene } from '@/components/ui/Scene';
import { css } from '@/lib/css';
import { setGoal, useGoal } from '@/lib/goal';
import { CONTACT, GOALS } from '@/lib/site';

// how many of the six columns each choice takes, on wide and narrow screens
const SPANS = [
  [2, 3],
  [2, 3],
  [2, 3],
  [3, 3],
  [3, 6],
];

type Props = { title: string; line: string; goal?: number };

export function Start({ title, line, goal: first = 0 }: Props) {
  const goal = useGoal(first);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<{ at: 'name' | 'phone' | 'send'; text: string } | null>(null);
  const [status, setStatus] = useState<'ready' | 'sending' | 'sent'>('ready');
  const nameField = useRef<HTMLInputElement>(null);
  const phoneField = useRef<HTMLInputElement>(null);
  const sent = status === 'sent';

  async function send(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (status === 'sending') return;
    if (!name.trim()) {
      nameField.current?.focus();
      return setError({ at: 'name', text: 'Please add your name.' });
    }
    if (phone.replace(/\D/g, '').length < 9) {
      phoneField.current?.focus();
      return setError({ at: 'phone', text: 'Please add your full number.' });
    }
    setError(null);
    setStatus('sending');
    const trap = new FormData(ev.currentTarget).get('website');
    try {
      const reply = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, goal: GOALS[goal], page: location.pathname, website: trap }),
      });
      if (!reply.ok) throw new Error(String(reply.status));
      setStatus('sent');
    } catch {
      setStatus('ready');
      const other = CONTACT.whatsapp ? ` Or message us on WhatsApp: ${CONTACT.whatsapp}.` : '';
      setError({ at: 'send', text: `We could not send this. Please try again in a minute.${other}` });
    }
  }

  const edit = (set: (value: string) => void) => (ev: { target: { value: string } }) => {
    set(ev.target.value);
    setError(null);
    if (sent) setStatus('ready');
  };
  const wrong = (at: 'name' | 'phone') => (error?.at === at ? error.text : '');

  return (
    <Scene name="traffic" id="start" className="start">
      <Img name="dubai-night" alt="Dubai at night with gold traffic lights around the city" sizes="100vw" />
      <canvas aria-hidden />
      <div className="start-shade" aria-hidden />
      <div className="wrap two-col start-cols">
        <div data-reveal="1" aria-live="polite">
          <h2>{sent ? `Thank\u00a0you, ${name.trim().split(' ')[0]}.` : title}</h2>
          <p>{sent ? 'An advisor will message you on WhatsApp. Keep a photo of your passport ready, it speeds things up.' : line}</p>
        </div>
        <form className="lead-form" data-reveal="1" noValidate onSubmit={send}>
          <div>
            <h3>Get your visa plan</h3>
            <p>Three quick answers, no papers needed yet.</p>
          </div>
          <div role="group" aria-labelledby="goal-label">
            <span className="field-label" id="goal-label">
              I want to
            </span>
            <div className="goal-grid">
              {GOALS.map((text, k) => (
                <button
                  key={text}
                  className="goal-chip"
                  type="button"
                  style={css({ '--a': SPANS[k][0], '--b': SPANS[k][1] })}
                  aria-pressed={k === goal}
                  onClick={() => {
                    setGoal(k);
                    if (sent) setStatus('ready');
                  }}
                >
                  {text}
                </button>
              ))}
            </div>
          </div>
          <div className="lead-fields">
            <div>
              <label className="field-label" htmlFor="lead-name">
                Your name
              </label>
              <input
                ref={nameField}
                className="field"
                id="lead-name"
                type="text"
                autoComplete="name"
                maxLength={80}
                placeholder="Full name"
                value={name}
                aria-invalid={!!wrong('name')}
                aria-describedby="lead-name-error"
                onChange={edit(setName)}
              />
              <span className="field-error" id="lead-name-error" role="alert">
                {wrong('name')}
              </span>
            </div>
            <div>
              <label className="field-label" htmlFor="lead-phone">
                WhatsApp number
              </label>
              <input
                ref={phoneField}
                className="field"
                id="lead-phone"
                type="tel"
                autoComplete="tel"
                maxLength={24}
                placeholder="+91 and your number"
                value={phone}
                aria-invalid={!!wrong('phone')}
                aria-describedby="lead-phone-error"
                onChange={edit(setPhone)}
              />
              <span className="field-error" id="lead-phone-error" role="alert">
                {wrong('phone')}
              </span>
            </div>
          </div>
          {/* Hidden from people. Bots fill it in, and the server then drops the message. */}
          <label className="lead-trap" aria-hidden>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
          <div className="lead-send">
            <button className="btn btn-navy" type="submit" disabled={status === 'sending'}>
              {{ ready: 'Send my plan', sending: 'Sending', sent: 'Plan received' }[status]}
              <span className="btn-arrow" aria-hidden>
                <ArrowRight size={14} color="#3A2503" />
              </span>
            </button>
            <p className="lead-note" role={error?.at === 'send' ? 'alert' : undefined} data-error={error?.at === 'send' ? '1' : undefined}>
              {error?.at === 'send' ? (
                error.text
              ) : (
                <>
                  We use your details only to answer you. <Link href="/privacy">Privacy</Link>
                </>
              )}
            </p>
          </div>
        </form>
      </div>
    </Scene>
  );
}

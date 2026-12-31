'use client';

import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import { ArrowRight } from '@/components/ui/Icons';
import { Img } from '@/components/ui/Img';
import { setGoal, useGoal } from '@/lib/goal';
import { CONTACT, GOALS, type Goal } from '@/lib/site';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Props = { title: string; line: string; goal?: Goal };

export function Start({ title, line, goal: first }: Props) {
  const goal = useGoal(first);
  // a visitor who comes from the work or family visa keeps that choice next to the usual four
  const [extra, setExtra] = useState<Goal | null>(null);
  if (goal !== extra && !(GOALS as readonly Goal[]).includes(goal)) setExtra(goal);
  const choices: Goal[] = extra ? [extra, ...GOALS] : [...GOALS];
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<{ at: 'name' | 'phone' | 'email' | 'send'; text: string } | null>(null);
  const [status, setStatus] = useState<'ready' | 'sending' | 'sent'>('ready');
  const nameField = useRef<HTMLInputElement>(null);
  const phoneField = useRef<HTMLInputElement>(null);
  const emailField = useRef<HTMLInputElement>(null);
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
    if (!EMAIL.test(email.trim())) {
      emailField.current?.focus();
      return setError({ at: 'email', text: 'Please check your email address.' });
    }
    setError(null);
    setStatus('sending');
    const trap = new FormData(ev.currentTarget).get('website');
    try {
      const reply = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, goal, page: location.pathname, website: trap }),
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
  const wrong = (at: 'name' | 'phone' | 'email') => (error?.at === at ? error.text : '');

  return (
    <section id="start" className="start">
      <Img name="dubai-night" alt="Dubai at night with gold traffic lights around the city" sizes="100vw" />
      <div className="start-shade" aria-hidden />
      <div className="wrap two-col start-cols">
        <div data-reveal="1" aria-live="polite">
          <h2>{sent ? `Thank\u00a0you, ${name.trim().split(' ')[0]}.` : title}</h2>
          <p>{sent ? 'An advisor will message you on WhatsApp. Keep a photo of your passport ready, it speeds things up.' : line}</p>
        </div>
        <form className="lead-form" data-reveal="1" noValidate onSubmit={send}>
          <div>
            <h3>Get your plan</h3>
            <p>A few quick answers, no papers needed yet.</p>
          </div>
          <div role="group" aria-labelledby="goal-label">
            <span className="field-label" id="goal-label">
              I need help with
            </span>
            <div className="goal-grid">
              {choices.map((text) => (
                <button
                  key={text}
                  className="goal-chip"
                  type="button"
                  data-wide={text === extra ? '1' : undefined}
                  aria-pressed={text === goal}
                  onClick={() => {
                    setGoal(text);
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
            <div className="lead-email">
              <label className="field-label" htmlFor="lead-email">
                Email address
              </label>
              <input
                ref={emailField}
                className="field"
                id="lead-email"
                type="email"
                autoComplete="email"
                maxLength={120}
                placeholder="name@example.com"
                value={email}
                aria-invalid={!!wrong('email')}
                aria-describedby="lead-email-error"
                onChange={edit(setEmail)}
              />
              <span className="field-error" id="lead-email-error" role="alert">
                {wrong('email')}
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
    </section>
  );
}

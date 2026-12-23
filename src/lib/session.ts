import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

const COOKIE = 'empreso-leads';
const DAYS = 14;

const password = () => process.env.LEADS_PASSWORD || '';
const sign = (text: string) => createHmac('sha256', password()).update(text).digest('hex');
const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

/** Without a password on the server, nobody can sign in. A new password signs everybody out. */
export const passwordFits = (typed: string) => password().length >= 10 && same(sign(typed), sign(password()));

export async function signIn() {
  const until = String(Date.now() + DAYS * 86_400_000);
  (await cookies()).set(COOKIE, `${until}.${sign(until)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: DAYS * 86_400,
    path: '/',
  });
}

export const signOut = async () => void (await cookies()).delete(COOKIE);

export async function signedIn() {
  const [until = '', signature = ''] = ((await cookies()).get(COOKIE)?.value ?? '').split('.');
  return password().length >= 10 && Number(until) > Date.now() && same(signature, sign(until));
}

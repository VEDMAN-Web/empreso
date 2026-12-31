import { leads } from '@/lib/db';
import { tooMany } from '@/lib/rate-limit';
import { ALL_GOALS } from '@/lib/site';

const answer = (status: number) => Response.json({ ok: status === 200 }, { status });
const text = (value: unknown, most: number) => (typeof value === 'string' ? value.trim().replace(/\s+/g, ' ').slice(0, most) : '');

/** Saves one lead. It says "ok" only after the lead is safely stored. */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return answer(400);
  // only bots fill in the hidden field: let them think that it worked
  if (body.website) return answer(200);

  const name = text(body.name, 80);
  const phone = text(body.phone, 24);
  const email = text(body.email, 120);
  const digits = phone.replace(/\D/g, '').length;
  if (!name || digits < 9 || digits > 15 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !ALL_GOALS.includes(body.goal))
    return answer(400);
  if (tooMany('lead', request.headers, 5, 10)) return answer(429);

  try {
    await (await leads()).insertOne({ name, phone, email, goal: body.goal, page: text(body.page, 60), at: new Date(), contacted: false });
    return answer(200);
  } catch (error) {
    console.error('A lead could not be saved:', error instanceof Error ? error.message : error);
    return answer(503);
  }
}

const hits = new Map<string, number[]>();

/** True when one visitor has done something more than `most` times in the last `minutes`. */
export function tooMany(what: string, headers: Headers, most: number, minutes: number) {
  // the web server in front of the site adds the real address at the end of this list
  const visitor = headers.get('x-forwarded-for')?.split(',').at(-1)?.trim() ?? 'unknown';
  const key = `${what} ${visitor}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < minutes * 60_000);
  if (hits.size > 5000) hits.clear();
  hits.set(key, [...recent, now]);
  return recent.length >= most;
}

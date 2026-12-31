import { newestLeads } from '@/lib/db';
import { signedIn } from '@/lib/session';

// A cell that starts with one of these could run as a formula in Excel, so it gets a quote mark in front.
const cell = (value: string) => `"${(/^[=+\-@\t\r]/.test(value) ? `'${value}` : value).replaceAll('"', '""')}"`;

export async function GET() {
  if (!(await signedIn())) return new Response('Please sign in first.', { status: 401 });
  const list = await newestLeads();
  const rows = list.map((lead) => [
    lead.at.toLocaleString('sv-SE', { timeZone: 'Asia/Dubai' }),
    lead.name,
    lead.phone,
    lead.email ?? '',
    lead.goal,
    lead.page,
    lead.contacted ? 'yes' : 'no',
  ]);
  const csv = [['Date (Dubai)', 'Name', 'WhatsApp', 'Email', 'Needs help with', 'Page', 'Contacted'], ...rows]
    .map((row) => row.map(cell).join(','))
    .join('\r\n');
  // the first character tells Excel that names may hold Arabic or accents
  return new Response(`\uFEFF${csv}`, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="empreso-leads.csv"',
      'Cache-Control': 'no-store',
    },
  });
}

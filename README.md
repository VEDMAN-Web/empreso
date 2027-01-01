# Empreso website

Next.js site for Empreso LLC, Dubai: a homepage, five service pages and a form that saves leads in MongoDB.

## Run it on your computer

Node 20.9 or newer.

```
npm ci
cp .env.example .env.local    # fill in the database address and a password
npm run dev                   # http://localhost:3000
```

`npm run typecheck` checks the code, `npm run build` makes the live version.

## Where things are

| What                                     | Where                                      |
| ---------------------------------------- | ------------------------------------------ |
| Texts of the service pages and questions | `src/content`                              |
| WhatsApp, email, office, licence number  | `src/lib/site.ts`                          |
| Sections                                 | `src/components`                           |
| Animations, one file per scene           | `src/motion/scenes`                        |
| Original photos                          | `assets/photos`, then run `npm run images` |
| Leads page                               | `/leads` on the site, password protected   |

## Server

`deploy/setup.sh` sets up the server once. After that, the server looks at `main` every two minutes, builds a new version and switches to it only if it works. Settings are in `/etc/empreso.env`, never in this repo. Run `empreso-password` on the server to change the password of the leads page.

## Before launch

1. Fill in the four empty values in `src/lib/site.ts`. Until then the footer shows a button to the form instead.
2. Replace the placeholder film with the real one (`src/components/home/Film.tsx`).
3. Ask an adviser at Empreso to read the visa facts, and a lawyer to read `/privacy`.
4. Run `deploy/domain.sh empreso.ae www.empreso.ae <old address>`. It makes the first address the real one, sends the others to it and opens the site to Google.

# Night Rangers Arena website

Next.js site on Netlify: https://nightrangersarena.netlify.app (every push to `main` is deployed).

- `src/data/site.ts`: studio name, email, dates of the policy and terms, and the list of games on Google Play.
- `src/app/privacy-policy/page.tsx`: the one privacy policy. Every game links to `/privacy-policy`; change the text only here and set the
  new date in `site.ts`.
- `public/games/`: icon and picture of each game. `public/app-ads.txt`: the AdMob seller line.

A new game: add its icon and picture to `public/games/` and a block to `GAMES` in `src/data/site.ts`.

    npm ci
    npm run dev
    npm run build

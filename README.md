# Night Rangers Arena website

Next.js site on Netlify: https://nightrangersarena.netlify.app (every push to `main` is deployed).

## A new game

Add one entry to `src/data/games.json`. That is all: the home page, `/games/<name-with-dashes>`,
`/privacy-policy/<name-with-dashes>`, the footer and the sitemap come from it.

| Field | What it is |
| --- | --- |
| `name`, `package` | name and app ID; the address is made from the name |
| `live` | `false`: "Coming soon" without a link. `true` on the day the game is on Google Play |
| `color` | color of its card; its pages take a light shade of it |
| `kind`, `text`, `points` | a few words, one or two sentences, three facts |
| `policy.updated` | the date on its privacy page |
| `policy.analytics`, `policy.backup` | `false` if the game has no Google Analytics, or does not take part in Android's backup: leaves out the sentences about it |
| `policy.adult` | `true` for a game that is only for adults |
| `policy.reset` | what the button that deletes the saved game is called, if not "Reset" |
| `policy.photos`, `policy.saving`, `policy.sharing`, `policy.unity` | `true` if the game opens photos, saves pictures to the gallery, shares pictures, is made with Unity: adds the sentences about it |

Pictures (all optional) go into `public/games/<name-with-dashes>/`: `icon.webp` (256 x 256), `hero.webp` (the figure without its
background), `1.webp`, `2.webp` … (screenshots).

## Other files

- `src/data/policy.tsx`: the text of all privacy pages. `/privacy-policy` shows it for all games together.
- `src/data/site.ts`: studio name, email, dates of the general policy and the terms.
- `public/app-ads.txt`: the AdMob seller line.

    npm ci
    npm run dev
    npm run build

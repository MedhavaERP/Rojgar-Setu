# Rojgar Setu · रोज़गार सेतु

Job portal for textile and every other kind of work across India, in eighteen languages. Project rules: [docs/RULE_BOOK.md](docs/RULE_BOOK.md).

## Run it

```sh
npm install
npm run dev           # develop
npm test              # rules for hiring, privacy, search, CSV
npm run build         # website, in dist/ (installs as an app, works offline after the first visit)
npm run build:single  # one HTML file that opens by double-click, in dist-single/
```

Sign in with any 10-digit mobile number and code `1234`, or use a sample account from the login box.

## Put it online

In Google Cloud Shell: `bash scripts/deploy.sh PROJECT_ID` gives a 7-day test link; add `live` to make it public.

## Where things are

| File | What it holds |
|---|---|
| `src/store.js` | Every rule: who may post, apply, hire, review, see a phone number. All changes go through `reduce`. |
| `src/text.js` | All text, one line per string in eighteen languages |
| `src/names.js` | Cities, states, areas and machine names in every language |
| `src/data.js` | Work types, places, sample data |
| `src/tokens.js`, `src/style.css` | Brand colours and layout |
| `src/App.jsx`, `Jobs.jsx`, `Pages.jsx`, `Modals.jsx`, `Admin.jsx` | Screens |

## Before real users

This version has **no server**. Data stays in the browser of one device, so a job posted on one phone does not reach another.
Sign-in is a demo: no SMS is sent, and the sample admin account is open to everyone. A real launch needs a database with
server-side permission checks, SMS verification, and a real admin login. `reduce` in `store.js` lists the checks the server must repeat.

All translations need a read-through by native speakers.

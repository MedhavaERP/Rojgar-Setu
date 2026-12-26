# Rojgar Setu · रोज़गार सेतु

Textile job app for karigars and employers, in Hindi, Gujarati, Bengali, Odia and English.

## Run it

```sh
npm install
npm run dev           # develop
npm test              # rules for hiring, privacy, search, CSV
npm run build         # website, in dist/ (installs as an app, works offline after the first visit)
npm run build:single  # one HTML file that opens by double-click, in dist-single/
```

Sign in with any 10-digit mobile number and code `1234`, or use a sample account.

## Where things are

| File | What it holds |
|---|---|
| `src/store.js` | Every rule: who may post, apply, hire, review, see a phone number. All changes go through `reduce`. |
| `src/i18n.js` | All text, one line per string in five languages |
| `src/data.js` | Work types, places, sample data |
| `src/Swatch.jsx` | The cloth pattern for each work type |
| `src/Pages.jsx`, `Sheets.jsx`, `Start.jsx`, `Admin.jsx` | Screens |

## Before real users

This version has **no server**. Data stays in the browser of one device, so a job posted on one phone does not reach another.
Sign-in is a demo: no SMS is sent, and the sample admin account is open to everyone. A real launch needs a database with
server-side permission checks, SMS verification, and a real admin login. `reduce` in `store.js` lists the checks the server must repeat.

The Gujarati, Bengali and Odia text needs a read-through by native speakers.

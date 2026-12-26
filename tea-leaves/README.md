# Tea Leaves

A small daily word game. Static files, no build step: host the folder anywhere (GitHub Pages, Netlify, Cloudflare Pages).

- `index.html`: the whole game
- `puzzles.js`: puzzles, date-specific puzzles, her name and private notes by date
- `icon.png`, `manifest.webmanifest`: home-screen icon

- `check-puzzles.js`: run `node check-puzzles.js` after editing puzzles; "problems 0" means every answer can be spelled exactly one way

Progress is kept in the phone's browser storage. Add new puzzles to the end of `POOL`; set `FIRST_DAY` once, before she starts.

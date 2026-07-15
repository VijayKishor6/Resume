# Vijay Kishor G P — Portfolio

A single-page personal portfolio. Plain HTML / CSS / JavaScript — no build step, no dependencies.

## Files

| File | What it holds |
|------|---------------|
| `index.html` | Page content — text, sections, links. Edit your bio, experience, and skills here. |
| `styles.css` | All styling. Colors, fonts, and spacing live in the `:root { … }` block at the top. |
| `script.js` | Profile links + scroll animations. |
| `assets/profile.jpg` | Your photo. Replace this file (keep the name) to swap the picture. |

## How to preview

Double-click `index.html` to open it in your browser. That's it.

## Common edits

- **Add your GitHub / LinkedIn URLs** → open `script.js` and fill in the `LINKS` object at the top.
  Links left blank are hidden automatically.
- **Change the photo** → replace `assets/profile.jpg` with your own (same filename), or point the
  `<img src="…">` in `index.html` at a new file.
- **Change colors** → edit the values in `:root` (light theme) and the dark-theme block in `styles.css`.
  The accent color is `--accent`.
- **Edit text / experience / skills** → all in `index.html`.
- **Availability badge** → the `<span class="status">Available</span>` in `index.html`. Reword or delete it.

## Publishing it online (free options)

- **GitHub Pages** — push this folder to a repo, enable Pages in Settings.
- **Netlify / Vercel** — drag-and-drop this folder onto their dashboard.
- **Any web host** — upload the folder; `index.html` is the entry point.

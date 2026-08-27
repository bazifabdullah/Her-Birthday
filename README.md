# for nidu — birthday website

Plain HTML/CSS/JS, no build step, no dependencies. Open `index.html` in a
browser and it just works.

## 1. Add your photos
Drop images into the `images/` folder using these exact filenames
(the page will show a dashed placeholder until the file exists, so you
can preview the layout before you have all of them):

- `images/memory-1.jpg`
- `images/memory-2.jpg`
- `images/memory-3.jpg`
- `images/memory-4.jpg`
- `images/visit.jpg` (from the Feb 2025 visit)

Want more than 4 memory photos? Copy a `<figure class="memory-card reveal">`
block in `index.html` (in the `memory-grid` section) and give the new image
a new filename like `memory-5.jpg`.

Any aspect ratio works — photos are cropped to fit, but a roughly portrait
photo (taller than wide) looks best in the grid slots, and a landscape one
for `visit.jpg`.

## 2. Edit the text
Every spot you should personalize is marked `<!-- EDIT ME -->` in
`index.html`:
- The Aug 4, 2020 story (chapter 1)
- The Feb 17, 2024 story (chapter 2)
- The Feb 2025 visit story (chapter 3)
- The letter at the bottom (in the envelope)
- Photo captions in the memory grid (search for `edit me`)

The "reasons I love you" cards live in `script.js` at the top, in the
`REASONS` array — edit the text there, and add or remove entries freely.

## 3. Preview it locally
Just double-click `index.html`, or for a cleaner local preview run:
```bash
cd nidi-website
python3 -m http.server 8000
```
then open `http://localhost:8000`.

## 4. Deploy it so you can send her a link
Easiest options, all free:

**Vercel / Netlify (drag-and-drop)**
Go to vercel.com or netlify.com → sign in → drag the whole `nidi-website`
folder onto the dashboard. You'll get a live link in about 10 seconds.

**GitHub Pages**
```bash
cd nidi-website
git init
git add .
git commit -m "for nidu"
git branch -M main
git remote add origin https://github.com/<you>/nidu-birthday.git
git push -u origin main
```
Then in the repo on GitHub: Settings → Pages → Source: `main` branch,
`/ (root)` folder → Save. Your link will be
`https://<you>.github.io/nidu-birthday/`.

If you want the URL itself to be a bit private (not indexed / not
guessable), pick a repo name that isn't obviously "birthday surprise",
or use Vercel/Netlify, which give you a random-looking subdomain by
default.

## Structure
```
nidi-website/
  index.html   — all content + section markup
  style.css    — palette, type, layout, the scroll "thread" element
  script.js    — scroll reveals, thread progress, flip cards, envelope
  images/      — your photos go here
```

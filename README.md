# Word Sorcery · Mysticism · Clarity

A short compass for how someone justifies a claim, and how they put it into words. You can take a short (8), standard (16), or long (24) quiz. The answers are placed inside an equilateral triangle:

- **Word Sorcery** — elaborate verbal scaffolding
- **Mysticism** — knowing that does not depend on argument
- **Clarity** — the smallest sentence that still says the thing

The page is a static site. There is no build step, no server, and no analytics. Opening `index.html` is enough.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080/`.

Check the scoring math (pure corners, the balanced center, and the three edge midpoints):

```bash
node js/test-score.js
```

## Deploy

Upload the site files so `index.html` stays next to `css/`, `js/`, and `assets/`. Do not rename those folders.

**Netlify Drop.** Go to [https://app.netlify.com/drop](https://app.netlify.com/drop) and drop this folder, or a zip of it. Netlify serves the folder as the site root.

**GitHub Pages.** Push the repository. In the repository settings, open Pages and deploy from the branch that holds these files, with the root as the folder. A project site is served at `https://<user>.github.io/<repo>/`. A user site served from a `username.github.io` repository is served at `https://<user>.github.io/`.

**Cloudflare Pages.** Create a project, connect the repository or upload the folder. Leave the build command empty. Set the output directory to the repository root (`.`).

**Any other static host.** Copy `index.html`, `css/`, `js/`, and `assets/` to the web root. The host must serve the files as they are; nothing needs compiling.

## After deploying: absolute URLs for link previews

The page itself uses relative paths, so it works on any host and from the file system. Open Graph and Twitter crawlers do not. Until the two placeholders below are absolute, a shared link will not show the prepared card.

In `index.html`, replace both occurrences of:

`https://example.com/`

They are:

1. `<link rel="canonical" href="https://example.com/">`
2. `<meta property="og:url" content="https://example.com/">`

Replace both with the absolute URL of the deployed page. Keep a trailing slash if the site is served from a directory.

In `index.html`, replace both occurrences of:

`assets/og-image.png`

They are:

3. `<meta property="og:image" content="assets/og-image.png">`
4. `<meta name="twitter:image" content="assets/og-image.png">`

Replace both with the absolute URL of that image.

If the site is served at `https://your-name.github.io/word-sorcery/`, the four values become:

- `https://example.com/` → `https://your-name.github.io/word-sorcery/`
- `assets/og-image.png` → `https://your-name.github.io/word-sorcery/assets/og-image.png`

Social crawlers read the card from the HTML file. They do not run the quiz, so every share shows the same title image. The result itself travels in the link: `#r=s.`, `#r=m.`, or `#r=l.` (short, standard, or long) followed by the answer indexes, starting at zero. An older link with eight indexes and no prefix still opens the short quiz. `?r=` works as well; the page rewrites it to the hash form.

## Edit the questions

All of the quiz copy and weights live in `js/quiz-data.js`.

Each answer has a `weights` object with `word`, `mysticism`, and `clarity`. Numbers are non-negative. They do not need to sum to anything in particular. The compass adds the chosen weights and turns them into shares of that total (barycentric coordinates). The dot is those shares times the three corners: Clarity at the top, Word Sorcery at the lower left, Mysticism at the lower right.

```js
weights: { word: 3, mysticism: 0, clarity: 0 }  // pure Word Sorcery
weights: { word: 1, mysticism: 1, clarity: 1 }  // an even pull
```

A consistent choice of pure answers lands on a corner. A consistent choice of even answers lands on the center. Archetype titles, taglines, descriptions, strengths, and blind spots are in the same file, under `archetypes`. There are 13 archetypes: three pure types (one near each corner), three even blends (one for each pair of poles), six leaning blends (a pair where one pole leads), and one balanced center. `archetypeOrder` sets the order of the "All result types" list on the result page.

Results are sorted into regions from the normalized shares. Let p1, p2, and p3 be the three shares from largest to smallest.

- If p1 minus p3 is 12 points or less, the result is the center.
- Otherwise, if p2 minus p3 is less than 12 points, the result is the pure type for the leading pole.
- Otherwise, if p1 minus p2 is 10 points or less, the result is the even blend of the top two poles.
- Otherwise, the result is the leaning blend named by the leading pole and the second pole (for example `word>clarity`).

Ties in the ranking use the fixed pole order word, mysticism, clarity, so every point lands in exactly one region. The cutoffs are `REGION_CENTER_SPREAD`, `REGION_PAIR_TAIL`, and `REGION_EVEN_BLEND` in `js/score.js`.

Keep the three pole ids (`word`, `mysticism`, `clarity`) as they are. You can change the display names in `poles`. Length options and question counts live in `lengths`. Short is the first 8 questions, standard the first 16, and long the full 24, in that fixed order. Run `node js/test-score.js` after editing. It expects those three lengths, a pure answer for each pole on every question, one even three-pole answer on every question, working short/standard/long share links, and a 1200×630 `assets/og-image.png`.

The triangle drawing and the test use the same geometry, from `js/score.js`. To redraw the favicon and the share image after a visual change, run:

```bash
python3 tools/render_assets.py
```

That script is only for regenerating images. The site does not need Python.

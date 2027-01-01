# Stats greenhouse

A cozy pixel-art app for learning statistics. Make a character, answer short questions, earn seeds and grow a greenhouse.

To try it, unzip the folder and open `index.html` in a browser.

## Put it online with GitHub Pages

1. On GitHub, create a new public repository called `stats-greenhouse`.
2. Choose "uploading an existing file" and drag in everything that is inside this folder, including the `fonts` and `lessons` folders. `index.html` must be at the top level.
3. Press "Commit changes".
4. Open Settings, then Pages. Under "Branch", choose `main` and `/ (root)`, and save.
5. After a few minutes the app is at `https://YOUR-NAME.github.io/stats-greenhouse/`.

To update the app later, upload the changed files again in the same way. In `index.html`, raise the number after `?v=` each time, so that browsers fetch the new files.

## What is in here

- `index.html`, `style.css`, `app.js`: the page, its look and how it works. The "About this app" text is in `index.html`; the welcome screen shows the same text.
- `character.js`: the pixel character and all clothes.
- `items.js`: plants, lights, decorations and animals, with their prices.
- `yard.js`: the greenhouse as a building, and the garden around it.
- `world.js`: the landscape, everything you place, weather and light.
- `practice.js`: the short practice rounds.
- `lessons/levels.js`: the levels, and which lessons and practice rounds belong to them.
- `lessons/level-0.js` to `lessons/level-10.js`: the lessons themselves, one file per level.
- `lessons/kit.js`: the engine that all lessons share, with formulas, matrices and charts.
- `lessons/scenes.js`: the big pixel pictures in the lessons.
- `lessons/pages.js`: which picture belongs to which page. A picture has to show what the text describes: the same plants, people and numbers.
- `lessons/pictures.js`: draws the pictures from `lessons/pages.js` and explains how to write them.
- `tools/check-pictures.js`: checks that every word and number in a picture is on its page. The app doesn't need it.
- `save.js`: saving and loading copies.
- `fonts/`: Jersey 10 and VT323, both under the SIL Open Font License.

There is no account and no server. Each person's progress is stored in their own browser.

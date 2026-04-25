# GitHub Setup

This folder is the GitHub-ready copy of the atlas. It already includes the known star systems feature.

## Create a repository

From inside this folder, run:

```bash
git init
git add .
git commit -m "Initial Solar System Atlas site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

## Publish with GitHub Pages

1. Push this folder to a GitHub repository.
2. In GitHub, open `Settings` -> `Pages`.
3. Under `Build and deployment`, choose `Deploy from a branch`.
4. Select the `main` branch and the `/ (root)` folder.
5. Save.
6. Wait for GitHub Pages to publish the site.

Your app will then be available at:

```text
https://YOUR-USERNAME.github.io/YOUR-REPO/
```

## What Should Be Committed

These files and folders should stay together in the repository:

- `index.html`
- `app.js`
- `styles.css`
- `data/`
- `scripts/`
- `.nojekyll`
- `README.md`

The built atlas data already lives in `data/solar-system-atlas.js`, so GitHub Pages can serve the site directly without a build step.

## If You Are Updating An Existing Live Site

If your live GitHub Pages site is missing the known star systems section, make sure the updated versions of these files are included in the upload:

- `app.js`
- `styles.css`

Those two files contain the star-system cards, the selectable detail panel, and the planet-roster styling.

## What Stays Local

- `data/raw/` is a local source cache and is ignored by `.gitignore`
- `.DS_Store` and Python cache files are ignored

If you ever refresh the source cache locally, use the commands in `README.md` and rebuild the bundle before committing the updated `data/solar-system-atlas.js`.

## Quick Sanity Check Before Pushing

Run this from inside the folder:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://127.0.0.1:8000/
```

If the atlas loads there, it should publish cleanly on GitHub Pages too.

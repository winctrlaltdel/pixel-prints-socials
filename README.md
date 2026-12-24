# DePixel8 Prints links page

A static site: `index.html` (links), `venmo.html`, `cashapp.html` and `chime.html` (username and QR code for each app), `about.html` (bio), `style.css`, `copy.js` (copy button) and `images/`. No build step.

## Publish with GitHub Pages

1. In GitHub Desktop, choose File > Add local repository and pick this folder.
2. Commit the files, then choose Publish repository. Untick "Keep this code private" (free accounts need a public repo for Pages).
3. On github.com, open the repo's Settings > Pages. Under "Deploy from a branch", choose `main` and `/ (root)`, then Save.
4. After a minute or two the site is at `https://winctrlaltdel.github.io/pixel-prints-socials/`.

## When you change `style.css`, `copy.js` or a QR code

Browsers keep old copies of these files. Raise the number in `?v=2` on every page (to `?v=3`, and so on) so visitors get the new version straight away.

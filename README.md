# Monkelab Games

[Open the game browser](https://monkelabgames.github.io/CGYTP/) · [Play Tap for Pets](https://monkelabgames.github.io/CGYTP/games/tap-for-pets/)

This repository holds the public catalog, promotional artwork and standalone browser releases. Each game has its own path under `games/`. The first catalog entry is featured. Search, category counts and favorites use the entries in `hub.js`. Favorites and game progress are stored in the current browser.

## Add or update a game

1. Verify the standalone browser release in its independent development repository. Keep development files, raw artwork, source maps, platform packages, credentials and private history there.
2. Put only the tested browser files and required notices in `games/<slug>/`. Use relative asset paths and a unique browser storage key. Keep existing slugs stable.
3. For a new title, add a catalog record to `hub.js`, a cover in `media/` and an illustration for any new category. Keep third-party notices with their files.
4. Preview from the repository's parent directory with `python3 -m http.server 8080 --bind 127.0.0.1` and open `http://127.0.0.1:8080/CGYTP/`. Check navigation, phone rotation, game launch and save/reload.
5. Review the public diff, commit on `main`, then publish the same commit with `git push --atomic origin main main:gh-pages`. GitHub Pages uses the root of the public `gh-pages` branch. Verify the site and the game URL after publication. Revert a bad release with a new commit and repeat the checks.

## Ownership

© 2026 Monkelab. All rights reserved. See [the browser notice](LICENSE.txt), [Tap for Pets notice](games/tap-for-pets/Monkelab-LICENSE.txt) and the bundled font licenses.

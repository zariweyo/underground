# Underground

Mobile-first static web app to explore London Underground lines by swiping each route **independently**, horizontally.

## Features
- Eleven London Underground line cards, with familiar line colors.
- Each track has its own native horizontal touch scrolling area.
- Click a station to inspect its name, overlapping displayed lines and TfL search.
- Filter by station or line; reset positions.
- No build tooling, frameworks, dependencies, API keys, or network calls required for the app itself.

## Deploy
Go to **Actions → Deploy Underground to GitHub Pages → Run workflow** and select `main`.

The workflow uses **only** `workflow_dispatch` (manual execution). It will not run on push, pull requests, or a schedule. Under **Settings → Pages**, select **GitHub Actions** as the build and deployment source if it is not already set.

## Locally
Open `index.html` in a browser or run `python3 -m http.server 8000` and open http://localhost:8000.

## Scope / data
The line data in `lines.js` covers representative station sequences, **not all branches** (some lines have substantial branches and loops). The display is schematic, not geographically scaled. For authoritative data, service changes, or accessibility, see [TfL](https://tfl.gov.uk/maps/track/). London Underground line names and colors are used for identification; this project is not affiliated with TfL.

Future improvements: branch selection, complete station lists from a verified TfL dataset, transfers with interchange indicators, favorites, and live status.

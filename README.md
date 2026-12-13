# Bukchon, in the Frame

A responsive fieldwork site pairing an OpenStreetMap map with location notes for four places in Jongno-gu, Seoul.

## Image files

Add the supplied images to `assets/` using these filenames:

- `fieldwork-01.jpg` through `fieldwork-08.jpg` — original photographs, two per location
- `film-still-01.jpg` through `film-still-04.jpg` — corresponding black-and-white film stills

The site keeps labeled placeholders visible until each image file is added. Film titles, English annotations, and scene analysis can be completed in `app.js` when those details are available.

## Publishing

GitHub Actions deploys the site to GitHub Pages on pushes to `main`. The map uses Leaflet and OpenStreetMap tiles; attribution is shown on the map and page.

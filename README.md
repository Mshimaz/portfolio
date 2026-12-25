# Muhammed Shimaz Portfolio

Portfolio site built with React and Vite, deployed to GitHub Pages.

## Inspect layout
The switch in the header outlines the page the way Flutter's layout inspector does. Any element with a `data-w` attribute appears in it, labelled with that Flutter widget name. The code is in `src/components/Inspector.jsx`.

## 3D phone
The hero phone is built with three.js in `src/phone/scene.js` and loads after the page. A flat version shows until then, and stays if 3D isn't available. Its screens are the `phoneScreens` lists in `src/data.js`.

## Colors and logo
Tapping the logo in the hero repaints the page. The themes are listed in `src/theme.js` and their colors are in `src/index.css`. Standalone logo files are `public/logo.svg` (app icon) and `public/logo-mark.svg` (one color, no background).

## Content
All text, links and app images live in `src/data.js`. App icons and screenshots load from each app's App Store listing.

## Running Locally

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## Deployment

This project is configured for GitHub Pages deployment using GitHub Actions.

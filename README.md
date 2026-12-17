# My Kitchen Book

A mobile-first, installable recipe book built with plain HTML, CSS, and JavaScript. No build step or external dependencies are required.

## Publish with GitHub Pages

1. Push the repository to GitHub.
2. Open **Settings → Pages** for the repository.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)`, then save.
5. Wait for the Pages deployment to finish. The site URL appears in the Pages settings.

The site is served from the repository root, so `index.html`, `manifest.webmanifest`, `sw.js`, and the icons must remain at the root. Service-worker installation and offline support require HTTPS; GitHub Pages provides HTTPS.

## Add it to an iPhone Home Screen

1. Open the published site URL in **Safari** on the iPhone.
2. Tap **Share** → **Add to Home Screen**.
3. Edit the name if desired, then tap **Add**.

Open the Home Screen icon to use the standalone app. Inventory, meal plans, and cooking checklists are stored in that browser on that device; they are not synchronized to other devices. Clearing Safari website data removes them.

## App features

- Search recipes by name or ingredient, with available and missing-ingredient status.
- Edit quantities and expiration dates, add inventory items, and remove used-up items.
- Plan breakfast, lunch, and dinner for the next seven days.
- Use ingredient and step checklists in the cooking view.
- Installable web app with a service worker for previously visited pages.

The starting inventory mirrors the provided list. Quantities and expiration dates are intentionally blank because none were provided. Brussels sprouts are flagged for a freshness check and excluded from recipe suggestions until checked and marked fresh.

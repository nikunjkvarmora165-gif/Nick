# My Special Birthday Gift — A Promise From My Queen

A romantic, animated single-page birthday gift website built with plain HTML, CSS, and vanilla JavaScript. No build step is required to deploy it to GitHub Pages.

## Files to Upload to GitHub Pages

Upload these exact files and folder to the root of your repository (keeping the folder structure intact):

- `index.html`
- `styles.css`
- `script.js`
- `assets/`
  - `hero-birthday.jpg`
  - `letter-envelope.jpg`
  - `gift-box.jpg`
  - `closing-twilight.jpg`

## Step-by-Step Guide to Publish on GitHub Pages

1. **Create a public repository**
   - Sign in to [GitHub](https://github.com) and click **New repository**.
   - Choose a repository name (for example, `birthday-promise`).
   - Set visibility to **Public** and click **Create repository**.

2. **Upload the files**
   - In your new repository, click **uploading an existing file** (or **Add file → Upload files**).
   - Drag and drop `index.html`, `styles.css`, `script.js`, and the entire `assets/` folder into the repository root (or inside a `docs/` folder if you prefer).
   - Confirm that the uploaded folder structure shows `assets/hero-birthday.jpg`, `assets/letter-envelope.jpg`, `assets/gift-box.jpg`, and `assets/closing-twilight.jpg`.
   - Click **Commit changes**.

3. **Enable GitHub Pages**
   - Go to **Settings** → **Pages** in your repository.
   - Under **Build and deployment**, set **Source** to **Deploy from a branch**.
   - Select the `main` branch and `/ (root)` folder (or `/docs` if you uploaded the files there).
   - Click **Save**.

4. **Open your live site**
   - Wait 1–2 minutes for GitHub Pages to finish deploying.
   - Refresh the **Settings → Pages** page to see your live URL in the format:
     `https://<username>.github.io/<repo-name>/`

## Features Included

- Atmospheric hero section with soft candlelit cake imagery, parallax depth, and an **Open My Birthday Wish** button with celebratory confetti.
- Heartfelt opening letter ("My Dearest Queen…") with staggered line reveals.
- "You Are My Queen, My Little World" keepsake section with pulsing heart emblem.
- Interactive grid of **22 Special Promises** with animated champagne-gold gradient borders, 3D card flips, seal/unseal toggles saved in `localStorage`, and filter tabs (`All`, `Sealed`, `Unsealed`).
- Closing letter ("One Last Thing… From the Bottom of My Heart"), "My Only Birthday Wish" list, "You Are My Special Person" tribute, and final sign-off.
- Ambient drifting rose petal and sparkle particle layer.
- Gentle offline Web Audio API background music toggle (off by default) and a **Back to Top** button.
- Full `prefers-reduced-motion` support and graceful offline fallbacks for fonts, confetti, and images.

## Troubleshooting

- **Case-sensitive file paths**: GitHub Pages runs on Linux, so filenames are case-sensitive. Make sure `assets/hero-birthday.jpg`, `styles.css`, and `script.js` match the exact lowercase spelling referenced in `index.html`.
- **Entry file name**: The main HTML file must be named exactly `index.html` (all lowercase) at the root of the chosen folder (`/` or `/docs`).
- **Updates or images not showing**: Hard-refresh your browser (`Ctrl + Shift + R` on Windows/Linux, `Cmd + Shift + R` on macOS) or open the URL in a private/incognito window to clear cached files.
- **404 right after saving**: Wait 2–3 minutes for the initial GitHub Actions Pages build to finish, then check the **Actions** tab for status.

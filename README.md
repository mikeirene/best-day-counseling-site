# Best Day Counseling Website

Static single-page website for **Best Day Counseling** (`bestdaycounseling.org`), designed to be hosted completely free on **GitHub Pages** with zero build steps or monthly fees.

---

## Day-to-Day Edits (No Code Required)

All text, rates, book recommendations, and the **"I'm Full" banner** live in a single file: **`site-config.js`**.

1. Open `site-config.js` in your GitHub repository and click the **pencil (Edit)** icon.
2. **To turn the "I'm Full" banner on or off**: change `isFull: false` to `isFull: true` (and edit `message` if desired).
3. **To add a book**: copy any `{ title, author, url }` block under `books.groups` and paste it in the topic you want.
4. Click **Commit changes** — GitHub Pages automatically updates the live site in ~30–60 seconds.

---

## One-Time Setup Guide

### 1. Publish Free on GitHub Pages
1. Create a new **public** GitHub repository (e.g. `best-day-counseling`).
2. Upload all files from this folder (`index.html`, `styles.css`, `app.js`, `site-config.js`, `bdc_headshot.PNG`, `CNAME`, `README.md`) to the `main` branch.
3. In your GitHub repo, go to **Settings → Pages**:
   - **Source**: Deploy from a branch
   - **Branch**: `main` / `/ (root)` → click **Save**.

### 2. Connect Your Google Workspace Domain (`bestdaycounseling.org`)
Because your domain is managed through Google Workspace (typically via Squarespace Domains or Cloud Domains):
1. Open your domain's **DNS settings** in Google Admin / Squarespace Domains.
2. Add **four `A` records** for the root domain (`@`) pointing to GitHub Pages:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
3. Add a **`CNAME` record** for `www` pointing to `<your-github-username>.github.io`.
   - *(Keep all existing `MX` / `TXT` records untouched so `alexis@bestdaycounseling.org` email keeps working!)*
4. Back in GitHub **Settings → Pages**, verify **Custom domain** shows `bestdaycounseling.org` (pre-filled from the `CNAME` file) and check **Enforce HTTPS** once DNS finishes propagating (usually 15–60 minutes).

### 3. Activate the Free Contact Form (Web3Forms)
1. Go to [https://web3forms.com](https://web3forms.com) and enter `alexis@bestdaycounseling.org` to receive a free access key by email (no account required, unlimited free submissions).
2. Open `site-config.js` and replace `"YOUR_WEB3FORMS_ACCESS_KEY"` with the key you received.
3. Save/commit — form submissions will now arrive directly in `alexis@bestdaycounseling.org`.

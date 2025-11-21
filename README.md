# Lakewood Digital Portfolio – Apps Script

This repository backs up the Google Apps Script code that generates:

- A Google Slides deck: Technology & AI Integration Portfolio – 2025
- A Google Doc version of the same content

Both scripts include Lakewood City Schools branding (logo + optional brand colors) and the current project status content.

## Files

- `apps-script/createPortfolioSlides.gs` – Creates a Slides deck with optional timeline/org/PD visuals and branding on each slide.
- `apps-script/createPortfolioDoc.gs` – Creates a well‑formatted Google Doc with the same sections and simple visual tables.

## Quick Start (Slides or Doc)

1. Go to https://script.google.com → New project.
2. Copy/paste the contents of the .gs file you want to run.
3. In the script, optionally set:
   - `LOGO_URL` or `LOGO_FILE_ID` (Google Drive file ID)
   - `BRAND_PRIMARY_HEX` / `BRAND_ACCENT_HEX`
   - District name/owner/title text
4. Save, then Run `createPortfolioSlides()` or `createPortfolioDoc()`.
5. Authorize when prompted; the Slides/Doc will open automatically.

## Fixing "Access blocked: Authorization Error – Error 401: deleted_client"

If you see this during authorization, the linked Google Cloud OAuth client was deleted. Use Apps Script’s default project instead of a deleted GCP project:

1. In the Apps Script editor, open Project Settings (gear icon).
2. Under "Google Cloud Platform (GCP) project", click "Change project".
3. Choose "Use default" or create a new GCP project (do not link to an old/deleted one).
4. Save. Run the function again and re‑authorize.

For web apps using Google Sign‑In, create a fresh OAuth client in Google Cloud → APIs & Services → Credentials and update your app’s client ID/secret and redirect URIs.

## Optional: Keep this project in sync with GitHub via `clasp`

If you want two‑way sync between Apps Script and this repo:

1. Install clasp: `npm i -g @google/clasp`
2. Enable the "Apps Script API" in Google Cloud (one‑time).
3. `clasp login`
4. In the Apps Script editor, copy the Script ID (Project Settings → Script ID).
5. In this repo folder: `clasp clone <SCRIPT_ID>`
6. Edit code either here or in Apps Script and `clasp push` / `clasp pull` as needed.

## Branding

Set either `LOGO_URL` or `LOGO_FILE_ID` in the scripts. If you have official brand colors, set `BRAND_PRIMARY_HEX` (e.g., `#0B4F8A`) and `BRAND_ACCENT_HEX` (e.g., `#FDB913`).

---

Maintained by Eric Fortuna. Droid‑assisted setup.
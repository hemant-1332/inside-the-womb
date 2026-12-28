# Inside the Womb — Phase 1

A private-by-design, mobile-first pregnancy journey PWA. Phase 1 includes a 40-week educational timeline, LMP-based dating, maternal changes, milestones, and an on-device diary.

## Run locally

Serve this folder from localhost (service workers require HTTPS or localhost):

```bash
python3 -m http.server 8080
```

Open http://localhost:8080.

## Deploy

The repository includes a GitHub Actions workflow for GitHub Pages. In repository Settings → Pages, select **GitHub Actions** as the build and deployment source. The workflow deploys on pushes to `main`.

For a private repository, availability of GitHub Pages depends on the GitHub plan and Pages visibility settings. The repository remains private; the published site may have separate visibility rules. Check Settings → Pages before sharing the URL.

## Install on iPhone

Once deployed over HTTPS, open the site in Safari → Share → Add to Home Screen.

## Privacy

LMP, preferences, and diary entries are stored in browser localStorage on the device. No analytics, tracking, account, or remote data API is included. Clearing Safari website data can erase locally stored data. Avoid using a shared device profile.

## Medical scope

This is an educational companion, not a clinical tool. Measurements are approximate population references. The womb art is illustrative and is not a 3D anatomical model, ultrasound, or diagnostic scan. Consult your maternity care team for medical decisions.

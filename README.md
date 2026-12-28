# Inside the Womb — Phase 2

A private-by-design, mobile-first pregnancy journey PWA. Includes a 40-week educational timeline, LMP-based dating, maternal changes, milestones, an on-device diary, a week-aware procedural 3D fetal illustration, and an interactive simplified anatomy explorer.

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


## Interactive 3D model

The Baby's development view includes a real-time GLB model viewer using Google's `model-viewer` web component (Apache-2.0). The currently included stylized Human Embryo Model is provided by Mint under CC0 1.0 Universal: https://mint.gg/free-3d-models/human-embryo-model. It is a static, single-mesh general embryo reference (19,424 triangles), not a clinically validated week-specific fetal model, and it is not rigged or animated. The app deliberately labels it as a general reference rather than implying that it changes with the selected week. Users can rotate and zoom with touch or pointer controls.

The service worker attempts to cache the GLB and viewer library after a successful online load for subsequent offline use. First installation and initial asset caching require an internet connection. Model asset licence: CC0 1.0 Universal. Viewer library: Apache-2.0.

## Phase 2 model roadmap

Add additional developmental-stage models only after verifying the exact source stage, provenance, redistribution rights, and mobile performance. A single generic model must never be presented as 40 distinct weekly anatomical stages. Clinical accuracy and gestational dating remain outside the scope of this educational companion.


## Full 3D learning experience

The Baby's development screen now renders a 3D educational illustration with pointer/touch orbit and zoom, stage-aware proportions across the 40-week selector, and selectable simplified views for the brain, heart, lungs, liver, digestive system, and placenta/cord. The scene is procedurally constructed in Three.js and is intentionally described as an educational illustration: it is not a scan-derived, clinical-grade anatomical reconstruction, and its internal organ shapes are simplified teaching representations. Weekly growth facts and maternal notes remain separate from the model and should be treated as general educational information, not personal medical guidance.

Three.js 0.172.0 is distributed under the MIT License. The service worker caches the app and the Three.js modules when the browser permits it. Offline 3D availability depends on successful first-load caching and browser storage policies.

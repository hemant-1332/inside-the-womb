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

This is an educational companion, not a clinical tool. Measurements are approximate population references. The 3D anatomy explorer is a simplified educational illustration, not a scan-derived or clinically validated anatomical reconstruction, ultrasound, or diagnostic scan. Consult your maternity care team for medical decisions.


## Full 3D learning experience

The Baby's development screen now renders a 3D educational illustration with pointer/touch orbit and zoom, stage-aware proportions across the 40-week selector, and selectable simplified views for the brain, heart, lungs, liver, digestive system, and placenta/cord. The scene is procedurally constructed in Three.js and is intentionally described as an educational illustration: it is not a scan-derived, clinical-grade anatomical reconstruction, and its internal organ shapes are simplified teaching representations. Weekly growth facts and maternal notes remain separate from the model and should be treated as general educational information, not personal medical guidance.

Three.js 0.172.0 is distributed under the MIT License. The service worker caches same-origin app files and attempts to cache the Three.js modules when the browser permits it. Offline 3D availability depends on successful first-load caching and browser storage policies. Failed module requests are not replaced with the HTML app shell. Offline 3D availability depends on successful first-load caching and browser storage policies.


## Open 3D model sources and licences

The 3D model selector offers:
- **Default — Fetus in womb**: Mint Fetus in Womb Model, GLB, CC0 1.0 Universal. It is a static, single-mesh teaching model and is not week-specific. It can be rotated and zoomed, but it does not animate fetal movement or morph across gestational weeks.
- **Female anatomy**: Open Anatomy 3D female model. Model assets CC BY 4.0; required attribution is displayed in the viewer.
- **Reproductive anatomy**: OrganUI's HuBMAP Human Reference Atlas reproductive model, CC BY 4.0; attribution is displayed in the viewer.
- **Schematic week illustration**: the original procedural Three.js illustration. It remains a deliberately simplified teaching graphic, not a realistic fetal model or clinical anatomy. It is retained as an optional organ-selection illustration.

The models are loaded from their publishers' CDNs at runtime. First-load network access is required; offline availability depends on browser caching and publisher CDN CORS/cache policies. Model source and licence notices must remain visible. The adult anatomy models are not fetal models and must not be presented as such.

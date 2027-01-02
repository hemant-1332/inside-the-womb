# Inside the Womb

A private-by-design, mobile-first pregnancy companion with a 40-week educational timeline, LMP-based dating, maternal journey, milestones, a private on-device diary, backup/restore, and an interactive 3D research-anatomy viewer.

## Weekly experience

The weekly home view now uses an editorial visual treatment: deep plum surfaces, restrained rose accents, large typographic week markers, and development copy connected to the selected week. The decorative graphic is explicitly labelled as artwork, not a fetal image or medical scan. It does not fabricate a realistic fetus or scale one schematic body across 40 weeks.

The licensed weekly-image library is not yet complete. Until stage-matched imagery can be verified and redistributed under a suitable open licence, the app does not claim to show a real fetal image for every week. This is an intentional accuracy and licensing boundary, not a finished image-library milestone.

## Research anatomy

The separate 3D anatomy section contains a locally hosted 13-week fetal chondrocranium specimen, with distinct bone and cartilage meshes, rotate/zoom controls, and segment isolation. This is partial cranial research anatomy—not a whole fetus, ultrasound, diagnostic scan, or clinically validated reconstruction.

Source: Kaiser et al., “3D atlas of the human fetal chondrocranium in the middle trimester,” *Scientific Data* (2024), DOI [10.1038/s41597-024-03455-1](https://doi.org/10.1038/s41597-024-03455-1). Dataset [S-BSST1227](https://www.ebi.ac.uk/biostudies/studies/S-BSST1227). Meshes are CC0 1.0 in `assets/fetal-anatomy/13-weeks/`.

Three.js 0.172.0 is MIT-licensed and imported from jsDelivr. The service worker caches runtime modules where available; model assets are same-origin and cached locally.

## Run locally

```bash
python3 -m http.server 8080
```

Open http://localhost:8080.

## Deploy

GitHub Actions deploys the repository to GitHub Pages on pushes to `main`.

## Install on iPhone

Open the deployed site in Safari → Share → Add to Home Screen.

## Privacy

LMP and diary entries are stored in browser localStorage on this device. No analytics, tracking, account, or remote personal-data API is included. Export a backup before changing or clearing devices.

## Medical scope

Educational companion only. Measurements are approximate population references; development varies. Nothing here is medical advice, a diagnostic scan, or a clinical reconstruction. Consult your maternity care team for decisions.

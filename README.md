# Inside the Womb

A private-by-design, mobile-first pregnancy journey PWA with a 40-week educational timeline, LMP-based dating, maternal journey, milestones, a private on-device diary, and an integrated Three.js 3D anatomy viewer.

## Integrated 3D experience

The app keeps two in-app 3D views:

- **13-week fetal skull** — locally hosted GLB meshes for the fetal chondrocranium's bone and cartilage. Both files are loaded together, use separate materials, and can be rotated and zoomed. The viewer can isolate bone or cartilage.
- **Week illustration** — an original procedural Three.js schematic that scales its proportions across the 40-week selector and offers simplified selectable teaching views.

The skull model is a partial cranial research specimen, not a complete fetus, ultrasound, diagnostic scan, or clinically validated reconstruction. It represents the 13-week dataset specimen and must not be presented as a week-by-week whole-fetus model. The procedural week illustration is schematic, not a realistic anatomical reconstruction.

### 13-week model source and licence

Kaiser et al., “3D atlas of the human fetal chondrocranium in the middle trimester,” *Scientific Data* (2024), DOI [10.1038/s41597-024-03455-1](https://doi.org/10.1038/s41597-024-03455-1). Dataset accession [S-BSST1227](https://www.ebi.ac.uk/biostudies/studies/S-BSST1227). The 13-week bone and cartilage meshes are distributed under CC0 1.0. The GLB files are stored in `assets/fetal-anatomy/13-weeks/`.

Three.js 0.172.0 is distributed under the MIT License. It is imported from jsDelivr; the service worker attempts to cache the runtime modules for subsequent offline use. The two GLB assets are same-origin files and are included in the service-worker cache.

## Run locally

Serve this folder from localhost (service workers require HTTPS or localhost):

```bash
python3 -m http.server 8080
```

Open http://localhost:8080.

## Deploy

GitHub Actions deploys the contents of the repository to GitHub Pages on pushes to `main`. No external model download is performed during deployment; the integrated fetal skull assets are already in the repository.

## Install on iPhone

Open the deployed site in Safari → Share → Add to Home Screen.

## Privacy

LMP, preferences, and diary entries are stored in browser localStorage on the device. No analytics, tracking, account, or remote personal-data API is included. Clearing browser website data can erase locally stored information. Export a private backup before changing or clearing devices.

## Medical scope

This is an educational companion, not a clinical tool. Measurements are approximate population references. The 3D views are educational visualisations, not medical advice, diagnostic scans, or clinically validated reconstructions. Consult your maternity care team for medical decisions.

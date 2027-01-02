# Inside the Womb — Phase 2

A private-by-design, mobile-first pregnancy journey PWA. Includes a 40-week educational timeline, LMP-based dating, maternal changes, milestones, an on-device diary, and a Three.js viewer for licensed research specimens and clearly labelled educational illustrations.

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
- **13-week fetal skull**: paired bone and cartilage GLB segmentations from the human fetal chondrocranium atlas. The two research meshes are hosted locally at `assets/fetal-anatomy/13-weeks/`. They show cranial skeletal/cartilage anatomy only, not a whole fetus. Dataset S-BSST1227 is CC0 1.0; the research article is Kaiser et al., *Scientific Data* (2024), DOI [10.1038/s41597-024-03455-1](https://doi.org/10.1038/s41597-024-03455-1). The viewer applies distinct materials to bone and cartilage.
- **Schematic week illustration**: the original procedural Three.js illustration. It remains a deliberately simplified teaching graphic, not a realistic fetal model or clinical anatomy. It is retained as an optional organ-selection illustration.

The models are loaded from their publishers' CDNs at runtime. First-load network access is required; offline availability depends on browser caching and publisher CDN CORS/cache policies. Model source and licence notices must remain visible. The adult anatomy models are not fetal models and must not be presented as such.


## Research embryo specimen library

The in-app procedural week illustration is explicitly labelled as a schematic. It is not presented as a photorealistic fetus or a clinically validated model.

A separate **Research embryo specimens** section links to the NIH 3D hosted interactive viewer for Carnegie Collection embryo reconstructions:
- [Carnegie Stage 16 — NIH 3D 3DPX-016953](https://3d.nih.gov/entries/3DPX-016953)
- [Carnegie Stage 18 — NIH 3D 3DPX-016952](https://3d.nih.gov/entries/3DPX-016952)
- [Carnegie Stage 20 — NIH 3D 3DPX-016951](https://3d.nih.gov/entries/3DPX-016951)
- [Carnegie Stage 23 — NIH 3D 3DPX-016950](https://3d.nih.gov/entries/3DPX-016950)

These are **Carnegie embryonic stages**, not gestational week labels. Do not equate Carnegie Stage 23 with 23 weeks of pregnancy. The NIH hosted viewer is opened directly because its downloadable file API does not allow browser cross-origin fetch from this GitHub Pages origin. Each NIH 3D entry has its own licence and attribution information; review those terms before copying, modifying or redistributing any model files. NIH 3D states that model licensing varies: https://3d.nih.gov/faqs.

DHARANI (IIT Madras) is linked as a separate research resource for developing fetal brain data (14–24 gestational weeks): https://iitm.humanbrain.in/dharani. The public dataset is CC BY 4.0, but the portal datasets are not packaged as a ready-made whole-fetus GLB and must not be represented as such.


### Mobile fallback for NIH 3D access

Some mobile networks or DNS resolvers may fail to resolve `3d.nih.gov` (for example, Safari's `ERR_NAME_NOT_RESOLVED`). The in-app research links therefore use the Endowment for Human Development's Virtual Human Embryo stage pages as the primary fallback:
- https://www.ehd.org/virtual-human-embryo/stage.php?stage=16
- https://www.ehd.org/virtual-human-embryo/stage.php?stage=18
- https://www.ehd.org/virtual-human-embryo/stage.php?stage=20
- https://www.ehd.org/virtual-human-embryo/stage.php?stage=23

EHD pages provide stage descriptions, figures, sections and related media; they are not a substitute for a downloadable interactive 3D whole-fetus model. NIH 3D remains linked as a secondary option. The NIH site itself is currently indexed and reachable from some networks, so a DNS failure on one phone/network does not prove the service is globally down.


## Locally hosted Carnegie Stage 20 specimen

The Pages deployment downloads the NIH 3D Stage 20 GLB during the build and bundles it at `assets/models/stage20-repaired-nih3d.glb`. The PWA loads this same-origin file through Three.js, avoiding runtime requests to the NIH domain and browser CORS/DNS failures. The service worker caches the model after a successful fetch for subsequent offline visits.

**Source:** Carnegie Human Embryo Stage 20, NIH 3D entry [3DPX-016951](https://3d.nih.gov/entries/3DPX-016951), version 3.02, submitted by kbrowne. **Licence: Creative Commons Attribution 4.0 International (CC BY 4.0)**. Attribution is required; commercial use is permitted. Credit in the app: “Carnegie Human Embryo Stage 20 · NIH 3D (3DPX-016951), submitted by kbrowne. CC BY 4.0.” Licence: https://creativecommons.org/licenses/by/4.0/.

The GLB is approximately 8.7 MB and contains one mesh with 103,500 triangles. It is a static research reconstruction of a Carnegie Stage 20 embryo, not a gestational-week-20 fetus, not animated, and not a clinically validated scan. The model's source description is based on segmentation of the Carnegie Collection of Embryology specimen.

The binary is fetched from the official NIH 3D output endpoint at build time rather than committed as a binary Git object. This keeps the repository source lightweight while serving the deployed model from the PWA's own origin.


## Research-backed fetal visualisation roadmap

### Current specimen age correction

The locally hosted NIH model is **Carnegie Human Embryo Stage 20**, not a 14-week fetus. Carnegie Stage 20 is a morphological embryonic stage around 51–53 days after fertilisation (approximately 9 weeks 2–4 days by clinical gestational dating when using the conventional 14-day offset). The viewer now displays this age context and warns whenever the selected pregnancy week is not age-matched. Carnegie stage is not interchangeable with pregnancy week.

### Stronger sources identified

1. **HDBR Atlas — Human Fetal 3D Stages**: the atlas lists micro-CT-derived fetal 3D specimens at 8, 9, 10, 11 and 14 weeks post-conception, plus fetal brain examples. Its 14-weeks-post-conception specimen page describes micro-CT acquisition. The HDBR digital-download page says model files are available for research and teaching by contacting the team (hdbr@ncl.ac.uk); do not scrape or redistribute the viewer media. Source: https://hdbratlas.org/fetal-stages.html and https://hdbratlas.org/digital-downloads.html. HDBR ages are post-conception, approximately two weeks earlier than clinical gestational age.
2. **Oxford OMNI / INTERGROWTH fetal brain atlas**: week-specific 3D brain volumes from 14–30 gestational weeks, in NIfTI format, with labels and growth curves. The site explicitly says academic use only and commercial use is not permitted (CC BY-NC 4.0). This is a brain-only dataset and is not suitable for commercial redistribution in this app without a separate licence. Source: https://oxford-omni-lab.github.io/atlas/.
3. **DHARANI, IIT Madras**: high-resolution histology and 3D reconstructions of fetal brains at 14, 17, 21, 22 and 24 gestational weeks. It is a brain atlas, not a whole-fetus model. Source: https://iitm.humanbrain.in/dharani.
4. **3D Atlas of Human Embryology**: detailed reconstructions from Carnegie stages 7–23, but the atlas uses CC BY-NC-ND 4.0. Do not modify or redistribute its files in this app without permission. Source: https://www.3dembryoatlas.com/blank.
5. **Female Reproductive System 3D — eklirik**: a commercial asset pack currently listed at USD 149.25 on sale (price can change). It advertises an app licence, GLB/FBX assets, 492 named parts, pregnancy weeks 10–40, shape-key growth, uterus, placenta, cord and embryo stages. This is the most complete single-pack candidate found so far, but it is a paid asset and its exact integration/export terms and performance need review before purchase. Source: https://eklirik.itch.io/female-reproductive-system-3d.

### Next asset acquisition priorities

- Prioritise assets with explicit open licences (CC0, CC BY, or compatible open-source terms) that permit redistribution and modification in a public web app.
- HDBR may be contacted as a research lead, but it is not currently treated as open source; do not bundle its models unless explicit redistribution permission is granted.
- Do not purchase commercial asset packs. The eklirik pack is excluded from the project because the user has chosen an open-source-only asset strategy.
- Use the Oxford / DHARANI brain resources only for a separate brain research module and only within their non-commercial terms.
- Add a model to a pregnancy week only when the source age, dating convention, licence and model scope are known.
- Never scale a single Carnegie embryo model to imply that it depicts later fetal weeks.


### Open-source-only asset policy

The project will not buy commercial 3D asset packs. New model files must have a verifiable licence that permits the intended public redistribution and modification. Preferred terms are CC0, CC BY 4.0, or a compatible permissive licence. CC BY-NC assets are excluded from any commercial-capable distribution; CC BY-NC-ND and unclear/no-licence files are not copied into the repository. A model that is merely downloadable or visible in a research viewer is not automatically open source.

Current usable assets:
- NIH Carnegie Stage 20: CC BY 4.0, locally hosted with attribution.
- 13-week fetal chondrocranium bone and cartilage meshes: CC0 1.0, locally hosted as separate GLB assets; source dataset S-BSST1227 and Kaiser et al. (2024), DOI 10.1038/s41597-024-03455-1.
- Open Anatomy 3D female anatomy: model data CC BY 4.0 with attribution.
- OrganUI reproductive anatomy: Human Reference Atlas model data CC BY 4.0 with attribution.
- Original procedural week illustration: authored in this project; explicitly schematic, not realistic clinical anatomy.

Additional promising research lead:
- 3D atlas of the human fetal chondrocranium in the middle trimester (13–19 weeks), Scientific Data (2024), DOI 10.1038/s41597-024-03455-1. Article and data are CC BY 4.0; BioStudies accession S-BSST1227 provides stage-specific STL skull/cartilage meshes and segmented masks. This is a partial fetal head/skull anatomy dataset, not a whole fetus. It is suitable for a separately labelled skeletal anatomy module after downloading and validating the individual files. Article: https://www.nature.com/articles/s41597-024-03455-1; data: https://www.ebi.ac.uk/biostudies/studies/S-BSST1227.
- The HDBR Atlas provides research fetal 3D specimens, but files are supplied on request for research/teaching and redistribution rights are not established here. Treat as permission-required, not open source.
- Oxford OMNI fetal brain atlas uses CC BY-NC 4.0 and is excluded from public/commercial redistribution unless separately licensed.
- 3D Atlas of Human Embryology uses CC BY-NC-ND 4.0 and is excluded from redistribution or modification.

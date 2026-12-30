<div align="center">

# NovelaShaders

**Real-time procedural 3D WebGL worlds, custom GLSL shaders, and an AI Agent `SKILL.md`, built in pure code with zero external assets.**

[![GitHub Stars](https://img.shields.io/github/stars/NetherMite-Dev/NovelaShaders?style=for-the-badge&color=f59e0b)](https://github.com/NetherMite-Dev/NovelaShaders/stargazers)
[![Live Demo](https://img.shields.io/badge/Live%20Gallery-GitHub%20Pages-0ea5e9?style=for-the-badge)](https://nethermite-dev.github.io/NovelaShaders/)
[![Three.js](https://img.shields.io/badge/Three.js-r128%20WebGL-111827?style=for-the-badge&logo=three.js)](https://threejs.org/)
[![AI Agent Skill](https://img.shields.io/badge/AI%20Agent-SKILL.md-8b5cf6?style=for-the-badge)](./SKILL.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge)](./LICENSE)

<br />

<img src="screenshots/01-whispering-falls-cottage.png" alt="NovelaShaders: Whispering Falls Cottage 3D WebGL Scene" width="100%" />

</div>

---

## Overview

NovelaShaders is a collection of 11 interactive 3D WebGL worlds built in the browser with Three.js, custom GLSL shaders, procedural Canvas PBR textures, and Web Audio synthesis. None of the scenes depend on external `.glb` models, image textures, or audio files.

The gallery launcher ([`index.html`](./index.html)) ships with inline CSS and JavaScript (no external stylesheets or scripts), live search, clickable shader-tag filters, URL query state (`?cat=...&q=...&scene=01`), an in-gallery Theater Player with Prev/Next world cycling, keyboard shortcuts, and a filtered random-world launcher. Each world is a single HTML file, paired with [`SKILL.md`](./SKILL.md) so coding agents (Gemini, Claude Code, Cursor, Windsurf, GitHub Copilot) can follow the same 10-pillar pipeline to generate new scenes.

---

## Rendering Pipeline Architecture

```mermaid
flowchart LR
    A["Noise Displacement<br/>(Ridged FBM Terrain)"] --> B["Procedural Modeling<br/>(Parametric Architecture)"]
    B --> C["Instanced Foliage<br/>(GPU Wind Sway)"]
    C --> D["Procedural PBR + IBL<br/>(Canvas Maps & PMREM)"]
    D --> E["Multi-Light Shadow Mapping<br/>(PCFSoft 1K-4K + Point)"]
    E --> F["Custom GLSL Water Shader<br/>(Gerstner + Voronoi + Fresnel)"]
    F --> G["Volumetric Lighting<br/>(God Rays + Lantern Halos)"]
    G --> H["Post-Processing<br/>(Selective Bloom + Film LUT)"]
```

### 10 Core Graphics Pillars & Keywords

| # | Pillar | Core Implementation |
|---|---|---|
| 1 | **Noise Displacement** | Multi-octave FBM & ridged multifractal terrain/cliff sculpting with safe-zone architectural masks and live seed regeneration |
| 2 | **Procedural Modeling** | Parametric generators (stories, roof pitch, style palettes, masonry courses, shutters, railings, bridges) with clean GPU `.dispose()` |
| 3 | **Instanced Foliage** | `THREE.InstancedMesh` grass tufts, ferns, shoreline reeds, and forests with GPU `onBeforeCompile` vertex wind sway |
| 4 | **PBR Materials** | Offscreen `<canvas>` Albedo, Bump, and Roughness textures + `PMREMGenerator` IBL reflections + `MeshPhysicalMaterial` clearcoat |
| 5 | **Shadow Mapping** | `PCFSoftShadowMap` with tuned `bias`/`normalBias`, live `Off`/`1K`/`2K`/`4K` resolution switching, moving lantern shadows, and frustum helper |
| 6 | **Water Shader** | Custom GLSL Gerstner wave trains, analytical wave normals, dual-layer animated Voronoi caustics, Schlick Fresnel & subsurface scattering |
| 7 | **Volumetric Light** | Additive GLSL god-ray shafts dynamically aligned to sun/moon vectors with view-angle Fresnel dissolution and lantern glow halos |
| 8 | **Bloom** | Quarter-resolution bright-pass `WebGLRenderTarget` extraction + 9-tap separable Gaussian blur + additive HDR composite |
| 9 | **Color Grading** | ACES Filmic tone mapping, shadow/highlight lift-gain balance, saturation/contrast presets (`Golden`, `Vibrant`, `Moody`, `Natural`) & vignette |
| 10 | **Effective Trees Texture** | Sculpted multi-tier bough geometry textured with procedural furrowed bark and layered pine-needle PBR maps |

---

## Interactive 3D Worlds (11 Scenes)

Launch the full zero-CDN interactive gallery at **[`index.html`](./index.html)** (or live via [GitHub Pages](https://nethermite-dev.github.io/NovelaShaders/)):

| # | World | Category | Key Features | Launch |
|---|---|---|---|---|
| 01 | **Whispering Falls Cottage** | Village / Nature | Flagship parametric cottage, dual-tier waterfall, Voronoi caustics, 2,600+ grass tufts, PBR IBL, 1K–4K shadows, volumetric light & bloom | [Open Scene](./scenes/01-whispering-falls-cottage.html) |
| 02 | **Alpine Snow Village** | Village | Snow-blanketed chalets, frozen pond, glowing streetlamps, frosted pine forest & snowfall | [Open Scene](./scenes/02-alpine-snow-village.html) |
| 03 | **Sakura Shrine Village** | Village | 3-tier hillside pagoda, vermilion torii gates, arched bridge, emerald koi pond & drifting petals | [Open Scene](./scenes/03-sakura-shrine-village.html) |
| 04 | **Santorini Cliff Village** | Village | Whitewashed terraced villas, Aegean blue domes, sailboat & sunlit Mediterranean sea | [Open Scene](./scenes/04-mediterranean-cliff-village.html) |
| 05 | **Neon Rain Cyberpunk City** | City | Wet reflective streets, neon sky-bridges, rooftop holo-rings, hover traffic, procedural skyscrapers & moody bloom | [Open Scene](./scenes/05-cyberpunk-neon-city.html) |
| 06 | **Venetian Sunset Canals** | City | Terracotta palazzos, mooring poles, glowing canal streetlamps, piazza cypresses & golden hour bloom | [Open Scene](./scenes/06-venetian-canal-city.html) |
| 07 | **Golden Hour Harbor Skyline** | City | Stepped Art Deco & glass monoliths, crimson suspension bridge with catenary cables & waterfront park trees | [Open Scene](./scenes/07-manhattan-golden-skyline.html) |
| 08 | **Redwood Cathedral Forest** | Nature | Colossal furrowed-bark redwoods, fallen log creek crossing, fern floor & morning god rays | [Open Scene](./scenes/08-redwood-mist-forest.html) |
| 09 | **Obsidian Caldera & Lava Falls** | Nature | Ridged volcanic crater cliffs, glowing caldera magma fissures, highland rim pines & rising embers | [Open Scene](./scenes/09-volcanic-caldera-lake.html) |
| 10 | **Bioluminescent Tropical Cove** | Nature | Starlit sandy lagoon, curved procedural palms, basalt sea arch & glowing cyan plankton | [Open Scene](./scenes/10-bioluminescent-cove.html) |
| 11 | **Red Rock Desert Oasis** | Nature | Stratified sandstone mesas, curved ringed palms with coconuts & 10 arched fronds, desert tent & campfire glow | [Open Scene](./scenes/11-desert-oasis-canyon.html) |

---

## Controls & Shortcuts

### Gallery (`index.html`)

| Input | Action |
|---|---|
| **`/`** | Focus live world/shader search |
| **`Esc`** | Clear search |
| **`1` – `4`** | Switch category filters (`All`, `Village`, `City`, `Nature`) |
| **`R`** | Launch a random 3D world from the active filter |
| **`[` / `]`** | Cycle previous / next 3D world inside the Theater Player |
| **`Esc`** | Close the Theater Player or clear search |
| **Click tag** | Filter worlds by shader feature tag (click again to clear) |

### Inside Every 3D Scene

| Input | Action |
|---|---|
| **Left Drag** | Orbit camera smoothly around the scene |
| **Scroll / Pinch** | Zoom in and out |
| **Keys `1` – `4`** | Jump between curated camera presets |
| **`Space`** | Toggle cinematic auto-orbit |
| **`R`** | Toggle weather / atmospheric particles |
| **`M`** | Toggle synthesized Web Audio ambient soundscape |

---

## Teach Your AI Agent with `SKILL.md`

Copy [`SKILL.md`](./SKILL.md) into your AI coding agent's skills directory (Gemini, Claude Code, Cursor, Windsurf, or GitHub Copilot) and prompt:

```text
Using SKILL.md, build a single-file interactive 3D floating sky island with a windmill, waterfall, Voronoi caustics, PBR textures, volumetric sunset rays, and selective bloom.
```

---

## Local Setup

No build step or `npm install` required:

```bash
git clone https://github.com/NetherMite-Dev/NovelaShaders.git
cd NovelaShaders
# Open index.html directly in your browser, or run a lightweight local server:
npx serve .

# Optional: validate all HTML scripts, zero-CDN rules, links, and GLSL directives
node scripts/validate.mjs
```

---

## Contributing & License

Contributions, new procedural worlds, and shader optimizations are welcome. See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

Released under the [MIT License](./LICENSE) © 2026 [NetherMite-Dev](https://github.com/NetherMite-Dev).

---
name: procedural-3d-world-architect
description: Build realistic, interactive, single-file 3D WebGL scenes (villages, cities, and natural landscapes) in Three.js using procedural modeling, noise displacement, instanced foliage, procedural PBR materials with PMREM IBL, multi-light shadow mapping, custom GLSL water shaders, volumetric god rays, and multi-pass selective bloom with cinematic color grading.
version: 1.0.0
license: MIT
keywords:
  # Core Techniques
  - noise displacement
  - procedural modeling
  - instanced foliage
  - PBR materials
  - shadow mapping
  - water shader
  - volumetric light
  - bloom
  - color grading
  - effective trees texture
  # Extended 3D Graphics & WebGL Keywords
  - Three.js
  - WebGL2
  - GLSL shaders
  - ridged FBM terrain
  - Voronoi caustics
  - Gerstner waves
  - Schlick Fresnel
  - subsurface scattering
  - PMREM IBL
  - MeshPhysicalMaterial
  - PCFSoftShadowMap
  - InstancedMesh
  - GPU vertex wind sway
  - GPU particle systems
  - procedural canvas textures
  - ACES filmic tone mapping
  - selective Gaussian bloom
  - lift-gamma-gain LUT grading
  - atmospheric scattering sky dome
  - Web Audio procedural soundscape
  - single-file interactive 3D
---

# Procedural 3D World Architect (`SKILL.md`)

A production-ready engineering guide for AI agents (Gemini, Claude, Cursor, Copilot, Windsurf) to generate **realistic, interactive, 60 FPS 3D environments**—villages, cities, and natural landscapes—using **pure code** (Three.js + custom GLSL shaders + procedural Canvas PBR textures + Web Audio) with **zero external 3D models or image assets**.

---

## Core Graphics Keyword Stack

Every scene built with this skill implements these **10 core pillars** and their underlying techniques:

| Pillar | Core Keyword | Extended Technical Stack |
|---|---|---|
| 1. Terrain & Cliffs | **Noise Displacement** | Multi-octave FBM, Ridged Multifractal Noise, safe-zone masking, live normal recomputation |
| 2. Architecture & Props | **Procedural Modeling** | Parametric generators, style palettes, roof-pitch & story rules, geometry `.dispose()` lifecycle |
| 3. Ground Cover & Forests | **Instanced Foliage** | `THREE.InstancedMesh`, GPU `onBeforeCompile` vertex wind sway, dynamic `.count` density scaling |
| 4. Surface Realism | **PBR Materials** | Offscreen `<canvas>` Albedo + Bump + Roughness maps, `PMREMGenerator` IBL, `MeshPhysicalMaterial` clearcoat |
| 5. Depth & Grounding | **Shadow Mapping** | `PCFSoftShadowMap`, bias/normalBias tuning, dynamic 1K–4K resolution switching, point-light shadows, frustum helper |
| 6. Rivers, Seas & Falls | **Water Shader** | Custom GLSL Gerstner wave trains, analytical normals, dual-layer Voronoi caustics, Schlick Fresnel, SSS glow |
| 7. Atmospheric Beams | **Volumetric Light** | Additive GLSL god-ray shafts aligned to sun/moon vector, Fresnel edge dissolution, lantern/streetlamp halos |
| 8. Luminous Glow | **Bloom** | Quarter-res bright-pass `WebGLRenderTarget`, 9-tap separable Gaussian blur, additive HDR composite |
| 9. Film Look | **Color Grading** | ACES Filmic tone mapping, lift/gain shadow-highlight balance, saturation/contrast presets, soft vignette |
| 10. Natural Canopies | **Effective Trees Texture** | Sculpted multi-tier bough geometry, procedural furrowed bark & layered needle/leaf PBR maps, canopy sway |

---

## Step-by-Step Scene Architecture Pipeline

### 1. Renderer, Tone Mapping & Single-File Setup
- Output a **single self-contained `.html` file** using Three.js r128 (`https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`) and Tailwind CSS (`https://cdn.tailwindcss.com/3.4.17`).
- Cap pixel ratio to `Math.min(window.devicePixelRatio || 1, 2)` to avoid 3x/4x mobile GPU fill-rate stalls.
- Configure `ACESFilmicToneMapping`, `PCFSoftShadowMap`, and `FogExp2` synchronized with the sky dome horizon color.

### 2. Procedural PBR Texture & PMREM IBL Pipeline
Never rely on flat plastic colors or external `.jpg` textures that break offline or CORS:
- Generate matched `256x256` **Albedo (`map`)**, **Bump (`bumpMap`)**, and **Roughness (`roughnessMap`)** textures on offscreen `<canvas>` elements with `THREE.RepeatWrapping` and anisotropic filtering (`anisotropy = 4`).
- Material generators to include:
  - `wood` (grain fibers + plank seams)
  - `stone` (staggered masonry courses + high-roughness mortar)
  - `shingle` / `tile` (overlapping roof courses)
  - `plaster` / `concrete` (troweled micro-relief)
  - `bark` (deep vertical furrowed ridges for tree trunks)
  - `pine` / `leaf` (overlapping shaded needle fronds or leaf clusters for canopies)
  - `terrain` (organic soil/rock micro-detail)
- Generate a procedural equirectangular sky-to-ground gradient canvas and pass it through `THREE.PMREMGenerator` to set `scene.environment` for physically based reflections on glass, brass, wet rock, and water.

### 3. Noise Displacement (Terrain & Water)
- Define a deterministic `getTerrainHeight(x, z)` function combining:
  - Smooth basin/river/road carving (`Math.exp(-dist*dist / spread)`)
  - Multi-octave **FBM** (`fbm`) for rolling hills
  - **Ridged FBM** (`1.0 - abs(noise * 2.0 - 1.0)`) for rugged cliffs, canyons, and volcanic crags
  - **Safe-zone masks** (`safeMask`) around hero buildings, plazas, and bridges so structures never float or clip when the user adjusts the **Noise Displacement** slider or clicks **Seed**.
- Wrap terrain vertex updates in `rebuildTerrainGeometry()` and re-ground all instanced trees, shrubs, grass, and boulders via `syncEnvironmentHeights()`.

### 4. Parametric Procedural Modeling
- Build hero structures (cottages, chalets, shrines, skyscrapers, palazzos, bridges) inside a dedicated `buildProceduralHero()` function driven by state parameters (style palette, height/stories, roof pitch, seed).
- Always traverse and `.dispose()` old geometries before rebuilding so live regeneration never leaks GPU memory.
- Add architectural micro-details: foundation masonry blocks, roof shingle courses, window frames/shutters, railings, chimneys/antennas, and warm emissive interiors.

### 5. Instanced Foliage & Effective Trees Texture
- Use `THREE.InstancedMesh` for every repeated natural or urban prop (trees, grass tufts, shrubs, reeds, wildflowers, streetlamps, buildings, boats) to keep total draw calls **under 60–100 per frame**.
- Sculpt tree canopies beyond raw cones/spheres (scalloped bough skirts, layered tiers) and apply procedural **bark** and **foliage** PBR maps with per-instance HSL tint variation (`setColorAt`).
- Inject GPU vertex wind sway via `material.onBeforeCompile` using a shared `uWindTime` uniform:
  ```glsl
  vec4 instWPos = vec4(0.0, 0.0, 0.0, 1.0);
  #ifdef USE_INSTANCING
    instWPos = instanceMatrix * instWPos;
  #endif
  float swayMask = clamp(position.y, 0.0, 1.5);
  float gust = sin(uWindTime * 2.2 + instWPos.x * 0.45 + instWPos.z * 0.35);
  transformed.x += gust * 0.14 * swayMask * swayMask;
  ```
- Control foliage density in real time with `instancedMesh.count = Math.floor(maxCount * density)` (zero buffer reallocation).

### 6. Custom GLSL Water Shader
- **Vertex Shader**: Combine 3–4 directional Gerstner-style wave trains + radial impact ripples, and compute **analytical surface normals** via finite differences (`hX - hC`, `hZ - hC`) for crisp specular glints.
- **Fragment Shader**:
  - Dual-layer animated **Voronoi cellular caustics** scrolling with flow velocity.
  - Depth-based **Beer-Lambert absorption** blending shallow turquoise/emerald into deep navy/teal.
  - Backlit **subsurface scattering (SSS)** on raised wave crests.
  - **Schlick Fresnel** (`0.04 + 0.96 * pow(1.0 - dot(N, V), 4.2)`) reflecting the live sky color.
  - Whitewater impact foam, expanding splash rings, and crest whitecaps.

### 7. Multi-Light Shadow Mapping
- Configure `sunLight` (`DirectionalLight`) with `castShadow = true`, `shadow.bias = -0.00045`, `shadow.normalBias = 0.035`, and `shadow.radius = 2.5`.
- Add secondary local shadow-casting `PointLight`s (porch lanterns, streetlamps, campfires) with `512x512` shadow maps for live moving evening shadows.
- Expose live **Shadow Resolution** (`Off`, `1K`, `2K`, `4K` — calling `light.shadow.map.dispose(); light.shadow.map = null;` on resize), **Shadow Softness**, and a toggleable `THREE.CameraHelper(sunLight.shadow.camera)` frustum visualizer.

### 8. Volumetric Lighting (God Rays & Halos)
- Place translucent tapered cylinder shafts (`THREE.AdditiveBlending`, `depthWrite: false`) oriented dynamically along `sunLight.position` via `Quaternion.setFromUnitVectors`.
- Fade edges cleanly with view-space Fresnel (`pow(abs(dot(vWorldNormal, viewDir)), 1.75)`), longitudinal `smoothstep`, and drifting mist bands.
- Add additive radial glow halos around lanterns, billboards, and streetlamps.

### 9. Multi-Pass Selective Bloom & Color Grading
- Render the main scene into `sceneRT` (`THREE.WebGLRenderTarget`).
- **Pass 1 (Bright-Pass)**: Downsample to quarter-res `bloomRT_A`, extracting luminance above `uThreshold`.
- **Pass 2 (Separable Blur)**: Run horizontal (`bloomRT_A -> bloomRT_B`) and vertical (`bloomRT_B -> bloomRT_A`) 9-tap Gaussian blur passes.
- **Pass 3 (Composite + Color Grading)**: Blend `scene + bloom * uBloomStr`, apply shadow/highlight **lift-gain color balance**, contrast/saturation LUT presets (`Golden`, `Vibrant`, `Moody`, `Natural`), and a subtle cinematic vignette.

### 10. Interactive Controls, Camera & Procedural Audio
- Provide smooth damped orbit/zoom/touch controls + 4 keyboard-accessible camera presets (`1`–`4`), `Space` auto-orbit, `R` weather toggle, and `M` procedural Web Audio ambient soundscape (synthesized filtered noise for waterfalls, waves, wind, rain, or city hum—started only on user click).

---

## Performance & Quality Checklist

- [ ] **Zero external assets**: No `.glb`, `.obj`, `.png`, `.jpg`, or `.mp3` network dependencies.
- [ ] **Zero per-frame allocations**: Pre-allocate `THREE.Vector3`, `THREE.Color`, `THREE.Quaternion`, and `THREE.Object3D` outside `requestAnimationFrame`.
- [ ] **Explicit disposal**: Call `.dispose()` when rebuilding procedural meshes or resizing shadow maps.
- [ ] **Responsive UI**: Glassmorphic HUD collapses cleanly on narrow mobile screens (`< 520px`) and resizes renderer + post-processing `WebGLRenderTarget`s on `window.resize`.
- [ ] **Clean math**: Guard `Math.pow(Math.max(0, t), p)` against negative floating-point epsilon to prevent `NaN` bounding spheres.

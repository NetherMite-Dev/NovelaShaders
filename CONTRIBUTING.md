# Contributing to NovelaShaders

Thank you for contributing to **NovelaShaders**!

## Adding a New Procedural 3D World

1. Follow the 10-pillar architecture in [`SKILL.md`](./SKILL.md) (noise displacement, procedural modeling, instanced foliage, procedural PBR + PMREM IBL, shadow mapping, GLSL water/atmosphere shaders, volumetric light, and selective bloom + color grading).
2. Keep every scene a **single self-contained `.html` file** inside `scenes/` with **zero external 3D models, images, or audio files**.
3. Ensure smooth 60 FPS performance:
   - Cap `renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))`
   - Keep draw calls under 100 using `THREE.InstancedMesh`
   - Dispose replaced geometries/materials cleanly with `.dispose()`
4. Add your scene entry to `index.html` and `README.md`, then open a Pull Request!

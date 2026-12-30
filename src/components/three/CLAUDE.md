# src/components/three/ — 3D hero (`HeroScene.tsx`, client, loaded with `next/dynamic` ssr:false)

A **procedural modular sideboard** (walnut carcass, cream drawers, oak slatted door, brass handles, lamp,
plant, books) built from primitives + canvas-generated wood textures — no model files to download.

Behaviour: parts fly in and assemble (staggered `delay`/`from` per `Part`), group follows the cursor,
gentle idle sway + `Float`, **hover/tap explodes the parts** (shows "modular"). Lighting uses drei
`Environment` with local `Lightformer`s (no HDR download) + `ContactShadows`.
Camera distance is computed from canvas aspect so the piece always fits (`Rig`).
Performance: `frameloop="never"` when scrolled out of view (IntersectionObserver), dpr ≤ 1.75,
reduced-motion skips assembly/sway. Canvas edges fade via `.fade-edges`.
Update this file if you change the model, camera or interaction.

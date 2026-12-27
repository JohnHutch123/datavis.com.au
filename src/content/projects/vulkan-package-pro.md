---
title: Vulkan_Package_PRO
group: vulkan
summary: Commercial extensions for Vulkan_Package. Adds CAD and 3D file formats, interactive editing with undo and redo, particles, a multi-threaded renderer, a shader builder, live MuJoCo physics views and PDF output for printed pages.
visibility: private
license: Commercial
status: active
enquire: Enquire about a PRO licence
tech: [vulkan, delphi, pascal, pasvulkan, gltf, glsl, mujoco]
keywords: [Delphi CAD components, Delphi DXF DWG, Delphi glTF loader, Delphi STEP import, Vulkan 3D editing Delphi, Delphi particle system, MuJoCo visualisation Delphi, Delphi PDF writer]
order: 2
---

<!-- This repository is private: this page describes features only. Do not add
     source code, internal paths or setup details you don't want public. -->

## Overview

Vulkan_Package_PRO extends the open source [Vulkan_Package](/projects/vulkan/vulkan-package/).
It builds on the public units and does not change them, so you can move a project to PRO without
rewriting it.

## Features

- **Editing tools:** `TvgEditToolManager` adds tools for adding lines, selecting, moving, editing vertices and deleting, with undo and redo, snapping and work planes.
- **CAD and 3D file formats:** read and write glTF 2.0, DXF, COLLADA, USD (text), PLY, 3DS and VRML/X3D; read STEP and IES photometric files; DWG through the ODA File Converter.
- **Particle systems:** `TvgParticleSystem` with its own GPU shaders.
- **Multi-threaded rendering:** a renderer that records on its own threads, and OmniThreadLibrary integration. It draws stereo pairs too. See [how the threaded renderer works](/docs/vulkan-package/render-process/#8-pro-rendering-and-the-threaded-renderer).
- **Shader builder:** a component and a desktop app for building shaders, including the stereo variants a window needs to draw both eyes.
- **Computational geometry:** natural neighbour interpolation, Delaunay display and spring systems.
- **Walk on terrain:** `TvgDelaunayGround` lets the first-person walk mode follow a Delaunay surface, such as survey or terrain data, at full survey-coordinate precision.
- **MuJoCo physics views:** `TvgMuJoCoView` draws a running [MuJoCo](https://mujoco.org) simulation, loaded through [PasMuJoCo](/projects/robotics/pasmujoco/), in a Vulkan scene and steps it in real time. A pendulum sample shows push, motor, pause and reset.
- **PDF output (new):** write print-ready PDF pages in paper millimetres: lines, rectangles, polylines, circles and curves with dashes and colours, text in the standard PDF fonts (measured, aligned and rotated), and compressed images. It takes the public package's high-resolution scene capture a band at a time, so a large sheet never has to sit in memory, and it will be the output for the planned page layout (paperspace) tools.
- **Smoother particles (new):** tighter GPU synchronisation for particle systems and quicker draw preparation in the multi-threaded renderer.

## File formats

| Format | Extensions | Read | Write |
|---|---|---|---|
| glTF 2.0 | `.gltf` `.glb` | Yes | Yes |
| AutoCAD DXF | `.dxf` | Yes | Yes |
| AutoCAD DWG | `.dwg` | Yes | Via ODA File Converter |
| VRML / X3D | `.wrl` `.x3d` `.x3dv` `.iv` | Yes | Yes |
| COLLADA | `.dae` | Yes | Yes |
| USD (text) | `.usda` | Yes | Yes |
| Stanford PLY | `.ply` | Yes | Yes |
| 3D Studio | `.3ds` | Yes | Yes |
| STEP | `.stp` `.step` | Yes | No |
| IES photometric | `.ies` | Yes | No |

Every loader registers with the public scene loader registry, so the standard *Load Scene File…*
command picks it up by file extension.

## Requirements

Delphi 12 or 13, and Vulkan_Package installed. The multi-threaded renderer needs OmniThreadLibrary. MuJoCo views need PasMuJoCo and the MuJoCo library (Win64).

## Licensing

Vulkan_Package_PRO is proprietary software, available under a commercial licence. [Contact us](/contact/)
for pricing, evaluation and custom work.

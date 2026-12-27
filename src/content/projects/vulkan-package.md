---
title: Vulkan_Package
group: vulkan
summary: An open source Delphi component package for the Vulkan graphics API. Drop components on a form, build a session at design time and see your scene in the IDE, in mono or stereo, then capture it at print resolution.
visibility: public
repo: https://github.com/JohnHutch123/Vulkan_Package
license: zlib
status: active
tech: [vulkan, delphi, pascal, pasvulkan, vcl, fmx, sdl2, glsl, github]
keywords: [Vulkan Delphi components, Delphi 3D graphics, PasVulkan, Object Pascal Vulkan, Delphi VCL 3D, open source Delphi package, Delphi stereo 3D, Vulkan multiview Delphi, Delphi high resolution render, Vulkan print capture]
order: 1
---

## Overview

Vulkan_Package is a component-oriented Vulkan framework for Delphi, built on the
[PasVulkan](https://github.com/BeRo1985/pasvulkan) bindings. It wraps the parts of Vulkan every
application needs (instance, physical and logical devices, swap chain, pipelines, descriptors and
buffers) in `TComponent` descendants you configure in the Object Inspector.

## Features

- **Session components:** `TvgInstance`, `TvgPhysicalDevice`, `TvgScreenRenderDevice` and `TvgLinker` connect like a database connection and its datasets.
- **Session data module:** `TvgVulkanDataModule` holds a whole Vulkan session and can build and wire it for you from the IDE.
- **Design-time preview:** set `Active` to True on any session component to start the session in the IDE. If it can't start, the reason is shown.
- **Scene and rendering:** scenes, data stores, the single-threaded render engine `TvgRenderEngine_Single`, cameras, lights, HUD and compute.
- **Interaction:** `TvgToolManager` provides camera orbit, CPU and GPU picking, selection and zoom-to-fit, with virtual hooks for your own tools.
- **First-person navigation:** fly through a scene with W A S D and the mouse, or walk on its surfaces with eye height, step height, slope limits and edge rules. The ground is built from the scene's own triangles.
- **Stereo:** draw both eyes in one Vulkan multiview pass, side by side, top/bottom or as a red/cyan anaglyph, or for a headset viewer with lens correction (Google Cardboard presets). Picking and editing work in either half.
- **High-resolution capture (new):** `vgCaptureScene` draws the scene again at any size, far past the window and the GPU's largest image, as seamless tiles, and hands it back a band of rows at a time, so a sheet at 300 dpi never has to fit in memory. Save straight to PNG, or use the to-scale orthographic view and scale helpers (1:50, 1:250 and so on) for drawings on paper.
- **Sky:** a sky box with a selectable up axis, so Y-up and Z-up models both look right.
- **Faster frames (new):** a tidier frame lifecycle and less work recording each frame's commands.
- **Windows:** VCL (`TvgWindowVCL`), SDL2 (`TvgSDL2Window`) and FireMonkey.
- **File formats:** OBJ (geometry and materials) and STL (read and write), with a registry that lets you add your own loaders.
- **Shaders:** hand-built GLSL shaders compiled to SPIR-V with `glslangValidator`.

## Quick start

```pascal
// In a form with a TvgVulkanDataModule (DM) and a TvgWindowVCL:
procedure TForm1.FormShow(Sender: TObject);
begin
  DM.EnableSession;          // start Vulkan once the form is visible
  DM.LoadScene('model.obj'); // load with the registered OBJ loader
end;
```

See [Getting started](/docs/vulkan-package/getting-started/) for installation, the
[session data module guide](/docs/vulkan-package/data-module/) for the full design-time workflow,
[Stereo and first-person views](/docs/vulkan-package/stereo-and-first-person/) for the viewing modes,
[High-resolution capture](/docs/vulkan-package/high-resolution-capture/) for print and large images, and
[Render process](/docs/vulkan-package/render-process/) for how a frame is drawn, with diagrams.

## Licence

Released under the **zlib licence**. You may use it in closed-source and commercial applications.
Copyright © 2021–2026 Datavis.

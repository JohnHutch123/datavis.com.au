---
title: High-resolution capture
project: vulkan-package
description: Draw a scene at print resolution, far larger than the window, and save it as a PNG or to scale on paper.
order: 5
---

`vgCaptureScene` (unit `Vulkan_Capture`, added in December 2026) draws the linker's scene again at any
size you ask for, far past the window and past the largest image the GPU can make. Use it for posters,
plans and reports, or any image file bigger than the screen.

## How it works

The picture is drawn as tiles the size of the frame image (the window size times `FrameResolution`).
For each tile, `TvgCamera.SetCaptureWindow` narrows the camera to that part of the picture while keeping
the whole picture's shape, so the tiles meet without seams for both perspective and orthographic cameras.
Culling and level of detail follow the tile.

The result comes back a band of RGBA rows at a time, so the whole picture never has to be held in memory.
That matters for print: an A1 sheet at 300 dpi is about 280 MB.

## Before you capture

- The linker must draw offscreen: set `RenderTarget` to `RT_FRAME`.
- The linker must be in mono (`Stereo` off).
- The HUD is not in the picture, and the background is the window's clear colour.

`vgCanCaptureScene(Linker, Error)` tells you whether a linker can be captured now, and why not if it can't.

## Save a PNG

```pascal
uses Vulkan_Capture;

var
  Error: string;
begin
  // 7016 x 4961 pixels is an A4 sheet, landscape, at 600 dpi
  if not vgCaptureSceneToPNG(Linker1, 7016, 4961, 'plan.png', Error) then
    ShowMessage(Error);
end;
```

`vgCaptureSceneToPNG` writes the file band by band. `vgCaptureSceneToRGBA` returns the whole picture in
one buffer, which is handy for small captures.

## Take the bands yourself

`vgCaptureScene` calls your procedure once per band, top band first. Copy what you keep, because the
buffer is reused for the next band.

```pascal
vgCaptureScene(Linker1, Width, Height,
  procedure(aTop, aWidth, aHeight: Integer; const aRGBA: TBytes)
  begin
    // aHeight rows starting at row aTop, aWidth pixels each, 4 bytes a pixel
    MyWriter.AddRows(aRGBA, aHeight);
  end,
  Error);
```

This is how the PRO PDF writer adds a large image to a page without holding it whole.

## Drawings to scale

For plans and sections, set an orthographic view in paper millimetres with
`TvgCamera.SetOrthographicScale(ViewWidthMm, ViewHeightMm, MmPerUnit)`. The unit `Vulkan_CaptureMath`
needs no Vulkan and does the arithmetic:

| Function | What it gives you |
|---|---|
| `vgMmPerModelUnit` | Paper millimetres per model unit at a scale. A model in metres at 1:50 is 20 mm per unit. |
| `vgFitStandardScale` | The largest standard scale (1:50, 1:100, 1:250 and so on) at which the model fits the viewport. |
| `vgScaleText` | The scale as text, such as `1:50` or `2:1`. |
| `vgPixelsForMm` | Pixels for a length of paper at a given dpi. |

Model units can be millimetres, centimetres, metres, inches or feet.

## Next steps

- [Stereo and first-person views](/docs/vulkan-package/stereo-and-first-person/)
- [Vulkan_Package_PRO](/projects/vulkan/vulkan-package-pro/) adds PDF output for printed pages.

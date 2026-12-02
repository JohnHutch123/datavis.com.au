---
title: Stereo and first-person views
project: vulkan-package
description: Show a scene in stereo (side by side, top/bottom, anaglyph or a headset viewer) and walk or fly through it in first person.
order: 4
---

Two features added in November and December 2026 change how you look at a scene: a **stereo pair** drawn in one window,
and **first-person navigation** that flies through a scene or walks on its surfaces. Both work with the
existing windows, cameras and tool manager, and both can be switched on and off while the session runs.

## Stereo

Set `Stereo` to True on the window's `TvgLinker`. Both eyes are drawn in a single Vulkan multiview pass,
then placed in the window according to `StereoLayout`:

| `StereoLayout` | Use it for |
|---|---|
| `slSideBySideFull` (default) | Each eye in its own half of the window, at full width |
| `slSideBySideHalf` | Each eye squeezed into half the width, for video glasses and 3D TVs |
| `slTopBottom` | One eye above the other |
| `slAnaglyph` | Both eyes over the whole window, for red/cyan glasses |

`StereoDisplay` says how the window is looked at: `sdPlain` for video glasses, a 3D TV, a projector or free
viewing, and `sdHeadsetViewer` for a phone-style headset where lenses sit in front of the screen. With a
headset viewer, a viewer profile sets each eye's field of view and bends the image for the lenses;
Google Cardboard v1 and v2 presets are included.

The eyes come from the camera. `TvgCamera.Stereo` holds `EyeSeparation` (in scene units), `Convergence`
(the distance at which the two eyes agree) and `SwapEyes`. Set `TvgCamera.Stereo.Enabled` to False to show
that camera's normal view to both eyes.

Picking, edit tools and mouse rays follow the half of the window the mouse is in, and a drag stays in the
view it started in.

## First-person navigation

`TvgToolManager.NavigationMode` chooses how the camera moves:

| Mode | What it does |
|---|---|
| `nmOrbit` (default) | Turn about the target, pan and dolly, as before |
| `nmFly` | Keys move the eye and the mouse looks about it |
| `nmWalk` | As fly, but the eye stays a set height above the ground under it |

Keys: **W A S D** or the arrows to move, **Q E** or **PgUp PgDn** for down and up, **Shift** to run and
**Ctrl** to go slowly. The mouse wheel sets the speed, which starts at a twentieth of the data's size per
second.

In walk mode the `FirstPerson` settings control the walker: `EyeHeight`, `StepHeight` (the highest step it
will climb), `MaxSlope`, and `EdgeBehaviour` (`ebStop` refuses a step off the edge, `ebFloat` carries on at
the same height). With `AutoGround` on, the tool manager builds the ground from the scene's visible
triangles and rebuilds it when the data changes. A ground provider of your own can replace it;
[Vulkan_Package_PRO](/projects/vulkan/vulkan-package-pro/) adds one that walks on a Delaunay surface.

## Try it

The sample in `Tests\Test Vulkan` has an Orbit, Fly and Walk switch, first-person speed and height
controls, and a Stereo list with the layouts, red/cyan and headset entries.

---
title: PasMuJoCo
group: robotics
summary: Object Pascal headers and thin wrapper classes for the MuJoCo physics engine, for Delphi (Win64) and Free Pascal (Linux).
visibility: public
repo: https://github.com/JohnHutch123/PasMuJoCo
license: Apache-2.0
status: beta
tech: [mujoco, delphi, freepascal, pascal, linux, github]
keywords: [MuJoCo Delphi, MuJoCo Pascal, MuJoCo Free Pascal, physics engine Delphi, robotics simulation Pascal]
references:
  - label: MuJoCo
    url: https://github.com/google-deepmind/mujoco
    note: Physics engine by Google DeepMind (Apache 2.0). PasMuJoCo loads its shared library.
  - label: MuJoCo releases
    url: https://github.com/google-deepmind/mujoco/releases
    note: Download mujoco.dll (Windows) or libmujoco.so (Linux), version 4.0.1.
  - label: MuJoCo documentation
    url: https://mujoco.readthedocs.io
    note: C API reference, MJCF model format and programming guide.
  - label: Robot Skills
    url: /projects/robotics/robot-skills/
    note: Open robot skill format; skills are tested in MuJoCo simulations.
  - label: PasVulkan
    url: https://github.com/BeRo1985/pasvulkan
    note: The header style PasMuJoCo follows.
order: 1
---

## Overview

PasMuJoCo lets Delphi and Free Pascal programs use [MuJoCo](https://mujoco.org), the physics engine
from Google DeepMind for robotics, biomechanics and contact-rich simulation.

It follows the style of [PasVulkan](https://github.com/BeRo1985/pasvulkan): a single translation unit whose
API entry points are function pointers, resolved at run time from the MuJoCo shared library. Nothing is
linked statically, so an application still starts when MuJoCo is missing and can report it cleanly.

## Targets

| Platform | Compiler | MuJoCo library |
|---|---|---|
| Windows x64 | Delphi 12 or 13 | `mujoco.dll` |
| Linux x86_64 | Free Pascal 3.2.2 or later | `libmujoco.so` |

MuJoCo version 4.0.1. The loader checks `mj_version()` and refuses a library that does not match the
header's version, because MuJoCo's struct layouts change between releases.

## Quick start

```pascal
MuJoCoInitialize;                               // load mujoco.dll / libmujoco.so
Model := TMjModel.CreateFromXML('pendulum.xml');
Data := TMjData.Create(Model);
while Data.Time < 3.0 do
begin
  Data.Ctrl[0] := Kp * (Target - Data.QPos[0]) - Kd * Data.QVel[0];
  Data.Step;
end;
```

The `HelloMuJoCo` sample holds a pendulum at 45 degrees with a PD controller, then lets it swing.

## Status

1. Repository skeleton: done.
2. `PasMuJoCo.pas`, generated from the MuJoCo 4.0.1 headers: types, enums and structs, API function pointers and the dynamic loader: done. A layout test checks the size and every field offset of every record (1817 checks) against the C layout.
3. Thin classes `TMjModel` (load from XML, an XML string or `.mjb`) and `TMjData` (`Step`, `Forward`, `Reset`, and indexed `QPos`, `QVel`, `Ctrl` and sensor data), with the `HelloMuJoCo` sample: done.

Tested with Delphi 12 (Win64) and Free Pascal (Linux). GitHub Actions runs the Linux tests on every pull
request, and checks that the generated header still matches the generator's output.

Rendering is out of scope for this package.
[Vulkan_Package_PRO](/projects/vulkan/vulkan-package-pro/) now draws running MuJoCo simulations with
`TvgMuJoCoView`, and [HumanoidRobot](/projects/robotics/humanoid-robot/) writes human and robot models that
PasMuJoCo loads.

## Licence

Apache License 2.0, the same licence as MuJoCo.

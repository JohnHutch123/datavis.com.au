---
title: HumanoidRobot
group: robotics
summary: Configurable human and humanoid robot models in Delphi Pascal, for simulating robot skills next to people. Size a human, turn it into a robot joint by joint, and export both to MuJoCo.
visibility: private
license: Commercial
status: wip
enquire: Enquire about HumanoidRobot
tech: [delphi, freepascal, pascal, mujoco]
keywords: [humanoid robot model Delphi, human body model simulation, anthropometric human model, MuJoCo MJCF export Delphi, human robot simulation Pascal]
references:
  - label: MuJoCo
    url: https://mujoco.org
    note: Physics engine the models are exported for (MJCF format).
  - label: PasMuJoCo
    url: /projects/robotics/pasmujoco/
    note: Loads the exported models into MuJoCo from Delphi and Free Pascal.
  - label: Robot Skills
    url: /projects/robotics/robot-skills/
    note: Open skill format whose simulator tests these models are built for.
order: 3
---

<!-- This repository is private: this page describes features only. Do not add
     source code, internal paths or setup details you don't want public. -->

## Overview

HumanoidRobot builds models of people and humanoid robots for simulation, so robot skills can be tested
next to the people they will work with. One model type describes both: a tree of links and joints in which
every joint (type, axes, range, dynamics, actuator) and every link (frame, mass, shapes, sites) is data you
can change. A sized human is one template on top of it; a humanoid robot is another, or the human with
overrides such as a wrist that turns all the way round.

## Features

- **Configurable body model:** links, joints, actuators, shapes and sites, all editable in code or from a JSON spec, with override files that change a model joint by joint.
- **Sized humans:** a 34-degree-of-freedom human built from body measurements, with male and female 5th, 50th and 95th percentile presets. Total mass matches the target to within 1%.
- **Forward kinematics:** the world pose of every link, site positions and centre of mass for any joint values, without a physics engine.
- **Scenes:** several humans and robots in one scene, each with its own name prefix.
- **MuJoCo export:** write a model or a whole scene as MuJoCo MJCF, ready for MuJoCo's own viewer, [PasMuJoCo](/projects/robotics/pasmujoco/) and [Vulkan_Package_PRO](/projects/vulkan/vulkan-package-pro/). The core needs no physics engine at all.
- **Delphi and Free Pascal:** Delphi 12 and 13 (Win64) packages, and Free Pascal on Linux, with tests run on every change.

## Roadmap

The configurable model, the sized human and MuJoCo export are done. Next come joints that move like a
person (checked ranges of motion, damping and strength, and holding poses under gravity), then hands with
grips, motion capture playback and reaching, importing vendor humanoid robots, a live link to physics and
Vulkan drawing, and optionally muscles.

## Status

Under active development. [Contact us](/contact/) if you would like to discuss early access or using the
models in your own simulations.

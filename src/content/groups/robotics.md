---
title: Robotics and simulation
summary: Physics simulation for Object Pascal through MuJoCo, configurable human and humanoid robot models, and Robot Skills, an open format for packaging humanoid robot skills so they can be tested in simulation and shared between robots.
order: 2
tech: [mujoco, delphi, freepascal, python, postgresql]
---

## How the projects fit together

**PasMuJoCo** brings the [MuJoCo](https://mujoco.org) physics engine to Delphi and Free Pascal, so
robots, mechanisms and contact-rich scenes can be simulated from Object Pascal applications.
[Vulkan_Package_PRO](/projects/vulkan/vulkan-package-pro/) draws the running simulations.

**HumanoidRobot** builds models of people and humanoid robots from one configurable body model: size a
human from body measurements, turn it into a robot joint by joint, and export both to MuJoCo, so a skill
can be tried out with a robot working beside a person.

**Robot Skills (RS)** is an open, platform-independent format for describing what a robot should do,
such as opening a bottle or ironing a shirt, as small, signed, nestable packets. Skills are meant to be
tested in simulation before they reach a real robot, and MuJoCo scene files are the likely base for those
repeatable tests. The v0.2 draft adds a full grammar, exact motion maths and force limits based on what a
reasonable person would use.

Together they work towards a Pascal toolchain that can load a skill, run it in a MuJoCo simulation with a
human and a robot, and view the result with Vulkan. The first links are in place: HumanoidRobot writes
models that PasMuJoCo loads, and Vulkan_Package_PRO draws them.

## External libraries

- [MuJoCo](https://github.com/google-deepmind/mujoco) by Google DeepMind (Apache 2.0): the physics engine behind PasMuJoCo and the planned simulator tests for Robot Skills.
- [MuJoCo documentation](https://mujoco.readthedocs.io): the C API, XML model format (MJCF) and programming guide.
- [Robot Skills](https://github.com/JohnHutch123/Robot-Skills): the open specification, examples, validator and library prototype.

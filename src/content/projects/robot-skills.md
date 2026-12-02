---
title: Robot Skills
group: robotics
summary: An open, platform-independent format for packaging humanoid robot skills, like opening a bottle or ironing a shirt, as compact, signed, nestable packets that can be tested in simulation and shared through an open library.
visibility: public
repo: https://github.com/JohnHutch123/Robot-Skills
license: Apache-2.0
status: active
tech: [python, postgresql, mujoco, github]
keywords: [robot skills format, humanoid robot skills, robot skill library, portable robot skills, robot task specification]
references:
  - label: Robot Skills specification v0.2
    url: https://github.com/JohnHutch123/Robot-Skills/blob/main/spec/rs-spec-v0.2.md
    note: The working draft of the format specification.
  - label: Reasonable Human profile
    url: https://github.com/JohnHutch123/Robot-Skills/blob/main/docs/reasonable-human.md
    note: Force and torque caps based on adult strength data and EN 1005-3.
  - label: MuJoCo
    url: https://mujoco.org
    note: Simulator for repeatable skill tests; MuJoCo scene files are the likely base.
  - label: PasMuJoCo
    url: /projects/robotics/pasmujoco/
    note: MuJoCo for Delphi and Free Pascal.
  - label: CBOR (RFC 8949)
    url: https://www.rfc-editor.org/rfc/rfc8949
    note: Deterministic binary encoding for skill packets.
  - label: COSE (RFC 9052)
    url: https://www.rfc-editor.org/rfc/rfc9052
    note: Signing of skill packets, with Ed25519.
  - label: RoboEarth
    url: https://en.wikipedia.org/wiki/RoboEarth
    note: Its Semantic Robot Description Language is the basis for robot capability profiles.
  - label: Prior art survey
    url: https://github.com/JohnHutch123/Robot-Skills/blob/main/docs/prior-art.md
    note: Existing systems and why RS is designed the way it is.
order: 2
---

## Overview

A robot skill should be something you can hand from one robot to another, like a recipe. Robot Skills (RS)
is an open draft format that describes *what* to do and *where things move relative to objects*, rather
than the joint angles of one particular robot. Each robot maps a skill onto its own body.

> **Status:** working draft (v0.2 in progress), open for discussion. The repository has the specification,
> examples, a PostgreSQL library prototype, and a Python reader, writer and validator for skills in `.rsk`,
> YAML and JSON, with a reference evaluator for motions. There is no packet compiler or robot runtime yet,
> and no example is an executable skill.

## Principles

- **Portable:** skills describe goals and object-relative motion, not one robot's joints.
- **Compact:** a typical packet is a few kilobytes; motions are small mathematical primitives, not recordings.
- **Nestable:** "iron a shirt" can reuse "grasp an object" and "lay a garment flat".
- **Learnable:** a robot downloads a skill, adapts it to its own tools and can publish improvements as variants.
- **Trustworthy:** every skill carries provenance (author, origin, tests) and is signed by its author and, once tested, by the library.
- **Open:** skills can be written by hand or recorded from a person, tested in simulation such as [MuJoCo](https://mujoco.org), and shared through an open library.

## What's new in v0.2

- **A complete grammar** for skills and robot profiles in the `.rsk` text language, with YAML and JSON as equivalent forms. The Python tools read and write all three and convert between them.
- **Dependencies:** a skill lists the skills it calls, by global ID and version range (`^1.2`), in a `uses` block.
- **How a plan runs:** ticks, named failure reasons, abort checks across the call stack, time limits with `within`, retry and halt rules, and no shared hands in parallel steps.
- **Predicates and object types:** 16 starter predicates (such as `upright` and `capped`) with tolerances and simulator ground truth, and a registry of object types with standard parts and frames.
- **Reasonable Human force profile:** skills can cap force and torque at values a typical adult would use. Reaching the cap without progress fails the action with a named reason, so the skill can try another approach instead of pushing harder.
- **Exact motion maths:** dynamic movement primitives, probabilistic movement primitives, splines and force profiles are defined by exact equations and constants, with a reference evaluator and golden test files so different robots compute the same motion.

## Safety

Robot safety remains the robot manufacturer's responsibility. RS describes skills; it does not replace
manufacturer safety controls or certify safe execution.

## Get involved

Ideas, reviews and criticism are welcome as [GitHub issues](https://github.com/JohnHutch123/Robot-Skills/issues).
See the [overview](/docs/robot-skills/overview/) for an example skill and the main design choices.

## Licence

The specification, examples and tools are Apache 2.0. Skills published to the RS library default to
CC BY 4.0 (authors may choose CC0).

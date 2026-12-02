---
title: Overview and example
project: robot-skills
description: What a Robot Skills (RS) skill looks like, and the main design choices in the v0.2 working draft.
order: 1
---

## What a skill looks like

Skills are written in a small text language (`.rsk`), or in YAML or JSON. This shortened example opens a
bottle with a bottle opener, reusing a "grasp an object" skill for each hand:

```text
rs 0.2

skill open-bottle-with-opener 1.0.0 {
  id      0192f3a4-7c1e-7b2a-9d4e-5a1f6c3b8e20   # global ID (UUID v7)
  title   "Open a capped bottle with a bottle opener"
  class   RS 2.1.2                        # Changing quantity > Divide > Detach a part
  tags    object:bottle tool:bottle-opener body:two-hands domain:kitchen
  needs   ArmMotion x2, GripperMotion x2, Grasping, ForceSensing, Camera
  uses    { grasp-object  0192f3a4-9a2b-7c3d-8e4f-5a6b7c8d9e01  ^1.0 }

  pre     upright(bottle), capped(bottle), reachable(opener)
  effect  not capped(bottle)
  success not capped(bottle) and upright(bottle) within 30 s

  plan sequence {
    use grasp-object (target: bottle.neck, hand: left)
    use grasp-object (target: opener.handle, hand: right)
    position opener.lip to bottle.cap.rim  motion: approach
    retry 3 {
      rotate opener about opener.lip by 25 deg  motion: lever  force <= 40 N
      check not capped(bottle)
    }
    release opener
  }
}
```

The full examples are in the repository's
[`examples/skills/`](https://github.com/JohnHutch123/Robot-Skills/tree/main/examples/skills) folder. They
are explanatory and intentionally contain placeholder keys and weights.

## Design choices in v0.2

| Area | Choice |
|---|---|
| Source format | `.rsk` text language, with YAML and JSON accepted; all three read into one data model, which compiles to a binary packet (`.rsp`) |
| Dependencies | Called skills listed by global ID and version range (`^1.2`) in a `uses` block |
| Plan execution | Defined ticks, named failure reasons, `within` time limits, retry and halt rules |
| Force limits | Caps at Reasonable Human values; reaching a cap without progress fails with a named reason |
| Motion | DMP, ProMP, spline and force primitives with exact equations and a reference evaluator |
| Binary packet | Deterministic [CBOR (RFC 8949)](https://www.rfc-editor.org/rfc/rfc8949), signed with [COSE (RFC 9052)](https://www.rfc-editor.org/rfc/rfc9052) and Ed25519 |
| Action words | The handling functions of VDI 2860 (storing, changing quantity, moving, securing, checking), plus a few RS additions |
| Robot capabilities | Based on RoboEarth's Semantic Robot Description Language (SRDL) |
| Classification | Open-ended `RS` class codes, like a library catalogue, plus searchable tags |
| Identity | Every skill has a UUID v7; every published version also has a content hash |
| Open library | A relational database ranks skills by measured success rate, number of robots using them and ratings |

## Testing in simulation

Each skill records how it was tested, for example `tested sim:mujoco robots: generic-humanoid runs: 50
passed: 47`. Each starter predicate says how a simulator decides it is true, so a test can be repeated.
A standard test-scene format is still an open question. [MuJoCo](https://mujoco.org) scene files are the
likely base, [PasMuJoCo](/projects/robotics/pasmujoco/) brings MuJoCo to Delphi and Free Pascal, and
[HumanoidRobot](/projects/robotics/humanoid-robot/) builds the human and robot models for those scenes.

## What exists today

- The v0.2 working draft [specification](https://github.com/JohnHutch123/Robot-Skills/blob/main/spec/rs-spec-v0.2.md) (v0.1 is kept for history) and a [survey of prior art](https://github.com/JohnHutch123/Robot-Skills/blob/main/docs/prior-art.md).
- Example skills and robot capability profiles, and the Reasonable Human force profile.
- Registries of predicates and object types.
- A PostgreSQL schema, queries and sample data for the open skill library.
- A Python `.rsk` reader and writer, authoring validator and command-line tool.
- A reference motion evaluator with golden test files.

Not yet: the packet compiler, signature tooling and a robot runtime.

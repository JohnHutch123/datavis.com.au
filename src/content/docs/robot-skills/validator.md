---
title: Python reader and validator
project: robot-skills
description: Read, write, convert and check skill sources in .rsk, YAML or JSON against the rs-authoring-v2 profile.
order: 2
---

The Robot Skills Python package reads and writes skill sources in all three forms (`.rsk` text, YAML and
JSON) and checks them against the **`rs-authoring-v2`** profile, which accepts `rs 0.1` and draft `rs 0.2`
skills and robot profiles. It follows the v0.2 working draft, not a ratified standard.

It does not run plans, resolve dependencies, verify signatures or certify motion accuracy, and passing it
does not authorise running a skill on a robot. Robot safety remains the manufacturer's responsibility.

## Install and run

Python 3.11 or later. From the repository root, in PowerShell:

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install .
.\.venv\Scripts\python.exe -m robot_skills tests\fixtures\position-cup.yaml
```

Installing also provides an `rs-validate` command. It accepts `.rsk`, `.yaml`, `.yml` and `.json` files.
Add `--json` for machine-readable output and `--warnings-as-errors` to fail on warnings. Exit codes: `0` passed, `1` invalid or unreadable input,
`2` invalid command-line usage.

The package depends on PyYAML and jsonschema. The fixture `tests/fixtures/position-cup.yaml` passes; the
older bottle example keeps placeholder keys and weights and fails on purpose.

## Convert between forms

Add `--emit rsk`, `--emit yaml` or `--emit json` to print a valid file in another form:

```powershell
.\.venv\Scripts\python.exe -m robot_skills --emit yaml examples\skills\unscrew-cap.rsk
```

## Sample a motion

The reference motion evaluator turns a skill's motion into a CSV of samples, using the exact maths in the
specification:

```powershell
.\.venv\Scripts\python.exe -m robot_skills.motion <skill file> <motion name>
```

Golden files in `tests/golden/` let other implementations, such as a future Delphi one, check they produce
the same motion.

## What is checked

- **Structure**, with a packaged JSON Schema (Draft 2020-12): required fields, types, unknown fields, UUID v7 and SemVer syntax, class and tag syntax, provenance and the action vocabulary.
- **Meaning:** object and part paths, motion and data references, durations, physical limits and units, force caps (including Reasonable Human caps), condition syntax, date ordering, simulator pass counts, and the sizes of stored motion data.
- **v0.2 rules:** registry predicates and their argument kinds, unknown object types (a warning), `within` on actions and calls, no shared hands in parallel steps, `uses` and `requires_ext`, and robot profiles.

Every `use` of another skill produces a `dependency.unresolved` warning, because there is no catalogue
resolver yet.

## More detail

See [`docs/validator.md`](https://github.com/JohnHutch123/Robot-Skills/blob/main/docs/validator.md) in the
repository for the full rules, the read/write API and plans for a later Delphi interface.

---
title: Getting started
project: pasmujoco
description: Get the MuJoCo library and add PasMuJoCo to a Delphi or Free Pascal project.
order: 1
---

## 1. Get MuJoCo

PasMuJoCo loads the MuJoCo shared library at run time. Download the 4.0.1 release from the
[MuJoCo releases page](https://github.com/google-deepmind/mujoco/releases):

- **Windows:** `mujoco-<version>-windows-x86_64.zip`. Put `bin\mujoco.dll` next to your executable or on `PATH`.
- **Linux:** `mujoco-<version>-linux-x86_64.tar.gz`. Put `lib/libmujoco.so*` on `LD_LIBRARY_PATH`, or pass a full path to the loader.

## 2. Get PasMuJoCo

```bash
git clone https://github.com/JohnHutch123/PasMuJoCo.git
```

| Folder | Contents |
|---|---|
| `src/` | `PasMuJoCo.inc` (shared defines), `PasMuJoCo.pas` (C API translation and loader) and `PasMuJoCoClasses.pas` (`TMjModel`, `TMjData`) |
| `packages/Delphi12/`, `packages/Delphi13/` | Runtime packages |
| `samples/HelloMuJoCo/` | The smallest useful program: PD control of a pendulum |
| `tests/` | Record-layout, smoke and wrapper-class tests |
| `tools/` | The header generator |

## 3. Use it

### Delphi 12 or 13 (Win64)

Open `packages/Delphi12/PasMuJoCo.dpk` or `packages/Delphi13/PasMuJoCo.dpk`, or add `src` to your
project's search path. `{$LIBSUFFIX AUTO}` gives each IDE its own BPL (`PasMuJoCo290.bpl` for Delphi 12,
`PasMuJoCo370.bpl` for Delphi 13), so both can be installed side by side.

### Free Pascal (Linux x86_64)

Add `-Fusrc -Fisrc` to your `fpc` command line, or add `src` to your Lazarus project's unit paths.

### A first program

```pascal
uses
  PasMuJoCo, PasMuJoCoClasses;

var
  Model: TMjModel;
  Data: TMjData;
begin
  MuJoCoInitialize;                    // load the library and set up error handling
  Model := TMjModel.CreateFromXML('pendulum.xml');
  try
    Data := TMjData.Create(Model);
    try
      while Data.Time < 1.0 do
        Data.Step;
      WriteLn('angle ', Data.QPos[0]:0:3);
    finally
      Data.Free;
    end;
  finally
    Model.Free;
  end;
end.
```

`MuJoCoInitialize` loads the library (raising `EMuJoCo` with the reason if it can't), masks floating-point
exceptions as MuJoCo's C code expects, and turns MuJoCo's fatal errors into `EMuJoCo` exceptions instead of
ending the process. Call `MuJoCoMaskFPUExceptions` at the start of any other thread that runs MuJoCo.

## How loading works

Every MuJoCo function is a function pointer, filled in when the library is loaded (`LoadLibrary` and
`GetProcAddress` on Windows, `dlopen` and `dlsym` on Linux). Because nothing is linked statically, your
program starts even without MuJoCo installed and can tell the user what is missing. The loader also checks
`mj_version()` and refuses a library whose version doesn't match the header.

## Further reading

- [MuJoCo documentation](https://mujoco.readthedocs.io): the programming guide, C API and MJCF model format.
- [MuJoCo on GitHub](https://github.com/google-deepmind/mujoco): source, releases and example models.
- [Robot Skills](/projects/robotics/robot-skills/): the open skill format that uses MuJoCo for simulator tests.

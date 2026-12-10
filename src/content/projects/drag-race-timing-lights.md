---
title: Drag Race Timing Lights
group: motorsport
summary: A drag racing start-tree trainer for iPhone and Android. Practise your reaction time on a Pro or Sportsman tree with realistic staging and pedals, then race your car down the track for a full time slip.
visibility: public
repo: https://github.com/JohnHutch123/DragRaceTimingLights
status: active
tech: [delphi, fmx, ios, android, github]
keywords: [drag racing tree app, drag racing reaction time trainer, pro tree practice, christmas tree lights simulator, drag race starting lights]
screenshots:
  - src: /images/screenshots/drag-tree/01-good-light.webp
    alt: Drag Tree showing a 0.062 second good light, holding the brake and throttle at 1100 rpm.
    height: 1174
  - src: /images/screenshots/drag-tree/02-staged.webp
    alt: Both lanes staged and the tree running, holding the brake and the throttle at 2500 rpm.
    height: 1174
  - src: /images/screenshots/drag-tree/03-time-slip.webp
    alt: A time slip for both lanes with reaction, 60 foot, 330 foot and eighth-mile times and speed.
    height: 1174
  - src: /images/screenshots/drag-tree/04-red-light.webp
    alt: A red light result, with the red bulb lit in your lane.
    height: 1174
  - src: /images/screenshots/drag-tree/05-race-settings.webp
    alt: The Race settings tab with mode, race length, car, track, units and handicap dial-ins.
    height: 1174
  - src: /images/screenshots/drag-tree/06-pedal-settings.webp
    alt: The Pedals settings tab with pedal input, throttle and transmission options.
    height: 1174
references:
  - label: Delphi FireMonkey
    url: https://www.embarcadero.com/products/delphi
    note: Cross-platform framework used for iOS, Android and Windows.
order: 1
---

## Overview

Drag Race Timing Lights (shown on phones as **Drag Tree**) simulates a drag racing starting tree so you can
practise your launches anywhere. Version 2.0 goes further: after the launch both cars race down the track
and you get a full time slip. Version 2.1 keeps every run and lets you save the time slips you want to keep. It is a Delphi 12 FireMonkey app for iPhone and Android, and also runs on
Windows.

## Features

- **Pro or Sportsman tree:** Pro lights all three ambers together with the green 0.400 s later; Sportsman lights them one after another, 0.500 s apart. Tree speed and start delay are adjustable.
- **Realistic staging:** pre-stage and stage beams, auto or manual staging, deep staging and a "too far forward" fault.
- **Pedals:** brake, plus optional manual clutch and throttle pads you use with several fingers at once. Bog it with no throttle, stall it with the clutch or spin the tyres with too many revs.
- **Foot sensors (optional):** use a keyboard's B, T and C keys as brake, throttle and clutch, or build pressure-pad pedals from a small USB board.
- **Race down the track (new in 2.0):** first to the line wins, on reaction time plus elapsed time. A time slip shows reaction, 60 ft, 330 ft, 1/8 mile, 1000 ft and 1/4 mile times and speeds for both lanes.
- **Your car:** ten presets from a daily hatchback to a pro-mod style dragster, then change power, weight, RWD/FWD/AWD, turbo, tyres, gears, final drive, shift point and launch rpm or stall speed.
- **Race and track:** 1/8 mile, 1000 ft or 1/4 mile, on a prepped strip, dry street or in the wet. Metric or imperial units.
- **Bracket racing:** handicap starts with dial-ins and break-out rules.
- **Two modes:** Reaction time for pure starting practice, or Elapsed time for full races.
- **History and stats (new in 2.1):** every run is kept between app starts, with its reaction and elapsed time, including red lights, stalls and stopped runs. Open **ALL** to see every run with its date and result.
- **Save time slips (new in 2.1):** keep the slips you want with the Save button; saved runs carry a SLIP badge and open the slip again with a tap.
- **Gear and revs:** with manual throttle, the pad shows engine rpm and the gear you're in, such as 4500rpm (3).
- **Easier car setup (new in 2.1):** type power, weight, gears, final drive, shift point and launch or stall rpm on the number pad, or use - and +.
- **Private:** no account, no ads, no tracking, works offline.

## Reaction times

| Time | Meaning |
|---|---|
| below 0.000 | Red light (you left too soon) |
| 0.000–0.009 | Perfect light |
| 0.010–0.099 | Great / good light |
| 0.100 and up | Late |

## How the race is worked out

Each run is simulated every millisecond: engine torque from the power figure (with turbo lag), clutch slip
or torque converter at the launch, automatic up-shifts at the shift point, tyre grip with weight moving to
the rear, wheelspin, air drag and rolling resistance. A test program checks every preset car against
real-world times.

## Download

Version 2.1 is being prepared for the App Store and Google Play, with fixes from Google Play testers. See the [Drag Tree app page](/apps/drag-tree/)
for download links, support and privacy information.

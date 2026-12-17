---
title: "Original Prusa i3 MK3S+ 3D Printer"
slug: "3d-printer"
status: "reviewed"
revision: "[TODO: confirm from manual]"
effectiveDate: "[TODO: confirm from manual]"
supervisor: "Abreham Molla — 0986597802"
emergencyContact: "Fasil — 0953252619"
components: []
neverDo:
  - "HIGH-TEMPERATURE & MOVING-PARTS HAZARD: Nozzle temperatures reach 210–300 °C and the heatbed exceeds 100 °C (surfaces above 40 °C cause skin burns). Keep hands, hair, loose clothing, and tools clear of moving axes and heated components during operation."
  - "Load 1.75 mm filament spools only—never insert 2.85 mm / 3 mm filament."
  - "Never leave an active printer unattended."
  - "Never open the PSU or EINSY enclosure."
  - "Never print directly on the bare heatbed."
  - "NEVER clean Textured or Satin powder-coated sheets with acetone—acetone causes microfractures that permanently degrade the PEI coating. Acetone rejuvenation is permitted only on Smooth PEI sheets."
  - "Live adjust Z: never exceed −2.000 mm."
quickCard:
  before:
    - "Confirm the filament spool rotates freely, the power cord and heatbed cable sleeve are unobstructed, and zero debris sits on the magnetic MK52 heatbed."
    - "Align the double-sided spring steel sheet onto the two rear alignment pins, clean while cold with IPA (or warm water and mild dish soap, dried thoroughly), and load the matching Steel sheets Z-offset profile."
  during:
    - "Stay at the printer for the first 5–10 minutes to verify uniform first-layer adhesion. Keep Normal mode active so Crash Detection remains enabled."
    - "Operate only with active room ventilation (use an enclosure for ABS/ASA). Never leave an active printer unattended."
  after:
    - "Allow both nozzle and heatbed to cool to room temperature (< 40 °C), gently flex the spring steel sheet to pop the part free, clear purge lines, wipe with IPA, and turn off the PSU switch."
  ifSomethingGoesWrong:
    - situation: "Smoke, fire, or electrical fault"
      action: "Immediately turn off the black PSU rocker switch or pull the AC plug from the wall outlet (never yank the cord). Evacuate, activate the fire alarm, use a Class C/ABC extinguisher only if trained and safe, and notify Lab Safety."
    - situation: "LCD displays Thermal Runaway, MAXTEMP (> 310 °C), MINTEMP (< 10 °C), or PRINT/EXTR. FAN ERROR"
      action: "Power off immediately, let the unit cool, tag it Out of Service, and alert lab staff."
manuals:
  - title: "Original Prusa i3 MK3S+ User Manual (Prusa Handbook)"
    file: "/manuals/prusa3d_manual_mk3s_en.pdf"
    note: "Reference in SOP-3DP-MK3S+: Prusa Handbook v3.17."
videos: []
---

## 3. About the machine

**Laboratory:** Biomedical Design Studio **SOP number:** SOP-3DP-MK3S+ **Equipment:** Original Prusa i3 MK3S+ 3D Printer **Filament:** 1.75 mm FFF Only **Nozzle:** 0.4 mm Default **Power:** 230 VAC / 110 VAC **Reference:** Prusa Handbook v3.17

This SOP establishes safe, repeatable procedures for operating the Original Prusa i3 MK3S+ in a shared laboratory environment to prevent thermal burns, mechanical injury, print failures, and build surface damage.

- **Environment:** Indoor use only; maintain a minimum **30 cm clearance** on all sides, ambient temperatures of **18–38 °C**, relative humidity **≤ 85%**, and zero direct air drafts.
- **Electrical & Filament Specs:** Connect only to rated mains power (**230 VAC, 50 Hz** or **110 VAC, 60 Hz**). Load **1.75 mm** filament spools only—never insert 2.85 mm / 3 mm filament.
- **Ventilation & Active Supervision:** Melting plastics emit odors and ultrafine particles; operate only with active room ventilation (use an enclosure for ABS/ASA). **Never leave an active printer unattended.**

## 4. Before you start

1. **Hardware Inspection:** Confirm the filament spool rotates freely, the power cord and heatbed cable sleeve are unobstructed, and zero debris sits on the magnetic MK52 heatbed. **Never print directly on the bare heatbed.**
2. **Seat & Clean Steel Sheet:** Align the cutout slots of a double-sided spring steel sheet onto the two rear alignment pins. Clean while cold using **Isopropyl Alcohol (IPA)** on an unscented paper towel (or warm water and mild dish soap, dried thoroughly). Avoid touching the build surface with bare hands.
3. **Chemical Compatibility Rule:** **NEVER clean Textured or Satin powder-coated sheets with acetone**—acetone causes microfractures that permanently degrade the PEI coating. Acetone rejuvenation is permitted *only* on Smooth PEI sheets.
4. **Select Sheet Profile:** When switching between Smooth, Satin, or Textured sheets, load the matching Z-offset profile via `LCD Menu > Settings > HW setup > Steel sheets`.

## 5. Materials

Load **1.75 mm** filament spools only—never insert 2.85 mm / 3 mm filament.

| Material | Nozzle temp | Bed temp | Approved sheet & surface prep | Operational notes |
| --- | --- | --- | --- | --- |
| PLA | 215 °C | 50–60 °C | Smooth, Satin, or Textured (clean with IPA) | Default lab filament; add brim for small footprints on Textured |
| PETG | 240 °C | 80–100 °C | Textured or Satin (*do not use* IPA on Smooth PEI) | Bonds aggressively to Smooth PEI; use release agent if Smooth is used |
| ASA / ABS | 245–265 °C | 90–110 °C | Smooth or Satin (thin glue stick on Textured) | High thermal warping & strong odor; requires enclosure & ventilation |
| Flex (TPU) | 230–260 °C | 45–65 °C | Textured (*mandatory* glue stick on Smooth/Satin) | Purge nozzle with PLA first; loosen idler tension; print slowly |
| PC Blend | 275 °C | 110–115 °C | Satin or Smooth with thin glue stick layer | High warp risk; use brim/shield; authorized advanced users only |

**Allowed only with approval / Prohibited materials beyond filament diameter:** [TODO: confirm from manual]

## 6. Startup and shutdown order

- **Startup:** [TODO: confirm from manual] (Connect only to rated mains power: 230 VAC, 50 Hz or 110 VAC, 60 Hz; switch on the black PSU rocker switch before selecting `LCD Menu > Preheat`.)
- **Shutdown:** Allow both nozzle and heatbed to cool to **room temperature (< 40 °C)**, remove the part, clear purge lines, wipe with IPA, and turn off the PSU switch.

## 7. Operating procedure

### Slicing, Filament Loading & First-Layer Check

1. **Slice & Export G-Code:** Slice `.stl` / `.obj` models in **PrusaSlicer** using the `Original Prusa i3 MK3S+` profile (**0.15 mm QUALITY** or **0.20 mm SPEED**; add supports for overhangs steeper than **45°**). Export `.gcode` to a FAT32 SD card using **alphanumeric characters only**.
2. **Preheat & Load Filament:** Cut the 1.75 mm filament tip at a **45° angle**. Select `LCD Menu > Preheat` for the target material (do not leave preheated and idle, as filament degrades and clogs). Insert into the top extruder intake until AutoLoad feeds and purges a clean, single-color strand.
3. **Start Print & Mesh Leveling:** Select `Print from SD > [filename.gcode]` (abort if LCD warns *"File incomplete. Continue anyway?"*). Ensure the nozzle tip is clean before the SuperPINDA sensor probes its 3×3 or 7×7 grid.
4. **5–10 Minute Observation Rule:** Stay at the printer for the first **5–10 minutes** to verify uniform first-layer adhesion. Fine-tune nozzle height via `Live adjust Z` if needed (never exceed **−2.000 mm**). Keep **Normal** mode active so Crash Detection remains enabled.

### Safe Part Removal

1. Allow both nozzle and heatbed to cool to **room temperature (< 40 °C)**.
2. Lift the spring steel sheet off the magnetic bed and gently flex it outward/inward until the part pops free (use only a rounded-corner spatula if needed).
3. Clear purge lines, wipe with IPA, and turn off the PSU switch.

## 8. If something goes wrong

| Situation | Required action |
| --- | --- |
| Emergency Power Shutoff (Smoke, Fire, or Electrical Fault) | Immediately turn off the black PSU rocker switch or pull the AC plug from the wall outlet (never yank the cord). Evacuate, activate the fire alarm, use a Class C/ABC extinguisher only if trained and safe, and notify Lab Safety. |
| Critical Thermal / Hardware Errors (`Thermal Runaway`, `MAXTEMP` (> 310 °C), `MINTEMP` (< 10 °C), or `PRINT/EXTR. FAN ERROR`) | Power off immediately, let the unit cool, tag it *Out of Service*, and alert lab staff. |
| Burns & Pinch First Aid | Press the LCD **Reset (X)** button or cut power to halt motion. Cool contact burns under cool running water for 10–15 minutes, seek first aid/medical care, and log an incident report. Never open the PSU or EINSY enclosure. |

## 9. Maintenance and periodic checks

- **Nozzle Clogs & Scheduled Service (Staff):** Clear partial clogs at print temp using the **0.3–0.35 mm acupuncture needle** (1–2 cm depth) and `Load filament`; clear full jams at **250 °C (PLA) / 270 °C (ABS)** for 3–5 min.
- Lab staff lubricate smooth rods, clean fans, and brush Bondtech extruder gears every **~200 print hours**, and inspect EINSY connectors every **600–800 hours**.

## 12. Logbook information

- Burns & Pinch First Aid requires logging an incident report.
- Routine usage logbook fields: [TODO: confirm from manual]


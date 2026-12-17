---
title: "Matter and Form 3D Scanner V2"
slug: "3d-scanner"
status: "reviewed"
revision: "[TODO: confirm from manual]"
effectiveDate: "[TODO: confirm from manual]"
supervisor: "Abreham Molla — 0986597802"
emergencyContact: "Fasil — 0953252619"
components: []
neverDo:
  - "LASER, OPTICAL & MOISTURE HAZARD: Classified as a CLASS 1 LASER PRODUCT (IEC 60825-1:2007). Never stare into the laser apertures, touch the camera lens, laser lenses, or laser housing, or operate the scanner if wet or damaged."
  - "Do not operate if cables or internal components are damaged or exposed."
  - "Keep fingers clear of the rotating bed and vertical carriage track."
  - "If the scanner gets wet, emits abnormal smoke/heat, or stalls/grinds continuously (or calibration exceeds 30 minutes), press the front MF power button off, unplug the AC adapter immediately, do not open the housing, and notify the lab supervisor."
quickCard:
  before:
    - "Place the scanner on a level, stable surface in even ambient light. Connect USB-B to the scanner, USB-A to the computer, and the supplied Matter and Form AC adapter to a surge protector."
    - "Press the top release button gently, swing the turntable open, lock the support leg at 90°, and press the front MF logo button until lit. Calibrate in MFStudio before first use, whenever moved, or if room lighting changes."
  during:
    - "Keep fingers clear of the rotating bed and vertical carriage track. Never stare into the laser apertures or touch the camera lens, laser lenses, or laser housing."
  after:
    - "Remove the scanned object and any plasticine/tack residue from the turntable bed without touching the camera or laser lenses."
    - "Save your .mfproj project, press the front MF power button off, unlock and fold the support leg closed until the latch clicks, and return the calibration card/box to its storage case."
  ifSomethingGoesWrong:
    - situation: "Scanner gets wet, emits abnormal smoke/heat, or stalls/grinds continuously (or calibration exceeds 30 minutes)"
      action: "Press the front MF power button off, unplug the AC adapter immediately, do not open the housing, and notify the lab supervisor."
manuals:
  - title: "Matter and Form MFStudio User Manual (EN)"
    file: "/manuals/MFStudio_User-Manual_EN.pdf"
    note: "Complete Matter and Form V2 / MFStudio user manual."
videos: []
---

## 3. About the machine

**Laboratory:** Biomedical Design Studio **SOP number:** BDS-SOP-SCN-001 **Equipment:** Matter and Form 3D Scanner V2 **Laser Class:** Class 1 (IEC 60825-1) **Software:** MFStudio **Connections:** USB-B & AC Adapter **Units:** Millimeters (mm)

This SOP defines safe operating procedures for the **Matter and Form 3D Scanner V2** in the Biomedical Design Studio to digitize physical objects into point clouds and watertight 3D meshes (`.stl`, `.obj`, `.ply`, `.xyz`, `.gltf`, `.dae`). Users must read this SOP and respect third-party intellectual property rules before scanning.

- **Operating Principle:** Dual red lasers (**Laser 1** for higher accuracy; **Laser 2** for wider coverage) project onto an object on a rotating turntable while a high-definition camera captures surface geometry and optional color textures.
- **Scanning Modes:** **Regular Scan** (10–15 min/pass; uses both lasers with adaptive back-and-forth rotation and optional color texture) and **+Quickscan** (1–2 min/pass; single-laser geometry capture).

## 4. Before you start

- **Approved Accessories & Power:** Use only the supplied Matter and Form AC power adapter (plugged into a surge protector) and USB-B cable. Do not operate if cables or internal components are damaged or exposed.
- **Mechanical Handling:** Depress the top release button gently when opening/closing the scanner housing and lock the swing-out leg at **90°** before placing objects on the turntable. Keep fingers clear of the rotating bed and vertical carriage track.
- **Calibration:** Calibration is **mandatory before first use, whenever the scanner is moved, or if room lighting changes.**

| Factor | Requirement / surface prep rule |
| --- | --- |
| Ambient Lighting | Use steady, diffuse white light (fluorescent or indirect natural light). Avoid direct sunlight (washes out lasers), spotlights (hot spots/shadows), darkness, or fluctuating lights (striped textures). |
| Shiny / Reflective Surfaces | Metals, mirrors, and glossy finishes scatter laser lines. Pre-treat with matte light-grey spray paint, foot spray, or baby powder before scanning. |
| Clear / Translucent Objects | Glass and clear plastics let lasers pass through, creating double-layered scans. Apply a temporary matte coating before scanning. |
| Dark / Light-Absorbing Items | Black velvet, fur, or deep matte black absorbs laser light; dust lightly with powder/matte spray or use High-Contrast exposure tuning. |
| Stabilization & Symmetry | Stabilize tall/thin parts with plasticine/tack (or remove center bed plug to use the standard tripod socket). Add asymmetric tack markers to symmetrical parts so multi-angle scans align properly. |

## 5. Materials

Object surface preparation rules are listed in Section 4 (`Shiny / Reflective Surfaces`, `Clear / Translucent Objects`, `Dark / Light-Absorbing Items`, `Stabilization & Symmetry`).

Not applicable — this device is an optical 3D scanner rather than an additive or subtractive material-processing machine ([TODO: confirm from manual] if maximum turntable weight or object size limits apply).

## 6. Startup and shutdown order

**Startup:**

1. Place the scanner on a level, stable surface in even ambient light.
2. Connect USB-B to the scanner, USB-A to the computer, and the AC adapter to a surge protector.
3. Press the top release button, swing the turntable open, lock the support leg at **90°**, and press the front **MF logo button** until lit.

**Shutdown:**

1. Remove the scanned object and any plasticine/tack residue from the turntable bed without touching the camera or laser lenses.
2. Save your `.mfproj` project.
3. Press the front **MF power button** off.
4. Unlock and fold the support leg closed until the latch clicks, and return the calibration card/box to its storage case.

## 7. Operating procedure

1. **Hardware Setup & Power On:** Place the scanner on a level, stable surface in even ambient light. Connect USB-B to the scanner, USB-A to the computer, and the AC adapter to a surge protector. Press the top release button, swing the turntable open, lock the support leg at **90°**, and press the front **MF logo button** until lit.
2. **Launch & Calibrate:** Open **MFStudio** and click **New Project** (save `.mfproj`). Calibration is **mandatory before first use, whenever the scanner is moved, or if room lighting changes**. Select `File > Calibrate`, place the calibration card/box centered on the turntable facing the camera, and complete Steps 1 and 2 without moving the unit (a brief grinding sound at startup is normal).
3. **Position Object & Tune Laser Exposure:** Center the object (or place diagonally for longer items) on the bed. Under *Geometry Settings*, adjust the camera exposure slider until the green laser overlay forms a sharp, solid line without fuzzy static (choose the lowest clean exposure value; enable **High-Contrast** for mixed dark/light objects).
4. **Set Texture & Scan Path:** Check **Capture** under *Texture Settings* if color is needed and adjust until colors look natural without overexposure. Set *Scan Path* vertical height and rotation degree (45° minimum), then click **Scan** (click **X** anytime to finish early).
5. **Multi-Angle Capture, Clean & Export:** Rotate the object to capture missed top/bottom faces via **+ new scan**. Clean stray points with **Noise**, **Brush**, and **Crop** (click **Clean**), click **A** to align passes, switch to the **Mesh** tab to generate the mesh, and export in millimeters (`.stl`/`.obj` for 3D printing; `.ply`/`.xyz` for point clouds).

## 8. If something goes wrong

| Situation | Required action |
| --- | --- |
| Scanner gets wet, emits abnormal smoke/heat, or stalls/grinds continuously (or calibration exceeds **30 minutes**) | Press the front **MF power button** off, unplug the AC adapter immediately, do not open the housing, and notify the lab supervisor. |
| Brief grinding sound at startup during calibration | A brief grinding sound at startup is normal. |

## 9. Maintenance and periodic checks

- Post-Scan Cleanup: Remove the scanned object and any plasticine/tack residue from the turntable bed without touching the camera or laser lenses.
- Periodic maintenance schedule: [TODO: confirm from manual]

## 12. Logbook information

[TODO: confirm from manual]


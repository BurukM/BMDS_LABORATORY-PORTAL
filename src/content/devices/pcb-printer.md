---
title: "Voltera V-One PCB Printer & SMTmax Precision Lead-Free Reflow Oven"
slug: "pcb-printer"
status: "reviewed"
revision: "[TODO: confirm from manual]"
effectiveDate: "[TODO: confirm from manual]"
supervisor: "Abreham Molla — 0986597802"
emergencyContact: "Fasil — 0953252619"
components:
  - name: "Voltera V-One PCB Printer"
    role: "Direct-write PCB prototyping system (Print, Solder, Heat, Drill — BDS-SOP-PCB-001)"
  - name: "SMTmax Precision Lead-Free Reflow Oven"
    role: "Drawer-type IR + hot-air benchtop reflow oven (BDS-SOP-REF-001)"
neverDo:
  - "Voltera V-One — HIGH-TEMPERATURE BURN HAZARD: The heated bed reaches 240 °C. Never touch the bed surface while hot or whenever the machine status LEDs are glowing RED."
  - "Voltera V-One: Never leave the V-One unattended during operation. Keep fingers, hair, and loose clothing away from the moving carriage, gears, and belts."
  - "Voltera V-One: Do not ingest conductive ink or solder paste; avoid eye/mouth contact and wash hands thoroughly after handling. Keep conductive ink away from open flames, sparks, and hot surfaces."
  - "Voltera V-One: Never scrape the heated bed with sharp tools, never force a blocked nozzle, and do not attempt internal repairs."
  - "SMTmax Reflow Oven — EXTREME HEAT & FUME HAZARD: The heating chamber, working tray, and soldered PCBs reach high reflow temperatures. NEVER OPEN THE DRAWER DURING HEATING or touch interior surfaces during or immediately after operation; always use heat-resistant gloves or tools to unload boards."
  - "SMTmax Reflow Oven: Never leave the reflow oven unattended during operation. Keep flammable materials, liquids, and chemicals away from the oven."
  - "SMTmax Reflow Oven: Never pour liquids inside or scrape heating elements with metal tools. Do not open electrical housings or attempt internal repairs."
quickCard:
  before:
    - "Voltera V-One: Work surface clean; power & USB secure; Gerber file ready; PCB clamped flat; probe/dispenser seated; probing & calibration verified."
    - "SMTmax Reflow Oven: Area free of flammables; exhaust active; grounded supply verified; PCB paste & parts inspected; tray pushed fully closed; thermal profile confirmed."
  during:
    - "Never leave either machine unattended during operation. Do not touch the V-One bed when status LEDs are glowing RED (up to 240 °C), and NEVER open the SMTmax drawer during heating."
  after:
    - "Voltera V-One: Heating cycle finished & bed cool; ink cartridge capped and returned to 4–10 °C storage; probe/nozzle capped; bed wiped clean; power turned off."
    - "SMTmax Reflow Oven: Cooling cycle complete; PCB removed with heat-resistant gloves/tools; tray clean once cool; front Power and rear Main Power switched off."
  ifSomethingGoesWrong:
    - situation: "Voltera V-One: overheating, smoke, unusual movement, or electrical/heating failure"
      action: "Press the front Power Button off immediately, unplug the C14 power cord if safe, keep clear of the hot bed, and alert the lab technician."
    - situation: "SMTmax Reflow Oven: abnormal heating, smoke, fan failure, or temperature error"
      action: "Press the front Power button and switch off the rear Main Power Switch immediately, unplug the AC cord if safe, keep the drawer closed if smouldering, and alert the lab technician."
manuals:
  - title: "Voltera V-One User Manual"
    file: "[TODO: confirm from manual]"
    note: "Complete Voltera V-One user manual referenced in BDS-SOP-PCB-001."
  - title: "SMTmax Precision Lead-Free Reflow Oven User Manual"
    file: "[TODO: confirm from manual]"
    note: "Complete SMTmax Reflow Oven user manual referenced in BDS-SOP-REF-001."
videos: []
---

## 3. About the machine

### Voltera V-One PCB Printer

**Laboratory:** Biomedical Design Studio **SOP number:** BDS-SOP-PCB-001 **Equipment:** Voltera V-One Desktop PCB Prototyping Machine **Functions:** Print, Solder, Heat, Drill **Max Bed Temp:** 240 °C **Ink Storage:** 4–10 °C **Connections:** USB Type-B & C14 AC

This SOP establishes safe operating procedures for the **Voltera V-One** direct-write PCB prototyping system used by Biomedical Engineering, Electrical Engineering, and authorized students. Operate only under instructor or lab technician supervision until authorized for independent use.

- **Capabilities:** Deposits conductive ink to print circuit tracks (**PRINT**), dispenses solder paste onto pads (**SOLDER**), cures conductive ink and reflows solder on the heated bed (**HEAT**), and drills holes when the compatible drill accessory is installed (**DRILL**).
- **Key Components:** *Bridge & Base* support the moving *Carriage* (with *Probe Pins, Carriage Gear,* and *Mounting Rods*), *Calibration Switches*, *Heated Bed*, front *Power Button*, and rear *USB Type-B* and *C14 Power* inlets.
- **Workflow Scope:** The procedure in Section 7 covers standard conductive-ink PCB printing and curing. Solder paste dispensing, component assembly, reflow heating, and drilling require separate workflow instructions.

### SMTmax Precision Lead-Free Reflow Oven

**Laboratory:** Biomedical Design Studio **SOP number:** BDS-SOP-REF-001 **Equipment:** SMTmax Precision Lead-Free Reflow Oven **Type:** Drawer-Type Benchtop Oven **Heating:** Infrared (IR) + Hot-Air **Modes:** Preset, Production, Constant **Controls:** Power, RUN, ↑, ↓, SET

This SOP establishes safe operating procedures for the **SMTmax Precision Lead-Free Reflow Oven** used by Biomedical Engineering, Electrical Engineering, and laboratory students for PCB assembly, SMT soldering, rework, adhesive curing, and component drying. Users must receive practical instruction from a trained laboratory technician before operating the oven.

- **Five-Stage Reflow Process:** Microprocessor and thermocouple sensors execute programmed temperature-time stages: *(1) Preheating* (removes moisture), *(2) Heating / Soaking* (activates flux), *(3) Soldering / Reflow* (melts solder paste above liquidus), *(4) Heat Preservation* (programmed holding stage), and *(5) Cooling* (solidifies solder joints).
- **Key Components & Controls:** Front *Operation Panel* with LCD display and five keys (*Power, RUN, Up ↑, Down ↓, SET*), *Working Tray* with *Pallet Handle*, rear *Main Power Switch*, *AC Power Inlet*, *Fuse Holder*, *Exhaust Outlet*, and *DB9 Port*.

## 4. Before you start

### Voltera V-One PCB Printer

- **Before Starting:** Work surface clean; power & USB secure; Gerber file ready; PCB clamped flat; probe/dispenser seated; probing & calibration verified.
- **Electrical & Chemical Safety:** Use only the rated power cable and supply. Handle the sharp probe tip and dispensing nozzle carefully and keep protective caps on when not in use. Keep conductive ink away from open flames, sparks, and hot surfaces.

### SMTmax Precision Lead-Free Reflow Oven

- **Before Starting:** Area free of flammables; exhaust active; grounded supply verified; PCB paste & parts inspected; tray pushed fully closed; thermal profile confirmed.
- **Fume Extraction & Electrical Safety:** Solder paste flux releases irritating fumes; verify the rear exhaust outlet is connected to active extraction and keep air inlets and exhaust vents completely unobstructed. Keep flammable materials, liquids, and chemicals away from the oven. Verify voltage, current rating, and grounded power supply before switching on.

## 5. Materials

- **Voltera V-One:** Blank PCB substrate, conductive ink (stored at **4–10 °C**), and solder paste (for separate SOLDER workflow).
- **SMTmax Precision Lead-Free Reflow Oven:** Populated PCBs with solder paste; always follow the solder paste manufacturer's recommended thermal profile and respect PCB/component limits.
- Prohibited / incompatible substrates or pastes beyond manufacturer limits: [TODO: confirm from manual]

## 6. Startup and shutdown order

### Voltera V-One PCB Printer

- **Startup:** Place the V-One on a stable, level surface and verify the bed and accessories are clean. Connect the rear USB Type-B cable to the computer and the C14 power cable to mains, power on the machine, and confirm connection in the Voltera V-One software.
- **Shutdown:** Wait until the heating cycle finishes and the bed cools completely (status LEDs no longer red). Cap the ink cartridge immediately and return it to **4–10 °C** storage; cap probe/nozzle; wipe bed clean; turn power off.

### SMTmax Precision Lead-Free Reflow Oven

- **Startup:** Verify the oven sits on a stable, level, heat-resistant surface with ventilation clearance, clear of flammables, and connected to exhaust extraction. Turn on the rear **Main Power Switch**, press the front **Power** button, and verify the LCD screen.
- **Shutdown:** Wait for the programmed cooling stage, completion buzzer/indication, and cooling fan cycle to finish before opening the drawer. Remove the PCB with heat-resistant gloves/tools, clean tray once cool, and switch off front **Power** and rear **Main Power**.

## 7. Operating procedure

### Voltera V-One — Step-by-Step Conductive Ink PCB Printing Procedure

1. **Prepare Machine:** Place the V-One on a stable, level surface and verify the bed and accessories are clean. Connect the rear USB Type-B cable to the computer and the C14 power cable to mains, power on the machine, and confirm connection in the Voltera V-One software.
2. **Load PCB Design:** In the software, select **PRINT**, choose the required printing mode, select the exact conductive ink loaded, and import the circuit **Gerber file**.
3. **Position & Probe Substrate:** Place a blank PCB substrate flat on the printing bed and secure it firmly with the clamps. Mount the *Probe Assembly* onto the carriage, confirm the circuit fits inside the board boundaries, and run **PROBE** to map surface height.
4. **Prepare & Prime Dispenser:** Verify the plunger is fully retracted, insert the conductive ink cartridge into its sheath, lock the dispensing unit, and attach the nozzle carefully. Prime gently until a small bead of ink appears, stop flow, wipe the nozzle tip, and mount the *Dispenser Assembly* onto the carriage.
5. **Calibrate & Print:** Select **CALIBRATE** and inspect the test pattern—lines must be continuous and not touching. Adjust ink flow in software if needed, wipe off the calibration pattern, and select **START** to print the circuit.
6. **Cure Printed Circuit:** When prompted, remove the dispenser, cap the cartridge immediately, and return it to **4–10 °C** storage. Start the software heating/baking cycle to cure the ink, and wait until the bed cools completely (status LEDs no longer red) before unclamping the PCB.

### SMTmax Reflow Oven — Step-by-Step Reflow Soldering Procedure

1. **Prepare Workspace & Power On:** Verify the oven sits on a stable, level, heat-resistant surface with ventilation clearance, clear of flammables, and connected to exhaust extraction. Turn on the rear **Main Power Switch**, press the front **Power** button, and verify the LCD screen.
2. **Prepare & Load PCB:** Apply solder paste to PCB pads via stencil or dispenser and verify SMD component alignment. Pull out the *Working Tray* by the pallet handle, place the populated PCB flat in the center of the tray, and push the tray fully into the oven.
3. **Select Mode & Profile:** On the LCD panel, select **PRESET** (stored lead/lead-free profiles) or **PRODUCTION** (custom stages; reserve **CONSTANT TEMPERATURE** for approved drying/rework) and press **RUN**. Always follow the solder paste manufacturer's recommended thermal profile and respect PCB/component limits.
4. **Configure Stages (Production Mode):** Use **SET** and **↑ / ↓** to configure and save temperatures and times for *PREHEAT, HEATING, SOLDERING, HEAT PRESERVATION* (if required), and *COOLING*. Review the full profile before starting.
5. **Execute Reflow Cycle:** Confirm tray position and settings, press **RUN** to begin, and monitor live temperature and time on the LCD screen until all heating stages finish.
6. **Cool, Unload & Inspect:** Wait for the programmed cooling stage, completion buzzer/indication, and cooling fan cycle to finish before opening the drawer. Remove the PCB using heat-resistant gloves or tools and inspect solder joints under a magnifier or microscope.

## 8. If something goes wrong

### Voltera V-One PCB Printer

| Component / issue | Required care or corrective action |
| --- | --- |
| Overheating, smoke, unusual movement, or electrical/heating failure | Press the front **Power Button** off immediately, unplug the C14 power cord if safe, keep clear of the hot bed, and alert the lab technician. Do not attempt internal repairs. |
| Machine Not Connecting / Heating | Verify USB cable, power cord, and drivers. If the bed fails to heat, stop immediately and ask the lab technician to inspect it. |
| No Ink / Gaps / Touching Tracks | Check cartridge, plunger, and nozzle for clogs. Re-check board clamping, probing, and calibration; reduce ink flow if tracks bridge. |

### SMTmax Precision Lead-Free Reflow Oven

| Component / fault | Required care or corrective action |
| --- | --- |
| Abnormal heating, smoke, fan failure, or temperature error | Press the front **Power** button and switch off the rear **Main Power Switch** immediately, unplug the AC cord if safe, keep the drawer closed if smouldering, and alert the lab technician. Do not open electrical housings or attempt internal repairs. |
| Oven Will Not Power On | Verify grounded wall outlet, AC power cable seating, rear main power switch, and fuse integrity. |
| Poor / Uneven Joints or Bridging | Check selected profile against solder paste specs, verify stencil/paste volume and component placement, and center PCB on the tray. |
| PCB Discoloration / Temp or Fan Error | Check that peak temperature does not exceed board/component ratings. On any temperature or fan error, stop immediately and notify the lab technician. |

## 9. Maintenance and periodic checks

### Voltera V-One PCB Printer

- **Heated Bed & Calibration Switches:** Disconnect power before cleaning. Keep bed free of debris; never scrape with sharp tools. Clean calibration switches per manufacturer method.
- **Probe, Nozzle & Cartridges:** Keep probe contact pads clean and tip capped. Wipe nozzle gently (never force a blocked nozzle). Store capped ink/paste at **4–10 °C**.

### SMTmax Precision Lead-Free Reflow Oven

- **Working Tray & Chamber:** Switch off, unplug, and allow oven to cool completely before cleaning. Remove paste/flux residue when cold; never pour liquids inside or scrape heating elements with metal tools. Ensure surfaces are dry before powering on.
- **Exhaust, Fans & Power:** Check exhaust duct for blockages and cooling fans for dust; wipe exterior with a dry cloth. Inspect power cord before use; replace fuses only with the exact manufacturer-specified rating.
- Periodic inspection intervals: [TODO: confirm from manual]

## 12. Logbook information

[TODO: confirm from manual]


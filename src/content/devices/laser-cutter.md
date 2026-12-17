---
title: "BeyondLaser Laser Cutting & Engraving Machine"
slug: "laser-cutter"
status: "reviewed"
revision: "1.2"
effectiveDate: "[TODO: confirm from manual]"
supervisor: "Abreham Molla — 0986597802"
emergencyContact: "Fasil — 0953252619"
components:
  - name: "BeyondLaser Laser Cutter and Engraver"
    role: "Main laser cutting and engraving machine (BDS-SOP-LC-001)"
  - name: "CW-3000 Water Chiller"
    role: "Supporting radiator-and-fan cooling system"
  - name: "Air Assist Pump"
    role: "Supporting dry, oil-free air supply for focusing lens protection"
  - name: "Exhaust Ventilation System"
    role: "Supporting fume extraction system"
neverDo:
  - "Never operate the machine without authorization and training."
  - "Never open the protective cover while the laser is operating."
  - "Never bypass, tape over, or disable safety mechanisms or the lid interlock."
  - "Never look directly into the laser beam or at reflections of it."
  - "Never leave the machine unattended."
  - "Never operate without functioning exhaust ventilation and cooling."
  - "Keep flammable objects, liquids, and aerosols away from the machine."
  - "Do not touch internal electrical components, optical components, or moving parts."
  - "Never touch the focusing lens with fingers or tools."
  - "Never clean the machine with a wet cloth or while it is switched on."
  - "Do not move the machine, the chiller, the water hoses, or the exhaust duct without authorization."
  - "Do not attempt repairs or adjustments without authorization."
  - "Know where the fire extinguisher and the emergency stop are before you start."
quickCard:
  before:
    - "Check material, exhaust, chiller (water level, green NORMAL light, no alarm), air assist, lid, and fire extinguisher."
    - "Start order: Chiller, then exhaust, then air assist, then machine."
  during:
    - "Keep the cover closed and stay beside the machine. Watch for smoke, flames, and chiller temperature. A red chiller light or buzzer means stop the laser."
  after:
    - "Let the exhaust clear, remove scraps, clean the bed, shut down in order (chiller last), and record usage."
  ifSomethingGoesWrong:
    - situation: "Fire, excessive smoke, chiller alarm, exhaust failure, interlock fault, software freeze, power outage, or unusual noise/fault"
      action: "Stop safely, notify the laboratory supervisor, and do not restart without authorization."
manuals:
  - title: "CW-3000 Industrial Chiller User Manual (S&A / Guangzhou Teyu)"
    file: "[TODO: confirm PDF filename in /public/manuals/]"
    note: "Keep the manufacturer's CW-3000 User Manual next to the chiller."
  - title: "Beyond Laser Maintenance Guidance"
    file: "[TODO: confirm local PDF or see reference URL]"
    note: "Reference document listed in SOP: https://www.beyond-laser.com/Service/maintenance.html"
  - title: "Machine-specific manual"
    file: "[add title and location]"
    note: "Machine-specific manual: [add title and location]."
videos: []
---

## 3. About the machine

**Laboratory:** Biomedical Design Studio **Equipment:** BeyondLaser Laser Cutter and Engraver **Supporting equipment:** CW-3000 Water Chiller, Air Assist Pump, Exhaust Ventilation System **SOP number:** BDS-SOP-LC-001 **Revision:** 1.2

*Items in [square brackets] must be filled in by the laboratory before this SOP is issued.*

The BeyondLaser is a computer-controlled machine that cuts and engraves suitable materials using a focused laser beam.

- **Cutting:** Produces shapes by cutting through a material.
- **Engraving:** Creates text, patterns, or designs on the surface of a material.

All users must receive basic operating instructions and authorization before using the machine.

| Machine details | Entry |
| --- | --- |
| Machine model and serial number | [From the machine plate] |
| Laser tube power | [__ W] |
| Maximum work area | [__ mm × __ mm] |
| Chiller model and cooling capacity | [CW-3000 model suffix and rating (50 or 60 W/°C), read from the label on the back of the chiller] |
| Laboratory supervisor | Abreham Molla |
| Supervisor / emergency contact number | Supervisor: 0986597802 / Emergency: Fasil (0953252619) |
| Fire extinguisher type and location | [Type, e.g. CO₂ or dry powder, and location next to the machine] |
| Emergency stop location | Red button on the right side of the machine, next to the control panel |
| Exhaust duct outlet | [Where the duct vents] |
| Manuals kept at | [Location of the machine manual and the CW-3000 manual] |

## 4. Before you start

Complete these checks before every operation.

| Check | What to do |
| --- | --- |
| Work area | Ensure the machine and surrounding area are clean and clear. Keep flammable objects away. |
| Material | Confirm that the material is approved for laser processing (see Section 3). |
| Exhaust | Check that the exhaust duct is connected, undamaged, and working. |
| Cooling | Check the CW-3000 before powering the machine: the water is distilled, the water surface is 80–150 mm below the injection port (do not overfill), and there are no leaks at the hoses. Never run the chiller without water. |
| Chiller position | The chiller stands in a dry place away from heat sources, with at least 30 cm clear behind the fan outlet and 10 cm at the side air inlets. |
| Air assist | Check that the air assist pump is connected and working, and that the air is dry and oil-free. Moisture or oil damages the focusing lens. |
| Optics | Look at the lens, nozzle, and bed. Do not touch the lens. Report dirt, residue, or damage to the supervisor before starting. |
| Lid and safety | Check that the protective cover closes fully. Make sure no tape, objects, or modifications are holding the lid open, covering a sensor, or bypassing an interlock. |
| Machine | Check for visible damage, loose or damaged cables, a broken earth connection, or obstructions. |
| Fire safety | Confirm that the fire extinguisher is in its place and accessible. |
| Emergency stop | Locate the emergency stop button and ensure it is accessible. |

**Important:** Do not start the machine if the ventilation or cooling system is not working, if the lid or safety mechanisms are damaged or bypassed, or if you notice any other equipment damage.

## 5. Materials

Only process materials approved by the laboratory supervisor.

**Common materials that may be suitable, subject to machine compatibility and approval:**

- Acrylic (PMMA)
- Plywood and approved wood sheets
- Cardboard
- Paper
- Other approved engraving and cutting materials

**Allowed only with specific supervisor approval:**

- MDF (produces a large amount of smoke and residue)
- Natural or vegetable-tanned leather
- Fabric and other materials not listed above

**Never process:**

- PVC or vinyl
- ABS plastic
- Teflon (PTFE)
- Polycarbonate
- Fiberglass and carbon fiber
- Chrome-tanned leather
- Coated, laminated, or painted materials of unknown composition
- Metals, mirrors, and other highly reflective materials
- Materials of unknown composition
- Any material not approved by the laboratory supervisor

Some materials release toxic or corrosive fumes when exposed to a laser, and reflective materials can send the beam in unsafe directions.

When unsure about a material, ask the laboratory supervisor before using it.

## 6. Startup and shutdown order

The laser must **never** fire unless cooling water is flowing and the exhaust is running.

**Startup order**

1. Check the chiller water level, then switch on the CW-3000 chiller. Never switch it on without water.
2. Confirm that water is circulating: the green NORMAL light is on, the red ALARM light is off, the buzzer is silent, and the temperature display is within range.
3. Switch on the exhaust ventilation.
4. Switch on the air assist pump.
5. Switch on the machine and the control panel.
6. Start the laser-control software.

The chiller fan can stay off while the water is cool (below about 20 °C) and restarts when the water warms up. This is normal.

**Shutdown order**

1. Close or exit the control software.
2. Switch off the machine.
3. Leave the exhaust running for at least [60 seconds] to clear remaining fumes.
4. Switch off the air assist pump.
5. Switch off the exhaust.
6. Switch off the chiller last.

## 7. Operating procedure

### Step 1 – Prepare the design

1. Switch on the designated computer.
2. Open the approved laser-control software.
3. Import your design.
4. Check the dimensions and position of the design.
5. Select the required operation: cutting or engraving.
6. Set the power, speed, and other parameters using approved material settings.
7. For a new material or new settings, plan a test run on a scrap piece first.

### Step 2 – Prepare the material

1. Place the material flat on the working bed. Warped material must be flattened or not used.
2. Ensure it is properly positioned and secured if needed.
3. Check that the material does not obstruct the laser head's movement.
4. Confirm that the material dimensions match your design.
5. Set the focus: adjust the laser head to the correct focal distance for the material thickness using the approved method (focus gauge or auto-focus, if fitted).
6. Set the origin (start point) of the job.

### Step 3 – Prepare the machine

1. Switch on the machine following the startup order in Section 4.
2. Ensure the CW-3000 is operating, water is flowing, and the temperature is within range.
3. Ensure the exhaust ventilation is functioning.
4. Ensure the air assist is working.
5. Close the protective cover.
6. Use the frame or positioning preview to confirm that the job fits inside the material and the working area.
7. For new materials or settings, run the test on scrap and adjust before the real job.

### Step 4 – Start cutting or engraving

1. Review your design and settings one final time.
2. Start the job using the control software.
3. Remain beside the machine throughout the operation.
4. Observe the process through the protective viewing window.
5. Watch for excessive smoke, flames, unusual sounds, abnormal movement, and a rising chiller water temperature.
6. Respect the cooling limits in Section 6.

**Never leave the machine unattended while operating.**

### Step 5 – Remove the finished work

1. Wait until the laser has stopped moving and the operation is complete.
2. Allow the exhaust system to clear the fumes (at least [30–60 seconds]) before opening the cover.
3. Open the protective cover only when it is safe to do so.
4. Carefully remove your material. It may be hot.
5. Check the finished work.

### Cooling System (CW-3000) Rules

The CW-3000 cools the water with a radiator and fan (no refrigeration compressor). It cannot cool the water below room temperature, and the water warms up during long jobs. Keep the manufacturer's CW-3000 User Manual next to the chiller.

- Use **distilled or deionized water only**. When changing the water, clean the tank thoroughly.
- **Never** switch on the chiller or fire the laser without water. The manufacturer forbids running the chiller dry, and the laser must never fire without circulating water.
- Keep the water surface 80–150 mm below the injection port. Do not let it overflow.
- Check the water level and temperature before every job and during long jobs.
- Do not start or continue a job if the water temperature is above [30 °C – confirm against the laser tube manual]. The chiller's own over-temperature alarm only trips at 60 °C, so do not wait for it.
- Maximum continuous run time: [__ minutes], followed by a cool-down break of [__ minutes] or until the water returns to normal temperature.
- The CW-3000 is rated at 50 or 60 W/°C depending on the model (see the rear label). At steady state the water settles at roughly room temperature plus the heat load divided by this rating. The manual gives no maximum laser tube power, so the supervisor confirms that the chiller suits the tube power in Section 1.
- Keep at least 30 cm clear behind the fan outlet and 10 cm at the side air inlets. Keep the chiller dry and away from heat sources. After long use, clean dust from the radiator and fan (Section 10).
- Drain the water if the chiller will not be used for a long time or before it is moved. Open the injection port when draining, or it drains slowly.
- The chiller has an alarm output terminal. Is it wired to the laser's water protection? [Yes / No]. If not, the laser will not stop by itself when the chiller alarms, so the operator must stop it.
- Stop the laser immediately if the chiller stops, water stops flowing, the red ALARM light comes on, or the buzzer sounds.

#### Chiller alarms and faults (CW-3000)

| Signal or fault | Likely cause | Action |
| --- | --- | --- |
| Green NORMAL light on, red ALARM off, no buzzer | Normal | Continue. |
| Red ALARM light on and buzzer sounds | Water flow stopped, water above 60 °C, pump failure, or low water | Stop the laser immediately and do not restart it. Tell the supervisor. When safe, check the water level and the hoses for leaks. |
| Water temperature too high | Poor ventilation or too much heat load | Stop the job and let the water cool. Improve ventilation and reduce the heat load. |
| Chiller switched on but dead (no display or lights) | Power cord not plugged in, or blown fuse | Check the power cord. Unplug the chiller before any fuse change, which authorized personnel only carry out (a spare 250 V / 2 A fuse is held in the power socket's fuse holder). |
| Alarm after adding or changing water | Water drops in the electrical parts, or the pump ran dry and is damaged | Let it dry naturally and dry the cap. A damaged pump must be replaced. Never run the pump dry. |
| Fan not running but the chiller is on | Water below about 20 °C | Normal. The fan restarts when the water warms up. |
| Water drains slowly | Injection port is closed | Open the injection port. |

### After Using the Machine

Before leaving the laboratory:

1. Remove your material and any remaining scraps.
2. Shut down the machine and supporting equipment in the order given in Section 4.
3. With the machine switched off, clean the working bed using the approved cleaning procedure. Never wipe the machine with a wet cloth or clean it while it is switched on.
4. Ensure no combustible debris, offcuts, or dust is left inside the machine.
5. Look at the lens and nozzle without touching them. Report dirt, residue, or damage to the supervisor.
6. Record your usage in the equipment logbook.
7. Report any problems or unusual observations to the laboratory supervisor.

## 8. If something goes wrong

| Situation | Required action |
| --- | --- |
| Fire or flames | Press the emergency stop if safe. Keep the cover closed, alert the supervisor, and follow the laboratory fire emergency procedure. Use the extinguisher only if you are trained and it is safe to do so. If the fire is not immediately controlled, evacuate and call Fasil (0953252619). |
| Excessive smoke | Stop the operation if safe. Keep the cover closed until the ventilation has cleared the fumes. |
| Chiller alarm (red light or buzzer), water flow stops, or water too hot | Stop the laser immediately, using the emergency stop if needed. Do not continue. Follow the chiller alarm table in Section 6 and tell the supervisor. |
| Exhaust failure | Stop the operation immediately. Do not continue until ventilation is restored. |
| Lid or interlock fault (laser keeps running with the lid open, or lid will not close) | Press the emergency stop, switch off the machine, and tag it out of service. Notify the supervisor. |
| Computer or software freezes or stops responding | Press the emergency stop at once, because the laser must not keep firing without control. Notify the supervisor. Do not restart the job until the machine has been checked. |
| Power outage during a job | Press the emergency stop and switch off the machine and supporting equipment. Keep the cover closed and check for smouldering material before opening it. Restart only after the power is stable, using the startup order in Section 4. |
| Unusual noise or movement | Stop the machine and notify the supervisor. |
| Electrical or mechanical fault | Switch off the equipment if safe and report the fault. Do not attempt unauthorized repairs. |

Do not restart the machine following an emergency or equipment malfunction until it has been inspected and cleared by authorized personnel.

## 9. Maintenance and periodic checks

Users do the daily checks in Sections 2 and 7. The tasks below are done only by the supervisor or authorized personnel. Record every maintenance action (date, what was done, who) in the maintenance log, and follow the machine manual where it differs from this SOP.

**Optics.** Inspect the focusing lens, mirrors, and nozzle before and after use, with magnification if available. Blow loose dust off with a rubber blower first. If cleaning is needed, wipe gently with lint-free cotton or lens tissue moistened with absolute ethanol (98% or stronger), then dry with clean cotton. Never wipe a dry lens. The focusing lens is brittle ZnSe with a delicate coating, so use no force and keep it away from fingers, oil, and moisture. Keep the convex side down when refitting it, and set the focus again. Switch the machine off and let the solvent dry completely before use.

**Rails.** Remove debris from the guide rails, add a little clean lubricating oil, and move the carriage along the rails to spread it.

**Chiller.** After long-term use, open the lid and clean the dust from the radiator and fan. Change to fresh distilled or deionized water and clean the tank [every __ months].

| Check | Frequency | Date / Initials |
| --- | --- | --- |
| Lens, mirrors, and nozzle inspected and cleaned if needed | [Weekly] | |
| Guide rails cleaned and lubricated | [Every __ months] | |
| Lid interlock: confirm that opening the lid stops the laser | [Monthly] | |
| Emergency stop works | [Monthly] | |
| Chiller water changed to distilled or deionized water and tank cleaned | [Every __ months] | |
| Chiller radiator and fan cleaned, hoses checked for leaks and kinks | [Every __ months] | |
| Chiller alarm output connected to the laser's water protection (Yes / No) | [Once, then yearly] | |
| Earth connection and power cables inspected | [Every __ months] | |
| Machine checked for abnormal noise, damaged or missing parts | [Monthly] | |
| Exhaust duct and fan inspected and cleaned | [Every __ months] | |
| Fire extinguisher in date and in place | [Every __ months] | |
| Logbook and maintenance log reviewed | [Monthly] | |

## 12. Logbook information

Every user must record their machine usage.

| Information | Entry |
| --- | --- |
| User's name | |
| Date | |
| Material used | |
| Material thickness | |
| Operation (Cutting / Engraving) | |
| Duration | |
| Chiller water temperature (start / end) | |
| Remarks / Problems | |

### Document Control

| Revision | Date | Description of change | Author |
| --- | --- | --- | --- |
| 1.0 | [Date] | Initial issue | Biomedical Design Studio |
| 1.1 | [Date] | Added startup and shutdown order, focusing, cooling rules, air assist, fire safety, expanded materials list, supervisor checks, and document control | [Name] |
| 1.2 | [Date] | Added chiller alarm table and cooling rules from the CW-3000 manual; added maintenance, lens and rail care, power outage and software freeze actions; revised pre-start checks and cleaning order | [Name] |

**Reference documents:** CW-3000 Industrial Chiller User Manual (S&A / Guangzhou Teyu); Beyond Laser, [Maintenance guidance](https://www.beyond-laser.com/Service/maintenance.html); machine-specific manual: [add title and location].

**Prepared by:** Biomedical Design Studio **Reviewed by:** __________________________ **Approved by:** __________________________ **Effective date:** _______________________ **Next review date:** _____________________


# Test plan

## Bench preparation

- [ ] Confirm the sensor part and wiring; measure its room-temperature resistance.
- [ ] Inspect the schematic and check power-rail polarity.
- [ ] Power the analog front end without connecting Arduino A0.
- [ ] Verify the front-end output with a multimeter over its intended operating range.
- [ ] Confirm the output cannot exceed the selected Arduino board's input limits.
- [ ] Connect Arduino ground and signal only after these checks.

## Calibration test table

Fill in the measured columns during testing. Do not invent measurements.

| Reference temperature (°C) | Expected PT100 resistance (Ω) | Measured front-end voltage (V) | Arduino estimate (°C) | Error (°C) |
|---:|---:|---:|---:|---:|
| 0 | 100.00 | — | — | — |
| 25 | — | — | — | — |
| 50 | — | — | — | — |
| 100 | — | — | — | — |
| 150 | — | — | — | — |
| 200 | — | — | — | — |

The resistance values for intermediate points should be generated from the chosen PT100 equation or a trusted reference table. Use a calibrated temperature reference for the physical test.

## Acceptance criteria to define

Before testing, decide acceptable error, repeatability, warm-up time, response time, and fault behavior based on the course requirements and available equipment.

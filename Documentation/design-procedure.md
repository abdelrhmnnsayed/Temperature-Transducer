# Design procedure

## 1. Define the specification

- Sensor: 2-wire PT100 RTD
- Range: 0–200 °C
- Target output: 0–5 V
- Readout: Arduino analog input and serial display
- Simulation: MATLAB plots and checkpoint table

## 2. Model the sensor

For temperatures at or above 0 °C, the IEC 60751 approximation is:

`R(T) = R0 * (1 + A*T + B*T^2)`

where `R0 = 100 ohm`, `A = 3.9083e-3 / °C`, and `B = -5.775e-7 / °C^2`.

This is the sensor's resistance curve, not the transmitter output voltage.

## 3. Choose a measurement method

Choose and document either a controlled-current measurement or a suitable bridge/resistance-measurement circuit. Account for lead resistance and self-heating. Do not assume a two-wire sensor cancels its own wire resistance.

## 4. Design signal conditioning

Calculate the actual voltage at the measurement stage at 0 °C and 200 °C. Use those endpoint values to design the required gain and offset so the conditioned output meets the 0–5 V target. Check op-amp rails, common-mode range, output swing, tolerances, and input protection.

## 5. Connect Arduino safely

Only connect the conditioned signal after measuring it and confirming it is within the selected board's analog-input limits. Confirm the ADC reference and resolution. The included sketch uses a provisional linear mapping, which must be replaced or calibrated for the final circuit.

## 6. Simulate and validate

Run the MATLAB script, inspect the resistance curve and target voltage line, then compare calculated values with bench measurements at multiple temperatures. Record deviations rather than assuming ideal performance.

## 7. Document results

Include the final schematic, component list, calculations, calibration table, error budget, photos, and limitations in the final report.

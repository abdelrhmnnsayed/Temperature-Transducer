# Circuit design and component selection

## Architecture to evaluate

**2-wire PT100 → excitation/measurement stage → signal conditioning → Arduino A0**

The exact circuit and values are intentionally not declared final. They depend on the selected supply rails, op-amp, reference, required accuracy, and how the PT100 is measured.

## Design requirements

- Input sensor: PT100, 100 Ω at 0 °C
- Temperature range: 0–200 °C
- Desired output: 0–5 V
- Input to Arduino: must remain within the board's allowed analog input range
- Sensor lead arrangement: 2-wire; include lead resistance in the error budget

## Component choices to resolve

| Item | Selection criteria |
|---|---|
| Excitation source | Stable current or well-characterized resistance-measurement network; keep self-heating acceptable |
| Op-amp | Input common-mode range, output swing, offset voltage, bias current, noise, supply voltage |
| Gain/offset network | Calculate from the measured sensor signal and desired 0–5 V output; check resistor tolerance |
| Reference | Stability and temperature coefficient appropriate to the target accuracy |
| Protection | Prevent accidental overvoltage at the Arduino input |
| Power supply | Verify all op-amp pins and decoupling; confirm single-supply or dual-supply requirements |

## Essential calculations

1. Use the selected RTD model to estimate resistance at 0 °C and 200 °C.
2. Select excitation and calculate the maximum sensor current.
3. Estimate sensor dissipation: `P_RTD = I_RTD^2 * R_RTD`; check the sensor's self-heating specification and the medium being measured.
4. Determine the measurement stage output at both range endpoints.
5. Calculate gain and offset required to map those endpoints to 0 V and 5 V.
6. Check worst-case output swing and input common-mode voltage using the actual op-amp datasheet.
7. Include 2-wire lead resistance, resistor tolerance, reference error, op-amp offset, ADC quantization, and calibration error in the error budget.

**Do not select final resistor values from the dashboard's illustrative sandbox.** Verify the full design analytically and on the bench.

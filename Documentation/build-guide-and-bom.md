# PT100 Transducer — Build Guide and BOM

## Scope

This project uses a 2-wire PT100 RTD intended for 0–200 °C. The planned system converts sensor resistance into a conditioned 0–5 V signal, then uses an Arduino Uno ADC to show temperature on a 16×2 I²C LCD and the Serial Monitor.

**Status:** the workbench is a planning and simulation aid. Analog topology, component values, amplifier choice, power rails and calibration have not been verified on hardware. Do not represent calculated values as experimental results.

## Sensor model

For a standard IEC 60751 PT100 at non-negative temperature:

`R(T) = 100 × (1 + 3.9083e−3 × T − 5.775e−7 × T²) Ω`

At 0 °C, R = 100 Ω. At 200 °C, R ≈ 175.86 Ω. A 2-wire probe adds both lead-wire resistances to the measurement. A zero trim can offset the error at one calibration point, but it does not automatically compensate changes in lead resistance or temperature.

## Signal chain

1. PT100 probe and bridge/excitation network.
2. Differential/instrumentation amplifier and offset/span adjustment as required.
3. Filtering and protection designed for the selected parts and credible faults.
4. Conditioned 0–5 V signal to Arduino Uno A0.
5. Arduino calculates an indicated temperature and sends it to LCD and Serial Monitor.

Never connect the bare PT100 directly to A0. Ensure the Arduino and conditioner share a suitable signal reference, and verify A0 voltage stays within the board's permitted input range.

## Arduino LCD pin mapping

| Signal | Arduino Uno R3 |
|---|---|
| Conditioned output | A0 (only after verification) |
| I²C LCD SDA | A4 |
| I²C LCD SCL | A5 |
| LCD VCC | 5V, if supported by module |
| LCD GND | GND |
| USB | Computer for upload and Serial Monitor |

The example sketch uses nominal 5.00 V reference and linear scaling. Calibrate the actual ADC reference and complete analog transfer function. CVD correction is useful only when a validated model maps the observed signal back to RTD resistance.

## Purchase planning list

- PT100 2-wire probe rated above the intended 200 °C range.
- Arduino Uno R3 and USB cable.
- 16×2 LCD with I²C backpack.
- Breadboard and jumper wires.
- Precision metal-film resistors in values determined by the final schematic.
- Multi-turn trimpots only where calculated for zero/span adjustment.
- Suitable instrumentation amplifier or op-amp stage chosen after checking datasheet limits.
- Regulated power supply, decoupling capacitors and calculated protection/filter components.
- Precision 100 Ω and approximately 175.86 Ω reference resistances (or resistance decade box), plus intermediate points.

Do not buy an op-amp or fixed resistor kit based only on a generic list. Required values depend on the actual topology and supply rails. Check input common-mode range, output swing, gain equation, offset, dissipation and stability first.

## Bench validation sequence

1. Confirm sensor type and measure room-temperature resistance.
2. Review circuit and verify each IC pin against its datasheet.
3. Check power rails with sensor and Arduino input disconnected.
4. Substitute known resistances; check zero and span.
5. Test intermediate points and record indicated temperature, reference temperature and error.
6. Verify output range and fault behaviour before connecting A0.
7. Connect Arduino and verify LCD/Serial Monitor behaviour.
8. Repeat calibration after assembly and document residual error.

Start with resistor simulation instead of high-temperature testing. The LCD and simulator do not prove the analog circuit is working.

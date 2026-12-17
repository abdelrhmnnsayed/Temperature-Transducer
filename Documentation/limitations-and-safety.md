# Limitations and safety notes

- This repository is an educational design starter, not a certified instrument.
- The 0–5 V transfer function is a target specification; no physical circuit has been validated by these files.
- The raw PT100 is a resistance element. Never connect it directly to Arduino A0.
- A two-wire PT100 includes the resistance of both leads in the measured value. This can create a temperature offset.
- Excitation current can cause RTD self-heating. Calculate power and consult the sensor datasheet.
- Arduino ADC reference, ADC resolution, input limits, and board type vary. Confirm the exact hardware documentation.
- An op-amp output may not reach its supply rails. Confirm output swing and input common-mode range under actual load.
- Verify power connections and signal voltages with a multimeter before connecting the microcontroller.
- Replace ideal software assumptions with measured calibration data before reporting accuracy.

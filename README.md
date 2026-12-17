# PT100 Temperature Transducer

Educational project for a 2-wire PT100 RTD, Arduino readout, MATLAB model, circuit documentation, and interactive React dashboard. Target range: 0–200 °C; intended conditioned output: 0–5 V.

**Status:** starter design only. The analog front-end, component values, calibration, and measured performance are not yet finalized or hardware-validated. Do not connect a raw PT100 directly to an Arduino analog pin; it requires a measurement and signal-conditioning circuit.

## Folders
- Arduino/ — Arduino sketch for reading the conditioned voltage.
- MATLAB/ — PT100 resistance curve and ideal transfer-function model.
- Circuit/ — conceptual block diagram and component-selection notes.
- Documentation/ — design procedure, test plan, limitations and safety.
- WebDashboard/ — interactive React/Vite dashboard.

## Web dashboard
Install Node.js, then run `cd WebDashboard`, `npm install`, and `npm run dev`.

## Important engineering notes
- The Arduino sketch's initial 0–5 V to 0–200 °C mapping is idealized and must be calibrated to the real circuit.
- A 2-wire PT100 includes lead-wire resistance in the measurement, creating temperature error.
- Validate excitation current/self-heating, op-amp supply and output swing, input protection, and multi-point calibration before reporting accuracy.

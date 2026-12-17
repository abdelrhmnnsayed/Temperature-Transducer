# Temperature Transducer

Interactive engineering workbench for a 2-wire PT100 RTD temperature transducer with Arduino readout, MATLAB model, circuit documentation, and calibration planning. Target range: 0–200 °C; intended conditioned output: 0–5 V.

## Interactive workbench

Open the [PT100 Workbench HTML](WebDashboard/pt100_workbench.html) for an interactive temperature slider, PT100 resistance calculation, 2-wire lead-resistance comparison, ideal output/ADC preview, simulated 16×2 LCD and Serial Monitor, wiring map, Arduino sketch, calibration table, curves, purchase checklist, and build-validation checklist.

The workbench is a standalone HTML file. You can download it from GitHub and open it in a browser; no package installation is required for that page.

## Project folders

- `Arduino/` — Arduino sketch for reading the conditioned voltage.
- `MATLAB/` — PT100 resistance curve and ideal transfer-function model.
- `Circuit/` — conceptual block diagram and component-selection notes.
- `Documentation/` — design procedure, build guide, BOM, test plan, limitations and safety.
- `WebDashboard/` — React/Vite dashboard and standalone interactive workbench.
- `images/` — illustrative project previews.

## Important engineering notes

- The Arduino sketch's 0–5 V to 0–200 °C mapping is idealized and must be calibrated to the real circuit.
- A 2-wire PT100 includes lead-wire resistance in the measurement, creating temperature error. A zero trim may compensate one point but is not true automatic lead compensation.
- Validate excitation current/self-heating, amplifier input common-mode range and output swing, supply rails, input protection, and multi-point calibration before reporting accuracy.
- The standalone workbench and preview graphics are educational models, not measured hardware results or a fabrication-ready circuit schematic.
- Confirm the final topology and component values before buying amplifier-specific parts.

## Visual previews

### Interactive website dashboard
![PT100 dashboard preview](images/dashboard-preview.svg)

### MATLAB simulation model
![PT100 MATLAB simulation preview](images/matlab-simulation-preview.svg)

### Conceptual circuit schematic
![PT100 conceptual circuit schematic](images/conceptual-circuit-schematic.svg)

## Build guide

See [Documentation/build-guide-and-bom.md](Documentation/build-guide-and-bom.md) for the system signal chain, Arduino/LCD pin mapping, purchase planning list, and bench validation sequence.

# PT100 Temperature Transducer

An interactive, single-file web workbench for a **2-wire PT100 RTD temperature-transducer project**. The site below is taken from the exported website source and includes the interactive controls, wiring/schematic view, Arduino sketch viewer, and MATLAB-style simulation charts.

## Open the website

Open index.html locally in a modern browser, or use GitHub Pages to publish it as a static site. The page loads Tailwind CSS, Chart.js, and Google Fonts from CDNs, so an internet connection is needed for those external assets.

## Website screenshots

### Simulator and live display
![PT100 simulator and display](images/dashboard-simulator.png)

### Schematic and wiring
![PT100 schematic and wiring](images/dashboard-schematic.png)

### Code and analysis views
![Arduino code and MATLAB analysis views](images/dashboard-code-and-analysis.png)

## What is included

- **Simulator & Display:** temperature and lead-resistance controls, preset temperatures, zero-trim toggle, scaling-mode toggle, live telemetry, LCD preview, and serial-monitor-style output.
- **Schematic & Wiring:** interactive schematic with node values tied to the current simulation inputs.
- **Arduino Code:** on-page CVD-exact and linear-scaling sketch views with a copy button.
- **MATLAB Simulation:** charts for PT100 resistance, conditioned output, and temperature error, plus a script viewer.

## Important engineering note

This is a **software simulation and design aid**, not proof of a tested physical circuit. Confirm the circuit topology, component values, amplifier headroom, calibration, and Arduino input scaling before connecting hardware. Do **not** connect a raw PT100 directly to an Arduino analog input; use an appropriate signal-conditioning circuit. Values shown by the dashboard are simulated, not measured hardware results.

## Source

The complete exported website is in index.html. Most styling, interface markup, simulation logic, code viewers, and charts are contained in that file.

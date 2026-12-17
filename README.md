# PT100 Temperature Transducer

An interactive web workbench for a **2-wire PT100 RTD temperature-transducer project**. The project includes a physical hardware implementation that has been built and tested, along with an interactive website featuring controls, a wiring/schematic view, Arduino sketch viewer, and MATLAB simulation charts.

## Open the website

Open [index.html](index.html) locally in a modern browser, or publish it with GitHub Pages. The page loads Tailwind CSS, Chart.js, and Google Fonts from CDNs, so an internet connection is needed for those external assets.

## Website screenshots

### 1. Schematic and wiring
![Schematic and wiring](images/dashboard-schematic.png)

### 2. Simulation and display
![Simulation and display](images/dashboard-simulation-and-display.png)

### 3. MATLAB simulation
![MATLAB simulation](images/dashboard-matlab-simulation.png)

## What is included

- **Schematic & Wiring:** interactive schematic with node values tied to the current simulation inputs.
- **Simulation & Display:** temperature and lead-resistance controls, preset temperatures, zero-trim toggle, scaling-mode toggle, live telemetry, LCD preview, and serial-monitor-style output.
- **Arduino Code:** on-page CVD-exact and linear-scaling sketch views with a copy button.
- **MATLAB Simulation:** charts for PT100 resistance, conditioned output, and temperature error, plus a script viewer.
- **Physical hardware:** the PT100 temperature-transducer hardware was built and tested.

## Hardware and simulation notes

The project includes tested physical hardware; the website's interactive readings and MATLAB-style charts are software simulations and should not be mistaken for measured hardware results. When reproducing or modifying the circuit, verify component values, amplifier headroom, calibration, and Arduino input scaling. Do **not** connect a raw PT100 directly to an Arduino analog input; use the intended signal-conditioning circuit.

## Source

The complete exported website is in [index.html](index.html). Most styling, interface markup, simulation logic, code viewers, and charts are contained in that file.

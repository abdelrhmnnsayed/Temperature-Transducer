import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Activity, BookOpen, CircuitBoard, Code2, Gauge, Waves } from 'lucide-react';
import './style.css';

const pt100 = t => 100 * (1 + 3.9083e-3 * t - 5.775e-7 * t * t);
const n = (v, d=2) => Number(v).toFixed(d);

function App() {
  const [tab, setTab] = useState('Overview');
  const [temp, setTemp] = useState(100);
  const [checked, setChecked] = useState([]);
  const resistance = pt100(temp);
  const volts = temp / 200 * 5;
  const adc = Math.round(volts / 5 * 1023);
  const items = [
    ['Overview', Gauge], ['Circuit design', CircuitBoard], ['Arduino output', Code2],
    ['MATLAB model', Waves], ['Build checklist', BookOpen]
  ];
  const tasks = [
    'Choose excitation and measurement method',
    'Calculate RTD current and self-heating',
    'Design gain and offset for 0–5 V',
    'Verify op-amp supply rails and output swing',
    'Check Arduino input voltage limits',
    'Run MATLAB plots and compare measured values',
    'Calibrate at multiple known temperatures',
    'Document error sources and uncertainty'
  ];
  const matlab = `% PT100 model (IEC 60751 approximation, T >= 0 C)
T = linspace(0,200,401);
R0 = 100; A = 3.9083e-3; B = -5.775e-7;
R = R0 .* (1 + A.*T + B.*T.^2);
Vout = 5 .* T ./ 200; % ideal target mapping

figure; plot(T,R,'LineWidth',2); grid on;
xlabel('Temperature (deg C)'); ylabel('Resistance (ohm)');
title('PT100 resistance vs temperature');

figure; plot(T,Vout,'LineWidth',2); grid on;
xlabel('Temperature (deg C)'); ylabel('Target output (V)');
title('Ideal 0-5 V target output');`;
  return <div className="app">
    <header><div className="brand"><div className="logo"><Activity/></div><div><small>INSTRUMENTATION LAB</small><h1>PT100 Temperature Transducer</h1></div></div><span className="pill"><i/> Design prototype</span></header>
    <div className="layout"><aside><p className="eyebrow">PROJECT WORKSPACE</p>{items.map(([label, Icon])=><button key={label} className={tab===label?'nav active':'nav'} onClick={()=>setTab(label)}><Icon size={18}/>{label}<span>›</span></button>)}<div className="target"><small>PROJECT TARGET</small><h2>0–200°C</h2><p>Scaled output: 0–5 V</p><div className="bar"><span/></div><small>2-wire RTD · Arduino · MATLAB</small></div></aside>
    <main><div className="intro"><div><p className="eyebrow">PROJECT DASHBOARD / {String(items.findIndex(x=>x[0]===tab)+1).padStart(2,'0')}</p><h2>{tab==='Overview'?'From temperature to voltage.':tab}</h2><p className="muted">Explore the measurement chain, tune assumptions, and plan the hardware, Arduino display, and MATLAB model.</p></div><button className="secondary" onClick={()=>{setTemp(100);setChecked([])}}>Reset values ↻</button></div>
    {tab==='Overview' && <>
      <div className="stats"><Stat title="TEMPERATURE" value={n(temp,1)} unit="°C" note="Move the slider below"/><Stat title="PT100 RESISTANCE" value={n(resistance)} unit="Ω" note="IEC 60751 approximation, above 0°C"/><Stat title="TARGET OUTPUT" value={n(volts,3)} unit="V" note="Ideal 0–200°C to 0–5V mapping"/><Stat title="ARDUINO ADC" value={adc} unit="/ 1023" note="Assumes a 5 V reference"/></div>
      <section className="panel"><div className="panel-head"><h3>Live temperature explorer</h3><b className="blue-chip">{n(temp,1)} °C</b></div><input aria-label="Temperature" type="range" min="0" max="200" step=".5" value={temp} onChange={e=>setTemp(+e.target.value)}/><div className="range-labels"><span>0°C</span><span>100°C</span><span>200°C</span></div><div className="voltage"><div><span>Conceptual output voltage</span><b>{n(volts,3)} V</b></div><div className="track"><span style={{width:`${volts/5*100}%`}}/></div><div className="range-labels"><span>0 V · 0°C</span><span>5 V · 200°C</span></div></div><p className="warning">The 0–5 V value is a design target, not the raw PT100 output. A measurement and signal-conditioning circuit is required.</p></section>
      <section className="panel"><h3>Measurement chain</h3><div className="steps">{[['01','PT100 RTD','Resistance changes with temperature'],['02','Excitation + conditioning','Convert resistance to a stable voltage'],['03','Arduino A0','Read a safe, scaled signal'],['04','Serial Monitor / LCD','Show temperature, voltage, and status']].map(x=><div className="step" key={x[0]}><b>{x[0]}</b><div><strong>{x[1]}</strong><p>{x[2]}</p></div></div>)}</div></section>
    </>}
    {tab==='Circuit design' && <section className="panel"><h3>Conceptual circuit architecture</h3><div className="chain">{['2-wire PT100','Excitation + measurement','Amplifier: gain + offset','Arduino ADC'].map((x,i)=><React.Fragment key={x}><div className="chainbox"><b>{x}</b><small>{['Resistance sensor','RTD-to-signal','Target 0–5 V','Readout'][i]}</small></div>{i<3&&<span className="arrow">→</span>}</React.Fragment>)}</div><p className="warning">Final component values are not selected yet. Calculate excitation, self-heating, gain, offset, op-amp input/output limits, and lead-wire error before building.</p><h3>PT100 value at selected temperature</h3><p className="muted">At {n(temp,1)}°C, the idealized PT100 resistance is <b>{n(resistance)} Ω</b>. The 2-wire lead resistance is added to the measurement.</p></section>}
    {tab==='Arduino output' && <section className="panel"><h3>Simulated Arduino display</h3><label className="slider-label">Test temperature <b>{n(temp,1)} °C</b></label><input type="range" min="0" max="200" step=".5" value={temp} onChange={e=>setTemp(+e.target.value)}/><div className="terminal"><small>PT100 TRANSDUCER</small><h2>{n(temp,1)} °C</h2><p>Output: {n(volts,3)} V</p><p>ADC: {adc} / 1023</p><p>Status: NORMAL (simulated)</p></div><p className="warning">This is a software preview. Real readings depend on the completed circuit and calibration.</p></section>}
    {tab==='MATLAB model' && <section className="panel"><h3>MATLAB script</h3><pre>{matlab}</pre><button className="primary" onClick={()=>navigator.clipboard?.writeText(matlab)}>Copy MATLAB code</button><p className="muted">The script models the PT100 resistance and the ideal target transfer function. It does not model real op-amp saturation, noise, or component tolerances.</p></section>}
    {tab==='Build checklist' && <section className="panel"><h3>Build & validation checklist</h3><p className="muted">{checked.length} of {tasks.length} tasks completed</p><div className="progress"><span style={{width:`${checked.length/tasks.length*100}%`}}/></div>{tasks.map((x,i)=><label className="task" key={x}><input type="checkbox" checked={checked.includes(i)} onChange={e=>setChecked(e.target.checked?[...checked,i]:checked.filter(k=>k!==i))}/>{x}</label>)}</section>}
    <footer>Educational prototype · Verify the actual circuit, component values, input limits, and calibration before hardware use.</footer>
    </main></div></div>;
}
function Stat({title,value,unit,note}) { return <div className="stat"><small>{title}</small><div className="stat-value">{value}<span>{unit}</span></div><p>{note}</p></div> }
createRoot(document.getElementById('root')).render(<App/>);

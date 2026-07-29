import React, { useState, useEffect } from 'react';
import { Activity, Cpu, Zap, Radio, Minimize2, Maximize2, RefreshCw } from 'lucide-react';

const TelemetryWidget = ({ isOpen, setIsOpen }) => {
  const [cpuLoad, setCpuLoad] = useState(24);
  const [voltage, setVoltage] = useState(3.30);
  const [temp, setTemp] = useState(38.5);
  const [packetCount, setPacketCount] = useState(1482);
  const [oscilloscopePoints, setOscilloscopePoints] = useState([]);

  useEffect(() => {
    // Simulate real-time sensor & CPU fluctuations
    const interval = setInterval(() => {
      setCpuLoad(Math.floor(18 + Math.random() * 22));
      setVoltage((3.28 + Math.random() * 0.04).toFixed(2));
      setTemp((37.8 + Math.random() * 1.5).toFixed(1));
      setPacketCount((prev) => prev + Math.floor(1 + Math.random() * 4));
    }, 1200);

    // Waveform simulation generator
    let t = 0;
    const waveInterval = setInterval(() => {
      t += 0.2;
      const point = Math.sin(t) * 15 + Math.cos(t * 2) * 5 + 25;
      setOscilloscopePoints((prev) => {
        const updated = [...prev, point];
        if (updated.length > 30) updated.shift();
        return updated;
      });
    }, 100);

    return () => {
      clearInterval(interval);
      clearInterval(waveInterval);
    };
  }, []);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-navy-900 text-cyan-400 hover:text-white px-4 py-2.5 rounded-full shadow-2xl border border-cyan-500/40 hover:border-cyan-400 backdrop-blur-lg transition-all duration-300 group"
        title="Open Embedded Telemetry Dashboard"
      >
        <Activity className="w-4 h-4 text-cyan-400 animate-pulse group-hover:rotate-12 transition-transform" />
        <span className="text-xs font-mono font-medium tracking-wider uppercase">MCU Telemetry</span>
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 w-80 bg-slate-900/95 text-slate-100 rounded-2xl shadow-2xl border border-cyan-500/50 backdrop-blur-xl p-4 font-mono text-xs transition-all duration-300 animate-in fade-in slide-in-from-bottom-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-cyan-400" />
          <span className="font-bold text-slate-200 tracking-wide">ATmega328 / ESP32 LIVE</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="text-slate-400 hover:text-white p-1 rounded hover:bg-slate-800 transition-colors"
        >
          <Minimize2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Real-time Oscilloscope SVG Waveform */}
      <div className="bg-slate-950/90 rounded-lg p-2 mb-3 border border-cyan-900/40 relative overflow-hidden">
        <div className="flex justify-between items-center text-[10px] text-slate-400 mb-1">
          <span>SIGNAL OSCILLOSCOPE</span>
          <span className="text-cyan-400">CH-1: 500mV/div</span>
        </div>
        <svg className="w-full h-12 stroke-cyan-400 fill-none stroke-[1.5]">
          <polyline
            points={oscilloscopePoints
              .map((val, idx) => `${idx * 9},${40 - val}`)
              .join(' ')}
          />
        </svg>
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0891b210_1px,transparent_1px),linear-gradient(to_bottom,#0891b210_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none"></div>
      </div>

      {/* Hardware Telemetry Grid */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="bg-slate-800/60 rounded-lg p-2 border border-slate-700/50">
          <div className="text-[10px] text-slate-400 flex items-center gap-1">
            <Cpu className="w-3 h-3 text-cyan-400" /> CPU LOAD
          </div>
          <div className="text-sm font-bold text-cyan-300 mt-0.5">{cpuLoad}%</div>
          <div className="w-full bg-slate-700 h-1 rounded-full mt-1 overflow-hidden">
            <div
              className="bg-cyan-400 h-full transition-all duration-500"
              style={{ width: `${cpuLoad}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-slate-800/60 rounded-lg p-2 border border-slate-700/50">
          <div className="text-[10px] text-slate-400 flex items-center gap-1">
            <Zap className="w-3 h-3 text-emerald-400" /> VCC RAIL
          </div>
          <div className="text-sm font-bold text-emerald-300 mt-0.5">{voltage}V</div>
          <div className="text-[9px] text-slate-400">Target: 3.30V DC</div>
        </div>

        <div className="bg-slate-800/60 rounded-lg p-2 border border-slate-700/50">
          <div className="text-[10px] text-slate-400 flex items-center gap-1">
            <Activity className="w-3 h-3 text-amber-400" /> DIE TEMP
          </div>
          <div className="text-sm font-bold text-amber-300 mt-0.5">{temp}°C</div>
          <div className="text-[9px] text-emerald-400">Normal Range</div>
        </div>

        <div className="bg-slate-800/60 rounded-lg p-2 border border-slate-700/50">
          <div className="text-[10px] text-slate-400 flex items-center gap-1">
            <Radio className="w-3 h-3 text-purple-400" /> BAUD RATE
          </div>
          <div className="text-sm font-bold text-purple-300 mt-0.5">115200</div>
          <div className="text-[9px] text-slate-400">{packetCount} pkts rx</div>
        </div>
      </div>

      {/* Footer Status */}
      <div className="flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-slate-800">
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> UART: READY
        </span>
        <span className="text-cyan-400 font-mono">SYS_OK</span>
      </div>
    </div>
  );
};

export default TelemetryWidget;

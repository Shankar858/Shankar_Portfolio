import React, { useState } from 'react';
import { playClickSound } from '../utils/audio';
import { ToggleLeft, ToggleRight, Zap, Cpu } from 'lucide-react';

const CircuitSandbox = () => {
  const [inputA, setInputA] = useState(true);
  const [inputB, setInputB] = useState(false);
  const [gate, setGate] = useState('AND');

  const calculateOutput = () => {
    switch (gate) {
      case 'AND':
        return inputA && inputB;
      case 'OR':
        return inputA || inputB;
      case 'NAND':
        return !(inputA && inputB);
      case 'NOR':
        return !(inputA || inputB);
      case 'XOR':
        return (inputA && !inputB) || (!inputA && inputB);
      default:
        return false;
    }
  };

  const output = calculateOutput();

  const handleToggleA = () => {
    playClickSound();
    setInputA(!inputA);
  };

  const handleToggleB = () => {
    playClickSound();
    setInputB(!inputB);
  };

  return (
    <div className="glass-card p-6 border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 rounded-2xl shadow-xl relative overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-navy-900/10 dark:bg-cyan-500/10 text-navy-900 dark:text-cyan-400">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-slate-900 dark:text-slate-100 text-sm">
              Interactive Logic Gate Simulator
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Test hardware logic gates & signal propagation in real-time
            </p>
          </div>
        </div>
        <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 font-medium">
          5V TTL Logic
        </span>
      </div>

      {/* Logic Gate Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center bg-slate-50 dark:bg-slate-950/70 p-4 rounded-xl border border-slate-200/60 dark:border-slate-800/80">
        {/* Inputs */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
            <span className="text-xs font-mono font-medium text-slate-700 dark:text-slate-300">
              Input A (PIN 2): <strong className={inputA ? 'text-emerald-500' : 'text-slate-400'}>{inputA ? 'HIGH (1)' : 'LOW (0)'}</strong>
            </span>
            <button
              onClick={handleToggleA}
              className="text-cyan-500 hover:text-cyan-400 transition-colors"
            >
              {inputA ? <ToggleRight className="w-7 h-7 text-emerald-500" /> : <ToggleLeft className="w-7 h-7 text-slate-400" />}
            </button>
          </div>

          <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
            <span className="text-xs font-mono font-medium text-slate-700 dark:text-slate-300">
              Input B (PIN 3): <strong className={inputB ? 'text-emerald-500' : 'text-slate-400'}>{inputB ? 'HIGH (1)' : 'LOW (0)'}</strong>
            </span>
            <button
              onClick={handleToggleB}
              className="text-cyan-500 hover:text-cyan-400 transition-colors"
            >
              {inputB ? <ToggleRight className="w-7 h-7 text-emerald-500" /> : <ToggleLeft className="w-7 h-7 text-slate-400" />}
            </button>
          </div>
        </div>

        {/* Gate Selection */}
        <div className="flex flex-col gap-2">
          <label className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400 tracking-wider">
            Select Logic Gate
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {['AND', 'OR', 'XOR', 'NAND', 'NOR'].map((g) => (
              <button
                key={g}
                onClick={() => {
                  playClickSound();
                  setGate(g);
                }}
                className={`py-1.5 px-2 text-xs font-mono rounded-lg transition-all ${
                  gate === g
                    ? 'bg-navy-900 dark:bg-cyan-500 text-white font-bold shadow-md'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Output LED */}
        <div className="flex flex-col items-center justify-center p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-center">
          <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 mb-1">
            OUTPUT (PIN 13 LED)
          </span>
          <div className="relative my-2">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                output
                  ? 'bg-emerald-400 text-slate-950 shadow-[0_0_20px_#10B981] scale-110'
                  : 'bg-slate-300 dark:bg-slate-800 text-slate-500 shadow-none'
              }`}
            >
              <Zap className="w-5 h-5" />
            </div>
          </div>
          <span
            className={`text-xs font-mono font-bold ${
              output ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'
            }`}
          >
            {output ? 'STATE: HIGH (1)' : 'STATE: LOW (0)'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CircuitSandbox;

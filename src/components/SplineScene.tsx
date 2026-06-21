/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Cpu, RefreshCw, Zap, Shield, BarChart2 } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function SplineScene() {
  const [rotationSpeed, setRotationSpeed] = useState(1); // 1 = normal, 2 = fast, 0 = paused
  const [systemState, setSystemState] = useState<'idle' | 'processing' | 'flushing'>('processing');
  const [throughputLevel, setThroughputLevel] = useState(91);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (systemState === 'processing') {
      interval = setInterval(() => {
        setThroughputLevel((prev) => {
          if (prev <= 85) return 97; // Reset level
          return prev - 1;
        });
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [systemState]);

  return (
    <div id="spline-scene-preview" className="relative w-full h-[380px] md:h-[450px] bg-[#05060A] border border-white/10 rounded-[32px] overflow-hidden flex flex-col items-center justify-center p-6 shadow-2xl">
      {/* Cybersecurity Cyber Grid overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:16px_16px] opacity-60" />

      {/* Modern Sci-fi glowing rings */}
      <div className="glow-point w-[220px] h-[220px] bg-blue-500/15 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full absolute filter blur-3xl pointer-events-none" />
      <div className="glow-point w-[150px] h-[150px] bg-cyan-400/10 top-1/4 left-1/3 rounded-full absolute filter blur-3xl pointer-events-none" />

      {/* Title Badge overlay */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-white/5 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-sans">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
        BumbleWash Core Pipeline v4.0.0
      </div>

      <div className="absolute top-4 right-4 z-10 flex items-center gap-1">
        <button
          onClick={() => {
            setRotationSpeed(rotationSpeed === 0 ? 1 : rotationSpeed === 1 ? 3 : 0);
            if (rotationSpeed === 0) setSystemState('idle');
            else if (rotationSpeed === 1) setSystemState('processing');
            else setSystemState('flushing');
          }}
          className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-[10px] font-mono text-white transition border border-white/10 hover:text-cyan-400 cursor-pointer font-sans"
        >
          <RefreshCw className={`w-3 h-3 ${rotationSpeed > 0 ? 'animate-spin' : ''}`} />
          Mode: {rotationSpeed === 0 ? 'Paused' : rotationSpeed === 1 ? 'Streaming' : 'Turbo'}
        </button>
      </div>

      {/* Main Core Cylinder Visualizer */}
      <div className="relative w-64 h-64 md:w-72 md:h-72 flex items-center justify-center">
        {/* Outer glowing HUD ring */}
        <svg className="absolute w-full h-full animate-[spin_40s_linear_infinite]" viewBox="0 0 200 200">
          <circle
            cx="100"
            cy="100"
            r="92"
            fill="none"
            stroke="rgba(0, 123, 255, 0.1)"
            strokeWidth="1.5"
          />
          <circle
            cx="100"
            cy="100"
            r="92"
            fill="none"
            stroke="url(#blue-gradient)"
            strokeWidth="3"
            strokeDasharray="40 10 15 5 5 15"
          />
          <defs>
            <linearGradient id="blue-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#007BFF" />
              <stop offset="100%" stopColor="#00f3ff" />
            </linearGradient>
          </defs>
        </svg>

        {/* Opposite rotating dotted arc */}
        <svg className="absolute w-full h-full animate-[spin_25s_linear_infinite_reverse]" viewBox="0 0 200 200">
          <circle
            cx="100"
            cy="100"
            r="82"
            fill="none"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <circle
            cx="100"
            cy="100"
            r="82"
            fill="none"
            stroke="#007BFF"
            strokeWidth="2"
            strokeDasharray="55 145"
            strokeLinecap="round"
            opacity="0.6"
          />
        </svg>

        {/* Central Router Core */}
        <motion.div
          animate={{
            rotate: rotationSpeed === 0 ? 0 : rotationSpeed === 1 ? 360 : 720,
          }}
          transition={{
            repeat: Infinity,
            ease: 'linear',
            duration: rotationSpeed === 0 ? 0 : rotationSpeed === 1 ? 16 : 4,
          }}
          className="relative w-44 h-44 md:w-48 md:h-48 rounded-full bg-slate-950 flex items-center justify-center border-4 border-slate-800 shadow-[0_0_50px_rgba(0,123,255,0.15)] overflow-hidden"
        >
          {/* Cyber digital grid lines inside core */}
          <div className="absolute inset-0 bg-slate-900 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] [background-size:8px_8px] opacity-80" />
          
          {/* Concentric rotating glowing visual vectors */}
          <div className="absolute inset-4 rounded-full border border-blue-500/20 flex items-center justify-center">
            <div className="absolute inset-4 rounded-full border border-dashed border-cyan-400/25 flex items-center justify-center" />
          </div>

          {/* Central gear / logo core symbol */}
          <div className="z-10 relative flex flex-col items-center justify-center">
            <div className="relative w-16 h-16 rounded-full bg-blue-500/10 border border-blue-500/35 flex items-center justify-center animate-pulse">
              <Cpu className="w-8 h-8 text-cyan-400" />
            </div>
          </div>
        </motion.div>

        {/* Ambient telemetry overlays floating around */}
        <div className="absolute -left-12 top-4 bg-[#0a0c14]/90 border border-white/10 p-3 rounded-2xl flex flex-col gap-1.5 text-[9px] font-mono w-32 shadow-2xl pointer-events-none font-sans">
          <div className="flex justify-between text-slate-400">
            <span>CORE RATIO</span>
            <span className="text-emerald-400 font-bold">{rotationSpeed === 0 ? '0' : rotationSpeed === 1 ? '580' : '1540'} FLOPS</span>
          </div>
          <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
            <div className="bg-emerald-400 h-full transition-all duration-500" style={{ width: rotationSpeed === 0 ? '0%' : rotationSpeed === 1 ? '45%' : '90%' }} />
          </div>
          <div className="flex justify-between text-slate-400 mt-1">
            <span>EFFICIENCY</span>
            <span className="text-cyan-400 font-bold">{throughputLevel}%</span>
          </div>
          <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
            <div className="bg-cyan-400 h-full transition-all duration-300" style={{ width: `${throughputLevel}%` }} />
          </div>
        </div>

        <div className="absolute -right-12 bottom-4 bg-[#0a0c14]/90 border border-white/10 p-3 rounded-2xl flex flex-col gap-1.5 text-[9px] font-mono w-32 shadow-2xl pointer-events-none font-sans">
          <div className="flex justify-between text-slate-400">
            <span>LATENCY</span>
            <span className="text-blue-400 font-bold">&lt;1.2 ms</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>DATA LOCK</span>
            <span className="text-emerald-400 font-bold">STABLE</span>
          </div>
          <div className="flex items-center gap-1.5 text-[8px] text-cyan-400 mt-0.5 animate-pulse bg-cyan-500/10 px-2 py-1 rounded-lg border border-cyan-500/20">
            <Cpu className="w-2.5 h-2.5" />
            LIVE API PIPELINE
          </div>
        </div>
      </div>

      {/* Cyber logs output scrolling below */}
      <div className="w-full bg-[#030408] border border-white/5 rounded-2xl p-3.5 mt-6 font-mono text-[10px] text-slate-400 h-16 overflow-hidden relative">
        <div className="absolute top-0 bottom-0 left-0 right-0 bg-gradient-to-b from-transparent via-transparent to-[#030408] pointer-events-none" />
        <div className="flex flex-col gap-1 h-full select-none animate-[scrolling-logs_10s_linear_infinite]">
          <p className="text-slate-500">[05:12:44] <span className="text-cyan-400">SYS</span> Routing incoming ad impressions live...</p>
          <p className="text-slate-500">[05:12:45] <span className="text-emerald-400">CORE</span> Lead analyzer server active (v4.0.0)</p>
          <p className="text-slate-400">[05:12:46] <span className="text-yellow-400">FILTER</span> Filter criteria: Liquid capital matches system tier</p>
          <p className="text-slate-400">[05:12:47] <span className="text-indigo-400">SHEET</span> Synchronized database rows in absolute security</p>
          <p className="text-slate-400">[05:12:48] <span className="text-sky-400">CONNECT</span> API connections established globally</p>
        </div>
        <div className="absolute bottom-1 right-2 bg-white/5 border border-white/5 text-[8px] text-slate-500 px-1.5 py-0.5 rounded font-sans uppercase tracking">
          Core State
        </div>
      </div>
    </div>
  );
}

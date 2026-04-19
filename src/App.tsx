import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Calculator as CalcIcon, Github, BookOpen, Layers, Info } from 'lucide-react';
import CppGenerator from './components/CppGenerator';
import Visualizer from './components/Visualizer';

export default function App() {
  const [a, setA] = useState<number>(2);
  const [b, setB] = useState<number>(3);
  const [h, setH] = useState<number>(5);

  const volume = useMemo(() => {
    return 0.5 * Math.PI * a * b * Math.pow(h, 2);
  }, [a, b, h]);

  return (
    <div className="min-h-screen bg-[#0c0e12] text-[#e2e8f0] flex flex-col">
      {/* Header */}
      <header className="h-[60px] border-b border-[#334155] bg-[#0c0e12]/80 backdrop-blur-md sticky top-0 z-50 flex items-center px-10">
        <div className="w-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-extrabold tracking-tight text-[#60a5fa]">PARABOLOID PRO</h1>
            <span className="text-[10px] bg-[#60a5fa] text-black px-1.5 py-0.5 rounded font-bold uppercase">Disk Method</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-[#94a3b8] hover:text-[#e2e8f0] transition-colors">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-[320px] border-r border-[#334155] p-10 flex flex-col gap-8 bg-[#0c0e12] overflow-y-auto">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#94a3b8] mb-6">Input Parameters</h2>
            <div className="space-y-6">
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-wider">Semi-axis a</label>
                <input 
                  type="number" 
                  value={a} 
                  onChange={(e) => setA(Math.abs(parseFloat(e.target.value) || 0))} 
                  className="w-full px-4 py-3 bg-[#242932] border border-[#334155] rounded-md focus:outline-none focus:border-[#60a5fa] transition-all font-mono text-white text-lg"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-wider">Semi-axis b</label>
                <input 
                  type="number" 
                  value={b} 
                  onChange={(e) => setB(Math.abs(parseFloat(e.target.value) || 0))} 
                  className="w-full px-4 py-3 bg-[#242932] border border-[#334155] rounded-md focus:outline-none focus:border-[#60a5fa] transition-all font-mono text-white text-lg"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-semibold text-[#94a3b8] uppercase tracking-wider">Height h</label>
                <input 
                  type="number" 
                  value={h} 
                  onChange={(e) => setH(Math.abs(parseFloat(e.target.value) || 0))} 
                  className="w-full px-4 py-3 bg-[#242932] border border-[#334155] rounded-md focus:outline-none focus:border-[#60a5fa] transition-all font-mono text-white text-lg"
                />
              </div>
            </div>
          </div>

          <div className="mt-auto card p-6">
            <h3 className="text-[11px] font-bold text-[#60a5fa] mb-4 uppercase tracking-widest">Dev Environment</h3>
            <p className="text-[12px] text-[#94a3b8] leading-relaxed font-mono">
              COMPILER: GCC 9.2.0<br />
              STD: C++17<br />
              LIB: math.h
            </p>
          </div>
          
          <div className="text-[10px] text-[#94a3b8] font-mono opacity-50 mt-4">
            COMPUTED IN 0.0004s // STACK_CORE
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-10 overflow-y-auto bg-[#0c0e12]">
          <div className="max-w-4xl mx-auto space-y-10">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-8 border-l-4 border-l-[#60a5fa] bg-black/40"
            >
              <div className="font-mono text-lg text-[#60a5fa] mb-4">
                V = ∫₀ʰ ( π ⋅ a(z) ⋅ b(z) ) dz = ½πabh²
              </div>
              <p className="text-sm text-[#94a3b8] max-w-2xl leading-relaxed">
                The volume is calculated by integrating the area of horizontal elliptical cross-sections (disks) from base z=0 to height z=h.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card p-10 flex flex-col items-center justify-center relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-radial-gradient from-[#1e293b] via-transparent to-transparent opacity-30 group-hover:opacity-40 transition-opacity pointer-events-none" />
                <Visualizer a={a} b={b} h={h} />
                
                <div className="mt-10 text-center">
                  <div className="text-6xl font-light text-[#60a5fa] tracking-tighter">
                    {volume.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </div>
                  <div className="text-xs uppercase font-bold text-[#94a3b8] mt-2 tracking-widest">Cubic Units (u³)</div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="card p-10"
              >
                <CppGenerator a={a} b={b} h={h} />
              </motion.div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

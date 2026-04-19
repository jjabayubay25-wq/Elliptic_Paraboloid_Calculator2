import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AreaChart as ChartIcon, Box } from 'lucide-react';
import Paraboloid3D from './Paraboloid3D';

interface VisualizerProps {
  a: number;
  b: number;
  h: number;
}

export default function Visualizer({ a, b, h }: VisualizerProps) {
  // Generate data for Area(z) = PI * a * b * z
  const PI = Math.PI;
  const data = Array.from({ length: 21 }, (_, i) => {
    const z = (h * i) / 20;
    const area = PI * a * b * z;
    return {
      z: z.toFixed(2),
      area: area
    };
  });

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex items-center gap-2 border-b border-[#334155] pb-2">
        <ChartIcon className="w-5 h-5 text-[#60a5fa]" />
        <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#94a3b8]">Geometry & Projection</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <Paraboloid3D a={a} b={b} h={h} />
        </div>

        <div className="space-y-4">
          <div className="h-[220px] w-full bg-black/40 rounded-lg border border-[#334155] p-2 relative overflow-hidden group">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#60a5fa" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                <XAxis 
                  dataKey="z" 
                  tick={{ fontSize: 9, fill: '#94a3b8' }}
                  axisLine={{ stroke: '#334155' }}
                />
                <YAxis 
                  tick={{ fontSize: 9, fill: '#94a3b8' }}
                  axisLine={{ stroke: '#334155' }}
                />
                <Tooltip 
                  contentStyle={{ fontSize: '11px', backgroundColor: '#1a1d23', borderRadius: '8px', border: '1px solid #334155', color: '#e2e8f0' }}
                  labelFormatter={(val) => `z: ${val}`}
                />
                <Area 
                  type="monotone" 
                  dataKey="area" 
                  stroke="#60a5fa" 
                  fillOpacity={1} 
                  fill="url(#colorArea)" 
                  strokeWidth={2}
                  dot={{ r: 0 }}
                  activeDot={{ r: 4, fill: '#60a5fa', stroke: '#0c0e12', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-black/60 p-6 rounded-lg border border-[#334155] border-l-4 border-l-[#60a5fa]">
        <h3 className="text-[11px] font-bold text-[#94a3b8] uppercase mb-4 tracking-widest">Calculus Integration</h3>
        <div className="space-y-4">
          <div className="font-mono text-[13px] text-[#e2e8f0] leading-relaxed">
            <div className="text-[#60a5fa] font-bold mb-2 opacity-80 underline underline-offset-4">1. Differential Area at z:</div>
            A(z) = π ⋅ a(z) ⋅ b(z)
            <br />
            A(z) = π ⋅ (a√z) ⋅ (b√z) = <span className="text-[#60a5fa]">πabz</span>
            
            <div className="text-[#60a5fa] font-bold mt-4 mb-2 opacity-80 underline underline-offset-4">2. Definite Integral:</div>
            V = ∫₀ʰ A(z) dz = ∫₀ʰ πabz dz
            <br />
            V = πab [z²/2]₀ʰ = <span className="text-[#60a5fa]">½πabh²</span>
          </div>
        </div>
      </div>
    </div>
  );
}

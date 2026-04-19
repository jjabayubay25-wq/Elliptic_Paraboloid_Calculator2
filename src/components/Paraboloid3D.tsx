interface Paraboloid3DProps {
  a: number;
  b: number;
  h: number;
}

export default function Paraboloid3D({ a, b, h }: Paraboloid3DProps) {
  // Normalize factors for visualization
  const maxFactor = Math.max(a, b, h);
  const scale = 100 / maxFactor;
  
  const drawH = h * scale;
  const drawA = a * scale;
  const drawB = b * scale;

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-black/40 rounded-lg border border-[#334155] h-[220px]">
      <svg width="180" height="200" viewBox="0 0 200 220" className="overflow-visible scale-110">
        {/* Axes */}
        <line x1="100" y1="210" x2="100" y2="10" stroke="#334155" strokeWidth="1" strokeDasharray="4" />
        <line x1="10" y1="210" x2="190" y2="210" stroke="#334155" strokeWidth="1" strokeDasharray="4" />

        {/* Disk visualizing a cross section */}
        <ellipse 
          cx="100" 
          cy={210 - (drawH * 0.6)} 
          rx={drawA * 0.77} 
          ry={drawB * 0.77 * 0.4} 
          fill="#60a5fa" 
          fillOpacity="0.1"
          stroke="#60a5fa" 
          strokeWidth="1"
          strokeDasharray="4"
        />

        {/* Main Body Curve */}
        <path 
          d={`M ${100 - drawA} ${210 - drawH} Q 100 215 ${100 + drawA} ${210 - drawH}`}
          fill="none"
          stroke="#94a3b8"
          strokeWidth="1.5"
          opacity="0.4"
        />

        {/* Top Ellipse - Primary Focus */}
        <ellipse 
          cx="100" 
          cy={210 - drawH} 
          rx={drawA} 
          ry={drawB * 0.4} 
          fill="rgba(96, 165, 250, 0.15)" 
          stroke="#60a5fa" 
          strokeWidth="2"
        />

        {/* Labels */}
        <text x="108" y="20" fontSize="10" fill="#94a3b8" fontStyle="italic" className="font-mono">z={h}</text>
        <text x="100" y="210" fontSize="10" fill="#94a3b8" className="font-mono">z=0</text>
      </svg>
      <p className="text-[9px] text-[#94a3b8] mt-2 uppercase tracking-widest font-bold opacity-60">Differential Disk Method (Isometric)</p>
    </div>
  );
}

import React, { useState, useEffect, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import AITutor from '../components/AITutor';
import { Play, Pause, RefreshCw, Sliders, Waves } from 'lucide-react';

const DoubleSlit: React.FC = () => {
  const [slitDistance, setSlitDistance] = useState(50); // d
  const [wavelength, setWavelength] = useState(50);     // lambda
  const [isPlaying, setIsPlaying] = useState(true);
  const [particles, setParticles] = useState<{x: number, y: number, vx: number, vy: number, phase: number}[]>([]);

  // Simulation Constants
  const SCREEN_WIDTH = 600;
  const SCREEN_HEIGHT = 400;
  const SOURCE_Y = 50;
  const BARRIER_Y = 200;
  const DETECTOR_Y = 380;

  // Calculate interference pattern data
  const chartData = useMemo(() => {
    const data = [];
    // Intensity formula: I(x) = cos^2( (pi * d * x) / (L * lambda) )
    // L is distance from slits to screen (DETECTOR_Y - BARRIER_Y)
    const L = DETECTOR_Y - BARRIER_Y;
    const scale = 0.5; // Scaling factor for visualization

    for (let x = -300; x <= 300; x += 5) {
      const theta = Math.atan(x / L);
      // Path difference approx d * sin(theta) approx d * x / L
      const phaseDiff = (Math.PI * slitDistance * x) / (L * wavelength * 0.1); 
      const intensity = Math.pow(Math.cos(phaseDiff), 2);
      data.push({
        x,
        intensity: intensity * 100 // Scale for chart
      });
    }
    return data;
  }, [slitDistance, wavelength]);

  // Particle Animation Loop
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setParticles(prev => {
        const newParticles = [...prev];
        
        // Spawn new particles
        if (Math.random() > 0.8) {
             newParticles.push({
                 x: SCREEN_WIDTH / 2 + (Math.random() - 0.5) * 20, 
                 y: SOURCE_Y, 
                 vx: (Math.random() - 0.5) * 2, 
                 vy: 4,
                 phase: 0
             });
        }

        // Update positions
        return newParticles
            .map(p => ({
                ...p,
                x: p.x + p.vx,
                y: p.y + p.vy,
                // Simple logic: if past barrier and not near slit, stop/absorb
                // If near slit, diffraction effect (spread out vx)
            }))
            .filter(p => {
                const atBarrier = Math.abs(p.y - BARRIER_Y) < 5;
                const hitWall = atBarrier && (Math.abs(p.x - SCREEN_WIDTH/2) > slitDistance/2 + 10 || (Math.abs(p.x - SCREEN_WIDTH/2) < slitDistance/2 - 10));
                
                if (hitWall) return false;
                
                // Diffract at slit
                if (atBarrier) {
                    p.vx = (Math.random() - 0.5) * (100 / wavelength) * 5; // Simplified diffraction
                }

                return p.y < DETECTOR_Y;
            });
      });
    }, 30);

    return () => clearInterval(interval);
  }, [isPlaying, slitDistance, wavelength]);

  return (
    <div className="p-6 md:p-10 w-full min-h-screen">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">双缝干涉实验 (Double Slit)</h1>
        <p className="text-gray-400">
          观察物质的波粒二象性。当光子或电子穿过两条狭缝时，即使是一个个穿过，最终也会在屏幕上形成干涉条纹。
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Visualization Area */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Top Down View */}
          <div className="bg-gray-900 rounded-2xl p-4 border border-gray-800 shadow-xl relative h-[450px] overflow-hidden">
             <div className="absolute top-4 left-4 bg-black/40 px-3 py-1 rounded text-xs text-qblue font-mono">
               俯视图 (Top-Down View)
             </div>

             {/* Drawing elements */}
             <svg width="100%" height="100%" viewBox={`0 0 ${SCREEN_WIDTH} ${SCREEN_HEIGHT}`} className="mx-auto">
                <defs>
                    <radialGradient id="particleGradient">
                        <stop offset="0%" stopColor="#00f0ff" />
                        <stop offset="100%" stopColor="transparent" />
                    </radialGradient>
                </defs>

                {/* Source */}
                <circle cx={SCREEN_WIDTH/2} cy={SOURCE_Y} r={10} fill="#bd00ff" className="animate-pulse" />
                <text x={SCREEN_WIDTH/2 + 20} y={SOURCE_Y + 5} fill="white" fontSize="12">光源 (Source)</text>

                {/* Barrier */}
                <line x1={0} y1={BARRIER_Y} x2={SCREEN_WIDTH/2 - slitDistance/2 - 10} y2={BARRIER_Y} stroke="#475569" strokeWidth="5" />
                <line x1={SCREEN_WIDTH/2 - slitDistance/2 + 10} y1={BARRIER_Y} x2={SCREEN_WIDTH/2 + slitDistance/2 - 10} y2={BARRIER_Y} stroke="#475569" strokeWidth="5" />
                <line x1={SCREEN_WIDTH/2 + slitDistance/2 + 10} y1={BARRIER_Y} x2={SCREEN_WIDTH} y2={BARRIER_Y} stroke="#475569" strokeWidth="5" />
                <text x={10} y={BARRIER_Y - 10} fill="gray" fontSize="12">双缝挡板 (Barrier)</text>

                {/* Detector Screen */}
                <line x1={0} y1={DETECTOR_Y} x2={SCREEN_WIDTH} y2={DETECTOR_Y} stroke="#94a3b8" strokeWidth="3" />
                <text x={10} y={DETECTOR_Y + 20} fill="gray" fontSize="12">探测屏 (Screen)</text>

                {/* Particles */}
                {particles.map((p, i) => (
                    <circle key={i} cx={p.x} cy={p.y} r={3} fill="url(#particleGradient)" opacity={0.8} />
                ))}

                {/* Waves Decoration (schematic) */}
                <path d={`M ${SCREEN_WIDTH/2} ${SOURCE_Y} L ${SCREEN_WIDTH/2 - 50} ${BARRIER_Y}`} stroke="rgba(255,255,255,0.1)" strokeDasharray="4 4" />
                <path d={`M ${SCREEN_WIDTH/2} ${SOURCE_Y} L ${SCREEN_WIDTH/2 + 50} ${BARRIER_Y}`} stroke="rgba(255,255,255,0.1)" strokeDasharray="4 4" />
             </svg>
          </div>

          {/* Interference Graph */}
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 shadow-xl h-[300px]">
             <h3 className="text-gray-300 mb-4 flex items-center gap-2">
                <Waves size={16} className="text-qpurple"/>
                理论干涉强度分布 I(x)
             </h3>
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={chartData}>
                 <defs>
                   <linearGradient id="colorIntensity" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.8}/>
                     <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <XAxis dataKey="x" hide />
                 <YAxis hide />
                 <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
                    itemStyle={{ color: '#00f0ff' }}
                    labelStyle={{ display: 'none' }}
                    formatter={(value: number) => [value.toFixed(2), 'Intensity']}
                 />
                 <Area 
                    type="monotone" 
                    dataKey="intensity" 
                    stroke="#00f0ff" 
                    fillOpacity={1} 
                    fill="url(#colorIntensity)" 
                    animationDuration={300}
                 />
               </AreaChart>
             </ResponsiveContainer>
          </div>
        </div>

        {/* Controls Panel */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 shadow-xl h-fit sticky top-6">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Sliders size={20} />
            实验参数
          </h2>

          <div className="space-y-8">
            {/* Playback Controls */}
            <div className="flex gap-4">
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${isPlaying ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'}`}
              >
                {isPlaying ? <><Pause size={18}/> 暂停</> : <><Play size={18}/> 继续</>}
              </button>
              <button 
                onClick={() => setParticles([])}
                className="px-4 py-3 rounded-xl bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white transition-all"
              >
                <RefreshCw size={18} />
              </button>
            </div>

            {/* Slit Distance Control */}
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">双缝间距 (d)</span>
                <span className="text-qblue font-mono">{slitDistance} units</span>
              </div>
              <input 
                type="range" 
                min="20" 
                max="150" 
                value={slitDistance} 
                onChange={(e) => setSlitDistance(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-qblue"
              />
            </div>

            {/* Wavelength Control */}
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">波长 (λ)</span>
                <span className="text-qpurple font-mono">{wavelength} nm (scaled)</span>
              </div>
              <input 
                type="range" 
                min="20" 
                max="100" 
                value={wavelength} 
                onChange={(e) => setWavelength(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-qpurple"
              />
              <div className="text-xs text-gray-500 mt-2">
                注意：波长越长，干涉条纹越宽。间距越小，条纹越宽。
              </div>
            </div>
            
            <div className="bg-blue-900/20 border border-blue-900/50 p-4 rounded-xl text-sm text-blue-200">
               <p className="font-bold mb-2">💡 观察指南</p>
               尝试增减双缝间距，观察底部干涉波形的疏密变化。这验证了 <span className="font-mono">Δx ∝ λ/d</span> 的关系。
            </div>
          </div>
        </div>
      </div>
      
      <AITutor context={`用户正在观看双缝干涉实验。参数设置: 双缝间距 d=${slitDistance}, 波长 lambda=${wavelength}。屏幕上显示了干涉条纹和强度分布图。`} />
    </div>
  );
};

export default DoubleSlit;
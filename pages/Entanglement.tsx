import React, { useState, useEffect } from 'react';
import AITutor from '../components/AITutor';
import { Eye, RefreshCcw, Unlink, Link as LinkIcon } from 'lucide-react';

type Spin = 'UP' | 'DOWN' | 'SUPERPOSITION';

const Entanglement: React.FC = () => {
  const [measured, setMeasured] = useState(false);
  const [spinA, setSpinA] = useState<Spin>('SUPERPOSITION');
  const [spinB, setSpinB] = useState<Spin>('SUPERPOSITION');
  const [rotation, setRotation] = useState(0);

  // Animation for superposition state
  useEffect(() => {
    let frameId: number;
    const animate = () => {
      setRotation(prev => (prev + 5) % 360);
      frameId = requestAnimationFrame(animate);
    };
    if (!measured) {
      animate();
    }
    return () => cancelAnimationFrame(frameId);
  }, [measured]);

  const measure = (observer: 'A' | 'B') => {
    if (measured) return;

    const outcome = Math.random() > 0.5 ? 'UP' : 'DOWN';
    const correlatedOutcome = outcome === 'UP' ? 'DOWN' : 'UP'; // Opposite spins

    setMeasured(true);
    setSpinA(outcome);
    setSpinB(correlatedOutcome);
  };

  const reset = () => {
    setMeasured(false);
    setSpinA('SUPERPOSITION');
    setSpinB('SUPERPOSITION');
  };

  const Particle = ({ id, spin, isRotating }: { id: string, spin: Spin, isRotating: boolean }) => (
    <div className="relative w-48 h-48 flex items-center justify-center">
      {/* Orbit Rings */}
      <div className={`absolute inset-0 rounded-full border-2 border-dashed border-gray-700 ${isRotating ? 'animate-spin-slow' : ''}`}></div>
      <div className={`absolute inset-4 rounded-full border border-gray-800 ${isRotating ? 'animate-[spin_2s_linear_infinite_reverse]' : ''}`}></div>
      
      {/* The Particle */}
      <div className={`
        relative w-20 h-20 rounded-full shadow-[0_0_30px_rgba(255,255,255,0.3)] flex items-center justify-center transition-all duration-500
        ${spin === 'SUPERPOSITION' ? 'bg-gradient-to-br from-qblue to-qpurple' : ''}
        ${spin === 'UP' ? 'bg-qblue shadow-[0_0_30px_#00f0ff]' : ''}
        ${spin === 'DOWN' ? 'bg-qpurple shadow-[0_0_30px_#bd00ff]' : ''}
      `}>
         {spin === 'SUPERPOSITION' && <span className="text-white font-bold text-2xl animate-pulse">?</span>}
         {spin === 'UP' && <span className="text-black font-bold text-2xl">↑</span>}
         {spin === 'DOWN' && <span className="text-white font-bold text-2xl">↓</span>}
      </div>

      <div className="absolute -bottom-10 text-gray-400 font-mono">Particle {id}</div>
    </div>
  );

  return (
    <div className="p-6 md:p-10 w-full min-h-screen flex flex-col items-center">
      <header className="mb-12 text-center max-w-2xl">
        <h1 className="text-4xl font-bold text-white mb-4">量子纠缠 (Quantum Entanglement)</h1>
        <p className="text-gray-400">
          两个粒子处于纠缠态时，无论相距多远，它们的量子态都紧密相关。
          当你观测其中一个粒子（使其波函数坍缩），另一个粒子的状态会<span className="text-qblue font-bold">瞬间</span>确定。
        </p>
      </header>

      <div className="bg-gray-900 rounded-3xl p-12 border border-gray-800 shadow-2xl relative w-full max-w-4xl">
        {/* Connection Line */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-1 bg-gray-800 -z-0"></div>
        {measured ? (
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-900 px-4 py-1 text-gray-500 flex items-center gap-2 z-10 border border-gray-800 rounded-full">
             <Unlink size={16} /> 纠缠已破裂 (Collapsed)
           </div>
        ) : (
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-qblue/10 px-4 py-1 text-qblue flex items-center gap-2 z-10 border border-qblue/30 rounded-full animate-pulse">
             <LinkIcon size={16} /> 纠缠中 (Entangled)
           </div>
        )}
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-16 relative z-10">
          
          {/* Left Side */}
          <div className="flex flex-col items-center gap-6">
            <Particle id="A" spin={spinA} isRotating={!measured} />
            <button
              onClick={() => measure('A')}
              disabled={measured}
              className="flex items-center gap-2 px-6 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed border border-gray-600 hover:border-qblue"
            >
              <Eye size={18} /> 观测粒子 A
            </button>
          </div>

          {/* Right Side */}
          <div className="flex flex-col items-center gap-6">
            <Particle id="B" spin={spinB} isRotating={!measured} />
            <button
              onClick={() => measure('B')}
              disabled={measured}
              className="flex items-center gap-2 px-6 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed border border-gray-600 hover:border-qpurple"
            >
              <Eye size={18} /> 观测粒子 B
            </button>
          </div>

        </div>
      </div>

      <div className="mt-12">
        <button
          onClick={reset}
          className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold rounded-2xl shadow-lg transition-transform hover:scale-105 active:scale-95"
        >
          <RefreshCcw size={20} /> 重置实验
        </button>
      </div>

      <AITutor context={`用户正在进行量子纠缠实验。当前状态: ${measured ? `已观测。粒子A自旋: ${spinA}, 粒子B自旋: ${spinB} (相反)。` : '叠加态中，粒子处于纠缠状态，尚未观测。'}`} />
    </div>
  );
};

export default Entanglement;
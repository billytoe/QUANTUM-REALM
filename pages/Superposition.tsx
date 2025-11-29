import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import AITutor from '../components/AITutor';
import { HelpCircle } from 'lucide-react';

const Superposition: React.FC = () => {
  // Alpha represents amplitude of |0>, Beta of |1>
  // We simplify control to a slider representing probability P(0)
  const [prob0, setProb0] = useState(50); // 50%
  const prob1 = 100 - prob0;

  const data = [
    { name: '|0⟩ State', value: prob0, color: '#00f0ff' },
    { name: '|1⟩ State', value: prob1, color: '#bd00ff' },
  ];

  // Calculate amplitudes (sqrt of probability) for display
  const alpha = Math.sqrt(prob0 / 100).toFixed(3);
  const beta = Math.sqrt(prob1 / 100).toFixed(3);

  return (
    <div className="p-6 md:p-10 w-full min-h-screen">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">量子叠加 (Superposition)</h1>
        <p className="text-gray-400">
          经典比特只能是 0 或 1，而量子比特 (Qubit) 可以同时处于 |0⟩ 和 |1⟩ 的叠加态。
          直到被测量时，它才会坍缩到一个确定的状态。
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Visualization Card */}
        <div className="bg-gray-900 rounded-3xl p-8 border border-gray-800 shadow-xl flex flex-col items-center justify-center min-h-[400px]">
           <div className="w-full h-64 relative">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={data}
                   cx="50%"
                   cy="50%"
                   innerRadius={80}
                   outerRadius={100}
                   paddingAngle={5}
                   dataKey="value"
                   stroke="none"
                 >
                   {data.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={entry.color} />
                   ))}
                 </Pie>
                 <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                 />
               </PieChart>
             </ResponsiveContainer>
             
             {/* Center Text */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <div className="text-sm text-gray-500">Qubit State</div>
                <div className="text-2xl font-bold text-white font-mono">|ψ⟩</div>
             </div>
           </div>

           <div className="mt-8 text-center bg-gray-800/50 p-6 rounded-2xl w-full">
              <p className="text-lg font-mono text-gray-300 mb-2">
                 |ψ⟩ = <span className="text-qblue">{alpha}</span>|0⟩ + <span className="text-qpurple">{beta}</span>|1⟩
              </p>
              <p className="text-xs text-gray-500">
                (系数为概率幅，其平方和为 1)
              </p>
           </div>
        </div>

        {/* Controls Card */}
        <div className="bg-gray-900 rounded-3xl p-8 border border-gray-800 shadow-xl flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-white mb-6">调整状态</h2>
            
            <div className="space-y-8">
                <div>
                    <div className="flex justify-between mb-2">
                        <span className="text-qblue font-bold">|0⟩ 概率: {prob0}%</span>
                        <span className="text-qpurple font-bold">|1⟩ 概率: {prob1}%</span>
                    </div>
                    <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={prob0} 
                        onChange={(e) => setProb0(Number(e.target.value))}
                        className="w-full h-4 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                        style={{
                            background: `linear-gradient(to right, #00f0ff ${prob0}%, #bd00ff ${prob0}%)`
                        }}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-800 p-4 rounded-xl border border-gray-700">
                        <div className="text-gray-400 text-sm mb-1">测量得到 0 的几率</div>
                        <div className="text-3xl font-bold text-qblue">{prob0}%</div>
                    </div>
                    <div className="bg-gray-800 p-4 rounded-xl border border-gray-700">
                        <div className="text-gray-400 text-sm mb-1">测量得到 1 的几率</div>
                        <div className="text-3xl font-bold text-qpurple">{prob1}%</div>
                    </div>
                </div>

                <div className="bg-blue-900/20 p-4 rounded-xl flex items-start gap-3">
                    <HelpCircle className="text-blue-400 shrink-0 mt-1" size={20} />
                    <div className="text-sm text-blue-200">
                        <p className="font-bold mb-1">薛定谔的猫</p>
                        就像那只猫在盒子里既是死又是活（叠加态），直到打开盒子（测量）那一刻，状态才确定下来。在这个模拟中，滑动滑块改变的是猫“生”与“死”的概率权重。
                    </div>
                </div>
            </div>
        </div>
      </div>

      <AITutor context={`用户正在探索量子叠加态。当前 Qubit 状态: ${prob0}% 概率为 |0>, ${prob1}% 概率为 |1>.`} />
    </div>
  );
};

export default Superposition;
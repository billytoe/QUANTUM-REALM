import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Atom, Zap, Waves } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="w-full min-h-screen flex flex-col justify-center items-center p-6 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-qblue/10 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-qpurple/10 rounded-full blur-[100px] animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="max-w-4xl w-full text-center space-y-8 z-10">
        <div className="inline-block p-3 rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700 mb-4 animate-bounce">
          <span className="text-qblue font-semibold tracking-wider">WELCOME TO QUANTUM REALM</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-blue-100 to-gray-500 tracking-tight">
          量子视界
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          探索微观世界的奇异规则。通过交互式模拟和 AI 导师，直观理解 <span className="text-qblue">叠加</span>、<span className="text-qpurple">纠缠</span> 与 <span className="text-cyan-300">干涉</span>。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 text-left">
           <Link to="/double-slit" className="group p-6 rounded-2xl bg-gray-900/60 border border-gray-800 hover:border-qblue hover:bg-gray-800 transition-all duration-300 hover:-translate-y-2">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-qblue mb-4 group-hover:scale-110 transition-transform">
                <Waves />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">双缝干涉</h3>
              <p className="text-gray-400 text-sm">见证光与粒子的波粒二象性，探索概率波的干涉图样。</p>
              <div className="mt-4 flex items-center text-qblue text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                开始实验 <ArrowRight size={16} className="ml-1" />
              </div>
           </Link>

           <Link to="/superposition" className="group p-6 rounded-2xl bg-gray-900/60 border border-gray-800 hover:border-purple-500 hover:bg-gray-800 transition-all duration-300 hover:-translate-y-2">
              <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center text-qpurple mb-4 group-hover:scale-110 transition-transform">
                <Atom />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">叠加态</h3>
              <p className="text-gray-400 text-sm">既是 0 又是 1。探索量子比特（Qubit）与薛定谔的猫。</p>
              <div className="mt-4 flex items-center text-qpurple text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                开始实验 <ArrowRight size={16} className="ml-1" />
              </div>
           </Link>

           <Link to="/entanglement" className="group p-6 rounded-2xl bg-gray-900/60 border border-gray-800 hover:border-cyan-400 hover:bg-gray-800 transition-all duration-300 hover:-translate-y-2">
              <div className="w-12 h-12 rounded-lg bg-cyan-400/10 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                <Zap />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">量子纠缠</h3>
              <p className="text-gray-400 text-sm">鬼魅般的超距作用。测量一个粒子如何瞬间影响另一个。</p>
              <div className="mt-4 flex items-center text-cyan-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                开始实验 <ArrowRight size={16} className="ml-1" />
              </div>
           </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
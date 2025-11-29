import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Atom, Waves, Zap, Split, Home } from 'lucide-react';

const Navbar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/', label: '首页', icon: <Home size={18} /> },
    { path: '/double-slit', label: '双缝干涉', icon: <Split size={18} /> },
    { path: '/superposition', label: '叠加态', icon: <Waves size={18} /> },
    { path: '/entanglement', label: '量子纠缠', icon: <Zap size={18} /> },
  ];

  return (
    <nav className="fixed top-0 left-0 h-full w-20 md:w-64 bg-qcard border-r border-gray-800 z-50 flex flex-col transition-all duration-300">
      <div className="p-6 flex items-center justify-center md:justify-start gap-3 border-b border-gray-800">
        <div className="text-qblue animate-spin-slow">
          <Atom size={32} />
        </div>
        <span className="hidden md:block text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-qblue to-qpurple">
          量子视界
        </span>
      </div>

      <div className="flex-1 py-6 flex flex-col gap-2 px-3">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-200 group ${
              isActive(item.path)
                ? 'bg-blue-500/10 text-qblue shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <div className={`${isActive(item.path) ? 'text-qblue' : 'text-gray-400 group-hover:text-white'}`}>
              {item.icon}
            </div>
            <span className="hidden md:block font-medium">{item.label}</span>
          </Link>
        ))}
      </div>

      <div className="p-4 border-t border-gray-800 text-xs text-gray-500 text-center md:text-left hidden md:block">
        <p>Powered by Gemini 2.5</p>
        <p className="mt-1">v1.0.0</p>
      </div>
    </nav>
  );
};

export default Navbar;
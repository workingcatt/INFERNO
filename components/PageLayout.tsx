import React, { useEffect, useState } from 'react';
import { ArrowLeft, Wifi } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PageLayoutProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ title, subtitle, children }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Entrance animation
    requestAnimationFrame(() => setVisible(true));
  }, []);

  return (
    <div 
      className={`fixed top-0 left-0 w-full h-[100dvh] bg-black/80 z-[40] transition-opacity duration-500 ease-out
        ${visible ? 'opacity-100' : 'opacity-0'}
        overflow-y-auto overflow-x-hidden backdrop-blur-sm
      `}
      style={{ WebkitOverflowScrolling: 'touch' }}
    >
      {/* Top Header - Fixed */}
      <div className="fixed top-0 left-0 w-full z-50 bg-black/90 border-b border-primary-orange/30 shadow-lg backdrop-blur-md">
        <div className="flex justify-between items-center px-4 py-3 md:px-8 md:py-4 max-w-7xl mx-auto">
            {/* Left: Back Button */}
            <Link 
              to="/" 
              className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
            >
                <div className="p-2 border border-zinc-700 bg-zinc-900 group-hover:border-primary-orange group-hover:bg-primary-orange/10 rounded-sm transition-all">
                    <ArrowLeft size={18} />
                </div>
                <span className="hidden md:inline font-orbitron text-xs tracking-widest uppercase">Return to Root</span>
            </Link>

            {/* Center: Title (Mobile/Desktop) */}
            <div className="flex flex-col items-center md:items-end">
                <h1 className="font-black-ops text-xl md:text-3xl text-primary-orange tracking-widest drop-shadow-[0_0_10px_rgba(255,69,0,0.4)]">
                    {title}
                </h1>
                {subtitle && (
                   <span className="text-[10px] font-orbitron text-zinc-500 tracking-[0.2em] uppercase">
                       {subtitle}
                   </span>
                )}
            </div>
            
            {/* Right: Status (Visual Only) */}
            <div className="hidden md:flex items-center gap-2 opacity-60">
                 <Wifi size={14} className="text-emerald-500" />
                 <span className="font-mono text-[10px] text-emerald-500">CONNECTED</span>
            </div>
        </div>
        
        {/* Loading Line */}
        <div className="w-full h-[1px] bg-zinc-800 relative overflow-hidden">
             <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-transparent via-primary-orange to-transparent animate-[shimmer_2s_infinite_linear] opacity-30"></div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="w-full min-h-full pt-24 pb-48 px-4 md:px-8 md:pt-32">
        <div className="max-w-6xl mx-auto animate-[fadeIn_0.5s_ease-out_0.2s_both]">
           {children}
        </div>
      </div>
    </div>
  );
};
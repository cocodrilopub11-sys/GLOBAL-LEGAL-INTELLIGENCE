
import React, { useEffect, useState } from 'react';
import { useCredits } from '../contexts/CreditContext';

interface CreditCounterProps {
  onOpenStore: () => void;
}

export const CreditCounter: React.FC<CreditCounterProps> = ({ onOpenStore }) => {
  const { credits } = useCredits();
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
    const timer = setTimeout(() => setAnimate(false), 300);
    return () => clearTimeout(timer);
  }, [credits]);

  return (
    <div className="flex flex-col items-end">
        <div className="relative group">
            {/* Main Card */}
            <div className="flex items-center gap-3 bg-[#0F0F13] border border-purple-500/30 rounded-2xl px-4 py-2 shadow-lg shadow-purple-900/10 backdrop-blur-md hover:border-purple-500/50 transition-all duration-300">
                
                {/* Coin Icon */}
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-500/10 border border-purple-500/20">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#9F75FF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <circle cx="12" cy="12" r="6" />
                        <path d="M12 18V6" />
                    </svg>
                </div>

                {/* Text Content */}
                <div className="flex flex-col items-start">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#C9C9D6] leading-none mb-0.5">
                        Créditos
                    </span>
                    <span className={`text-xl font-bold text-[#9F75FF] leading-none tabular-nums transition-transform duration-300 ${animate ? 'scale-110' : 'scale-100'}`}>
                        {credits}
                    </span>
                </div>

                {/* Divider */}
                <div className="h-6 w-[1px] bg-white/10 mx-1"></div>

                {/* Reload Button */}
                <button 
                    onClick={onOpenStore}
                    className="p-1.5 rounded-full hover:bg-white/10 text-[#BFC0D4] hover:text-white transition-all group-hover:rotate-180 duration-700 ease-in-out"
                    title="Recargar Créditos"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                        <path d="M3 3v5h5" />
                    </svg>
                </button>
            </div>
            
            {/* Low Balance Warning */}
            {credits < 20 && (
                <div className="absolute -bottom-6 right-0 w-full text-center">
                    <span className="text-[9px] font-bold text-red-400 animate-pulse">SALDO BAJO</span>
                </div>
            )}
        </div>
    </div>
  );
};
